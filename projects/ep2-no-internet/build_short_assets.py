import json
import math
import os
import re
import subprocess
import wave
import numpy as np

ROOT = r"c:\Users\Alphonsus\Documents\roblox-animation\whatif-studio"
PROJ = os.path.join(ROOT, "projects", "ep2-no-internet")
SFX_DIR = r"c:\Users\Alphonsus\Documents\roblox-animation\blocky-studio\sfx"
AUDIO_MP3 = os.path.join(PROJ, "short-audio.mp3")
WORDS_JSON = os.path.join(PROJ, "short-words.json")
RAW_MIX_WAV = os.path.join(PROJ, "short-mix-raw.wav")
OUT_MIX_WAV = os.path.join(ROOT, "public", "ep2-short-mix.wav")
OUT_CAPS_TS = os.path.join(ROOT, "src", "projects", "ep2-no-internet", "shortCaptions.ts")
TMP_WAV = os.path.join(PROJ, "_tmp_voice48k.wav")

SR = 48000
T_END = 127.60  # 126.51s narration + ~1.1s clean cliffhanger hold

# 1. Decode voice MP3 cleanly to 48kHz mono PCM WAV
subprocess.run(
    ["ffmpeg", "-y", "-i", AUDIO_MP3, "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", TMP_WAV],
    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)

