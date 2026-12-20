"""Automated Script & 2D Shotlist Director.

Uses Google AI Studio free-tier GEMINI_API_KEY (via REST with retry/backoff)
to generate entertaining, hook-first 5–14 minute explainer scripts broken into
snappy <=3-second visual beats. Includes an offline procedural fallback for
zero-key dry runs.
"""

from __future__ import annotations

import json
import os
import re
import time
from typing import Any, Dict, List

import requests

VISUAL_TEMPLATES = [
    "hero_room",
    "globe_network",
    "phone_dark_ui",
    "split_compare",
    "stat_counter",
    "timeline_cards",
    "city_skyline",
    "shatter_impact",
    "comic_3panel",
    "money_flow",
    "brain_focus",
    "checklist_board",
]

HERO_POSES = [
    "calm_phone",
    "shocked",
    "shrug",
    "stressed",
    "thinking",
    "pointing",
    "celebrate",
    "money_hold",
]

MOTIONS = ["zoom_in", "zoom_out", "pan_left", "pan_right", "focus_push", "impact_shake"]
TRANSITIONS = ["cut", "flash", "slide_left"]


def _call_gemini(prompt: str, api_key: str) -> str:
    models = ["gemini-2.5-flash", "gemini-2.0-flash"]
    last_err = ""
    for model in models:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {
                "temperature": 0.8,
                "responseMimeType": "application/json",
            },
        }
        for attempt in range(3):
            try:
                resp = requests.post(url, json=payload, timeout=90)
                if resp.status_code == 200:
                    data = resp.json()
                    parts = data["candidates"][0]["content"]["parts"]
                    return "".join(p.get("text", "") for p in parts)
                if resp.status_code in (429, 500, 503):
                    time.sleep(2.5 * (attempt + 1))
                    continue
                last_err = f"{model} HTTP {resp.status_code}: {resp.text[:300]}"
                break
            except Exception as e:
                last_err = str(e)
                time.sleep(2.0 * (attempt + 1))
    raise RuntimeError(f"Gemini API failed: {last_err}")


def _extract_json(raw: str) -> Dict[str, Any]:
    raw = raw.strip()
    if raw.startswith("```"):
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)
    return json.loads(raw)


def _normalize_plan(plan: Dict[str, Any], topic: str) -> Dict[str, Any]:
    beats = plan.get("beats", [])
    clean_beats: List[Dict[str, Any]] = []
    for i, b in enumerate(beats):
        narration = str(b.get("narration", "")).strip()
        if not narration:
            continue
        tpl = b.get("visual_template", VISUAL_TEMPLATES[i % len(VISUAL_TEMPLATES)])
        if tpl not in VISUAL_TEMPLATES:
            tpl = VISUAL_TEMPLATES[i % len(VISUAL_TEMPLATES)]
        pose = b.get("hero_pose", HERO_POSES[i % len(HERO_POSES)])
        if pose not in HERO_POSES:
            pose = HERO_POSES[i % len(HERO_POSES)]
        motion = b.get("motion", MOTIONS[i % len(MOTIONS)])
        if motion not in MOTIONS:
            motion = "zoom_in"
        trans = b.get("transition", "cut")
        if trans not in TRANSITIONS:
            trans = "cut"

        clean_beats.append({
            "id": f"b{i+1:03d}",
            "chapter": str(b.get("chapter", "Intro")).strip()[:40],
            "narration": narration,
            "visual_template": tpl,
            "hero_pose": pose,
            "badge_text": str(b.get("badge_text", "")).strip()[:28],
            "secondary_text": str(b.get("secondary_text", "")).strip()[:36],
            "accent_color": str(b.get("accent_color", "#3B82F6")),
            "motion": motion,
            "transition": trans,
            "shake": bool(b.get("shake", motion == "impact_shake")),
            "use_ai_bg": bool(b.get("use_ai_bg", i % 10 == 0)),
            "bg_prompt": str(b.get("bg_prompt", "")).strip()[:180],
        })

    return {
        "topic": topic,
        "youtube_title": str(plan.get("youtube_title", topic)).strip(),
        "youtube_description": str(plan.get("youtube_description", f"Explaining: {topic}")).strip(),
        "tags": plan.get("tags", ["what if", "explainer", "2d animation", "education"]),
        "thumbnail_concept": str(plan.get("thumbnail_concept", "")).strip(),
        "beats": clean_beats,
    }


