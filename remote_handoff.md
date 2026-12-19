# Remote Handoff — Episode 2 Act 1 (v5 Upgrade & Local Render)

**Repository:** `alphonsusceo/whatif-studio`  
**Branch:** `main`  
**Date:** 2026-12-19  
**Episode:** Episode 2 — *"What If the Internet Permanently Shut Down Tomorrow?"* (`Ep2Act1`, `0:00 – 1:42.20`)

---

## 1. Starting Point & Act 1 v4 Audit (`Run 50290906565`)

We downloaded the latest GitHub Actions build (`Ep2Act1-v2-cinema.mp4`, Run `50290906565`, `101.74 s`, `24 MB`), ran `cinema_qa_audit.py`, and split it into two `< 5 MB` compact halves (`Ep2Act1-part1.mp4` and `Ep2Act1-part2.mp4`) for a full shot-by-shot visual inspection.

- **v4 Automated Scorecard:** `96/100` — Pacing `26/30` (median `2.63 s`, `≤ 3.5 s`: `78.9%`), Look `25/25` (`YAVG 105.6`, dark `9.8%`, `SATAVG 16.6`), Framing `15/15` (`2.05:1`), Audio `30/30` (`-15.0 LUFS`).
- **Key Visual & Sync Defects Identified in v4:**
  - **Critical:** Camera clipped through the red-hoodie NPC's head at the ATM into 3 seconds of dark void (`1:19.87–1:23.77`); audio/video cut off mid-word at `1:41.74` (*"Then, humans adap—"*); three close-ups cropped off the hero's eyes/forehead (`0:03`, `0:42`, `1:08`); `reach_ceiling` (`0:32–0:38`) hid the raised phone above frame while the left hand sat near his chin; street tracking camera clipped into NPC heads (`0:48–0:50`); ATM queue NPCs clipped inside the blue mailbox (`1:14.87–1:19.77`).
  - **Major:** Continuous sine-wave hip bouncing and rapid arm vibration across bedroom poses; router LED stayed blinking red continuously during the unplug/replug narration (`0:28–0:32`); `pocketPhoneGroup` clipped into the hero's hoodie chest (`1:05.87`, `1:36.87`); ATM already displayed `ATM OFFLINE` 5 seconds before narration; *"Overhead, flights halt. Live news turns to static."* had no plane or TV static visual; café pickup counter clipped exterior glass mullions; blown-out phone hotspot on hoodie and daylight cyan chin glow; radio dial bloom washed out `EMERGENCY RADIO`; stiff/bowling-pin street and bank crowds.

---

## 2. Decisions & Approved Scope

All QA fixes, three specific creator requests, and five creative director upgrades were reviewed and approved before implementation:

1. **Realistic Wi-Fi Router Power Cycle:** Router LED must power completely OFF during the unplug beat, then flicker on reboot before returning to the blinking red error state.
2. **Grounded, Film-Directed Acting:** Eliminate all cartoonish bouncing and rapid vibration inside the room; keep feet planted with eased, shot-local human acting and a subtle cinema walk stride.
3. **Parked Delivery Bicycle:** Place a stylized Vinyl-Toy PBR delivery bicycle cleanly **beside** the stranded delivery rider on the curb (angled on its kickstand, zero clipping into his body, legs, or backpack).
4. **All 5 Creative Upgrades Approved:**
   - Snappier hard cuts & motivated transitions (bedroom → street smash cut; 2-beat café POS + debit card tap).
   - Live animated ATM shutdown (`CITY BANK ATM / CONNECTING...` → power-drop beat → `ATM OFFLINE / NO NETWORK`).
   - Lively downtown crowd (4 walking pedestrians, grounded frustrated ATM queue gestures) + blinking amber hazard lights & subtle idle on 3 gridlocked cars.
   - 2-shot visual payoff for *"Overhead, flights halt. Live news turns to static."* (distant commercial airplane + contrail → hard cut to City Bank window TV snapping into CRT static snow).
   - Floating dust motes in the warm amber radio beam + pacing/exposure calibration toward `100/100`.

---

## 3. Code Changes Implemented

