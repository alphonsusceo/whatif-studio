#!/usr/bin/env python3
"""
cinema_qa_audit.py — Automated Quantitative Studio Scorecard for 3D Story Videos.

Measures any MP4 against the exact forensic telemetry targets of the
Cinematic 3D Story Director skill (2.03:1 Univisium framing, 2.1s median cut rhythm,
filmic mid-tone YAVG, restrained pastel SATAVG, -14 LUFS / 4 LU broadcast audio,
and zero unintentional dead-air gaps).

Usage:
    python scripts/cinema_qa_audit.py path/to/video.mp4 [--json]
"""

import argparse
import json
import re
import statistics
import subprocess
import sys
from pathlib import Path


def run(cmd: list[str]) -> tuple[int, str, str]:
    p = subprocess.run(cmd, capture_output=True, text=True)
    return p.returncode, p.stdout, p.stderr


def probe_video(path: str) -> dict:
    _, out, _ = run([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size,bit_rate",
        "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
        "-of", "json", path,
    ])
    data = json.loads(out or "{}")
    v = next((s for s in data.get("streams", []) if s.get("codec_type") == "video"), {})
    a = next((s for s in data.get("streams", []) if s.get("codec_type") == "audio"), {})
    fmt = data.get("format", {})
    return {
        "duration_s": round(float(fmt.get("duration", 0)), 2),
        "size_mb": round(int(fmt.get("size", 0)) / (1024 * 1024), 2),
        "width": int(v.get("width", 0)),
        "height": int(v.get("height", 0)),
        "fps": v.get("r_frame_rate", "0/1"),
        "has_audio": bool(a),
        "audio_sr": int(a.get("sample_rate", 0)) if a else 0,
    }


def detect_crop(path: str, duration_s: float) -> dict:
    start = min(10.0, max(0.0, duration_s * 0.15))
    sample_len = min(40.0, max(5.0, duration_s - start))
    _, _, err = run([
        "ffmpeg", "-ss", str(start), "-t", str(sample_len), "-i", path,
        "-vf", "cropdetect=24:16:0", "-f", "null", "-",
    ])
    crops = re.findall(r"crop=(\d+):(\d+):(\d+):(\d+)", err)
    if not crops:
        return {"active_w": 0, "active_h": 0, "aspect": 0.0, "bar_pct": 0.0}
    w, h, x, y = [int(v) for v in crops[-1]]
    return {
        "active_w": w,
        "active_h": h,
        "offset_y": y,
        "aspect": round(w / h, 2) if h else 0.0,
    }


def detect_cuts(path: str, duration_s: float) -> dict:
    _, _, err = run([
        "ffmpeg", "-i", path,
        "-vf", "select='gt(scene,0.28)',showinfo",
        "-f", "null", "-",
    ])
    pts = [float(m) for m in re.findall(r"pts_time:([0-9.]+)", err)]
    if not pts:
        return {
            "cut_count": 0, "cuts_per_min": 0.0, "avg_s": duration_s,
            "median_s": duration_s, "max_s": duration_s,
            "pct_le_3_5s": 0.0, "shots_gt_5s": 1 if duration_s > 5 else 0,
        }
    boundaries = [0.0] + pts + [duration_s]
    durs = [round(boundaries[i + 1] - boundaries[i], 2) for i in range(len(boundaries) - 1) if boundaries[i + 1] - boundaries[i] > 0.1]
    if not durs:
        durs = [duration_s]
    le_35 = sum(1 for d in durs if d <= 3.5)
    gt_5 = sum(1 for d in durs if d > 5.0)
    return {
        "cut_count": len(pts),
        "cuts_per_min": round(len(pts) / max(0.1, duration_s / 60.0), 1),
        "avg_s": round(statistics.mean(durs), 2),
        "median_s": round(statistics.median(durs), 2),
        "max_s": round(max(durs), 2),
        "pct_le_3_5s": round(100.0 * le_35 / len(durs), 1),
        "shots_gt_5s": gt_5,
    }


