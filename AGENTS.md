# What-If Studio — Remote Agent Handoff & Production Charter

Welcome! This repository (`alphonsusceo/whatif-studio`) is **100% self-contained** for remote work on `antigravity.google.com` (including from mobile).

## 1. Installed Studio Skill (READ THIS FIRST!)
This repo includes the full **`cinematic-3d-story-director`** production skill inside `.agents/skills/cinematic-3d-story-director/`:
- **Master Pipeline:** `.agents/skills/cinematic-3d-story-director/SKILL.md`
- **7 Craft Reference Manuals:** `.agents/skills/cinematic-3d-story-director/references/01-*.md` through `07-*.md`
- **Automated FFmpeg/Python QA Scorecard:** `.agents/skills/cinematic-3d-story-director/scripts/cinema_qa_audit.py`
- **Full 248-Shot Reference Dissection & Blueprint:** `docs/reference6-master-dissection-blueprint.md` and `docs/dissection-logs/Q1–Q4.md`

Always follow the skill's non-negotiable studio targets:
- **`2.03:1` Univisium framing** (`6.2%` top/bottom letterbox bars inside 16:9)
- **Median shot length `1.8 – 2.5 s`** (`≥ 80%` of shots `≤ 3.5 s`)
- **`≤ 1.2 s` max character stillness** (never a frozen standing mannequin while the camera drifts — use real human posture transitions & multi-beat acting!)
- **100% CAPTION-FREE** — NEVER burn spoken-word captions/subtitles onto the video screen (diegetic smartphone UIs, chapter pills, and visual cutaway inserts are encouraged; subtitles are forbidden!).
- **Exposure & Saturation:** `YAVG 115–140`, `SATAVG 12.5–17.5` (storybook pastel, zero blown-out `#FFFFFF` phone glare, zero crushed blacks).
- **Audio:** `-14.0 ± 1.0 LUFS` (already normalized in `public/ep2-no-internet-mix.wav`).

---

## 2. Current Project Status — Episode 2
**Title:** *"What If the Internet Permanently Shut Down Tomorrow?"* (`479.96 s` / `8:00`, 16:9 `1280×720` @ 30 fps)
- **Script & Word Timestamps:** `projects/ep2-no-internet/script.txt` & `projects/ep2-no-internet/words.json`
- **Master Audio (`-14.6 LUFS`):** `public/ep2-no-internet-mix.wav`
- **Core Engine Files:**
  - `src/engine/heroFaceRig.ts` — 2048×1024 10-state expressive face rig (`panic_wavy`, `strain`, `joy_laugh`, `hurt_vulnerable`, `shocked`, `smug`, `worried`, `thinking`, `glare`, `relieved`, animated cyan sweatdrop, dynamic rosy blushes)
  - `src/engine/heroCharacter.ts` — Anti-stillness posture engine (`sit_bed_scroll`, `sit_bed_shock`, `jolt_stand`, `panic_spin_scan`, `reach_ceiling`, `tap_phone_pay`, `pat_pockets`, `lean_listen`, `slump_defeated`, `determined_chin_up`, `walk`, `shrug`, `cash_envelope`, `waving_taxi`, `reading_book`, `panic_burst`)
  - `src/scenes/Ep2NoInternetAct.tsx` — Main Remotion + Three.js scene renderer, lighting moods, animated `focusDist` rack-focus, `2.03:1` letterbox, diegetic phone UIs (`no_service`, `airplane_mode`, `call_failed`), interactive cutaways (`shampoo_label`, `venmo_vs_cash`, `no_bus_tracker`, `calendar_birthday`)
  - `src/projects/ep2-no-internet/ep2DirectorTimeline.ts` — Full 8-minute director timeline across all 7 3D sets (`src/worlds/ep2/setA`–`setG`)

### Act-by-Act Status
1. **Act 1 (`0:00 – 1:41.74` / `Ep2Act1`):** Upgraded to **v4** with full anti-stillness posture choreography (sitting on bed → shock tap → jolt stand → panic spin-scan → ceiling reach → cafe tap/pat pockets → 5-beat radio ending), fixed lighting/pole/ATM/orb bugs, and `-14.6 LUFS` audio. Rendered via `.github/workflows/render-ep2-act1-fast.yml` (Run `50290906565`).
2. **Act 2A (`1:41.74 – 3:48.40` / `Ep2Act2A`):** Upgraded with interactive cutaways, living bus passengers, chatting commuters, and bonking pigeon gag. Next step: audit & apply the new Act 1 v4 anti-stillness postures (`panic_wavy`, `slump_defeated`, etc.) if needed.
3. **Act 2B (`3:48.40 – 6:03.18` / `Ep2Act2B`):** Needs the `cinematic-3d-story-director` snappy pacing + anti-stillness + interactive upgrade + fast 4-way workflow.
4. **Act 3 & 4 (`6:03.18 – 8:00.00` / `Ep2Act34`):** Needs the `cinematic-3d-story-director` snappy pacing + anti-stillness + interactive upgrade + fast 4-way workflow.

---

## 3. Cloud Rendering & Verification Commands
Always run `npm run typecheck` (`tsc --noEmit`) before pushing.
- **Fast 4-Way Parallel Cloud Renders (GitHub Actions, ~15–18 min with audio):**
  - Act 1: `gh workflow run render-ep2-act1-fast.yml --repo alphonsusceo/whatif-studio`
  - Act 2A: `gh workflow run render-ep2-act2a-fast.yml --repo alphonsusceo/whatif-studio`
  - Create matching 4-way fast workflows for `Ep2Act2B` and `Ep2Act34` when ready!
- **Automated Quantitative QA Gate:**
  ```bash
  python .agents/skills/cinematic-3d-story-director/scripts/cinema_qa_audit.py <video.mp4>
  ```
- **Media Budget Safety Rule (24 MB inline limit):** Never load multiple large MP4s (`> 10 MB`) into the same conversation turn. Always transcode a compact `< 5 MB` watch copy (`scale=854:-2 -crf 25`) and inspect it via an isolated subagent so the main conversation stays lean.