| File | Key Changes |
|---|---|
| `src/engine/heroCharacter.ts` | Added `localT` parameter to `applyHeroPose` and new `unplug_router` pose; replaced looping vertical hip-bounces (`Math.abs(Math.sin(...))`) and rapid vibrations with grounded, eased, shot-local acting across `sit_bed_scroll`, `sit_bed_shock`, `jolt_stand`, `panic_spin_scan`, `phone_glow`, `pat_pockets`, `lean_listen`, `slump_defeated`, `determined_chin_up`; toned down `walk` stride bob (`0.045` → `0.014`); fixed `reach_ceiling` arm angle (`-2.06 rad`) so the raised phone stays cleanly in frame with left arm at side. |
| `src/worlds/ep2/setABedroom.ts` | Implemented 3-beat router LED cycle (`30.35–31.35 s` completely OFF, `31.35–31.78 s` amber boot flicker, then blinking red); fixed `AM 1040 / EMERGENCY RADIO` bloom using `emissiveMap` (`0.42`) and offset `radioGlow`; added 18 gently drifting dust motes near the radio; lifted `dark_coldopen` lamp fill (`0.55` → `0.78`). |
| `src/worlds/ep2/setBCityStreet.ts` | Built a parked Vinyl-Toy PBR delivery bicycle at `(-4.48, 0.18, -2.22)` cleanly beside the delivery rider (`-5.3, -2.55`); centered café pickup counter between window mullions; added animated debit card tap + double red `DECLINED` flash; added live online→drop→offline ATM screen transition at `79.95 s`; added City Bank window Live News TV snapping to CRT static snow at `85.45 s`; added distant sky airplane + contrail; added blinking amber hazard lights + engine idle on 3 cars; moved blue mailbox to `(3.75, 0.18, -2.35)` clear of the ATM queue; offset queue person #1 (`x = 0.42`) so the ATM is unobstructed; added 2 more walking pedestrians (4 total) and grounded all NPC animations. |
| `src/scenes/Ep2NoInternetAct.tsx` | Passed shot-local cue time `Math.max(0, t - cue.t)` to `applyHeroPose`; dynamically hid `pocketPhoneGroup` when holding phone or in poses where it clipped the hoodie; lowered night `phoneLight` intensity (`0.18` → `0.11`) and disabled it in daylight (`0`); calibrated `dark_coldopen` fill (`hemi 0.60`, `key 0.78`, `exposure 0.96`). |
| `src/projects/ep2-no-internet/ep2DirectorTimeline.ts` | Extended `act1End` / `act2aStart` from `101.74` → `102.20` (verified via audio waveform: `"adapt."` finishes at `101.85 s`, clean silence gap `101.90–102.30 s`); fixed eye-level framing/headroom on all close-ups (`0:03`, `0:19–0:25`, `0:42`, `1:06–1:10`, `1:31–1:42`); cleared bedroom OTS head block, street tracking NPC collisions (`z = -1.15`), ATM macro head clip (`z = -4.68`), and radio top-left corner intrusion; framed delivery rider + parked bike; split lingering beats and added the 2-shot airplane → news static TV sequence. |
| `.github/workflows/render-ep2-act1-fast.yml` | Updated 4-way parallel chunk frame ranges to `0-3065` (`3,066` frames) and FFmpeg audio trim `-t 102.20`. |

---

## 4. Verification & Local VM Render Results

- **TypeScript Check:** `npm run typecheck` (`tsc --noEmit`) passed with **0 errors**.
- **Local VM Render:** Rendered all `3,066` frames in 15 resumable chunks (`out/ep2-act1-v5/chunks/chunk-01.mp4` – `chunk-15.mp4`), stitched with `public/ep2-no-internet-mix.wav` (`-t 102.20`), producing:
  - `out/ep2-act1-v5/Ep2Act1-v5-cinema.mp4` (`24 MB`, `102.20 s`, `1280×720 @ 30 fps`, H.264 + AAC).
- **Automated QA Scorecard (`cinema_qa_audit.py`):**
  - **SCORE:** **`100/100 [STUDIO READY]`** *(up from `96/100`)*
  - **Pacing (`30/30`):** `52` cuts (`30.5/min`), median **`2.1 s`** *(down from `2.63 s`)*, `≤ 3.5 s`: **`93.6%`** *(up from `78.9%`)*
  - **Look (`25/25`):** `YAVG 111.4` *(up from `105.6`)*, blown `0.0%`, dark `6.9%` *(down from `9.8%`)*, `SATAVG 16.0`
  - **Framing (`15/15`):** `1280×720` → active `1280×624` (`2.05:1`)
  - **Audio (`30/30`):** `-15.0 LUFS`, `LRA 2.6 LU`, silences `> 0.35 s`: `0`

---

## 5. Next Steps

1. **Optional Visual QA Pass on Act 1 v5:** Split `out/ep2-act1-v5/Ep2Act1-v5-cinema.mp4` into two `< 5 MB` halves (`scale=854:-2 -crf 25`) to visually verify all v5 fixes end-to-end.
2. **Git Push & Cloud Renders:** If pushing from a remote conversation without `alphonsusceo/whatif-studio` attached to a project, attach the repo to a project (or push from a local checkout) so `git push origin main` and `gh workflow run` have write access.
3. **Continue Episode 2 Production:** Apply the same v5 grounded-acting & camera-framing standards to **Act 2A** (`Ep2Act2A`), then upgrade **Act 2B** (`Ep2Act2B`) and **Act 3 & 4** (`Ep2Act3And4`) with matching 4-way fast GitHub Actions workflows.