def measure_signal(path: str, crop: dict) -> dict:
    vf = "fps=1,signalstats,metadata=mode=print:file=-"
    if crop.get("active_w", 0) > 0 and crop.get("active_h", 0) > 0:
        vf = f"crop={crop['active_w']}:{crop['active_h']}:0:{crop['offset_y']},{vf}"
    _, out, _ = run(["ffmpeg", "-i", path, "-vf", vf, "-f", "null", "-"])
    y = [float(m) for m in re.findall(r"YAVG=([0-9.]+)", out)]
    sat = [float(m) for m in re.findall(r"SATAVG=([0-9.]+)", out)]
    if not y:
        return {"y_mean": 0.0, "sat_mean": 0.0, "pct_dark_lt60": 0.0, "pct_blown_gt175": 0.0}
    dark = sum(1 for v in y if v < 60)
    blown = sum(1 for v in y if v > 175)
    return {
        "y_mean": round(statistics.mean(y), 1),
        "y_median": round(statistics.median(y), 1),
        "sat_mean": round(statistics.mean(sat), 1) if sat else 0.0,
        "pct_dark_lt60": round(100.0 * dark / len(y), 1),
        "pct_blown_gt175": round(100.0 * blown / len(y), 1),
    }


def measure_audio(path: str, has_audio: bool) -> dict:
    if not has_audio:
        return {"lufs": None, "lra": None, "dead_air_gt_035s": None}
    _, _, err = run(["ffmpeg", "-i", path, "-af", "ebur128=framelog=quiet", "-f", "null", "-"])
    lufs_m = re.findall(r"I:\s*(-?[0-9.]+)\s*LUFS", err)
    lra_m = re.findall(r"LRA:\s*([0-9.]+)\s*LU", err)
    _, _, err2 = run(["ffmpeg", "-i", path, "-af", "silencedetect=noise=-32dB:d=0.35", "-f", "null", "-"])
    silences = [float(m) for m in re.findall(r"silence_duration:\s*([0-9.]+)", err2)]
    return {
        "lufs": float(lufs_m[-1]) if lufs_m else None,
        "lra": float(lra_m[-1]) if lra_m else None,
        "dead_air_gt_035s": len(silences),
        "max_silence_s": round(max(silences), 2) if silences else 0.0,
    }


def score_report(meta: dict, crop: dict, cuts: dict, sig: dict, audio: dict) -> dict:
    scores = {}
    notes = []

    # 1. Pacing & Cut Rhythm (30 pts)
    s_pace = 30
    if cuts["median_s"] > 3.5:
        s_pace -= 14
        notes.append(f"FAIL Pacing: Median shot length {cuts['median_s']}s is too slow (target 1.8-2.5s).")
    elif cuts["median_s"] > 2.8:
        s_pace -= 6
        notes.append(f"WARN Pacing: Median shot length {cuts['median_s']}s slightly above 2.5s target.")
    if cuts["pct_le_3_5s"] < 70.0:
        s_pace -= 10
        notes.append(f"FAIL Pacing: Only {cuts['pct_le_3_5s']}% of shots <= 3.5s (target >= 80%).")
    elif cuts["pct_le_3_5s"] < 80.0:
        s_pace -= 4
    if cuts["max_s"] > 14.0:
        s_pace -= 6
        notes.append(f"WARN Long Hold: Max uncut span is {cuts['max_s']}s — verify multi-beat acting & push-in!")
    scores["pacing_30"] = max(0, s_pace)

    # 2. Exposure & Storybook Saturation (25 pts)
    s_look = 25
    if sig["y_mean"] < 85 or sig["y_mean"] > 160:
        s_look -= 10
        notes.append(f"WARN Exposure: YAVG {sig['y_mean']} outside filmic 115-140 band.")
    elif sig["y_mean"] < 105 or sig["y_mean"] > 148:
        s_look -= 4
    if sig["sat_mean"] > 24.0:
        s_look -= 10
        notes.append(f"FAIL Saturation: SATAVG {sig['sat_mean']} looks too neon/garish (target 12.5-17.5 pastel).")
    elif sig["sat_mean"] > 19.5 or sig["sat_mean"] < 9.0:
        s_look -= 4
        notes.append(f"WARN Saturation: SATAVG {sig['sat_mean']} slightly outside 12.5-17.5 target.")
    if sig["pct_blown_gt175"] > 8.0:
        s_look -= 5
        notes.append(f"WARN Glare: {sig['pct_blown_gt175']}% of seconds exceed YAVG 175 (check light glare).")
    scores["exposure_palette_25"] = max(0, s_look)

    # 3. Framing & Univisium Aspect (15 pts)
    s_frame = 15
    aspect = crop.get("aspect", 0.0)
    if 1.95 <= aspect <= 2.15:
        pass
    elif 1.75 <= aspect <= 2.30:
        s_frame -= 5
        notes.append(f"INFO Framing: Active aspect {aspect}:1 (reference6 uses 2.03:1 Univisium).")
    else:
        s_frame -= 9
        notes.append(f"WARN Framing: Active aspect {aspect}:1 deviates sharply from 2.03:1 cinema bars.")
    scores["framing_15"] = max(0, s_frame)

    # 4. Audio Loudness & Continuity (30 pts)
    s_aud = 30
    if not meta["has_audio"]:
        s_aud = 0
        notes.append("FAIL Audio: Video has no audio stream!")
    else:
        if audio["lufs"] is not None and abs(audio["lufs"] - (-14.0)) > 2.5:
            s_aud -= 10
            notes.append(f"WARN Loudness: {audio['lufs']} LUFS (target -14.0 +/- 1.5 LUFS).")
        if audio["lra"] is not None and audio["lra"] > 7.5:
            s_aud -= 8
            notes.append(f"WARN Dynamic Range: LRA {audio['lra']} LU too wide (target 3.5-5.5 LU broadcast).")
        if (audio["dead_air_gt_035s"] or 0) > 8:
            s_aud -= 10
            notes.append(f"WARN Dead Air: {audio['dead_air_gt_035s']} silences > 0.35s (max {audio['max_silence_s']}s).")
    scores["audio_30"] = max(0, s_aud)

    total = sum(scores.values())
    verdict = "STUDIO READY" if total >= 85 else ("NEEDS POLISH" if total >= 70 else "RE-DIRECT REQUIRED")
    return {"total_score": total, "verdict": verdict, "breakdown": scores, "notes": notes}


