"""Automated Topic Researcher (Zero-Approval).

Queries free YouTube & Google Search autocomplete endpoints across viral
"What If", "How Does", and "How Did" explainer seeds, scores candidates for
retention/curiosity potential, deduplicates against published_topics.json,
and automatically selects the #1 winning topic.
"""

from __future__ import annotations

import json
import os
import random
import re
from dataclasses import dataclass
from typing import Dict, List, Set

import requests

STATE_PATH = os.path.join(os.path.dirname(__file__), "state", "published_topics.json")

SEARCH_SEEDS = [
    "what if nobody",
    "what if every",
    "what if humans stopped",
    "what if money",
    "what happens if all",
    "how did money",
    "how does the economy",
    "how does the stock market",
    "how does wifi actually",
    "how does gps",
    "how do banks actually",
    "why do we sleep",
    "why is time",
]

# High-CTR evergreen fallback bank if autocomplete is unreachable or sparse
EVERGREEN_BANK = [
    "How Money Actually Came Into Existence",
    "What If Nobody on Earth Had to Pay Taxes Ever Again?",
    "How Does the Internet Actually Travel Across the Ocean?",
    "What If Every Human Suddenly Forgot How to Lie?",
    "How Do Banks Create Money Out of Thin Air?",
    "What If You Never Needed to Sleep Again?",
    "How Does GPS Know Your Exact Location to the Meter?",
    "What If Every Country Used One Single Currency?",
    "What If All Electricity Disappeared for Just 24 Hours?",
    "How Does a Credit Score Secretly Control Your Life?",
    "What If Gravity Dropped by Half Tomorrow?",
    "How Does the Stock Market Actually Decide a Company's Price?",
    "What If Every Airplane in the Sky Landed Forever?",
    "How Did Paper Become Worth More Than Gold?",
    "What If Humans Could Only Speak 100 Words a Day?",
    "How Does Your Brain Decide What to Remember and Forget?",
    "What If All Social Media Vanished Overnight?",
    "How Does Inflation Quietly Shrink Your Savings?",
]

POWER_WORDS = {
    "what if", "how", "why", "actually", "never", "forever", "everyone",
    "nobody", "every", "money", "earth", "human", "brain", "bank", "internet",
    "sleep", "time", "secret", "disappear", "vanish", "stop", "world", "economy",
}


@dataclass
class TopicCandidate:
    title: str
    slug: str
    source: str
    score: float


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:72]


def load_published_slugs(state_path: str = STATE_PATH) -> Set[str]:
    if not os.path.exists(state_path):
        return set()
    try:
        with open(state_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        return {item.get("slug", "") for item in data.get("published", [])}
    except Exception:
        return set()


def fetch_suggestions(query: str, youtube: bool = True, timeout: float = 4.0) -> List[str]:
    url = "https://suggestqueries.google.com/complete/search"
    params = {"client": "firefox", "q": query}
    if youtube:
        params["ds"] = "yt"
    try:
        resp = requests.get(
            url,
            params=params,
            headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) WhatIfStudio/1.0"},
            timeout=timeout,
        )
        if resp.status_code == 200:
            payload = resp.json()
            if isinstance(payload, list) and len(payload) > 1 and isinstance(payload[1], list):
                return [str(x).strip() for x in payload[1] if isinstance(x, str)]
    except Exception:
        pass
    return []


def clean_title(raw: str) -> str:
    t = re.sub(r"\s+", " ", raw).strip()
    if not t:
        return ""
    # Title-case nicely while keeping small words clean
    small = {"a", "an", "the", "of", "in", "on", "to", "for", "and", "or", "at", "by", "from", "into"}
    words = t.split(" ")
    out = []
    for i, w in enumerate(words):
        lw = w.lower()
        if i > 0 and lw in small:
            out.append(lw)
        else:
            out.append(w[:1].upper() + w[1:])
    title = " ".join(out)
    if re.match(r"^(What|How|Why|Could|Would)\b", title) and not title.endswith("?"):
        title += "?"
    return title


def score_topic(title: str, source: str) -> float:
    low = title.lower()
    words = low.split()
    if len(words) < 4 or len(words) > 14:
        return 0.0
    # Filter out brand/lyric/homework noise
    banned = ["lyrics", "song", "minecraft", "roblox", "pdf", "quizlet", "reddit", "meaning in hindi", "movie"]
    if any(b in low for b in banned):
        return 0.0

    score = 10.0 if source == "youtube_suggest" else (8.5 if source == "google_suggest" else 7.0)
    # Curiosity & explainer hooks
    if low.startswith("what if"):
        score += 4.5
    elif low.startswith(("how does", "how did", "how do")):
        score += 4.0
    elif low.startswith(("what happens if", "why do")):
        score += 3.5

    # Ideal punchy title length: 6–10 words
    if 6 <= len(words) <= 10:
        score += 2.5

    for pw in POWER_WORDS:
        if pw in low:
            score += 1.1

    # Slight jitter so daily runs explore varied winners among top ties
    score += random.uniform(0.0, 1.2)
    return round(score, 2)


def pick_best_topic(topic_override: str = "", state_path: str = STATE_PATH) -> Dict[str, object]:
    if topic_override and topic_override.strip():
        t = clean_title(topic_override)
        return {
            "title": t,
            "slug": slugify(t),
            "source": "manual_override",
            "score": 100.0,
            "runner_ups": [],
        }

    published = load_published_slugs(state_path)
    seen: Dict[str, TopicCandidate] = {}

    # Sample 6 seeds per run to keep requests fast and polite
    sampled_seeds = random.sample(SEARCH_SEEDS, min(6, len(SEARCH_SEEDS)))
    for seed in sampled_seeds:
        for is_yt in (True, False):
            src = "youtube_suggest" if is_yt else "google_suggest"
            for raw in fetch_suggestions(seed, youtube=is_yt):
                title = clean_title(raw)
                slug = slugify(title)
                if not slug or slug in published:
                    continue
                sc = score_topic(title, src)
                if sc <= 0:
                    continue
                if slug not in seen or sc > seen[slug].score:
                    seen[slug] = TopicCandidate(title=title, slug=slug, source=src, score=sc)

    # Always mix in unpublished evergreen viral topics as safety net
    for raw in EVERGREEN_BANK:
        title = clean_title(raw)
        slug = slugify(title)
        if slug in published:
            continue
        sc = score_topic(title, "evergreen_bank")
        if slug not in seen:
            seen[slug] = TopicCandidate(title=title, slug=slug, source="evergreen_bank", score=sc)

    ranked = sorted(seen.values(), key=lambda c: c.score, reverse=True)
    if not ranked:
        fallback = clean_title(EVERGREEN_BANK[0])
        return {
            "title": fallback,
            "slug": slugify(fallback) + "-" + str(random.randint(100, 999)),
            "source": "fallback",
            "score": 5.0,
            "runner_ups": [],
        }

    winner = ranked[0]
    return {
        "title": winner.title,
        "slug": winner.slug,
        "source": winner.source,
        "score": winner.score,
        "runner_ups": [{"title": c.title, "score": c.score, "source": c.source} for c in ranked[1:6]],
    }


if __name__ == "__main__":
    print(json.dumps(pick_best_topic(), indent=2))
