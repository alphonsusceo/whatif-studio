---
name: cinematic-3d-story-director
description: Production pipeline for high-retention, Pixar-meets-YouTube 3D animated story videos (3 to 12+ minutes) in the Ink-Outlined Vinyl Toy PBR style. Enforces measured studio laws: 2.03:1 Univisium framing, 2.1s median cut rhythm, 0.8-1.2s anti-stillness acting ceiling, 10-state 2D-on-3D facial decals, selective figure-only ink outlines, storybook pastel exposure/saturation, diegetic dark-mode smartphone UIs, motivated practical lighting, -14 LUFS sound/foley engineering, and an automated FFmpeg/Python QA scorecard gate. Use whenever writing scripts, designing rigs/sets, directing cameras/acting, building 2D/3D UI inserts, mixing audio, or auditing rendered 3D story videos.
---

# Cinematic 3D Story Director — Production Pipeline

A complete, telemetry-backed production system for creating binge-worthy, high-retention 3D animated story videos (long-form 5–12 min or short-form 60–90 s) in the **Ink-Outlined Vinyl Toy PBR** aesthetic.

Every rule in this skill is derived from quantitative forensic measurement and 248-shot frame-by-frame dissection of viral YouTube 3D storytelling cinema — zero guesswork, zero vague art advice.

---

## Non-Negotiable Quantitative Studio Targets

Every finished render MUST be audited with `scripts/cinema_qa_audit.py` against these hard targets:

| Metric | Target Band | Why It Matters |
|---|---|---|
| **Active Aspect Ratio** | **`2.03:1` Univisium** (`~6.2%` top & bottom bars inside 16:9) | Instant cinema prestige without cramping vertical headroom |
| **Shot Pacing Rhythm** | **Median `1.8 – 2.5 s`**, **`≥ 80%` of shots `≤ 3.5 s`** | Kills static boredom; reserves `5–10 s` holds ONLY for earned multi-beat emotional takes |
| **Max Character Stillness** | **`≤ 1.2 s`** (unless deliberate 1.5s deadpan freeze) | Characters NEVER stand rigidly like mannequins while cameras drift |
| **Exposure (`YAVG` 0–255)** | **Mean `115 – 140`** (`< 5%` frames `< 60` or `> 170`) | Creamy filmic mid-tones; zero blown-out white glare, zero crushed blacks |
| **Saturation (`SATAVG`)** | **Mean `12.5 – 17.5`** | Restrained storybook pastel palette so the hero pops magnetically |
| **Audio Loudness** | **`-14.0 ± 1.0 LUFS`**, **LRA `3.5 – 5.5 LU`** | Broadcast-grade YouTube loudness with crisp upfront narration |
| **Unintentional Dead Air** | **Zero silences `> 0.35 s`** outside intentional dramatic drops | Continuous sonic floor (room tone / ambience / music / foley) |

---

## The 7-Stage Production Pipeline

Stop at every gate marked **✋** to confirm creative direction with the creator before burning render time.

### Stage 1 — Hook & Retention Script Architecture ✋
Read `references/01-story-retention-architecture.md`.
- Open **in media res** at `0:00` in second-person (`"You..."`) or visceral immediate action — zero logos, zero preamble.
- Deliver **Rule-of-Two** proof of the premise within 25 seconds (first payoff by `0:08`).
- Plant a **non-linear flash-forward open loop** (`0:28–0:48`) showing emotional stakes before snapping back to `TODAY`.
- Engineer a **Comedy Vaccine** inside dark/emotional acts and beat the 5–7 minute retention trough with rule-hack tests, a Victim→Agent pivot, and instant micro-payoffs.
- End with an **unglamorous behavioral epilogue** + a razor-sharp **second-person comment hook** (zero subscribe-begging).

### Stage 2 — Character Rig, Selective Outlines & World Design ✋
Read `references/03-vinyl-toy-pbr-visual-spec.md`.
- Build characters with **`1 : 2.3–2.5` head-to-body ratio**, thin cylindrical dowel necks, zero permanent noses/ears, and satin-matte clay/vinyl PBR (`roughness 0.55–0.78`).
- **Selective Outline Law:** Apply crisp dark-charcoal ink outlines (`#1A1822`, `~1.5–2.5 px`) to **characters and interactive hero props ONLY**. Omit heavy dark outlines on architectural walls, skies, and distant backdrops so figures pop effortlessly.
- **Diorama Clutter Law:** Zero bare walls. Every room layers two-tone wainscoting, chair rails, framed art/signs, draped fairy lights, checkered floors, and story-specific props.
- Give the protagonist a **high-contrast iconic color anchor** (e.g., matte warm-white head + saturated coral/blue hoodie) against muted pastel environments.

### Stage 3 — Anti-Stillness Acting & Multi-Beat Choreography
Read `references/02-anti-stillness-acting-bible.md`.
- **Never 1 shot = 1 frozen pose.** Pack **2 to 5 acting sub-beats** inside every `2.5–5.5 s` shot.
- Always activate the **3 Invisible Micro-Life Layers**: torso breathing (`0.3–0.5 Hz`), automatic blinks + gaze darts (`0.6–1.5 s`), and handheld prop micro-sway.
- Use **full human posture transitions**: sitting on bed → jolting up to standing → rotating/panicking 180° → flopping prone kicking feet → rolling supine → slumping face-down on desk → leaning forearms on counter → reaching/placing/flipping props.
- Equip the 2D-on-3D facial rig with all **10 expressive states** (`deadpan`, `excuse_smug`, `startled`, `panic_wavy` `~`, `strain` `> <`, `joy_laugh` `^ ^` + teeth/tongue, `hurt_vulnerable`, `glare`, `tease_smirk`, conditional prop FX) + dynamic **cyan temple sweatdrop**, **pink blush ovals**, and **1-frame directional smear/motion blur** on fast head whips.
- Choreograph **Silent-Listener Acting** on non-speaking characters in every two-shot.

