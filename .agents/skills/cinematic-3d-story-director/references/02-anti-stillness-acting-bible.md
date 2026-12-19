# 02 — Anti-Stillness & Character Acting Bible

The #1 killer of code-rendered 3D animations is **"Mannequin Syndrome"** — a character standing rigidly in one pose holding a prop for 4–8 seconds while the camera slowly orbits or zooms.

---

## 1. The Maximum Stillness Law (`≤ 1.2 s`)
- **Hard Rule:** No character may hold a completely unchanged posture and expression for more than **`0.8 – 1.2 seconds`**.
- **Only Valid Exception:** *Weaponized Stillness* (`1.5 – 2.0 s`) during a deliberate deadpan punchline, stunned shock freeze, or silent angry glare — and even then, **subtle breathing + blinking + camera push-in remain active**.

## 2. The 3 Invisible Micro-Life Layers (Always On)
1. **Breathing & Weight Shift:** Continuous subtle chest rise/fall (`0.35 Hz`) and gentle head micro-bob.
2. **Living Eyes & Brows:** Natural blinks every `2.5–4.5 s` plus purposeful eye-darts (`lookX / lookY`) and brow-weight shifts every `0.6–1.5 s`.
3. **Prop Micro-Sway:** Even in tight POV inserts of held phones/books/cups, the hands exhibit gentle organic breathing sway.

## 3. Intra-Shot Multi-Beat Acting (Never 1 Shot = 1 Pose)
Every `2.5 – 5.5 s` shot MUST pack **2 to 5 distinct physical or emotional transitions** triggered directly on narration verbs/clauses:
- **Example A (1.5 s mid-sentence flip):** Wide-eyed faux-innocence (*"The Wi-Fi's..."*) → smug half-lidded smirk (*"...down."*).
- **Example B (3.4 s escalation):** Polite recoil (*"Sorry"*) → sly excuse smirk (*"I already ate"*) → eyes snap wide + gaze drops straight down to inflating belly (`o` mouth).
- **Example C (5.0 s human panic arc — anti-mannequin template):**
  1. Seated relaxed on bed scrolling phone (`half-lidded calm`),
  2. Feed freezes → eyes widen → rapid thumb-taps + frown,
  3. **Jolts straight up to standing**, wavy `~` mouth + cyan sweatdrop,
  4. **Pivots/rotates 180° scanning the room** raising phone high to catch a bar!

## 4. Full Human Posture Vocabulary
Never default to `"standing straight facing forward"`. Actively transition across postures:
- `sit_bed_scroll` — Seated on edge of bed, knees bent, hunched slightly over phone.
- `jolt_stand` — Rapid knee/hip extension springing up from sitting into alarm.
- `panic_spin_scan` — Pivoting torso & head left/right/180° scanning room while raising phone or flailing hands.
- `flop_bed_prone` / `supine_phone_up` — Locked-camera jump-cut waiting montage (prone kicking feet → supine holding phone overhead → sitting sideways rubbing forehead → phone pressed flat against forehead).
- `slump_desk` — Exhausted lean forward onto desk/forearms, lifting head slowly.
- `lean_counter` — Grounded forearms resting forward on counter/table.
- `walk_and_act` — Characters travel across real ground (`x, z`) with synced footfalls while gesturing, checking phones, or carrying props.

## 5. Silent-Listener Acting & Smear Frames
- **Silent Listeners Never Freeze:** In two-shots, the character *listening* performs a 3–4 beat silent arc (e.g., startled sweatdrop → serious scrutiny → sweatdrop vanishes → brows flatten → looks down at clipboard).
- **1-Frame Directional Smear / Motion Blur:** On rapid head-whips (`90°` turn in `~4 frames`), sudden double-arm shrugs, or frantic gesture bursts, apply brief horizontal motion blur so low-rig spheres feel snappy and weighty.
- **Wide-Mitten → Close-Up Articulated Finger Swap:** Use ultra-clean rounded mittens in wide/medium shots; swap to sculpted thumbs & individual rounded fingers in macro tactile close-ups (hand over heart, gripping marker, squeezing armrest).

## 6. The 10-State 2D-on-3D Facial Decal System
Map crisp 2D vector features onto a smooth matte 3D sphere head (`1024×512` CanvasTexture):

| State | Eyes | Eyebrows | Mouth | 2D Overlay FX |
|---|---|---|---|---|
| `deadpan` | Vertical charcoal ovals `#221E24` + white catchlight | Flat neutral pills `#4B434F` | Tiny flat dash | — |
| `smug` | **50% flat horizontal top half-lid cut** | **Asymmetric:** left arched high, right flat-low | Curved smirk | — |
| `startled` | Tall wide ovals (`1.35×`) | Both arched high | Small hollow `o` | Optional radial halo |
| `panic_wavy` | Wide glossy ovals | High inward worried pitch | **Wavy squiggle `~`** | **Twin pink blushes + cyan temple sweatdrop** |
| `strain` | Tight squeezed **`> <`** or `— —` | Knitted inward | Gritted / wavy `~` | Optional blush + sweatdrop |
| `joy_laugh` | Happy upward arcs **`^ ^`** | High lifted | **Wide maroon oval + white upper teeth + pink tongue** | Soft warm blush |
| `hurt_vulnerable` | Drooping half-lids / slow full blink | Inner corners pitched sharply up | Tiny downturned `∩` or soft `o` | Strip cartoon FX |
| `glare` | Steep diagonal top lid cuts | Sharp inward `\ /` V-brows | Tight flat line / scowl | — |
| `tease_smirk` | Half-lidded side glance | Asymmetric cocked brow | Mischievous corner lift | — |
| `conditional_prop` | Any base state | Any base state | Any | Dynamic pop-on **glossy red sick nose** / band-aid / glasses |