def _offline_demo_plan(topic: str, demo_mode: bool = True) -> Dict[str, Any]:
    """Deterministic high-energy explainer plan used when no GEMINI_API_KEY is set."""
    core_beats = [
        {
            "chapter": "The Hook",
            "narration": f"Stop and imagine this for three seconds: {topic}",
            "visual_template": "shatter_impact",
            "hero_pose": "shocked",
            "badge_text": "WAIT...",
            "secondary_text": "3 SECONDS",
            "accent_color": "#EF4444",
            "motion": "impact_shake",
            "transition": "flash",
            "shake": True,
            "use_ai_bg": True,
            "bg_prompt": "flat 2D cartoon pastel dark navy comic radial burst background, no characters, no text",
        },
        {
            "chapter": "The Hook",
            "narration": "Right now, billions of people rely on a hidden system they barely notice until it snaps.",
            "visual_template": "globe_network",
            "hero_pose": "thinking",
            "badge_text": "8.1 BILLION",
            "secondary_text": "CONNECTED",
            "accent_color": "#3B82F6",
            "motion": "zoom_in",
            "transition": "cut",
        },
        {
            "chapter": "Minute One",
            "narration": "At first, you check your phone expecting a quick glitch—maybe ten minutes, maybe a day.",
            "visual_template": "phone_dark_ui",
            "hero_pose": "calm_phone",
            "badge_text": "OFFLINE",
            "secondary_text": "RETRYING...",
            "accent_color": "#F59E0B",
            "motion": "focus_push",
            "transition": "slide_left",
        },
        {
            "chapter": "Minute One",
            "narration": "Not ten minutes. Not one day. The rules just changed permanently.",
            "visual_template": "timeline_cards",
            "hero_pose": "shrug",
            "badge_text": "10 MIN",
            "secondary_text": "1 DAY",
            "accent_color": "#EF4444",
            "motion": "impact_shake",
            "transition": "flash",
            "shake": True,
        },
        {
            "chapter": "The Ripple Effect",
            "narration": "Here is the wild part nobody expects: compare how life worked yesterday versus tomorrow.",
            "visual_template": "split_compare",
            "hero_pose": "pointing",
            "badge_text": "BEFORE",
            "secondary_text": "AFTER",
            "accent_color": "#8B5CF6",
            "motion": "pan_right",
            "transition": "slide_left",
        },
        {
            "chapter": "The Ripple Effect",
            "narration": "Prices shift, everyday habits flip upside down, and your brain has to rewire its instincts fast.",
            "visual_template": "money_flow",
            "hero_pose": "money_hold",
            "badge_text": "$100 -> ???",
            "secondary_text": "VALUE SHIFT",
            "accent_color": "#10B981",
            "motion": "zoom_in",
            "transition": "cut",
        },
        {
            "chapter": "Inside Your Head",
            "narration": "Psychologists found humans adapt faster than we think—usually within seventy-two hours.",
            "visual_template": "brain_focus",
            "hero_pose": "thinking",
            "badge_text": "72 HOURS",
            "secondary_text": "ADAPTATION",
            "accent_color": "#3B82F6",
            "motion": "zoom_out",
            "transition": "cut",
        },
        {
            "chapter": "The Big Twist",
            "narration": "Look across the entire city a month later: slower, messier, yet somehow way more human.",
            "visual_template": "city_skyline",
            "hero_pose": "celebrate",
            "badge_text": "DAY 30",
            "secondary_text": "NEW NORMAL",
            "accent_color": "#F59E0B",
            "motion": "pan_left",
            "transition": "slide_left",
            "use_ai_bg": True,
            "bg_prompt": "flat 2D pastel cartoon city skyline at warm golden dawn with bold ink outlines, no text",
        },
        {
            "chapter": "Your Turn",
            "narration": "Be honest—would you survive week one, or hit the undo button in two seconds? Drop your answer below.",
            "visual_template": "checklist_board",
            "hero_pose": "pointing",
            "badge_text": "YOUR CALL",
            "secondary_text": "COMMENT BELOW",
            "accent_color": "#10B981",
            "motion": "zoom_in",
            "transition": "cut",
        },
    ]
    if not demo_mode:
        # Repeat/expand only if someone runs full length without an API key
        core_beats = core_beats * 4
    return _normalize_plan(
        {
            "youtube_title": topic,
            "youtube_description": f"An animated 2D breakdown of: {topic}\n\nSubscribe to What-If Studio for daily explainers!",
            "tags": ["what if", "how does it work", "2d explainer", "animated story", "whatif studio"],
            "thumbnail_concept": f"White circle-head blue-hoodie hero shocked beside bold visual icon for: {topic}",
            "beats": core_beats,
        },
        topic,
    )