def main():
    parser = argparse.ArgumentParser(description="Audit a 3D story video against Cinematic 3D Story Director targets.")
    parser.add_argument("video", help="Path to MP4 video file")
    parser.add_argument("--json", action="store_true", help="Output raw JSON")
    args = parser.parse_args()

    p = Path(args.video)
    if not p.exists():
        print(f"Error: file not found: {p}", file=sys.stderr)
        sys.exit(1)

    meta = probe_video(str(p))
    crop = detect_crop(str(p), meta["duration_s"])
    cuts = detect_cuts(str(p), meta["duration_s"])
    sig = measure_signal(str(p), crop)
    audio = measure_audio(str(p), meta["has_audio"])
    result = score_report(meta, crop, cuts, sig, audio)

    payload = {
        "file": str(p),
        "meta": meta,
        "framing": crop,
        "pacing": cuts,
        "signal": sig,
        "audio": audio,
        "score": result,
    }

    if args.json:
        print(json.dumps(payload, indent=2))
        return

    print(f"=== CINEMA QA SCORECARD: {p.name} ===")
    print(f"SCORE: {result['total_score']}/100  [{result['verdict']}]")
    print(f"  Pacing (30):   {result['breakdown']['pacing_30']}/30  | {cuts['cut_count']} cuts ({cuts['cuts_per_min']}/min), median {cuts['median_s']}s, <=3.5s: {cuts['pct_le_3_5s']}%, max {cuts['max_s']}s")
    print(f"  Look (25):     {result['breakdown']['exposure_palette_25']}/25  | YAVG {sig['y_mean']} (blown {sig['pct_blown_gt175']}%, dark {sig['pct_dark_lt60']}%), SATAVG {sig['sat_mean']}")
    print(f"  Framing (15):  {result['breakdown']['framing_15']}/15  | {meta['width']}x{meta['height']} -> active {crop['active_w']}x{crop['active_h']} ({crop['aspect']}:1)")
    print(f"  Audio (30):    {result['breakdown']['audio_30']}/30  | {audio['lufs']} LUFS, LRA {audio['lra']} LU, silences>0.35s: {audio['dead_air_gt_035s']} (max {audio['max_silence_s']}s)")
    if result["notes"]:
        print("NOTES:")
        for n in result["notes"]:
            print(f"  - {n}")
    else:
        print("NOTES: All quantitative studio targets passed cleanly!")


if __name__ == "__main__":
    main()
