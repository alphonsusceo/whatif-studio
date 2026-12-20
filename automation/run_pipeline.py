"""24/7 Zero-Approval 2D Explainer Pipeline Orchestrator.

Flow:
  1. Topic Researcher (YouTube + Google Suggest -> viral score -> dedup)
  2. Script & Shotlist Director (Gemini API free tier -> 5–14 min beats)
  3. Voiceover Engine (edge-tts $0 per-beat synthesis -> -14 LUFS master)
  4. Hybrid 2D Visual Engine (procedural hero + 12 templates + free AI bg fallback)
  5. Automated Cinema QA Audit (cinema_qa_audit.py)
  6. YouTube Metadata & Chapters JSON
  7. Google Drive Auto-Upload + state update (no approval needed!)
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import subprocess
import sys
from typing import Any, Dict, List

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
QA_SCRIPT = os.path.join(
    ROOT_DIR, ".agents", "skills", "cinematic-3d-story-director", "scripts", "cinema_qa_audit.py"
)
STATE_PATH = os.path.join(os.path.dirname(__file__), "state", "published_topics.json")

from drive_uploader import DEFAULT_FOLDER_ID, upload_files
from script_director import generate_script_plan
from topic_researcher import pick_best_topic
from visual_engine import render_2d_video
from voiceover_engine import synthesize_beats_audio


def _format_ts(sec: float) -> str:
    s = int(max(0, sec))
    m, s = divmod(s, 60)
    return f"{m:02d}:{s:02d}"


def _build_chapters(beats: List[Dict[str, Any]]) -> List[str]:
    chapters: List[str] = []
    seen = set()
    for b in beats:
        ch = b.get("chapter", "Intro")
        if ch not in seen:
            seen.add(ch)
            chapters.append(f"{_format_ts(b['start'])} {ch}")
    return chapters


def _record_published(slug: str, title: str, duration_s: float, qa_summary: str) -> None:
    data: Dict[str, Any] = {"published": []}
    if os.path.exists(STATE_PATH):
        try:
            with open(STATE_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
        except Exception:
            pass
    data.setdefault("published", []).append({
        "slug": slug,
        "title": title,
        "duration_s": round(duration_s, 1),
        "qa": qa_summary,
        "created_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "status": "published",
    })
    with open(STATE_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


def main() -> None:
    parser = argparse.ArgumentParser(description="Run 24/7 2D Explainer Pipeline")
    parser.add_argument("--topic", default="", help="Optional manual topic override")
    parser.add_argument("--target-minutes", type=int, default=8, help="Target length in minutes (5-14)")
    parser.add_argument("--out-dir", default="automation/output", help="Output directory")
    parser.add_argument("--dry-run", action="store_true", help="Short demo run; skip state commit & Drive upload")
    parser.add_argument("--use-local-gdrive", action="store_true", help="Allow local gdrive CLI upload")
    parser.add_argument("--folder-id", default=DEFAULT_FOLDER_ID, help="Target Google Drive folder ID")
    args = parser.parse_args()

    # 1. Pick winning topic (zero approval)
    pick = pick_best_topic(topic_override=args.topic, state_path=STATE_PATH)
    slug = str(pick["slug"])
    title = str(pick["title"])
    print(f"[1/6] Selected Topic: {title} (source={pick['source']}, score={pick['score']})")

    stamp = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%d_%H%M")
    run_dir = os.path.abspath(os.path.join(args.out_dir, f"{stamp}_{slug[:40]}"))
    os.makedirs(run_dir, exist_ok=True)

    # 2. Generate hook-first script & beat shotlist
    plan = generate_script_plan(title, target_minutes=args.target_minutes, demo_mode=args.dry_run)
    print(f"[2/6] Script Plan Ready: {len(plan['beats'])} beats | YT Title: {plan['youtube_title']}")

    # 3. Synthesize voiceover + per-beat millisecond timing lock
    timed_plan = synthesize_beats_audio(plan, work_dir=run_dir)
    print(f"[3/6] Voiceover Ready: {timed_plan['total_duration']:.1f}s ({timed_plan['tts_mode']})")

    # 4. Render 16:9 2D animated explainer (2.03:1 matte, zooms, shake, transitions)
    mp4_path = os.path.join(run_dir, f"{slug[:48]}.mp4")
    render_info = render_2d_video(timed_plan, work_dir=run_dir, out_mp4=mp4_path)
    print(f"[4/6] Video Rendered: {mp4_path} ({render_info['size_mb']} MB, {render_info['duration_s']}s)")

    # 5. Automated QA Gate
    qa_output = "qa_script_missing"
    if os.path.exists(QA_SCRIPT):
        proc = subprocess.run([sys.executable, QA_SCRIPT, mp4_path], capture_output=True, text=True)
        qa_output = (proc.stdout or proc.stderr).strip()
        print("[5/6] Cinema QA Scorecard:\n" + qa_output)

    # 6. Export YouTube packaging metadata + chapters
    chapters = _build_chapters(timed_plan["beats"])
    metadata = {
        "slug": slug,
        "topic": title,
        "youtube_title": timed_plan["youtube_title"],
        "youtube_description": timed_plan["youtube_description"] + "\n\nChapters:\n" + "\n".join(chapters),
        "tags": timed_plan["tags"],
        "thumbnail_concept": timed_plan["thumbnail_concept"],
        "duration_s": render_info["duration_s"],
        "beats": render_info["beats"],
        "qa_report": qa_output,
    }
    meta_path = os.path.join(run_dir, f"{slug[:48]}_metadata.json")
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2)

    # 7. Upload to Google Drive & update state
    uploaded: Dict[str, str] = {}
    if not args.dry_run:
        deliverables = [mp4_path, render_info["contact_sheet"], meta_path]
        uploaded = upload_files(deliverables, folder_id=args.folder_id, use_local_cli=args.use_local_gdrive)
        first_line = qa_output.splitlines()[1] if len(qa_output.splitlines()) > 1 else qa_output[:80]
        _record_published(slug, timed_plan["youtube_title"], render_info["duration_s"], first_line)
        print(f"[6/6] Uploaded to Drive: {json.dumps(uploaded, indent=2)}")
    else:
        print("[6/6] Dry-run complete (skipped Drive upload & state update).")


if __name__ == "__main__":
    main()