### Stage 4 — Camera Grammar, Optical Bokeh & Living Worlds
Read `references/04-camera-bokeh-grammar.md`.
- Maintain **85%+ continuous slow push-in (`2–5%` scale creep)**; reserve static locks for dry comedic wide punchlines or locked jump-cut montages.
- Enforce **strict 180° screen-direction lock** in every dialogue so rapid `1.0–2.0 s` shot/reverse-shots read effortlessly.
- Use **Spatial-Lock Match-Cuts** (identical camera coordinates across time jumps) so viewers instantly spot what changed.
- Layer **dirty foregrounds** (blurred heads, lamps, cups, doorways) and **Dual-Read Split Framing** (sharp foreground phone/thumb + reacting face in bokeh behind).
- Scale DoF cleanly across 3 tiers (`WS` deep → `OTS` f/2.8 → `CU/Insert` f/1.8) and deploy **narrative rack-focus pulls** (`blur → sharp` resolve, `BG → FG` hero prop).
- Populate every public set with **3–6 independent background NPCs** (pedestrian crossings, micro-gags) + environmental physics (rain, steam plumes, receding water, dust motes).

### Stage 5 — Lighting, Color Grading & Diegetic UI/VFX
Read `references/05-lighting-color-grading.md` and `references/06-diegetic-ui-vfx-toolkit.md`.
- Light with soft 45° area key + consistent luminous silhouette rim + **tinted pastel bounce fill** (zero pure-black crushed shadows).
- Use **Motivated Practicals** to tell time/state without text (turning off 2 of 3 store ceiling panels for late shift, real colored router LED bounce, cool midnight phone uplight on face).
- Color-code moods and timelines (cool twilight exterior vs. warm golden interior; desaturated slate flash-forward; warm sepia flashbacks; golden-hour daydream smash-cut; Rembrandt split-lighting guilt).
- Build **Diegetic Dark-Mode Smartphone UIs (`#16161E`)** with **strict chronological clocks**, live illuminated QWERTY typing + deleted drafts, POV hand-sleeve flips, torn-paper day cards, RPG Red-X disaster strips, and 2D vector explainer diagrams over snap-defocused 3D plates.

### Stage 6 — Sound Design, Foley, Music & Weaponized Silence
Read `references/07-audio-foley-music-engineering.md`.
- Mix to **`-14.0 LUFS` / `4.0 LU` LRA**, ducking music `-12 to -18 dB` under voice.
- Establish a **Signature Audio Leitmotif** (e.g., crystalline chime / glitch sting) that fires on every premise trigger — and whose deliberate **absence** signals failure or resolution.
- Shift music across distinct emotional moods (mischievous pizzicato/marimba → tender electric piano → organic fingerpicked acoustic guitar for human vulnerability → stripped anxiety drone → ethereal pad swell).
- Sync **frame-accurate tactile foley** to every physical/UI beat and deploy **Weaponized Silence Drops (`0.3–1.8 s`)** right before punchlines, glares, and confessions.

### Stage 7 — Render & Automated QA Scorecard Gate ✋
1. Render the video cleanly (100% caption-free unless explicitly requested).
2. Run the automated telemetry audit:
   ```bash
   python scripts/cinema_qa_audit.py <path/to/render.mp4>
   ```
3. Visually inspect the rendered video (in isolated chunks if `> 10 MB`) against the **6-Point Anti-Mannequin Checklist**:
   - Zero static character holds `> 1.5 s` without multi-beat acting?
   - Zero camera clipping through props/heads/poles?
   - Zero blown-out practical light glare on faces?
   - Readable signs/UI with zero NPC occlusion?
   - Background life active in every wide/medium shot?
   - Exact `2.03:1` framing & `-14 LUFS` audio polish?
4. Fix every defect scoring `< 85/100` before shipping.

---

## Reference Manual Index

| File | Load When |
|---|---|
| `references/01-story-retention-architecture.md` | Writing scripts, hooks, act turns, pacing curves, endings |
| `references/02-anti-stillness-acting-bible.md` | Designing character rigs, posture transitions, facial decals, smear frames |
| `references/03-vinyl-toy-pbr-visual-spec.md` | Building 3D materials, selective ink outlines, color palettes, set clutter |
| `references/04-camera-bokeh-grammar.md` | Directing camera paths, match-cuts, split framing, DoF bokeh, rack-focus |
| `references/05-lighting-color-grading.md` | Setting up lights, practicals, shadows, flashback/daydream color grades |
| `references/06-diegetic-ui-vfx-toolkit.md` | Authoring smartphone OS screens, live typing, HUD trackers, 2D explainers, VFX |
| `references/07-audio-foley-music-engineering.md` | Designing SFX leitmotifs, foley sync, music mood arcs, silence drops, LUFS mix |
| `scripts/cinema_qa_audit.py` | Auditing any rendered MP4 for an objective 0–100 Studio Scorecard |
