import json
import subprocess
import wave
import numpy as np
from faster_whisper import WhisperModel

AUDIO = r"c:\Users\Alphonsus\Documents\roblox-animation\whatif-studio\projects\ep2-no-internet\short-audio.mp3"
WAV16 = r"c:\Users\Alphonsus\Documents\roblox-animation\whatif-studio\projects\ep2-no-internet\short-audio-16k.wav"
OUT = r"c:\Users\Alphonsus\Documents\roblox-animation\whatif-studio\projects\ep2-no-internet\short-words.json"

subprocess.run(
    ["ffmpeg", "-y", "-i", AUDIO, "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", WAV16],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

with wave.open(WAV16, "rb") as wf:
    raw = wf.readframes(wf.getnframes())
    audio_np = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0

duration = len(audio_np) / 16000.0
model = WhisperModel("base", device="cpu", compute_type="int8")
segments, info = model.transcribe(audio_np, word_timestamps=True, vad_filter=False, language="en")
words = []
segs = []
for s in segments:
    segs.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip()})
    if s.words:
        for w in s.words:
            words.append({"w": w.word.strip(), "t": round(w.start, 3), "end": round(w.end, 3)})

out = {"duration": round(duration, 3), "language": info.language, "segments": segs, "words": words}
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)

print(f"DONE duration={duration:.2f}s words={len(words)} segs={len(segs)}")
for sg in segs:
    print(f"[{sg['start']:6.2f} - {sg['end']:6.2f}] {sg['text']}")