def generate_script_plan(
    topic: str,
    target_minutes: int = 8,
    demo_mode: bool = False,
) -> Dict[str, Any]:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("[script_director] GEMINI_API_KEY not set — using offline high-energy template plan.")
        return _offline_demo_plan(topic, demo_mode=demo_mode)

    target_minutes = max(5, min(14, int(target_minutes)))
    if demo_mode:
        target_words = 110
        beat_count = 10
    else:
        # ~155 spoken words/min -> 5–14 mins = 775–2,170 words
        target_words = target_minutes * 155
        # Snappy ~2.5s–3.2s beats (about 7–11 words per visual beat!)
        beat_count = max(85, min(260, int(target_words / 9)))

    prompt = f"""You are the Lead Showrunner for a viral YouTube 2D explainer channel (like Kurzgesagt meets What-If minimalist stick/circle-head storytelling).
Topic: "{topic}"
Target length: {"~40 seconds demo" if demo_mode else f"{target_minutes} minutes (~{target_words} spoken words)"}.
Target visual beats: approximately {beat_count} beats.

CRITICAL RULES:
1. FIRST 3 SECONDS HOOK: Open with an instant curiosity punch or shocking scenario that grabs attention immediately. No "Hey guys welcome back".
2. ENTERTAINING & INTERACTIVE: Use vivid everyday examples, humor, rhetorical questions to the viewer, concrete numbers, and an emotional/thought-provoking payoff + comment prompt at the end.
3. FAST VISUAL RHYTHM: Each beat's "narration" MUST be 1 short sentence or clause (6 to 14 words, ~2.0 to 3.5 seconds spoken) so the visuals never stay static too long!
4. NO SUBTITLES: "badge_text" and "secondary_text" are ONLY short diegetic infographic labels (1–3 words like "$100", "DAY 7", "BEFORE", "OFFLINE"), NEVER spoken subtitles.
5. Choose "visual_template" strictly from: {VISUAL_TEMPLATES}
6. Choose "hero_pose" strictly from: {HERO_POSES}
7. Choose "motion" strictly from: {MOTIONS}
8. Choose "transition" strictly from: {TRANSITIONS}
9. Set "use_ai_bg": true ONLY on major chapter openers (~1 out of every 12 beats) with a short flat-2D pastel background-only "bg_prompt" (no characters, no text).

Return ONLY valid JSON matching this exact schema:
{{
  "youtube_title": "Catchy high-CTR title (<= 70 chars)",
  "youtube_description": "Engaging 2-paragraph YouTube description with hook and question",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "thumbnail_concept": "Visual description featuring our white circle-head hero in a cobalt blue zip-up hoodie",
  "beats": [
    {{
      "chapter": "Chapter Name",
      "narration": "Short punchy spoken line (6-14 words).",
      "visual_template": "hero_room",
      "hero_pose": "shocked",
      "badge_text": "7:02 AM",
      "secondary_text": "NO SIGNAL",
      "accent_color": "#EF4444",
      "motion": "zoom_in",
      "transition": "cut",
      "shake": false,
      "use_ai_bg": false,
      "bg_prompt": ""
    }}
  ]
}}
"""
    raw = _call_gemini(prompt, api_key)
    parsed = _extract_json(raw)
    return _normalize_plan(parsed, topic)


if __name__ == "__main__":
    print(json.dumps(generate_script_plan("How Money Actually Came Into Existence", demo_mode=True), indent=2))