def load_wav_mono(path: str, target_sr: int = SR) -> np.ndarray:
    tmp = os.path.join(PROJ, "_tmp_sfx.wav")
    subprocess.run(
        ["ffmpeg", "-y", "-i", path, "-ac", "1", "-ar", str(target_sr), "-c:a", "pcm_s16le", tmp],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    with wave.open(tmp, "rb") as wf:
        pcm = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    if os.path.exists(tmp):
        os.remove(tmp)
    return pcm

with wave.open(TMP_WAV, "rb") as wf:
    voice = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
if os.path.exists(TMP_WAV):
    os.remove(TMP_WAV)

# 2. Load & Clean Word Timestamps -> Build Kinetic 2-3 Word Caption Groups!
with open(WORDS_JSON, "r", encoding="utf-8") as f:
    raw_words = json.load(f)["words"]

# Merge hyphen/number fragments Whisper sometimes splits
merged = []
i = 0
while i < len(raw_words):
    cur = dict(raw_words[i])
    w = cur["w"]
    if i + 1 < len(raw_words):
        nxt = raw_words[i + 1]["w"]
        if nxt.startswith("-") or nxt.startswith(","):
            cur["w"] = w + nxt
            cur["end"] = raw_words[i + 1]["end"]
            i += 1
        elif w.lower() == "doom" and nxt.lower().startswith("scroll"):
            cur["w"] = "doomscrolling." if nxt.endswith(".") else "doomscrolling"
            cur["end"] = raw_words[i + 1]["end"]
            i += 1
        elif w.lower() == "timing" and nxt.lower().startswith("year"):
            cur["w"] = "time"
            merged.append(cur)
            merged.append({"w": "in", "t": round((cur["t"] + cur["end"]) * 0.5, 3), "end": cur["end"]})
            merged.append({"w": "years,", "t": raw_words[i + 1]["t"], "end": raw_words[i + 1]["end"]})
            i += 2
            continue
    # Fix small Whisper transcription spellings while preserving exact audio timing
    low = cur["w"].lower()
    if low == "wifi,":
        cur["w"] = "Wi-Fi,"
    elif low == "wifi":
        cur["w"] = "Wi-Fi"
    elif low == "cafe":
        cur["w"] = "café"
    elif low == "cash" and i + 1 < len(raw_words) and raw_words[i + 1]["w"].lower().startswith("app"):
        cur["w"] = "Cash"
    elif low == "app?" and merged and merged[-1]["w"] == "Cash":
        cur["w"] = "App."
    elif low == "app" and merged and merged[-1]["w"] == "Cash":
        cur["w"] = "App"
    elif low == "there" and merged and merged[-1]["w"].lower() == "pray":
        cur["w"] = "they're"
    elif low == "neighbor's" and merged and merged[-1]["w"].lower() == "your" and cur["t"] > 100:
        cur["w"] = "neighbors'"
    elif low == "shorts.":
        cur["w"] = "Shorts."
    elif low == "day" and i + 1 < len(raw_words) and raw_words[i + 1]["w"].lower().startswith("one"):
        cur["w"] = "Day"
    elif low == "one," and merged and merged[-1]["w"] == "Day":
        cur["w"] = "One,"
    elif low == "week" and i + 1 < len(raw_words) and raw_words[i + 1]["w"].lower().startswith("one"):
        cur["w"] = "Week"
    elif low == "one," and merged and merged[-1]["w"] == "Week":
        cur["w"] = "One,"
    elif low == "you" and merged and merged[-1]["w"].lower() == "text":
        cur["w"] = '"you'
    elif low == "home." and merged and merged[-1]["w"] == '"you':
        cur["w"] = 'home?"'
    merged.append(cur)
    i += 1

# Semantic highlight color for viral Shorts kinetic captions
RED_KEYS = {
    "no", "freeze", "service", "declined", "blank", "stuck", "red", "stranded",
    "vanished", "zero", "dead", "mad", "drops", "harder", "doomscrolling", "off", "forever",
    "not", "cant", "can't", "dont", "don't", "panic", "shocks", "shock",
}
GREEN_KEYS = {"green", "wi-fi", "wifi", "names", "long", "real", "life", "reconnect", "lonely"}
GOLD_KEYS = {
    "10", "50", "50,000", "40", "two", "one", "first", "day", "week", "year",
    "tiktok", "shorts", "youtube", "cash", "gps", "atm", "atms", "google", "dings",
    "notifications", "explode", "honest", "seconds", "airplane", "shampoo", "bucks",
    "envelope", "tracker", "mom's", "reviews", "only", "router", "antenna",
}

def word_tone(w: str) -> str:
    clean = re.sub(r"[^a-z0-9,'-]", "", w.lower()).strip("',")
    if clean in RED_KEYS:
        return "red"
    if clean in GREEN_KEYS:
        return "green"
    if clean in GOLD_KEYS or re.search(r"\d", clean):
        return "gold"
    return "white"

# Group into tight 2-4 word viral chunks breaking cleanly on punctuation & pauses!
chunks = []
buf = []
for idx, wd in enumerate(merged):
    buf.append(wd)
    nxt_gap = (merged[idx + 1]["t"] - wd["end"]) if idx + 1 < len(merged) else 99.0
    ends_punct = wd["w"].endswith((".", "!", "?", '?"', ",", "—"))
    max_words = 3
    if len(buf) >= max_words or (ends_punct and len(buf) >= 1) or nxt_gap > 0.34:
        chunks.append({
            "startSec": round(float(buf[0]["t"]), 3),
            "endSec": round(float(buf[-1]["end"]) + min(0.18, max(0.05, nxt_gap * 0.7)), 3),
            "words": [
                {
                    "w": x["w"],
                    "t": round(float(x["t"]), 3),
                    "end": round(float(x["end"]), 3),
                    "tone": word_tone(x["w"]),
                }
                for x in buf
            ],
        })
        buf = []
if buf:
    chunks.append({
        "startSec": round(float(buf[0]["t"]), 3),
        "endSec": round(float(buf[-1]["end"]) + 0.16, 3),
        "words": [
            {"w": x["w"], "t": round(float(x["t"]), 3), "end": round(float(x["end"]), 3), "tone": word_tone(x["w"])}
            for x in buf
        ],
    })

# Ensure non-overlapping caption windows
for k in range(len(chunks) - 1):
    if chunks[k]["endSec"] > chunks[k + 1]["startSec"]:
        chunks[k]["endSec"] = chunks[k + 1]["startSec"]

ts_out = [
    "export type CaptionTone = 'white' | 'gold' | 'red' | 'green';",
    "export interface ShortWordCue { w: string; t: number; end: number; tone: CaptionTone; }",
    "export interface ShortCaptionChunk { startSec: number; endSec: number; words: ShortWordCue[]; }",
    "",
    f"export const EP2_SHORT_DURATION_SEC = {T_END};",
    f"export const EP2_SHORT_FRAMES = {int(math.ceil(T_END * 30))};",
    "",
    "export const EP2_SHORT_CAPTIONS: ShortCaptionChunk[] = " + json.dumps(chunks, indent=2) + ";",
    "",
]
os.makedirs(os.path.dirname(OUT_CAPS_TS), exist_ok=True)
with open(OUT_CAPS_TS, "w", encoding="utf-8") as f:
    f.write("\n".join(ts_out))
print(f"Wrote {OUT_CAPS_TS} ({len(chunks)} kinetic caption chunks, {len(merged)} words)")

# Sanity-check any potential typos in transcript
print("Sample ending chunks:")
for ch in chunks[-8:]:
    print(f"  [{ch['startSec']:6.2f}-{ch['endSec']:6.2f}] " + " ".join(x["w"] for x in ch["words"]))

# 3. Build Master Cinema Shorts Mix (Voice + 4-Act Music + Real SFX Pack + Custom Foley!)
total_samples = int(math.ceil(T_END * SR))
mix = np.zeros(total_samples, dtype=np.float32)

# Clean voice upfront
v_peak = float(np.max(np.abs(voice))) + 1e-6
voice_norm = voice * (0.86 / v_peak)
mix[:min(total_samples, len(voice_norm))] += voice_norm[:total_samples]

# Load user's real SFX pack!
sfx_cache = {}
def get_sfx(name: str) -> np.ndarray:
    if name not in sfx_cache:
        p = os.path.join(SFX_DIR, f"{name}.wav")
        sfx_cache[name] = load_wav_mono(p, SR)
    return sfx_cache[name]

def place_sfx(name: str, t_sec: float, gain_db: float = -8.0, lead_sec: float = 0.0, max_dur: float | None = None):
    sig = get_sfx(name)
    if max_dur is not None:
        sig = sig[:int(max_dur * SR)]
        fade_len = min(int(0.08 * SR), len(sig) // 4)
        if fade_len > 1:
            sig = sig.copy()
            sig[-fade_len:] *= np.linspace(1.0, 0.0, fade_len, dtype=np.float32)
    start_t = t_sec - lead_sec
    s0 = int(start_t * SR)
    gain = 10.0 ** (gain_db / 20.0)
    # Normalize each SFX clip lightly before applying gain_db so levels are predictable
    pk = float(np.max(np.abs(sig))) + 1e-6
    sig_n = sig * (0.85 / pk) * gain
    src_offset = 0
    if s0 < 0:
        src_offset = -s0
        s0 = 0
    n = min(len(sig_n) - src_offset, total_samples - s0)
    if n > 0:
        mix[s0:s0 + n] += sig_n[src_offset:src_offset + n]

# Custom foley helpers
def add_tone(t_sec: float, dur: float, f0: float, f1: float, amp: float, wave_kind: str = "sine"):
    s0 = max(0, int(t_sec * SR))
    s1 = min(total_samples, s0 + int(dur * SR))
    if s1 <= s0:
        return
    tt = np.linspace(0, dur, s1 - s0, dtype=np.float32)
    freqs = np.linspace(f0, f1, s1 - s0, dtype=np.float32)
    phase = 2.0 * np.pi * np.cumsum(freqs) / SR
    if wave_kind == "square":
        sig = np.tanh(np.sin(phase) * 3.0)
    else:
        sig = np.sin(phase)
    env = np.exp(-tt * (4.0 / max(0.04, dur)))
    mix[s0:s0 + (s1 - s0)] += sig * env * amp

def add_knock(t_sec: float, amp: float = 0.24):
    s0 = max(0, int(t_sec * SR))
    dur = 0.09
    s1 = min(total_samples, s0 + int(dur * SR))
    if s1 <= s0:
        return
    tt = np.linspace(0, dur, s1 - s0, dtype=np.float32)
    rng = np.random.default_rng(int(t_sec * 1000))
    body = np.sin(2.0 * np.pi * 145.0 * tt) * np.exp(-tt * 52.0)
    click = rng.normal(0, 1, s1 - s0).astype(np.float32) * np.exp(-tt * 140.0) * 0.45
    mix[s0:s1] += (body + click) * amp

# 4-Act Dynamic Music Bed (keeps subtle sonic floor -22..-18 dB under voice, zero dead air!)
t_arr = np.arange(total_samples, dtype=np.float32) / SR
bed = np.zeros(total_samples, dtype=np.float32)

def add_pad(t0: float, t1: float, freqs: list[float], amp: float, pulse_hz: float = 0.0, fade_in: float = 1.2, fade_out: float = 1.2):
    s0 = max(0, int(t0 * SR))
    s1 = min(total_samples, int(t1 * SR))
    if s1 <= s0:
        return
    tt = t_arr[s0:s1] - t0
    sig = np.zeros(s1 - s0, dtype=np.float32)
    for f0 in freqs:
        sig += np.sin(2.0 * np.pi * f0 * tt) * 0.42
        sig += np.sin(2.0 * np.pi * f0 * 1.004 * tt) * 0.22
        sig += np.sin(2.0 * np.pi * f0 * 2.0 * tt) * 0.08
    if pulse_hz > 0:
        sig *= (0.72 + 0.28 * np.sin(2.0 * np.pi * pulse_hz * tt))
    env = np.ones(s1 - s0, dtype=np.float32)
    fi = min(int(fade_in * SR), (s1 - s0) // 3)
    fo = min(int(fade_out * SR), (s1 - s0) // 3)
    if fi > 1:
        env[:fi] = np.linspace(0, 1, fi)
    if fo > 1:
        env[-fo:] = np.linspace(1, 0, fo)
    bed[s0:s1] += sig * env * amp

# Act 0/1A (Hook + Blackout): moody minor indigo suspense pulse
add_pad(0.0, 25.4, [110.0, 130.81, 164.81, 220.0], 0.040, pulse_hz=1.8, fade_in=0.3)
# Act 1B (Street Chaos): tense darker pulse
add_pad(25.4, 46.2, [98.0, 116.54, 146.83, 196.0], 0.046, pulse_hz=2.5, fade_in=0.4)
# Act 2A/2B (Day One & Week One): lighter curious story groove
add_pad(46.2, 92.6, [130.81, 164.81, 196.0, 246.94], 0.036, pulse_hz=0.0, fade_in=0.6)
# Subtle playful pizzicato marimba ticks during Day 1 & Week 1!
rng_m = np.random.default_rng(42)
notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23]
for k in range(int((92.2 - 46.5) / 0.50)):
    nt = 46.5 + k * 0.50
    f0 = notes[k % len(notes)]
    s0 = int(nt * SR)
    dur = 0.22
    s1 = min(total_samples, s0 + int(dur * SR))
    if s1 > s0:
        tt = np.linspace(0, dur, s1 - s0, dtype=np.float32)
        pluck = (np.sin(2.0 * np.pi * f0 * tt) + 0.35 * np.sin(4.0 * np.pi * f0 * tt)) * np.exp(-tt * 16.0)
        bed[s0:s1] += pluck * 0.018

# Act 3 (1 Year Later): warm golden nostalgic major-9 swell
add_pad(92.6, 108.6, [146.83, 185.0, 220.0, 293.66, 329.63], 0.052, fade_in=0.8, fade_out=0.6)
# Weaponized quiet room before DING (108.6 - 112.14): soft tiny tone -> silence drop at 111.5..112.14!
add_pad(108.6, 111.55, [130.81, 196.0], 0.020, fade_in=0.4, fade_out=0.35)
# Cliffhanger swell after 50K notifications!
add_pad(113.1, T_END, [146.83, 220.0, 293.66, 369.99], 0.056, fade_in=0.6, fade_out=0.9)

mix += bed

# Subtle street panic crowd bed under Hour 1 chaos (very low, atmospheric!)
place_sfx("crowd_panic", 25.9, gain_db=-24.0, max_dur=19.5)

# === REAL PACK SFX CUES (following usage.md verbatim!) ===
# Hook
place_sfx("pop_soft_in", 1.15, gain_db=-12.0)         # grab phone
place_sfx("riser_burst", 8.28, gain_db=-11.0, lead_sec=2.31)  # peaks on "No service."
add_tone(8.28, 0.55, 620.0, 56.0, 0.28)              # Wi-Fi shatter sub-drop
place_sfx("camera_shutter", 2.42, gain_db=-12.0)     # freeze!
place_sfx("thunder", 10.02, gain_db=-18.0, max_dur=1.8)  # "not coming back" dread boom
# Airplane Mode & Router & Ceiling
place_sfx("click", 14.35, gain_db=-10.0)             # flip Airplane Mode ON
place_sfx("click", 15.25, gain_db=-10.0)             # flip Airplane Mode OFF
place_sfx("click", 16.55, gain_db=-10.0)             # unplug router
place_sfx("clock_tick", 17.25, gain_db=-14.0, max_dur=1.15) # count to 10
place_sfx("whoosh_quick", 18.25, gain_db=-12.0)      # hold phone to ceiling
place_sfx("loading_soft", 18.85, gain_db=-15.0)      # searching for bars
# Window -> Street Smash Cut
place_sfx("riser", 25.85, gain_db=-11.0, lead_sec=1.84)
place_sfx("transition", 25.85, gain_db=-10.0)
place_sfx("whoosh_air", 25.85, gain_db=-12.0)
# Street beats
place_sfx("pop_b", 27.60, gain_db=-13.0)             # delivery riders stranded
place_sfx("whoosh_short", 31.98, gain_db=-13.0)      # cut into café
place_sfx("click", 33.32, gain_db=-10.0)             # tap phone
# Declined x2!
add_tone(34.86, 0.24, 215.0, 175.0, 0.22, "square")
place_sfx("pop_c", 34.88, gain_db=-11.0)
place_sfx("click", 36.12, gain_db=-10.0)             # debit card tap
add_tone(36.78, 0.28, 195.0, 145.0, 0.24, "square")
# Cash only & ATMs blank
place_sfx("money", 42.35, gain_db=-11.0)             # CASH ONLY!
place_sfx("pop_soft", 42.45, gain_db=-12.0)
add_tone(44.55, 0.45, 520.0, 65.0, 0.22)             # ATM power-down blip!
# DAY ONE
place_sfx("transition", 46.30, gain_db=-9.0)
place_sfx("bell_pop", 49.20, gain_db=-12.0)          # No TikTok
place_sfx("pop_b", 50.56, gain_db=-12.0)             # No Shorts
place_sfx("pop_soft_in", 52.85, gain_db=-12.0)       # Shampoo cutaway
place_sfx("drip", 54.85, gain_db=-9.0)               # Leaking sink!
place_sfx("drip", 55.45, gain_db=-11.0)
place_sfx("pop_c", 56.10, gain_db=-12.0)             # No YouTube X
place_sfx("whoosh_quick", 57.88, gain_db=-13.0)      # grumpy neighbor
# $50 / Bus / Tracker
place_sfx("money", 60.85, gain_db=-11.0)             # 50 bucks!
place_sfx("whoosh_air", 62.84, gain_db=-12.0)        # cut onto bus
place_sfx("loading_anim", 65.40, gain_db=-16.0, max_dur=1.9)  # no tracker app
# WEEK ONE
place_sfx("transition", 67.92, gain_db=-9.0)
place_sfx("pop_soft", 71.22, gain_db=-12.0)          # mom's phone number
place_sfx("pop_b", 73.50, gain_db=-12.0)             # you home?
# Knock, knock, knock!
add_knock(76.02, 0.26)
add_knock(76.26, 0.26)
add_knock(76.50, 0.26)
# Shopping & Local Shop
place_sfx("whoosh_short", 78.48, gain_db=-12.0)
place_sfx("pop_c", 79.34, gain_db=-12.0)             # zero online reviews
# Living room 40-min argument
place_sfx("whoosh_air", 85.40, gain_db=-12.0)
place_sfx("clock_tick", 89.20, gain_db=-14.0, max_dur=2.4)  # 40 minutes!
# ONE YEAR LATER
place_sfx("riser", 92.90, gain_db=-12.0, lead_sec=1.84)
place_sfx("transition", 92.90, gain_db=-10.0)
place_sfx("bell_pop", 105.26, gain_db=-14.0)         # emotional beat
# Quiet Tuesday -> DING! -> 50,000 NOTIFICATIONS!
place_sfx("transition", 108.78, gain_db=-13.0)
place_sfx("riser_fear", 112.14, gain_db=-16.0, lead_sec=3.0)  # subtle tension right before DING!
# Crystal phone DING!
add_tone(112.14, 0.85, 1318.5, 1318.5, 0.30)
add_tone(112.22, 0.72, 1760.0, 1760.0, 0.24)
# Green Wi-Fi bar flicker
place_sfx("bell_pop", 114.24, gain_db=-11.0)
# 50,000 notifications rapid flurry!
for k in range(18):
    t_n = 116.12 + k * 0.125
    add_tone(t_n, 0.16, 940.0 + (k % 6) * 190.0, 940.0 + (k % 6) * 190.0, 0.11)
    if k % 3 == 0:
        place_sfx("pop_soft", t_n, gain_db=-15.0)
# Final Be Honest pop!
place_sfx("camera_shutter", 119.82, gain_db=-12.0)
place_sfx("pop_b", 122.78, gain_db=-14.0)

# Gentle end fade on last 0.25s so zero click
fade_end = int(0.25 * SR)
mix[-fade_end:] *= np.linspace(1.0, 0.0, fade_end, dtype=np.float32)

# Soft safety limiter before FFmpeg loudnorm
mix = np.tanh(mix * 1.05) * 0.92
pcm16 = (np.clip(mix, -1.0, 1.0) * 32767.0).astype(np.int16)
with wave.open(RAW_MIX_WAV, "wb") as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm16.tobytes())

# Broadcast -14.0 LUFS loudnorm via FFmpeg!
res = subprocess.run(
    [
        "ffmpeg", "-y", "-i", RAW_MIX_WAV,
        "-af", "loudnorm=I=-14.0:TP=-1.0:LRA=7.0:print_format=summary",
        "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", OUT_MIX_WAV,
    ],
    capture_output=True, text=True, check=True,
)
if os.path.exists(RAW_MIX_WAV):
    os.remove(RAW_MIX_WAV)
print("=== MASTER MIX (-14.0 LUFS) ===")
for line in res.stderr.splitlines():
    if any(k in line for k in ("Input Integrated", "Output Integrated", "Output True Peak", "Output LRA")):
        print(" ", line.strip())
print(f"Wrote {OUT_MIX_WAV} ({T_END:.2f}s @ {SR}Hz)")
