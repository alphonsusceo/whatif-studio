"""Free Voiceover Engine ($0, Zero API Key).

Uses Microsoft edge-tts neural narration per beat so every 2D visual beat is
millisecond-locked to its spoken audio even across 5–14 minute videos, then
concatenates and normalizes the master track to studio -14.0 LUFS.
"""

from __future__ import annotations

import asyncio
import json
import os
import subprocess
import wave
from typing import Any, Dict, List

DEFAULT_VOICE = os.environ.get("TTS_VOICE", "en-US-AndrewNeural")
DEFAULT_RATE = os.environ.get("TTS_RATE", "+4%")


def _ffprobe_duration(path: str) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        text=True,
    ).strip()
    return float(out)


async def _synth_edge_tts(text: str, out_mp3: str, voice: str, rate: str) -> None:
    import edge_tts

    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate)
    await comm.save(out_mp3)


def _synth_silent_fallback(text: str, out_wav: str) -> None:
    """Offline fallback only if network TTS is unreachable in a restricted sandbox."""
    words = max(4, len(text.split()))
    dur = max(1.8, min(4.2, words / 2.8))
    sr = 24000
    nframes = int(dur * sr)
    with wave.open(out_wav, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(b"\x00\x00" * nframes)


def synthesize_beats_audio(
    plan: Dict[str, Any],
    work_dir: str,
    voice: str = DEFAULT_VOICE,
    rate: str = DEFAULT_RATE,
) -> Dict[str, Any]:
    os.makedirs(work_dir, exist_ok=True)
    beats_dir = os.path.join(work_dir, "tts_beats")
    os.makedirs(beats_dir, exist_ok=True)

    beats: List[Dict[str, Any]] = plan["beats"]
    concat_list_path = os.path.join(work_dir, "audio_concat.txt")
    pad_wav = os.path.join(work_dir, "pad_120ms.wav")

    # 40ms tight broadcast transition gap between beats (eliminates dead air)
    subprocess.run(
        [
            "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono",
            "-t", "0.04", "-c:a", "pcm_s16le", pad_wav,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    timeline: List[Dict[str, Any]] = []
    concat_lines: List[str] = []
    cursor = 0.0
    used_fallback = False

    async def _run_all() -> None:
        nonlocal cursor, used_fallback
        for idx, beat in enumerate(beats):
            bid = beat["id"]
            raw_mp3 = os.path.join(beats_dir, f"{bid}.mp3")
            beat_wav = os.path.join(beats_dir, f"{bid}.wav")
            text = beat["narration"]

            try:
                if not used_fallback:
                    await _synth_edge_tts(text, raw_mp3, voice=voice, rate=rate)
                    subprocess.run(
                        [
                            "ffmpeg", "-y", "-i", raw_mp3,
                            "-af", "silenceremove=start_periods=1:start_duration=0.02:start_threshold=-42dB:stop_periods=-1:stop_duration=0.18:stop_threshold=-42dB",
                            "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le",
                            beat_wav,
                        ],
                        check=True,
                        stdout=subprocess.DEVNULL,
                        stderr=subprocess.DEVNULL,
                    )
                else:
                    _synth_silent_fallback(text, beat_wav)
            except Exception as e:
                print(f"[voiceover_engine] edge-tts failed on {bid} ({e}); using offline timing fallback.")
                used_fallback = True
                _synth_silent_fallback(text, beat_wav)

            dur = _ffprobe_duration(beat_wav)
            start = round(cursor, 3)
            end = round(cursor + dur + (0.04 if idx < len(beats) - 1 else 0.0), 3)

            entry = dict(beat)
            entry["start"] = start
            entry["end"] = end
            entry["duration"] = round(end - start, 3)
            timeline.append(entry)

            concat_lines.append(f"file '{os.path.abspath(beat_wav)}'")
            if idx < len(beats) - 1:
                concat_lines.append(f"file '{os.path.abspath(pad_wav)}'")
            cursor = end

    asyncio.run(_run_all())

    with open(concat_list_path, "w", encoding="utf-8") as f:
        f.write("\n".join(concat_lines) + "\n")

    raw_master = os.path.join(work_dir, "master_raw.wav")
    master_wav = os.path.join(work_dir, "master_mix.wav")

    subprocess.run(
        [
            "ffmpeg", "-y", "-f", "concat", "-safe", "0",
            "-i", concat_list_path, "-c:a", "pcm_s16le", raw_master,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    if used_fallback:
        os.replace(raw_master, master_wav)
    else:
        # Normalize to studio -14.0 LUFS with clean compression/limiting
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", raw_master,
                "-af", "loudnorm=I=-14.0:TP=-1.5:LRA=7.0",
                "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le",
                master_wav,
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

    total_duration = _ffprobe_duration(master_wav)
    if timeline:
        timeline[-1]["end"] = round(total_duration, 3)
        timeline[-1]["duration"] = round(timeline[-1]["end"] - timeline[-1]["start"], 3)

    timed_plan = dict(plan)
    timed_plan["beats"] = timeline
    timed_plan["total_duration"] = round(total_duration, 3)
    timed_plan["master_audio"] = master_wav
    timed_plan["tts_mode"] = "offline_fallback" if used_fallback else f"edge-tts:{voice}"

    with open(os.path.join(work_dir, "timed_plan.json"), "w", encoding="utf-8") as f:
        json.dump(timed_plan, f, indent=2)

    return timed_plan
