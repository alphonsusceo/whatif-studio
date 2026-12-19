import { CaptionCue, Ep2SceneSegment } from "./ep2TimelineTypes";

export const EP2_TOTAL_DURATION_SEC = 479.96;
export const EP2_TOTAL_FRAMES = 14399;

export const EP2_ACT_SPLITS = {
  act1Start: 0.0, act1End: 102.20,
  act2aStart: 102.20, act2aEnd: 228.4,
  act2bStart: 228.4, act2bEnd: 363.18,
  act34Start: 363.18, act34End: 479.96,
};

export const EP2_SCENES: Ep2SceneSegment[] = [
  {
    "id": "act1a_bedroom_blackout",
    "title": "Cold Open & Act 1A: 7:02 AM Blackout",
    "startSec": 0.0,
    "endSec": 43.94,
    "set": "setA",
    "mood": "dark_coldopen",
    "chapterTitle": "7:02 AM — GLOBAL OUTAGE",
    "chapterDuration": 2.8,
    "cameraPath": [
      // Shot 1 (0.00-2.60): Hero SEATED relaxed on edge of bed scrolling phone (soft warm lamp + cool night room!)
      { "t": 0.0, "pos": [-0.08, 1.50, 0.62], "look": [-1.58, 1.38, -0.75], "fov": 44, "aperture": 0.0018, "maxblur": 0.010, "ease": "smooth" },
      { "t": 2.55, "pos": [-0.30, 1.48, 0.36], "look": [-1.58, 1.40, -0.75], "fov": 40, "aperture": 0.0020, "maxblur": 0.011 },
      // Shot 2 (2.60-5.20): Tight reaction close-up (full eyes & headroom framed cleanly!) as feed freezes
      { "t": 2.60, "cut": true, "pos": [-0.46, 1.54, 0.04], "look": [-1.58, 1.50, -0.75], "fov": 38, "aperture": 0.0022, "maxblur": 0.011, "ease": "easeOut" },
      { "t": 5.15, "pos": [-0.66, 1.52, -0.14], "look": [-1.58, 1.50, -0.75], "fov": 35, "aperture": 0.0025, "maxblur": 0.012 },
      // Shot 3 (5.20-8.10): Animated Diegetic Phone Insert (4 bars -> 2 -> 0 -> NO SERVICE!)
      { "t": 5.20, "cut": true, "pos": [-0.66, 1.52, -0.14], "look": [-1.58, 1.50, -0.75], "fov": 35, "aperture": 0.003, "maxblur": 0.015, "phoneInsert": "no_service" },
      // Shot 4 (8.10-10.74): Hero stands up smoothly beside bed in sudden alarm (grounded rise, full headroom!)
      { "t": 8.10, "cut": true, "pos": [0.28, 1.66, 0.92], "look": [-1.25, 1.56, -0.65], "fov": 44, "aperture": 0.0016, "maxblur": 0.009, "ease": "easeOut" },
      { "t": 10.70, "pos": [0.02, 1.64, 0.64], "look": [-1.25, 1.58, -0.65], "fov": 40, "aperture": 0.0020, "maxblur": 0.010 },
      // Shot 5 (10.74-13.20): Clean OTS offset right of Hero so NO SIGNAL monitor & skyline are 100% unobstructed!
      { "t": 10.74, "cut": true, "pos": [-0.78, 1.78, 0.72], "look": [0.58, 1.46, -3.15], "fov": 46, "aperture": 0.0010, "maxblur": 0.007, "ease": "smooth" },
      { "t": 13.15, "pos": [-0.55, 1.74, 0.32], "look": [0.65, 1.42, -3.15], "fov": 44, "aperture": 0.0010, "maxblur": 0.007 },
      // Shot 6 (13.20-16.10): Directed 3-beat room scan (planted feet, zero bobblehead bouncing!)
      { "t": 13.20, "cut": true, "pos": [0.42, 1.64, 1.52], "look": [-0.75, 1.58, -0.45], "fov": 42, "aperture": 0.0018, "maxblur": 0.009, "ease": "smooth" },
      { "t": 16.05, "pos": [0.20, 1.62, 1.24], "look": [-0.75, 1.58, -0.45], "fov": 39, "aperture": 0.0020, "maxblur": 0.010 },
      // Shot 7 (16.10-19.00): Wide dramatic pull-back as Hero steps to center rug
      { "t": 16.10, "cut": true, "pos": [0.58, 1.68, 2.30], "look": [-0.45, 1.48, -0.55], "fov": 46, "aperture": 0.0008, "maxblur": 0.005, "ease": "smooth" },
      { "t": 18.95, "pos": [1.05, 1.98, 3.35], "look": [-0.25, 1.42, -1.05], "fov": 46, "aperture": 0.0005, "maxblur": 0.004 },
      // Shot 8 (19.00-21.88): Intimate close-up multi-beat dread (proper eye-level headroom!)
      { "t": 19.00, "cut": true, "pos": [0.22, 1.64, 1.15], "look": [-0.45, 1.60, -0.35], "fov": 38, "aperture": 0.0022, "maxblur": 0.011, "ease": "easeOut" },
      { "t": 21.82, "pos": [0.06, 1.63, 0.96], "look": [-0.45, 1.60, -0.35], "fov": 36, "aperture": 0.0024, "maxblur": 0.012 },
      // Shot 9A (21.88-23.80): Side-3/4 medium close-up starting the reset ritual
      { "t": 21.88, "cut": true, "pos": [-1.28, 1.64, 1.22], "look": [-0.45, 1.58, -0.35], "fov": 42, "aperture": 0.0018, "maxblur": 0.009, "ease": "smooth" },
      { "t": 23.75, "pos": [-1.14, 1.63, 1.04], "look": [-0.45, 1.58, -0.35], "fov": 40, "aperture": 0.0020, "maxblur": 0.010 },
      // Shot 9B (23.80-25.65): Reverse punch-in on Hero tapping settings (keeps pacing snappy <= 2.0s!)
      { "t": 23.80, "cut": true, "pos": [0.35, 1.62, 1.12], "look": [-0.45, 1.58, -0.35], "fov": 38, "aperture": 0.0022, "maxblur": 0.011, "ease": "easeOut" },
      { "t": 25.60, "pos": [0.22, 1.61, 0.95], "look": [-0.45, 1.58, -0.35], "fov": 36, "aperture": 0.0024, "maxblur": 0.012 },
      // Shot 10 (25.65-28.15): Macro Smartphone Insert ("Airplane Mode ON/OFF — Still No Service")
      { "t": 25.65, "cut": true, "pos": [0.22, 1.61, 0.95], "look": [-0.45, 1.58, -0.35], "fov": 36, "aperture": 0.0028, "maxblur": 0.014, "phoneInsert": "airplane_mode" },
      // Shot 11 (28.15-30.15): Tracking shot following Hero walking to desk & reaching down to unplug router!
      { "t": 28.15, "cut": true, "pos": [-1.15, 1.74, 1.25], "look": [0.35, 1.32, -1.05], "fov": 46, "aperture": 0.0006, "maxblur": 0.005, "ease": "linear" },
      { "t": 30.10, "pos": [0.38, 1.58, -0.45], "look": [1.55, 1.18, -2.45], "fov": 44, "aperture": 0.0010, "maxblur": 0.006 },
      // Shot 12 (30.15-32.15): Unobstructed Router Macro — LED powers completely OFF (30.35-31.35) -> amber boot -> red blink!
      { "t": 30.15, "cut": true, "pos": [1.22, 1.18, -2.28], "look": [1.63, 0.94, -2.97], "fov": 36, "aperture": 0.0018, "maxblur": 0.009, "ease": "easeOut" },
      { "t": 32.10, "pos": [1.34, 1.12, -2.48], "look": [1.63, 0.94, -2.97], "fov": 32, "aperture": 0.0022, "maxblur": 0.011 },
      // Shot 13 (32.15-34.45): Follow Hero walking back to center room holding phone
      { "t": 32.15, "cut": true, "pos": [-1.45, 1.62, 1.65], "look": [0.65, 1.38, -1.35], "fov": 46, "aperture": 0.0007, "maxblur": 0.005, "ease": "smooth" },
      { "t": 34.40, "pos": [-0.25, 1.54, 2.55], "look": [-0.82, 1.56, 0.25], "fov": 46, "aperture": 0.0010, "maxblur": 0.006 },
      // Shot 14 (34.45-36.50): Low-angle upward shot framing BOTH Hero's face AND raised phone toward ceiling!
      { "t": 34.45, "cut": true, "pos": [0.75, 1.34, 2.48], "look": [-0.82, 1.72, 0.25], "fov": 48, "aperture": 0.0012, "maxblur": 0.007, "ease": "smooth" },
      { "t": 36.45, "pos": [0.55, 1.38, 2.25], "look": [-0.82, 1.74, 0.25], "fov": 46, "aperture": 0.0014, "maxblur": 0.008 },
      // Shot 15 (36.50-38.55): Reverse medium shot showing raised phone + Hero's anxious upward gaze!
      { "t": 36.50, "cut": true, "pos": [-2.05, 1.60, 2.15], "look": [-0.82, 1.70, 0.25], "fov": 46, "aperture": 0.0014, "maxblur": 0.008, "ease": "smooth" },
      { "t": 38.50, "pos": [-1.85, 1.58, 1.92], "look": [-0.82, 1.70, 0.25], "fov": 44, "aperture": 0.0016, "maxblur": 0.009 },
      // Shot 16 (38.55-41.25): Animated Macro Smartphone Insert ("CALLING..." -> flashing red "CALL FAILED")
      { "t": 38.55, "cut": true, "pos": [-1.85, 1.58, 1.92], "look": [-0.82, 1.70, 0.25], "fov": 44, "aperture": 0.0028, "maxblur": 0.014, "phoneInsert": "call_failed" },
      // Shot 17 (41.25-43.94): Crisp punch-in on Hero in horrified disbelief (full eyes & forehead framed!) -> smash cut to street!
      { "t": 41.25, "cut": true, "pos": [-0.28, 1.66, 1.62], "look": [-0.82, 1.62, 0.25], "fov": 38, "aperture": 0.0022, "maxblur": 0.011, "ease": "easeOut" },
      { "t": 43.94, "pos": [-0.46, 1.65, 1.24], "look": [-0.82, 1.62, 0.25], "fov": 35, "aperture": 0.0026, "maxblur": 0.013 }
    ],
    "heroCues": [
      // 0:00-0:05.2: SEATED on edge of bed scrolling -> deliberate double-tap on frozen screen!
      { "t": 0.0, "pos": [-1.58, 0.0, -0.75], "rotY": 1.25, "pose": "sit_bed_scroll", "expr": "neutral", "vfx": "none", "holdPhone": true },
      { "t": 2.6, "pos": [-1.58, 0.0, -0.75], "rotY": 1.25, "pose": "sit_bed_shock", "expr": "worried", "vfx": "none", "holdPhone": true },
      // 0:08.1: Grounded one-shot stand-up beside bed!
      { "t": 8.10, "pos": [-1.25, 0.0, -0.65], "rotY": 0.95, "pose": "jolt_stand", "expr": "shocked", "vfx": "none", "holdPhone": true, "teleport": true },
      // 0:13.2: Directed 3-beat room scan (planted feet!)
      { "t": 13.20, "pos": [-0.75, 0.0, -0.45], "rotY": 0.35, "pose": "panic_spin_scan", "expr": "panic_wavy", "vfx": "none", "holdPhone": true },
      // 0:16.1: Steps to center rug, dread -> thinking!
      { "t": 16.10, "pos": [-0.45, 0.0, -0.35], "rotY": 0.28, "pose": "phone_glow", "expr": "hurt_vulnerable", "vfx": "none", "holdPhone": true },
      { "t": 21.88, "pos": [-0.45, 0.0, -0.35], "rotY": -0.25, "pose": "phone_glow", "expr": "thinking", "vfx": "none", "holdPhone": true },
      // 0:28.15: Walks cleanly to right side of Desk -> physically reaches down to unplug router!
      { "t": 28.15, "pos": [-0.45, 0.0, -0.35], "rotY": 0.65, "pose": "walk", "expr": "worried", "vfx": "none", "holdPhone": false },
      { "t": 29.45, "pos": [1.82, 0.0, -1.85], "rotY": 3.05, "pose": "unplug_router", "expr": "worried", "vfx": "none", "holdPhone": false },
      // 0:32.15: Walks back to center room, then holds phone clearly HIGH in frame toward ceiling!
      { "t": 32.15, "pos": [1.82, 0.0, -1.85], "rotY": -0.65, "pose": "walk", "expr": "panic_wavy", "vfx": "none", "holdPhone": true },
      { "t": 34.45, "pos": [-0.82, 0.0, 0.25], "rotY": 0.35, "pose": "reach_ceiling", "expr": "panic_wavy", "vfx": "none", "holdPhone": true },
      { "t": 41.25, "pos": [-0.82, 0.0, 0.25], "rotY": 0.28, "pose": "phone_glow", "expr": "shocked", "vfx": "none", "holdPhone": true },
      { "t": 42.65, "pos": [-0.82, 0.0, 0.25], "rotY": 0.28, "pose": "phone_glow", "expr": "panic_wavy", "vfx": "none", "holdPhone": true }
    ]
  },
  {
    "id": "act1b_street_chaos",
    "title": "Act 1B: Downtown Chaos, Cash Only & ATM Collapse",
    "startSec": 43.94,
    "endSec": 87.88,
    "set": "setB",
    "mood": "chaos_overcast",
    "chapterTitle": "HOUR 2 — TOTAL CHAOS",
    "chapterDuration": 2.6,
    "cameraPath": [
      // Shot 1 (43.94-46.40): Smash cut from dark bedroom -> bright chaotic sunlit street!
      { "t": 43.94, "pos": [-1.85, 1.82, -1.05], "look": [-2.75, 1.66, -3.65], "fov": 44, "aperture": 0.0012, "maxblur": 0.007, "ease": "easeOut" },
      { "t": 46.35, "pos": [-1.15, 2.02, 0.35], "look": [-3.25, 1.66, -3.75], "fov": 46, "aperture": 0.0008, "maxblur": 0.005 },
      // Shot 2 (46.40-49.00): Sidewalk glide CLEANLY IN STREET LANE (z=-1.15 clears ALL NPCs at z=-2.55..-3.60 & pole!)
      { "t": 46.40, "cut": true, "pos": [-2.65, 1.78, -1.15], "look": [-4.45, 1.62, -3.45], "fov": 44, "aperture": 0.0010, "maxblur": 0.006, "ease": "linear" },
      { "t": 48.95, "pos": [-4.85, 1.78, -1.15], "look": [-6.45, 1.62, -3.45], "fov": 44, "aperture": 0.0010, "maxblur": 0.006 },
      // Shot 3 (49.00-51.50): Clean reverse on bewildered commuters & Café storefront (zero head clipping!)
      { "t": 49.00, "cut": true, "pos": [-6.05, 1.76, -1.35], "look": [-8.15, 1.64, -4.25], "fov": 42, "aperture": 0.0014, "maxblur": 0.007, "ease": "smooth" },
      { "t": 51.45, "pos": [-6.85, 1.76, -1.35], "look": [-8.65, 1.64, -4.45], "fov": 40, "aperture": 0.0016, "maxblur": 0.008 },
      // Shot 4 (51.50-54.00): Low-angle dramatic reveal of stuck RED traffic light!
      { "t": 51.50, "cut": true, "pos": [-8.45, 1.42, 4.35], "look": [-6.45, 4.15, 0.25], "fov": 44, "aperture": 0.0004, "maxblur": 0.003, "ease": "smooth" },
      { "t": 53.95, "pos": [-7.65, 1.68, 4.85], "look": [-6.55, 3.65, 0.35], "fov": 46, "aperture": 0.0004, "maxblur": 0.003 },
      // Shot 5 (54.00-56.05): Gridlocked cars with blinking amber hazards & living sidewalk!
      { "t": 54.00, "cut": true, "pos": [-4.25, 2.25, 5.85], "look": [-7.45, 1.45, 0.65], "fov": 46, "aperture": 0.0005, "maxblur": 0.004, "ease": "smooth" },
      { "t": 56.00, "pos": [-5.25, 2.05, 5.15], "look": [-7.65, 1.45, 0.55], "fov": 44, "aperture": 0.0006, "maxblur": 0.004 },
      // Shot 6A (56.05-58.15): Delivery Rider + Parked Delivery Bicycle cleanly beside him (full headroom, zero clipping!)
      { "t": 56.05, "cut": true, "pos": [-3.25, 1.68, -0.15], "look": [-4.95, 1.42, -2.42], "fov": 42, "aperture": 0.0014, "maxblur": 0.008, "ease": "smooth" },
      { "t": 58.10, "pos": [-3.65, 1.66, -0.45], "look": [-4.95, 1.42, -2.42], "fov": 40, "aperture": 0.0016, "maxblur": 0.008 },
      // Shot 6B (58.15-59.90): Snappy wider beat showing Hero walking past rider & bike toward Bean & Brew Café!
      { "t": 58.15, "cut": true, "pos": [-2.45, 1.88, 0.85], "look": [-5.65, 1.52, -3.15], "fov": 46, "aperture": 0.0008, "maxblur": 0.005, "ease": "smooth" },
      { "t": 59.85, "pos": [-3.15, 1.84, 0.45], "look": [-6.25, 1.52, -3.45], "fov": 44, "aperture": 0.0010, "maxblur": 0.006 },
      // Shot 7 (59.90-63.05): OTS behind Hero tapping phone at Café pickup counter!
      { "t": 59.90, "cut": true, "pos": [-7.55, 1.78, -3.35], "look": [-8.58, 1.48, -5.95], "fov": 42, "aperture": 0.0014, "maxblur": 0.008, "ease": "smooth" },
      { "t": 63.00, "pos": [-7.75, 1.72, -3.72], "look": [-8.58, 1.44, -5.85], "fov": 40, "aperture": 0.0016, "maxblur": 0.009 },
      // Shot 8 (63.05-65.90): Macro on glowing "DECLINED" terminal + animated debit card tap!
      { "t": 63.05, "cut": true, "pos": [-8.58, 1.44, -4.90], "look": [-8.58, 1.38, -5.74], "fov": 36, "aperture": 0.0016, "maxblur": 0.008, "ease": "easeOut" },
      { "t": 65.85, "pos": [-8.58, 1.42, -5.06], "look": [-8.58, 1.38, -5.74], "fov": 32, "aperture": 0.0020, "maxblur": 0.010 },
      // Shot 9 (65.90-68.10): Reverse reaction on Hero patting pockets for cash (proper y=0.18 sidewalk framing!)
      { "t": 65.90, "cut": true, "pos": [-9.65, 1.80, -2.75], "look": [-8.65, 1.72, -4.85], "fov": 42, "aperture": 0.0016, "maxblur": 0.008, "ease": "smooth" },
      { "t": 68.05, "pos": [-9.35, 1.80, -2.55], "look": [-8.65, 1.72, -4.85], "fov": 40, "aperture": 0.0018, "maxblur": 0.009 },
      // Shot 10 (68.10-70.00): Tight reaction close-up on Hero's wavy panic face (100% full eyes & headroom!)
      { "t": 68.10, "cut": true, "pos": [-8.12, 1.82, -3.28], "look": [-8.65, 1.80, -4.75], "fov": 36, "aperture": 0.0022, "maxblur": 0.011, "ease": "easeOut" },
      { "t": 69.95, "pos": [-8.24, 1.82, -3.48], "look": [-8.65, 1.80, -4.75], "fov": 34, "aperture": 0.0024, "maxblur": 0.012 },
      // Shot 11 (70.00-72.80): Crisp close-up on "CASH ONLY" sign on café window!
      { "t": 70.00, "cut": true, "pos": [-11.35, 2.08, -3.95], "look": [-11.55, 2.10, -5.94], "fov": 36, "aperture": 0.0012, "maxblur": 0.007, "ease": "smooth" },
      { "t": 72.75, "pos": [-11.05, 2.06, -3.25], "look": [-11.45, 2.08, -5.94], "fov": 38, "aperture": 0.0010, "maxblur": 0.006 },
      // Shot 12 (72.80-75.30): Wider café storefront pull-out showing busy crowd outside!
      { "t": 72.80, "cut": true, "pos": [-9.85, 2.12, -1.65], "look": [-10.85, 1.82, -5.65], "fov": 44, "aperture": 0.0008, "maxblur": 0.005, "ease": "smooth" },
      { "t": 75.25, "pos": [-9.25, 2.18, -1.05], "look": [-10.65, 1.82, -5.65], "fov": 46, "aperture": 0.0006, "maxblur": 0.004 },
      // Shot 13A (75.30-77.45): Wide establishing shot of City Bank & living 5-person ATM queue (green CONNECTING screen!)
      { "t": 75.30, "cut": true, "pos": [-2.75, 2.15, 0.85], "look": [1.15, 1.62, -4.35], "fov": 46, "aperture": 0.0005, "maxblur": 0.004, "ease": "smooth" },
      { "t": 77.40, "pos": [-1.85, 2.02, 0.05], "look": [1.15, 1.62, -4.55], "fov": 44, "aperture": 0.0006, "maxblur": 0.004 },
      // Shot 13B (77.45-79.35): Closer queue shot as Hero walks up to join the line (zero mailbox overlap!)
      { "t": 77.45, "cut": true, "pos": [0.15, 1.92, -0.65], "look": [1.55, 1.64, -4.15], "fov": 42, "aperture": 0.0010, "maxblur": 0.006, "ease": "smooth" },
      { "t": 79.30, "pos": [0.45, 1.88, -1.15], "look": [1.35, 1.66, -4.55], "fov": 40, "aperture": 0.0012, "maxblur": 0.007 },
      // Shot 14A (79.35-81.75): 100% UNOBSTRUCTED ATM Macro — catches live green CONNECTING -> glitch -> ATM OFFLINE at t=79.95s!
      { "t": 79.35, "cut": true, "pos": [1.02, 1.78, -4.68], "look": [0.92, 1.76, -5.64], "fov": 42, "aperture": 0.0014, "maxblur": 0.008, "ease": "easeOut" },
      { "t": 81.70, "pos": [0.96, 1.77, -4.92], "look": [0.92, 1.76, -5.64], "fov": 38, "aperture": 0.0018, "maxblur": 0.009 },
      // Shot 14B (81.75-83.95): Snappy reaction on frustrated bank queue & Hero staring at dead ATM!
      { "t": 81.75, "cut": true, "pos": [3.55, 1.88, -1.65], "look": [1.65, 1.70, -3.75], "fov": 42, "aperture": 0.0014, "maxblur": 0.008, "ease": "smooth" },
      { "t": 83.90, "pos": [3.25, 1.86, -1.95], "look": [1.65, 1.70, -3.75], "fov": 40, "aperture": 0.0016, "maxblur": 0.009 },
      // Shot 15A (83.95-85.55): Dramatic sky tilt-up to commercial airplane & contrail ("Overhead, flights halt.")
      { "t": 83.95, "cut": true, "pos": [-2.2, 2.8, 5.2], "look": [-3.0, 9.5, -14.0], "fov": 48, "aperture": 0.0002, "maxblur": 0.002, "ease": "smooth" },
      { "t": 85.50, "pos": [-2.4, 3.6, 5.6], "look": [-3.2, 13.4, -16.5], "fov": 46, "aperture": 0.0002, "maxblur": 0.002 },
      // Shot 15B (85.55-87.88): Hard cut straight to City Bank window TV snapping into CRT static snow ("Live news turns to static.")!
      { "t": 85.55, "cut": true, "pos": [-4.52, 1.92, -3.85], "look": [-4.52, 1.90, -5.70], "fov": 36, "aperture": 0.0016, "maxblur": 0.008, "ease": "easeOut" },
      { "t": 87.88, "pos": [-4.52, 1.90, -4.22], "look": [-4.52, 1.90, -5.70], "fov": 32, "aperture": 0.0020, "maxblur": 0.010 }
    ],
    "heroCues": [
      { "t": 43.94, "pos": [-2.75, 0.18, -3.65], "rotY": 0.25, "pose": "panic_spin_scan", "expr": "shocked", "vfx": "none", "holdPhone": true },
      // Walks smoothly along the crowded sidewalk toward Bean & Brew Café!
      { "t": 55.80, "pos": [-2.75, 0.18, -3.65], "rotY": -1.45, "pose": "walk", "expr": "worried", "vfx": "none", "holdPhone": true },
      // Physically extends arm to TAP phone on café card reader!
      { "t": 59.90, "pos": [-8.58, 0.18, -4.75], "rotY": 3.14, "pose": "tap_phone_pay", "expr": "thinking", "vfx": "none", "holdPhone": true, "teleport": true },
      // Pats pockets looking for cash -> wavy panic!
      { "t": 65.90, "pos": [-8.65, 0.18, -4.75], "rotY": -0.45, "pose": "pat_pockets", "expr": "panic_wavy", "vfx": "none" },
      { "t": 68.10, "pos": [-8.65, 0.18, -4.75], "rotY": -0.35, "pose": "shrug", "expr": "panic_wavy", "vfx": "none" },
      // Across hard cut to City Bank, Hero walks cleanly to join the ATM queue!
      { "t": 75.30, "pos": [3.85, 0.18, -3.65], "rotY": -1.55, "pose": "walk", "expr": "worried", "vfx": "none", "holdPhone": true, "teleport": true },
      { "t": 78.60, "pos": [2.75, 0.18, -3.35], "rotY": -2.15, "pose": "phone_glow", "expr": "worried", "vfx": "none", "holdPhone": true }
    ]
  },
  {
    "id": "act1c_radio_truth",
    "title": "Act 1C: Dusty Battery Radio & The Unthinkable Truth",
    "startSec": 87.88,
    "endSec": 102.20,
    "set": "setA",
    "mood": "dark_coldopen",
    "cameraPath": [
      // Shot 1 (87.88-90.80): Clean close-up on AM 1040 Emergency Radio + yellow flashlight (zero top-left corner intrusion!)
      { "t": 87.88, "pos": [2.46, 1.38, 2.24], "look": [3.48, 1.22, 1.38], "fov": 38, "aperture": 0.0020, "maxblur": 0.010, "ease": "smooth" },
      { "t": 90.75, "pos": [2.62, 1.35, 2.00], "look": [3.48, 1.22, 1.38], "fov": 34, "aperture": 0.0024, "maxblur": 0.012 },
      // Shot 2 (90.80-93.80): Medium 3/4 on Hero turning in dawning shock (full headroom!)
      { "t": 90.80, "cut": true, "pos": [1.02, 1.64, 2.72], "look": [2.25, 1.60, 1.35], "fov": 42, "aperture": 0.0020, "maxblur": 0.010, "ease": "easeOut" },
      { "t": 93.75, "pos": [1.20, 1.62, 2.42], "look": [2.25, 1.60, 1.35], "fov": 38, "aperture": 0.0024, "maxblur": 0.012 },
      // Shot 3 (93.80-96.80): Intimate close-up as Hero slumps defeated (proper headroom!)
      { "t": 93.80, "cut": true, "pos": [1.34, 1.60, 2.22], "look": [2.25, 1.56, 1.35], "fov": 36, "aperture": 0.0026, "maxblur": 0.013, "ease": "smooth" },
      { "t": 96.75, "pos": [1.44, 1.58, 2.06], "look": [2.25, 1.56, 1.35], "fov": 34, "aperture": 0.0028, "maxblur": 0.014 },
      // Shot 4 (96.80-99.20): Breathing wider 3/4 ("At first, it feels like the end of the world.")
      { "t": 96.80, "cut": true, "pos": [0.78, 1.68, 2.98], "look": [2.25, 1.56, 1.35], "fov": 44, "aperture": 0.0016, "maxblur": 0.009, "ease": "smooth" },
      { "t": 99.15, "pos": [0.96, 1.64, 2.72], "look": [2.25, 1.56, 1.35], "fov": 42, "aperture": 0.0018, "maxblur": 0.010 },
      // Shot 5 (99.20-102.20): Hero lifts chin & squares shoulders ("Then, humans adapt." — full word + clean 0.3s breathing tail!)
      { "t": 99.20, "cut": true, "pos": [1.18, 1.64, 2.42], "look": [2.25, 1.62, 1.35], "fov": 38, "aperture": 0.0022, "maxblur": 0.011, "ease": "easeOut" },
      { "t": 102.20, "pos": [1.32, 1.64, 2.18], "look": [2.25, 1.62, 1.35], "fov": 36, "aperture": 0.0024, "maxblur": 0.012 }
    ],
    "heroCues": [
      { "t": 87.88, "pos": [2.25, 0.0, 1.35], "rotY": 1.42, "pose": "lean_listen", "expr": "worried", "vfx": "none" },
      { "t": 90.80, "pos": [2.25, 0.0, 1.35], "rotY": -0.78, "pose": "jolt_stand", "expr": "shocked", "vfx": "none" },
      { "t": 93.80, "pos": [2.25, 0.0, 1.35], "rotY": -0.68, "pose": "slump_defeated", "expr": "hurt_vulnerable", "vfx": "none" },
      { "t": 96.80, "pos": [2.25, 0.0, 1.35], "rotY": -0.62, "pose": "slump_defeated", "expr": "worried", "vfx": "none" },
      { "t": 99.20, "pos": [2.25, 0.0, 1.35], "rotY": -0.52, "pose": "determined_chin_up", "expr": "thinking", "vfx": "none" }
    ]
  },
  {
    "id": "act2a_morning_routine",
    "title": "Act 2A: 1 Month Later — Morning Without Internet",
    "startSec": 102.20,
    "endSec": 175.18,
    "set": "setA",
    "mood": "morning_day",
    "chapterTitle": "1 MONTH LATER — DAILY LIFE",
    "chapterDuration": 2.8,
    "fadeInSec": 0.6,
    "cameraPath": [
      // Shot 1 (102.20-106.60): Sunlit apartment wide arc establishing morning life
      { "t": 102.2, "pos": [0.85, 2.15, 3.65], "look": [-1.25, 1.25, -0.55], "fov": 46.0, "aperture": 0.0, "maxblur": 0.004, "ease": "smooth" },
      { "t": 104.35, "pos": [0.508, 2.003, 3.161], "look": [-1.299, 1.284, -0.501], "fov": 45.023, "aperture": 0.001, "maxblur": 0.004 },
      { "t": 104.4, "cut": true, "pos": [-0.601, 2.04, 3.013], "look": [-1.3, 1.285, -0.5], "fov": 40.0, "aperture": 0.001, "maxblur": 0.005, "ease": "smooth" },
      { "t": 106.55, "pos": [-0.777, 1.893, 2.538], "look": [-1.349, 1.319, -0.451], "fov": 39.023, "aperture": 0.001, "maxblur": 0.005 },
      // Shot 2 (106.60-110.35): Medium close-up on Hero with golden "?" ("what does a normal day look like?")
      { "t": 106.6, "cut": true, "pos": [-0.55, 1.52, 1.35], "look": [-1.45, 1.44, -0.35], "fov": 38.0, "aperture": 0.002, "maxblur": 0.01, "ease": "easeOut" },
      { "t": 108.42, "pos": [-0.662, 1.501, 1.17], "look": [-1.45, 1.44, -0.35], "fov": 37.027, "aperture": 0.002, "maxblur": 0.01 },
      { "t": 108.47, "cut": true, "pos": [-1.128, 1.54, 1.117], "look": [-1.45, 1.44, -0.35], "fov": 32.0, "aperture": 0.002, "maxblur": 0.01, "ease": "easeOut" },
      { "t": 110.3, "pos": [-1.182, 1.521, 0.938], "look": [-1.45, 1.44, -0.35], "fov": 31.027, "aperture": 0.003, "maxblur": 0.011 },
      // Shot 3 (110.35-114.60): 7:00 AM badge — Hero reaches for phone out of muscle memory!
      { "t": 110.35, "cut": true, "pos": [-2.35, 1.54, 1.05], "look": [-1.45, 1.36, -0.35], "fov": 40.0, "aperture": 0.002, "maxblur": 0.009, "ease": "smooth", "hudBadge": {"icon": "⏰", "title": "7:00 AM", "subtitle": "NO WEATHER APP"} },
      { "t": 112.42, "pos": [-2.228, 1.511, 0.952], "look": [-1.45, 1.36, -0.35], "fov": 39.024, "aperture": 0.002, "maxblur": 0.009, "hudBadge": {"icon": "⏰", "title": "7:00 AM", "subtitle": "NO WEATHER APP"} },
      { "t": 112.47, "cut": true, "pos": [-2.405, 1.55, 0.579], "look": [-1.45, 1.36, -0.35], "fov": 34.0, "aperture": 0.002, "maxblur": 0.009, "ease": "smooth", "hudBadge": {"icon": "⏰", "title": "7:00 AM", "subtitle": "NO WEATHER APP"} },
      { "t": 114.55, "pos": [-2.279, 1.521, 0.523], "look": [-1.45, 1.36, -0.35], "fov": 33.024, "aperture": 0.002, "maxblur": 0.01, "hudBadge": {"icon": "⏰", "title": "7:00 AM", "subtitle": "NO WEATHER APP"} },
      // Shot 4 (114.60-119.00): Snappy reaction close-up tapping dead brick of glass
      { "t": 114.6, "cut": true, "pos": [-0.88, 1.48, 1.05], "look": [-1.45, 1.42, -0.35], "fov": 36.0, "aperture": 0.002, "maxblur": 0.012, "ease": "easeOut" },
      { "t": 116.75, "pos": [-0.963, 1.47, 0.918], "look": [-1.45, 1.42, -0.35], "fov": 34.534, "aperture": 0.002, "maxblur": 0.012 },
      { "t": 116.8, "cut": true, "pos": [-1.326, 1.51, 0.836], "look": [-1.45, 1.42, -0.35], "fov": 29.5, "aperture": 0.003, "maxblur": 0.013, "ease": "easeOut" },
      { "t": 118.95, "pos": [-1.366, 1.5, 0.705], "look": [-1.45, 1.42, -0.35], "fov": 28.034, "aperture": 0.003, "maxblur": 0.013 },
      // Shot 5 (119.00-122.40): Tracking shot following Hero WALKING straight to the City Window!
      { "t": 119.00, "cut": true, "pos": [-0.25, 1.65, 1.35], "look": [-1.15, 1.28, -0.65], "fov": 46, "aperture": 0.0006, "maxblur": 0.004, "ease": "linear" },
      { "t": 122.35, "pos": [0.75, 1.72, -0.55], "look": [-0.15, 1.45, -2.55], "fov": 44, "aperture": 0.0008, "maxblur": 0.005 },
      // Shot 6 (122.40-125.20): OTS past Hero looking out window at clouds & skyline!
      { "t": 122.40, "cut": true, "pos": [-0.95, 1.72, -1.45], "look": [0.15, 1.88, -4.65], "fov": 44, "aperture": 0.0012, "maxblur": 0.008, "ease": "smooth" },
      { "t": 125.15, "pos": [-0.72, 1.78, -1.75], "look": [0.22, 1.98, -4.85], "fov": 42, "aperture": 0.0012, "maxblur": 0.008 },
      // Shot 7 (125.20-129.35): Dynamic follow as Hero WALKS across room to bathroom/kitchenette counter!
      { "t": 125.2, "cut": true, "pos": [-1.15, 1.82, 0.85], "look": [0.45, 1.32, -1.35], "fov": 46.0, "aperture": 0.001, "maxblur": 0.004, "ease": "linear", "hudBadge": {"icon": "📵", "title": "NO TIKTOK", "subtitle": "NO SHORTS / NO FEED"} },
      { "t": 127.23, "pos": [-0.418, 1.752, 1.338], "look": [1.328, 1.349, -0.423], "fov": 44.048, "aperture": 0.001, "maxblur": 0.005, "hudBadge": {"icon": "📵", "title": "NO TIKTOK", "subtitle": "NO SHORTS / NO FEED"} },
      { "t": 127.28, "cut": true, "pos": [-0.536, 1.79, 0.689], "look": [1.35, 1.35, -0.4], "fov": 39.0, "aperture": 0.001, "maxblur": 0.005, "ease": "linear", "hudBadge": {"icon": "📵", "title": "NO TIKTOK", "subtitle": "NO SHORTS / NO FEED"} },
      { "t": 129.3, "pos": [0.318, 1.722, 1.209], "look": [2.228, 1.379, 0.527], "fov": 37.048, "aperture": 0.001, "maxblur": 0.006, "hudBadge": {"icon": "📵", "title": "NO TIKTOK", "subtitle": "NO SHORTS / NO FEED"} },
      // Shot 8 (129.35-133.90): Medium close-up on Hero shrugging beside the Shampoo Bottle!
      { "t": 129.35, "cut": true, "pos": [0.95, 1.52, 1.65], "look": [2.35, 1.38, 0.65], "fov": 38.0, "aperture": 0.002, "maxblur": 0.01, "ease": "easeOut" },
      { "t": 131.57, "pos": [1.082, 1.5, 1.538], "look": [2.399, 1.37, 0.65], "fov": 37.022, "aperture": 0.002, "maxblur": 0.01 },
      { "t": 131.62, "cut": true, "pos": [1.081, 1.54, 1.103], "look": [2.4, 1.37, 0.65], "fov": 32.0, "aperture": 0.002, "maxblur": 0.01, "ease": "easeOut" },
      { "t": 133.85, "pos": [1.226, 1.52, 1.026], "look": [2.449, 1.36, 0.65], "fov": 31.022, "aperture": 0.002, "maxblur": 0.011 },
      // Shot 9 (133.90-137.45): Interactive Cutaway ("ULTRA-FRESH SHAMPOO INGREDIENTS"!)
      { "t": 133.90, "cut": true, "pos": [1.22, 1.48, 1.42], "look": [2.45, 1.36, 0.65], "fov": 36, "aperture": 0.0026, "maxblur": 0.013, "visualInsert": "shampoo_label" },
      // Shot 10 (137.45-140.55): Snappy reaction close-up on Hero squinting intently at label
      { "t": 137.45, "cut": true, "pos": [1.15, 1.48, 1.38], "look": [2.15, 1.42, 0.55], "fov": 36, "aperture": 0.0024, "maxblur": 0.012, "ease": "smooth" },
      { "t": 140.50, "pos": [1.32, 1.46, 1.18], "look": [2.15, 1.42, 0.55], "fov": 34, "aperture": 0.0024, "maxblur": 0.012 },
      // Shot 11 (140.55-143.80): Tight Macro Cut straight onto the leaking cyan sink water droplet!
      { "t": 140.55, "cut": true, "pos": [2.35, 1.32, 0.72], "look": [3.52, 1.18, 0.10], "fov": 32, "aperture": 0.0022, "maxblur": 0.011, "ease": "easeOut" },
      { "t": 143.75, "pos": [2.58, 1.28, 0.55], "look": [3.52, 1.18, 0.10], "fov": 28, "aperture": 0.0024, "maxblur": 0.012 },
      // Shot 12 (143.80-148.20): Reverse shot on Hero with YouTube X VFX + NO YOUTUBE badge!
      { "t": 143.8, "cut": true, "pos": [1.15, 1.56, 1.45], "look": [2.25, 1.42, 0.15], "fov": 40.0, "aperture": 0.002, "maxblur": 0.009, "ease": "easeOut", "hudBadge": {"icon": "🔧", "title": "NO YOUTUBE", "subtitle": "NO 2-MIN TUTORIAL"} },
      { "t": 145.95, "pos": [1.248, 1.54, 1.338], "look": [2.25, 1.42, 0.15], "fov": 39.023, "aperture": 0.002, "maxblur": 0.009, "hudBadge": {"icon": "🔧", "title": "NO YOUTUBE", "subtitle": "NO 2-MIN TUTORIAL"} },
      { "t": 146.0, "cut": true, "pos": [1.13, 1.58, 0.93], "look": [2.25, 1.42, 0.15], "fov": 34.0, "aperture": 0.002, "maxblur": 0.009, "ease": "easeOut", "hudBadge": {"icon": "🔧", "title": "NO YOUTUBE", "subtitle": "NO 2-MIN TUTORIAL"} },
      { "t": 148.15, "pos": [1.239, 1.56, 0.856], "look": [2.25, 1.42, 0.15], "fov": 33.023, "aperture": 0.002, "maxblur": 0.01, "hudBadge": {"icon": "🔧", "title": "NO YOUTUBE", "subtitle": "NO 2-MIN TUTORIAL"} },
      // Shot 13 (148.20-151.65): Deadpan punch-in on Hero staring in silence at the pipe
      { "t": 148.20, "cut": true, "pos": [1.18, 1.46, 0.92], "look": [2.25, 1.44, 0.15], "fov": 34, "aperture": 0.0026, "maxblur": 0.013, "ease": "easeOut" },
      { "t": 151.60, "pos": [1.42, 1.45, 0.72], "look": [2.25, 1.44, 0.15], "fov": 30, "aperture": 0.0028, "maxblur": 0.014 },
      // Shot 14 (151.65-158.80): Wide side angle — Hero pondering library vs grumpy old neighbor
      { "t": 151.65, "cut": true, "pos": [0.25, 1.75, 1.85], "look": [2.15, 1.38, -0.05], "fov": 44.0, "aperture": 0.001, "maxblur": 0.006, "ease": "smooth" },
      { "t": 153.98, "pos": [0.348, 1.74, 1.524], "look": [2.215, 1.393, -0.213], "fov": 43.347, "aperture": 0.001, "maxblur": 0.006 },
      { "t": 154.03, "cut": true, "pos": [0.235, 1.78, 0.832], "look": [2.217, 1.393, -0.217], "fov": 38.333, "aperture": 0.001, "maxblur": 0.006, "ease": "smooth" },
      { "t": 156.37, "pos": [0.365, 1.77, 0.537], "look": [2.282, 1.406, -0.38], "fov": 37.681, "aperture": 0.001, "maxblur": 0.006 },
      { "t": 156.42, "cut": true, "pos": [0.783, 1.7, 1.504], "look": [2.283, 1.407, -0.383], "fov": 42.667, "aperture": 0.001, "maxblur": 0.006, "ease": "smooth" },
      { "t": 158.75, "pos": [0.849, 1.69, 1.175], "look": [2.349, 1.42, -0.547], "fov": 42.014, "aperture": 0.001, "maxblur": 0.006 },
      // Shot 15 (158.80-163.35): Tracking shot following Hero WALKING straight to the Wall Calendar!
      { "t": 158.8, "cut": true, "pos": [0.55, 1.78, 0.85], "look": [2.35, 1.52, -0.65], "fov": 44.0, "aperture": 0.001, "maxblur": 0.005, "ease": "linear" },
      { "t": 161.03, "pos": [0.843, 1.829, 0.214], "look": [2.937, 1.716, -1.139], "fov": 42.044, "aperture": 0.001, "maxblur": 0.006 },
      { "t": 161.08, "cut": true, "pos": [0.857, 1.87, -0.481], "look": [2.95, 1.72, -1.15], "fov": 37.0, "aperture": 0.001, "maxblur": 0.006, "ease": "linear" },
      { "t": 163.3, "pos": [1.228, 1.919, -1.161], "look": [3.537, 1.916, -1.639], "fov": 35.044, "aperture": 0.001, "maxblur": 0.007 },
      // Shot 16 (163.35-168.05): OTS past Hero onto the giant red-circled OCTOBER wall calendar!
      { "t": 163.35, "cut": true, "pos": [1.65, 1.82, -0.75], "look": [4.05, 2.02, -1.65], "fov": 38.0, "aperture": 0.001, "maxblur": 0.008, "ease": "smooth" },
      { "t": 165.65, "pos": [1.846, 1.869, -0.848], "look": [4.05, 2.02, -1.65], "fov": 36.043, "aperture": 0.001, "maxblur": 0.008 },
      { "t": 165.7, "cut": true, "pos": [1.998, 1.91, -1.471], "look": [4.05, 2.02, -1.65], "fov": 31.0, "aperture": 0.002, "maxblur": 0.008, "ease": "smooth" },
      { "t": 168.0, "pos": [2.186, 1.959, -1.51], "look": [4.05, 2.02, -1.65], "fov": 29.043, "aperture": 0.002, "maxblur": 0.009 },
      // Shot 17 (168.05-171.75): Interactive Cutaway ("OCTOBER 18 — BEST FRIEND'S BIRTHDAY!")
      { "t": 168.05, "cut": true, "pos": [2.05, 1.92, -0.95], "look": [4.05, 2.02, -1.65], "fov": 34, "aperture": 0.0024, "maxblur": 0.012, "visualInsert": "calendar_birthday" },
      // Shot 18 (171.75-175.18): Quick relieved reaction close-up on Hero before heading out!
      { "t": 171.75, "cut": true, "pos": [1.55, 1.56, -0.45], "look": [2.65, 1.46, -1.55], "fov": 38, "aperture": 0.0020, "maxblur": 0.010, "ease": "smooth" },
      { "t": 175.18, "pos": [1.75, 1.54, -0.68], "look": [2.65, 1.46, -1.55], "fov": 35, "aperture": 0.0022, "maxblur": 0.011 }
    ],
    "heroCues": [
      { "t": 102.20, "pos": [-1.45, 0.0, -0.35], "rotY": 0.35, "pose": "idle", "expr": "neutral", "vfx": "none" },
      { "t": 106.60, "pos": [-1.45, 0.0, -0.35], "rotY": 0.42, "pose": "idle", "expr": "thinking", "vfx": "gold_question" },
      { "t": 110.35, "pos": [-1.45, 0.0, -0.35], "rotY": 0.25, "pose": "phone_glow", "expr": "worried", "vfx": "none", "holdPhone": true },
      { "t": 114.60, "pos": [-1.45, 0.0, -0.35], "rotY": 0.28, "pose": "phone_glow", "expr": "exhausted", "vfx": "none", "holdPhone": true },
      // Walks smoothly to the City Window!
      { "t": 119.00, "pos": [-1.45, 0.0, -0.35], "rotY": 2.45, "pose": "walk", "expr": "thinking", "vfx": "none" },
      { "t": 121.60, "pos": [-0.15, 0.0, -2.55], "rotY": 3.05, "pose": "waving_taxi", "expr": "thinking", "vfx": "none" },
      // Walks smoothly across room to the Bathroom/Kitchenette Counter!
      { "t": 125.20, "pos": [-0.15, 0.0, -2.55], "rotY": 0.85, "pose": "walk", "expr": "neutral", "vfx": "none" },
      { "t": 128.40, "pos": [2.15, 0.0, 0.55], "rotY": 1.35, "pose": "shrug", "expr": "shocked", "vfx": "none" },
      { "t": 137.45, "pos": [2.15, 0.0, 0.55], "rotY": 1.35, "pose": "reading_book", "expr": "thinking", "vfx": "none" },
      { "t": 143.80, "pos": [2.25, 0.0, 0.15], "rotY": 1.45, "pose": "shrug", "expr": "panicked", "vfx": "youtube_x" },
      { "t": 148.20, "pos": [2.25, 0.0, 0.15], "rotY": 1.45, "pose": "idle", "expr": "exhausted", "vfx": "none" },
      { "t": 151.65, "pos": [2.25, 0.0, 0.15], "rotY": 0.95, "pose": "idle", "expr": "thinking", "vfx": "gold_question" },
      // Walks smoothly to the Giant Wall Calendar!
      { "t": 159.40, "pos": [2.25, 0.0, 0.15], "rotY": 2.85, "pose": "walk", "expr": "worried", "vfx": "none" },
      { "t": 162.80, "pos": [2.65, 0.0, -1.55], "rotY": 1.45, "pose": "idle", "expr": "worried", "vfx": "none" },
      { "t": 171.75, "pos": [2.65, 0.0, -1.55], "rotY": 0.55, "pose": "cash_envelope", "expr": "relieved", "vfx": "none" }
    ]
  },
  {
    "id": "act2b_bus_money_trip",
    "title": "Act 2B: Sending $50 Cash & Living 90-Minute Bus Ride",
    "startSec": 175.18,
    "endSec": 228.4,
    "set": "setC",
    "mood": "sunny_day",
    "chapterTitle": "SENDING $50 WITHOUT BANK APPS",
    "chapterDuration": 2.8,
    "cameraPath": [
      // Shot 1 (175.18-179.50): Wide sunny Bus Shelter with chatting commuters & Hero holding $50 cash!
      { "t": 175.18, "pos": [-2.65, 1.85, -1.85], "look": [-4.45, 1.42, -5.65], "fov": 44.0, "aperture": 0.001, "maxblur": 0.005, "ease": "smooth" },
      { "t": 177.29, "pos": [-2.894, 1.787, -2.192], "look": [-4.45, 1.42, -5.65], "fov": 43.023, "aperture": 0.001, "maxblur": 0.005 },
      { "t": 177.34, "cut": true, "pos": [-3.918, 1.825, -2.364], "look": [-4.45, 1.42, -5.65], "fov": 38.0, "aperture": 0.001, "maxblur": 0.005, "ease": "smooth" },
      { "t": 179.45, "pos": [-4.048, 1.762, -2.711], "look": [-4.45, 1.42, -5.65], "fov": 37.023, "aperture": 0.001, "maxblur": 0.006 },
      // Shot 2 (179.50-184.30): Medium close-up on Hero holding $50 envelope + cash thought bubble!
      { "t": 179.5, "cut": true, "pos": [-2.45, 1.54, -3.55], "look": [-3.55, 1.42, -5.25], "fov": 38.0, "aperture": 0.002, "maxblur": 0.01, "ease": "easeOut" },
      { "t": 181.05, "pos": [-2.537, 1.527, -3.647], "look": [-3.55, 1.42, -5.25], "fov": 37.354, "aperture": 0.002, "maxblur": 0.01 },
      { "t": 181.1, "cut": true, "pos": [-3.056, 1.567, -3.66], "look": [-3.55, 1.42, -5.25], "fov": 32.333, "aperture": 0.002, "maxblur": 0.01, "ease": "easeOut" },
      { "t": 182.65, "pos": [-3.108, 1.554, -3.762], "look": [-3.55, 1.42, -5.25], "fov": 31.688, "aperture": 0.002, "maxblur": 0.01 },
      { "t": 182.7, "cut": true, "pos": [-2.361, 1.483, -3.953], "look": [-3.55, 1.42, -5.25], "fov": 36.667, "aperture": 0.002, "maxblur": 0.01, "ease": "easeOut" },
      { "t": 184.25, "pos": [-2.465, 1.47, -4.032], "look": [-3.55, 1.42, -5.25], "fov": 36.021, "aperture": 0.002, "maxblur": 0.01 },
      // Shot 3 (184.30-190.40): Interactive Side-by-Side Comparison ("BEFORE: 4 SECONDS vs NOW: 90 MINUTES")
      { "t": 184.30, "cut": true, "pos": [-2.72, 1.50, -3.85], "look": [-3.55, 1.42, -5.25], "fov": 36, "aperture": 0.0026, "maxblur": 0.013, "visualInsert": "venmo_vs_cash" },
      // Shot 4 (190.40-195.80): Wide Bus Shelter Action Shot — Hero walks to schedule while CARTOON PIGEON BONKS glass & tumbles dizzy!
      { "t": 190.4, "cut": true, "pos": [-1.85, 1.72, -2.35], "look": [-4.65, 1.45, -5.95], "fov": 46.0, "aperture": 0.001, "maxblur": 0.004, "ease": "smooth", "hudBadge": {"icon": "🚌", "title": "BUS 42", "subtitle": "PAPER SCHEDULE"} },
      { "t": 192.15, "pos": [-2.044, 1.688, -2.48], "look": [-4.65, 1.408, -5.95], "fov": 45.352, "aperture": 0.001, "maxblur": 0.004, "hudBadge": {"icon": "🚌", "title": "BUS 42", "subtitle": "PAPER SCHEDULE"} },
      { "t": 192.2, "cut": true, "pos": [-3.23, 1.727, -2.411], "look": [-4.65, 1.407, -5.95], "fov": 40.333, "aperture": 0.001, "maxblur": 0.004, "ease": "smooth", "hudBadge": {"icon": "🚌", "title": "BUS 42", "subtitle": "PAPER SCHEDULE"} },
      { "t": 193.95, "pos": [-3.365, 1.694, -2.566], "look": [-4.65, 1.365, -5.95], "fov": 39.685, "aperture": 0.001, "maxblur": 0.005, "hudBadge": {"icon": "🚌", "title": "BUS 42", "subtitle": "PAPER SCHEDULE"} },
      { "t": 194.0, "cut": true, "pos": [-1.658, 1.623, -3.136], "look": [-4.65, 1.363, -5.95], "fov": 44.667, "aperture": 0.001, "maxblur": 0.005, "ease": "smooth", "hudBadge": {"icon": "🚌", "title": "BUS 42", "subtitle": "PAPER SCHEDULE"} },
      { "t": 195.75, "pos": [-1.874, 1.591, -3.226], "look": [-4.65, 1.321, -5.95], "fov": 44.019, "aperture": 0.001, "maxblur": 0.005, "hudBadge": {"icon": "🚌", "title": "BUS 42", "subtitle": "PAPER SCHEDULE"} },
      // Shot 5 (195.80-199.95): Snappy close-up on Hero checking paper schedule & counting $50 cash!
      { "t": 195.8, "cut": true, "pos": [-1.95, 1.62, -4.15], "look": [-3.05, 1.52, -5.55], "fov": 38.0, "aperture": 0.002, "maxblur": 0.009, "ease": "smooth" },
      { "t": 197.82, "pos": [-2.096, 1.6, -4.248], "look": [-3.05, 1.52, -5.55], "fov": 37.024, "aperture": 0.002, "maxblur": 0.009 },
      { "t": 197.88, "cut": true, "pos": [-2.539, 1.64, -4.229], "look": [-3.05, 1.52, -5.55], "fov": 32.0, "aperture": 0.002, "maxblur": 0.009, "ease": "smooth" },
      { "t": 199.9, "pos": [-2.641, 1.62, -4.345], "look": [-3.05, 1.52, -5.55], "fov": 31.024, "aperture": 0.002, "maxblur": 0.009 },
      // Shot 6 (199.95-203.20): Interactive Cutaway ("BUS 42 LIVE TRACKER: ??? MIN — NO GPS")
      { "t": 199.95, "cut": true, "pos": [-2.25, 1.58, -4.35], "look": [-3.05, 1.52, -5.55], "fov": 36, "aperture": 0.0024, "maxblur": 0.012, "visualInsert": "no_bus_tracker" },
      // Shot 7 (203.20-208.75): Dynamic low-angle arc on Hero & Commuters squinting down the road!
      { "t": 203.2, "cut": true, "pos": [-4.85, 1.48, -3.45], "look": [-3.25, 1.45, -5.45], "fov": 42.0, "aperture": 0.001, "maxblur": 0.007, "ease": "smooth" },
      { "t": 205.0, "pos": [-4.072, 1.545, -3.288], "look": [-3.38, 1.44, -5.482], "fov": 42.649, "aperture": 0.001, "maxblur": 0.007 },
      { "t": 205.05, "cut": true, "pos": [-4.451, 1.587, -3.765], "look": [-3.383, 1.44, -5.483], "fov": 37.667, "aperture": 0.001, "maxblur": 0.007, "ease": "smooth" },
      { "t": 206.85, "pos": [-3.853, 1.652, -3.425], "look": [-3.513, 1.43, -5.516], "fov": 38.315, "aperture": 0.001, "maxblur": 0.006 },
      { "t": 206.9, "cut": true, "pos": [-2.797, 1.583, -3.212], "look": [-3.517, 1.43, -5.517], "fov": 43.333, "aperture": 0.001, "maxblur": 0.006, "ease": "smooth" },
      { "t": 208.7, "pos": [-1.998, 1.648, -3.226], "look": [-3.646, 1.42, -5.549], "fov": 43.982, "aperture": 0.001, "maxblur": 0.006 },
      // Shot 8 (208.80-212.40): INSIDE MOVING BUS! Wide aisle establishing shot + 90 MIN badge + ALL 4 passengers!
      { "t": 208.80, "cut": true, "pos": [0.05, 1.92, 4.15], "look": [0.0, 1.45, -2.5], "fov": 50, "aperture": 0.0006, "maxblur": 0.004, "ease": "smooth", "hudBadge": { "icon": "⏱️", "title": "90 MIN RIDE", "subtitle": "JUST TO HAND OVER $50" } },
      { "t": 212.35, "pos": [0.05, 1.85, 3.45], "look": [0.0, 1.45, -2.5], "fov": 48, "aperture": 0.0008, "maxblur": 0.005, "hudBadge": { "icon": "⏱️", "title": "90 MIN RIDE", "subtitle": "JUST TO HAND OVER $50" } },
      // Shot 9 (212.40-215.10): Medium close-up on Hero holding $50 envelope as buildings glide past!
      { "t": 212.40, "cut": true, "pos": [-0.55, 1.78, 3.45], "look": [0.08, 1.62, 2.05], "fov": 40, "aperture": 0.0018, "maxblur": 0.009, "ease": "smooth" },
      { "t": 215.05, "pos": [-0.35, 1.74, 3.15], "look": [0.08, 1.62, 2.05], "fov": 38, "aperture": 0.0020, "maxblur": 0.010 },
      // Shot 10 (215.10-217.50): Quick cutaway onto swaying orange straps & "READ A BOOK / NO WI-FI" placard!
      { "t": 215.10, "cut": true, "pos": [-0.45, 1.92, 1.45], "look": [1.15, 2.38, -0.55], "fov": 44, "aperture": 0.0012, "maxblur": 0.007, "ease": "easeOut" },
      { "t": 217.45, "pos": [-0.35, 1.95, 0.85], "look": [1.15, 2.38, -0.85], "fov": 42, "aperture": 0.0012, "maxblur": 0.007 },
      // Shot 11 (217.50-220.60): Snappy close-up on CD PLAYER GUY bobbing head & guarding silver Discman!
      { "t": 217.50, "cut": true, "pos": [0.42, 1.98, -0.35], "look": [-0.82, 1.45, -2.45], "fov": 38, "aperture": 0.0018, "maxblur": 0.009, "ease": "easeOut" },
      { "t": 220.55, "pos": [0.22, 1.98, -0.62], "look": [-0.82, 1.45, -2.45], "fov": 35, "aperture": 0.0020, "maxblur": 0.010 },
      // Shot 12 (220.60-223.40): Snappy close-up on PAPERBACK NOVEL READER absorbed in her book!
      { "t": 220.60, "cut": true, "pos": [-0.45, 2.0, 0.85], "look": [0.85, 1.45, -0.78], "fov": 38, "aperture": 0.0018, "maxblur": 0.009, "ease": "smooth" },
      { "t": 223.35, "pos": [-0.28, 2.0, 0.55], "look": [0.85, 1.45, -0.78], "fov": 36, "aperture": 0.0020, "maxblur": 0.010 },
      // Shot 13 (223.40-226.40): Snappy shot of TWO COMPLETE STRANGERS smiling & actively talking across the aisle!
      { "t": 223.40, "cut": true, "pos": [0.0, 1.78, 3.95], "look": [0.0, 1.42, 2.05], "fov": 44, "aperture": 0.0012, "maxblur": 0.007, "ease": "smooth" },
      { "t": 226.35, "pos": [0.0, 1.74, 3.55], "look": [0.0, 1.42, 2.05], "fov": 42, "aperture": 0.0014, "maxblur": 0.008 },
      // Shot 14 (226.40-228.40): Warm reaction close-up on Hero smiling slightly as the bus rolls on!
      { "t": 226.40, "cut": true, "pos": [-0.52, 1.76, 3.25], "look": [0.08, 1.64, 2.05], "fov": 38, "aperture": 0.0022, "maxblur": 0.011, "ease": "smooth" },
      { "t": 228.40, "pos": [-0.38, 1.74, 2.98], "look": [0.08, 1.64, 2.05], "fov": 35, "aperture": 0.0024, "maxblur": 0.012 }
    ],
    "heroCues": [
      { "t": 175.18, "pos": [-3.55, 0.16, -5.25], "rotY": 0.35, "pose": "cash_envelope", "expr": "thinking", "vfx": "cash_thought" },
      // Walks smoothly over to the Bus 42 paper timetable post while pigeon bonks shelter glass!
      { "t": 190.40, "pos": [-3.55, 0.16, -5.25], "rotY": 1.15, "pose": "walk", "expr": "worried", "vfx": "none" },
      { "t": 192.40, "pos": [-3.05, 0.16, -5.55], "rotY": 0.45, "pose": "cash_envelope", "expr": "worried", "vfx": "none" },
      { "t": 203.20, "pos": [-3.05, 0.16, -5.55], "rotY": 1.25, "pose": "idle", "expr": "exhausted", "vfx": "none" },
      // Hard cut inside the moving bus aisle!
      { "t": 208.80, "pos": [0.08, 0.0, 2.05], "rotY": 2.95, "pose": "cash_envelope", "expr": "exhausted", "vfx": "none", "teleport": true },
      { "t": 226.40, "pos": [0.08, 0.0, 2.05], "rotY": -0.35, "pose": "cash_envelope", "expr": "happy", "vfx": "none" }
    ]
  },
  {
    "id": "act2c_maps_and_mailbox",
    "title": "Act 2C: Giant Paper Maps, Knocking Doors & 4-Day Letters",
    "startSec": 228.4,
    "endSec": 278.5,
    "set": "setB",
    "mood": "sunny_day",
    "cameraPath": [
      {
        "t": 228.4,
        "pos": [
          1.8,
          1.85,
          3.2
        ],
        "look": [
          3.6,
          1.48,
          -3.8
        ],
        "fov": 42,
        "aperture": 0.0014,
        "maxblur": 0.009
      },
      {
        "t": 249.08,
        "pos": [
          4.2,
          1.75,
          1.4
        ],
        "look": [
          5.2,
          1.65,
          -5.6
        ],
        "fov": 40,
        "aperture": 0.0018,
        "maxblur": 0.01
      },
      {
        "t": 263.08000000000004,
        "pos": [
          1.6,
          1.62,
          0.85
        ],
        "look": [
          3.0,
          1.32,
          -2.55
        ],
        "fov": 38,
        "aperture": 0.002,
        "maxblur": 0.011
      },
      {
        "t": 278.5,
        "pos": [
          3.8,
          2.55,
          6.2
        ],
        "look": [
          4.5,
          1.65,
          -4.5
        ],
        "fov": 46,
        "aperture": 0.0005,
        "maxblur": 0.004
      }
    ],
    "heroCues": [
      {
        "t": 228.4,
        "pos": [
          3.5,
          0.18,
          -3.8
        ],
        "rotY": 0.25,
        "pose": "shrug",
        "expr": "panicked",
        "vfx": "gps_lost"
      },
      {
        "t": 249.08,
        "pos": [
          5.35,
          0.54,
          -5.4
        ],
        "rotY": 3.05,
        "pose": "waving_taxi",
        "expr": "exhausted",
        "vfx": "none"
      },
      {
        "t": 261.08000000000004,
        "pos": [
          2.25,
          0.18,
          -2.6
        ],
        "rotY": 0.75,
        "pose": "cash_envelope",
        "expr": "smug",
        "vfx": "none"
      }
    ]
  },
  {
    "id": "act2d_local_shop",
    "title": "Act 2D: Shopping Without Reviews",
    "startSec": 278.5,
    "endSec": 308.26,
    "set": "setF",
    "mood": "morning_day",
    "cameraPath": [
      {
        "t": 278.5,
        "pos": [
          0.0,
          2.45,
          5.2
        ],
        "look": [
          0.0,
          1.35,
          -1.8
        ],
        "fov": 48,
        "aperture": 0.0005,
        "maxblur": 0.004
      },
      {
        "t": 287.5,
        "pos": [
          0.95,
          1.68,
          1.75
        ],
        "look": [
          4.2,
          1.55,
          -0.45
        ],
        "fov": 44,
        "aperture": 0.0014,
        "maxblur": 0.008
      },
      {
        "t": 295.5,
        "pos": [
          0.35,
          1.55,
          0.85
        ],
        "look": [
          -0.15,
          1.38,
          -2.5
        ],
        "fov": 40,
        "aperture": 0.002,
        "maxblur": 0.011
      },
      {
        "t": 308.26,
        "pos": [
          -0.55,
          1.85,
          2.65
        ],
        "look": [
          -0.2,
          1.35,
          -2.2
        ],
        "fov": 44,
        "aperture": 0.0012,
        "maxblur": 0.008
      }
    ],
    "heroCues": [
      {
        "t": 278.5,
        "pos": [
          -0.55,
          0.0,
          -0.95
        ],
        "rotY": 2.9,
        "pose": "idle",
        "expr": "thinking",
        "vfx": "reviews_vanish"
      },
      {
        "t": 292.5,
        "pos": [
          -0.55,
          0.0,
          -0.95
        ],
        "rotY": 2.9,
        "pose": "shrug",
        "expr": "worried",
        "vfx": "reviews_vanish",
        "talk": true
      }
    ]
  },
  {
    "id": "act2e_office_library",
    "title": "Act 2E: Fax Machines, Filing Cabinets & Heavy Textbooks",
    "startSec": 308.26,
    "endSec": 327.74,
    "set": "setE",
    "mood": "morning_day",
    "cameraPath": [
      {
        "t": 308.26,
        "pos": [
          -0.6,
          1.72,
          2.4
        ],
        "look": [
          -2.5,
          1.28,
          -1.6
        ],
        "fov": 42,
        "aperture": 0.0014,
        "maxblur": 0.008
      },
      {
        "t": 319.26,
        "pos": [
          0.2,
          2.55,
          5.4
        ],
        "look": [
          0.0,
          1.35,
          -1.6
        ],
        "fov": 48,
        "aperture": 0.0005,
        "maxblur": 0.004
      },
      {
        "t": 327.74,
        "pos": [
          0.65,
          1.75,
          2.45
        ],
        "look": [
          2.45,
          1.35,
          -1.4
        ],
        "fov": 42,
        "aperture": 0.0016,
        "maxblur": 0.009
      }
    ],
    "heroCues": [
      {
        "t": 308.26,
        "pos": [
          -0.45,
          0.0,
          -0.55
        ],
        "rotY": -0.65,
        "pose": "shrug",
        "expr": "exhausted",
        "vfx": "none"
      },
      {
        "t": 320.26,
        "pos": [
          0.85,
          0.0,
          -0.55
        ],
        "rotY": 0.85,
        "pose": "reading_book",
        "expr": "worried",
        "vfx": "none"
      }
    ]
  },
  {
    "id": "act2f_dvd_rental_night",
    "title": "Act 2F: Friday Night DVD Rental Store",
    "startSec": 327.74,
    "endSec": 338.12,
    "set": "setB",
    "mood": "evening_neon",
    "cameraPath": [
      {
        "t": 327.74,
        "pos": [
          8.6,
          2.6,
          5.2
        ],
        "look": [
          11.6,
          2.25,
          -6.5
        ],
        "fov": 46,
        "aperture": 0.0006,
        "maxblur": 0.005
      },
      {
        "t": 338.12,
        "pos": [
          11.3,
          1.95,
          0.2
        ],
        "look": [
          11.8,
          1.85,
          -6.4
        ],
        "fov": 40,
        "aperture": 0.0018,
        "maxblur": 0.01
      }
    ],
    "heroCues": [
      {
        "t": 327.74,
        "pos": [
          10.4,
          0.18,
          -4.4
        ],
        "rotY": 0.35,
        "pose": "walk",
        "expr": "happy",
        "vfx": "none"
      },
      {
        "t": 333.74,
        "pos": [
          11.4,
          0.18,
          -4.6
        ],
        "rotY": 2.95,
        "pose": "idle",
        "expr": "happy",
        "vfx": "none"
      }
    ]
  },
  {
    "id": "act2g_living_room_photos_debate",
    "title": "Act 2G: Printed Photos & The 2008 Movie Argument",
    "startSec": 338.12,
    "endSec": 363.18,
    "set": "setG",
    "mood": "warm_night",
    "cameraPath": [
      {
        "t": 338.12,
        "pos": [
          -0.45,
          1.55,
          1.85
        ],
        "look": [
          -2.2,
          1.02,
          -1.2
        ],
        "fov": 42,
        "aperture": 0.0016,
        "maxblur": 0.009
      },
      {
        "t": 344.52,
        "pos": [
          0.1,
          2.45,
          5.2
        ],
        "look": [
          0.4,
          1.25,
          -1.5
        ],
        "fov": 48,
        "aperture": 0.0005,
        "maxblur": 0.004
      },
      {
        "t": 348.02,
        "pos": [
          1.55,
          1.62,
          2.25
        ],
        "look": [
          2.25,
          1.28,
          -1.05
        ],
        "fov": 40,
        "aperture": 0.0022,
        "maxblur": 0.012
      },
      {
        "t": 363.18,
        "pos": [
          2.15,
          1.58,
          1.95
        ],
        "look": [
          1.85,
          1.32,
          -1.05
        ],
        "fov": 38,
        "aperture": 0.0024,
        "maxblur": 0.013
      }
    ],
    "heroCues": [
      {
        "t": 338.12,
        "pos": [
          -0.65,
          0.0,
          -0.95
        ],
        "rotY": -1.15,
        "pose": "reading_book",
        "expr": "happy",
        "vfx": "none"
      },
      {
        "t": 346.02,
        "pos": [
          1.15,
          0.0,
          -0.95
        ],
        "rotY": 1.35,
        "pose": "shrug",
        "expr": "glare",
        "vfx": "debate_2008",
        "talk": true
      }
    ]
  },
  {
    "id": "act3_year1_rooftop_peace",
    "title": "Act 3: One Year Later \u2014 More Alive Than Ever",
    "startSec": 363.18,
    "endSec": 413.84,
    "set": "setD",
    "mood": "starry_night",
    "chapterTitle": "1 YEAR LATER",
    "chapterDuration": 3.5,
    "fadeInSec": 0.9,
    "cameraPath": [
      {
        "t": 363.18,
        "pos": [
          7.8,
          5.2,
          7.2
        ],
        "look": [
          -1.2,
          0.9,
          -4.2
        ],
        "fov": 48,
        "aperture": 0.0004,
        "maxblur": 0.004
      },
      {
        "t": 381.18,
        "pos": [
          3.2,
          2.25,
          4.2
        ],
        "look": [
          -0.2,
          1.35,
          -2.2
        ],
        "fov": 44,
        "aperture": 0.0012,
        "maxblur": 0.008
      },
      {
        "t": 399.18,
        "pos": [
          1.45,
          1.58,
          -0.55
        ],
        "look": [
          0.0,
          1.42,
          -2.85
        ],
        "fov": 38,
        "aperture": 0.0028,
        "maxblur": 0.015
      },
      {
        "t": 413.84,
        "pos": [
          -1.85,
          1.75,
          1.45
        ],
        "look": [
          0.4,
          1.65,
          -5.5
        ],
        "fov": 42,
        "aperture": 0.0016,
        "maxblur": 0.01
      }
    ],
    "heroCues": [
      {
        "t": 363.18,
        "pos": [
          0.0,
          0.0,
          -2.85
        ],
        "rotY": 0.35,
        "pose": "idle",
        "expr": "relieved",
        "vfx": "none"
      },
      {
        "t": 389.18,
        "pos": [
          0.0,
          0.0,
          -2.85
        ],
        "rotY": 0.15,
        "pose": "idle",
        "expr": "happy",
        "vfx": "none"
      }
    ]
  },
  {
    "id": "act4_twist_ending",
    "title": "Act 4: Quiet Tuesday Night \u2014 The Internet Is Back?!",
    "startSec": 413.84,
    "endSec": 479.96,
    "set": "setA",
    "mood": "warm_night",
    "chapterTitle": "ONE QUIET TUESDAY NIGHT...",
    "chapterDuration": 3.0,
    "fadeInSec": 0.7,
    "cameraPath": [
      {
        "t": 413.84,
        "pos": [
          0.35,
          1.85,
          2.95
        ],
        "look": [
          -1.65,
          1.15,
          -0.85
        ],
        "fov": 44,
        "aperture": 0.0014,
        "maxblur": 0.009
      },
      {
        "t": 424.84,
        "pos": [
          -0.45,
          1.55,
          0.65
        ],
        "look": [
          0.95,
          1.12,
          -2.65
        ],
        "fov": 40,
        "aperture": 0.002,
        "maxblur": 0.011
      },
      {
        "t": 439.46,
        "pos": [
          0.45,
          1.75,
          2.45
        ],
        "look": [
          -0.35,
          1.42,
          -0.55
        ],
        "fov": 42,
        "aperture": 0.0018,
        "maxblur": 0.01
      },
      {
        "t": 458.54,
        "pos": [
          -0.15,
          1.54,
          0.95
        ],
        "look": [
          -0.35,
          1.46,
          -0.55
        ],
        "fov": 34,
        "aperture": 0.0032,
        "maxblur": 0.015
      },
      {
        "t": 479.96,
        "pos": [
          -0.12,
          1.54,
          0.78
        ],
        "look": [
          -0.35,
          1.46,
          -0.55
        ],
        "fov": 33,
        "aperture": 0.0034,
        "maxblur": 0.016
      }
    ],
    "heroCues": [
      {
        "t": 413.84,
        "pos": [
          -1.45,
          0.0,
          -0.55
        ],
        "rotY": 0.45,
        "pose": "reading_book",
        "expr": "relieved",
        "vfx": "none"
      },
      {
        "t": 425.84,
        "pos": [
          -0.35,
          0.0,
          -0.55
        ],
        "rotY": 0.25,
        "pose": "phone_glow",
        "expr": "shocked",
        "vfx": "none"
      },
      {
        "t": 439.46,
        "pos": [
          -0.35,
          0.0,
          -0.55
        ],
        "rotY": 0.15,
        "pose": "panic_burst",
        "expr": "panicked",
        "vfx": "notif_storm"
      },
      {
        "t": 458.54,
        "pos": [
          -0.35,
          0.0,
          -0.55
        ],
        "rotY": 0.1,
        "pose": "phone_glow",
        "expr": "smug",
        "vfx": "gold_question",
        "talk": true
      }
    ]
  }
];

export const EP2_CAPTIONS: CaptionCue[] = [
  {
    "startSec": 0.0,
    "endSec": 2.42,
    "text": "At 7:02 tomorrow morning, every phone"
  },
  {
    "startSec": 2.34,
    "endSec": 4.24,
    "text": "on Earth freezes at the exact"
  },
  {
    "startSec": 4.16,
    "endSec": 4.88,
    "text": "same second."
  },
  {
    "startSec": 5.32,
    "endSec": 6.16,
    "text": "No loading circle."
  },
  {
    "startSec": 6.46,
    "endSec": 7.24,
    "text": "No signal bars."
  },
  {
    "startSec": 7.68,
    "endSec": 9.88,
    "text": "Just two cold words glowing in"
  },
  {
    "startSec": 9.8,
    "endSec": 11.52,
    "text": "the dark: No Service."
  },
  {
    "startSec": 12.1,
    "endSec": 12.98,
    "text": "Not for ten minutes."
  },
  {
    "startSec": 13.36,
    "endSec": 14.14,
    "text": "Not for a day."
  },
  {
    "startSec": 14.66,
    "endSec": 16.9,
    "text": "Forever. And in the next seventy-two"
  },
  {
    "startSec": 16.82,
    "endSec": 18.84,
    "text": "hours, you're about to discover just"
  },
  {
    "startSec": 18.76,
    "endSec": 20.38,
    "text": "how much of your life quietly"
  },
  {
    "startSec": 20.3,
    "endSec": 21.36,
    "text": "vanishes with it."
  },
  {
    "startSec": 21.88,
    "endSec": 23.66,
    "text": "At minute one, nobody panics."
  },
  {
    "startSec": 23.94,
    "endSec": 25.78,
    "text": "Everyone runs the exact same ritual."
  },
  {
    "startSec": 25.7,
    "endSec": 27.72,
    "text": "You flick Airplane Mode on and"
  },
  {
    "startSec": 27.64,
    "endSec": 29.78,
    "text": "off. Unplug your blinking red router,"
  },
  {
    "startSec": 30.02,
    "endSec": 31.52,
    "text": "count to ten, plug it back"
  },
  {
    "startSec": 31.44,
    "endSec": 33.6,
    "text": "in. You pace around holding your"
  },
  {
    "startSec": 33.52,
    "endSec": 34.8,
    "text": "phone near the ceiling like an"
  },
  {
    "startSec": 34.72,
    "endSec": 37.0,
    "text": "old TV antenna, convinced the signal"
  },
  {
    "startSec": 36.92,
    "endSec": 38.28,
    "text": "is just weak in your room."
  },
  {
    "startSec": 38.62,
    "endSec": 40.4,
    "text": "By minute fifteen, you try calling"
  },
  {
    "startSec": 40.32,
    "endSec": 42.54,
    "text": "your internet provider\u2014and realize even the"
  },
  {
    "startSec": 42.46,
    "endSec": 43.46,
    "text": "phone line is dead."
  },
  {
    "startSec": 43.94,
    "endSec": 45.36,
    "text": "Then you step outside\u2026"
  },
  {
    "startSec": 45.28,
    "endSec": 47.08,
    "text": "and your stomach drops."
  },
  {
    "startSec": 47.54,
    "endSec": 50.24,
    "text": "The entire street is frozen, staring"
  },
  {
    "startSec": 50.16,
    "endSec": 51.12,
    "text": "at dark glass."
  },
  {
    "startSec": 51.56,
    "endSec": 53.14,
    "text": "Traffic lights are stuck on red,"
  },
  {
    "startSec": 53.42,
    "endSec": 54.94,
    "text": "drivers are leaning on their horns,"
  },
  {
    "startSec": 54.86,
    "endSec": 56.78,
    "text": "and delivery riders are stranded on"
  },
  {
    "startSec": 56.7,
    "endSec": 58.68,
    "text": "the curb because their GPS vanished"
  },
  {
    "startSec": 58.6,
    "endSec": 60.8,
    "text": "mid-trip. You step into a corner"
  },
  {
    "startSec": 60.72,
    "endSec": 62.28,
    "text": "caf\u00e9 and tap your phone for"
  },
  {
    "startSec": 62.2,
    "endSec": 63.68,
    "text": "coffee. Declined."
  },
  {
    "startSec": 64.08,
    "endSec": 64.64,
    "text": "Debit card?"
  },
  {
    "startSec": 65.04,
    "endSec": 67.64,
    "text": "Declined. Every payment terminal needs the"
  },
  {
    "startSec": 67.56,
    "endSec": 68.96,
    "text": "internet just to ask your bank"
  },
  {
    "startSec": 68.88,
    "endSec": 69.6,
    "text": "if you have money."
  },
  {
    "startSec": 70.08,
    "endSec": 72.14,
    "text": "Within an hour, shopkeepers are taping"
  },
  {
    "startSec": 72.06,
    "endSec": 74.5,
    "text": "handwritten \"Cash Only\" signs across every"
  },
  {
    "startSec": 74.42,
    "endSec": 76.8,
    "text": "window. Panic hits the banks next."
  },
  {
    "startSec": 77.3,
    "endSec": 79.08,
    "text": "Lines stretch three blocks down the"
  },
  {
    "startSec": 79.0,
    "endSec": 81.28,
    "text": "street\u2014until the ATMs go blank too,"
  },
  {
    "startSec": 81.2,
    "endSec": 83.12,
    "text": "because even they can't verify your"
  },
  {
    "startSec": 83.04,
    "endSec": 85.52,
    "text": "balance. Overhead, flights halt."
  },
  {
    "startSec": 85.9,
    "endSec": 87.44,
    "text": "Live news turns to static."
  },
  {
    "startSec": 87.88,
    "endSec": 89.94,
    "text": "People drag dusty battery radios out"
  },
  {
    "startSec": 89.86,
    "endSec": 91.86,
    "text": "of closets until a crackling voice"
  },
  {
    "startSec": 91.78,
    "endSec": 94.74,
    "text": "confirms the unthinkable: the global network"
  },
  {
    "startSec": 94.66,
    "endSec": 97.0,
    "text": "is gone\u2014and it's not coming back."
  },
  {
    "startSec": 97.54,
    "endSec": 99.02,
    "text": "At first, it feels like the"
  },
  {
    "startSec": 98.94,
    "endSec": 99.6,
    "text": "end of the world."
  },
  {
    "startSec": 100.2,
    "endSec": 101.82,
    "text": "Then\u2026 humans adapt."
  },
  {
    "startSec": 101.74,
    "endSec": 103.68,
    "text": "Fast-forward one month."
  },
  {
    "startSec": 103.98,
    "endSec": 105.68,
    "text": "The chaos has settled, and life"
  },
  {
    "startSec": 105.6,
    "endSec": 106.64,
    "text": "still has to move."
  },
  {
    "startSec": 106.98,
    "endSec": 108.42,
    "text": "So what does a completely normal"
  },
  {
    "startSec": 108.34,
    "endSec": 109.72,
    "text": "day look like when the internet"
  },
  {
    "startSec": 109.64,
    "endSec": 110.46,
    "text": "doesn't exist?"
  },
  {
    "startSec": 110.38,
    "endSec": 111.9,
    "text": "You wake up at seven."
  },
  {
    "startSec": 112.28,
    "endSec": 113.98,
    "text": "Out of pure muscle memory, your"
  },
  {
    "startSec": 113.9,
    "endSec": 115.3,
    "text": "thumb reaches for your phone to"
  },
  {
    "startSec": 115.22,
    "endSec": 116.34,
    "text": "check the weather and news\u2026"
  },
  {
    "startSec": 116.26,
    "endSec": 118.16,
    "text": "and taps a useless brick of"
  },
  {
    "startSec": 118.08,
    "endSec": 119.66,
    "text": "glass. Want to know if you"
  },
  {
    "startSec": 119.58,
    "endSec": 120.12,
    "text": "need a jacket?"
  },
  {
    "startSec": 120.46,
    "endSec": 122.02,
    "text": "You push the window open, stick"
  },
  {
    "startSec": 121.94,
    "endSec": 123.62,
    "text": "your hand outside, stare at the"
  },
  {
    "startSec": 123.54,
    "endSec": 124.7,
    "text": "clouds, and guess."
  },
  {
    "startSec": 125.24,
    "endSec": 127.16,
    "text": "Next, you head to the bathroom\u2014and"
  },
  {
    "startSec": 127.08,
    "endSec": 129.0,
    "text": "hit your first brutal reality check."
  },
  {
    "startSec": 129.42,
    "endSec": 129.98,
    "text": "No TikTok."
  },
  {
    "startSec": 130.44,
    "endSec": 131.02,
    "text": "No Shorts."
  },
  {
    "startSec": 131.32,
    "endSec": 133.02,
    "text": "No endless feed to scroll while"
  },
  {
    "startSec": 132.94,
    "endSec": 133.54,
    "text": "you sit there."
  },
  {
    "startSec": 133.98,
    "endSec": 136.94,
    "text": "Congratulations: humanity has officially returned to"
  },
  {
    "startSec": 136.86,
    "endSec": 138.3,
    "text": "the ancient art of reading the"
  },
  {
    "startSec": 138.22,
    "endSec": 139.5,
    "text": "ingredients on the back of a"
  },
  {
    "startSec": 139.42,
    "endSec": 140.14,
    "text": "shampoo bottle."
  },
  {
    "startSec": 140.58,
    "endSec": 141.86,
    "text": "In the kitchen, you spot a"
  },
  {
    "startSec": 141.78,
    "endSec": 143.46,
    "text": "slow leak dripping under your sink."
  },
  {
    "startSec": 143.84,
    "endSec": 146.64,
    "text": "Before? Five-second Google search, two-minute YouTube"
  },
  {
    "startSec": 146.56,
    "endSec": 147.7,
    "text": "tutorial, fixed!"
  },
  {
    "startSec": 148.26,
    "endSec": 149.92,
    "text": "Now? You stare at that pipe"
  },
  {
    "startSec": 149.84,
    "endSec": 151.12,
    "text": "in complete silence."
  },
  {
    "startSec": 151.6,
    "endSec": 153.72,
    "text": "Without video tutorials for every skill"
  },
  {
    "startSec": 153.64,
    "endSec": 155.18,
    "text": "on Earth, you either walk to"
  },
  {
    "startSec": 155.1,
    "endSec": 156.68,
    "text": "the public library for a dusty"
  },
  {
    "startSec": 156.6,
    "endSec": 157.54,
    "text": "home-repair book\u2026"
  },
  {
    "startSec": 157.84,
    "endSec": 159.82,
    "text": "or instantly become best friends with"
  },
  {
    "startSec": 159.74,
    "endSec": 161.58,
    "text": "the one grumpy old neighbor who"
  },
  {
    "startSec": 161.5,
    "endSec": 162.84,
    "text": "actually knows how to fix things."
  },
  {
    "startSec": 163.4,
    "endSec": 165.28,
    "text": "Before leaving, you check the giant"
  },
  {
    "startSec": 165.2,
    "endSec": 166.84,
    "text": "paper calendar taped to your wall,"
  },
  {
    "startSec": 166.98,
    "endSec": 168.16,
    "text": "covered in red circles."
  },
  {
    "startSec": 168.08,
    "endSec": 170.4,
    "text": "Because without phone reminders, if you"
  },
  {
    "startSec": 170.32,
    "endSec": 171.82,
    "text": "forgot to circle your best friend's"
  },
  {
    "startSec": 171.74,
    "endSec": 173.48,
    "text": "birthday in ink, you just ruined"
  },
  {
    "startSec": 173.4,
    "endSec": 174.48,
    "text": "a ten-year friendship."
  },
  {
    "startSec": 175.18,
    "endSec": 176.74,
    "text": "Now comes the part nobody thinks"
  },
  {
    "startSec": 176.66,
    "endSec": 178.62,
    "text": "about until it hits them: sending"
  },
  {
    "startSec": 178.54,
    "endSec": 180.62,
    "text": "money. Imagine you owe your friend"
  },
  {
    "startSec": 180.54,
    "endSec": 182.82,
    "text": "fifty dollars, or family across town"
  },
  {
    "startSec": 182.74,
    "endSec": 183.86,
    "text": "urgently needs cash."
  },
  {
    "startSec": 184.32,
    "endSec": 186.52,
    "text": "Before? Open an app, tap three"
  },
  {
    "startSec": 186.44,
    "endSec": 188.92,
    "text": "buttons, instant transfer: done in four"
  },
  {
    "startSec": 188.84,
    "endSec": 190.14,
    "text": "seconds. Now?"
  },
  {
    "startSec": 190.46,
    "endSec": 191.46,
    "text": "No mobile banking."
  },
  {
    "startSec": 191.76,
    "endSec": 192.62,
    "text": "No cash apps."
  },
  {
    "startSec": 192.88,
    "endSec": 194.6,
    "text": "Instead, you wait in a slow"
  },
  {
    "startSec": 194.52,
    "endSec": 196.36,
    "text": "bank line with a paper passbook,"
  },
  {
    "startSec": 196.28,
    "endSec": 198.28,
    "text": "count bills into a sealed envelope,"
  },
  {
    "startSec": 198.56,
    "endSec": 199.6,
    "text": "and walk to the bus stop."
  },
  {
    "startSec": 200.02,
    "endSec": 202.3,
    "text": "And remember\u2014no live bus-tracker app."
  },
  {
    "startSec": 202.54,
    "endSec": 203.74,
    "text": "You have no idea if the"
  },
  {
    "startSec": 203.66,
    "endSec": 205.2,
    "text": "bus is two minutes away or"
  },
  {
    "startSec": 205.12,
    "endSec": 205.78,
    "text": "just left."
  },
  {
    "startSec": 206.12,
    "endSec": 207.64,
    "text": "You simply squint down the road"
  },
  {
    "startSec": 207.56,
    "endSec": 208.3,
    "text": "and wait."
  },
  {
    "startSec": 208.8,
    "endSec": 210.36,
    "text": "Once you board for a ninety-minute"
  },
  {
    "startSec": 210.28,
    "endSec": 211.9,
    "text": "ride across town just to hand"
  },
  {
    "startSec": 211.82,
    "endSec": 214.38,
    "text": "over fifty dollars, another tiny shock"
  },
  {
    "startSec": 214.3,
    "endSec": 215.76,
    "text": "hits. No Spotify."
  },
  {
    "startSec": 216.3,
    "endSec": 216.96,
    "text": "No podcasts."
  },
  {
    "startSec": 217.5,
    "endSec": 219.38,
    "text": "Look down that aisle: one guy"
  },
  {
    "startSec": 219.3,
    "endSec": 221.08,
    "text": "guards a scratched CD player like"
  },
  {
    "startSec": 221.0,
    "endSec": 223.06,
    "text": "solid gold, someone else reads a"
  },
  {
    "startSec": 222.98,
    "endSec": 225.5,
    "text": "paperback novel, and two complete strangers"
  },
  {
    "startSec": 225.42,
    "endSec": 227.5,
    "text": "are actually making eye contact and"
  },
  {
    "startSec": 227.42,
    "endSec": 229.38,
    "text": "talking. You step off in a"
  },
  {
    "startSec": 229.3,
    "endSec": 231.82,
    "text": "neighborhood you barely know\u2014and instantly miss"
  },
  {
    "startSec": 231.74,
    "endSec": 233.54,
    "text": "that tiny blue GPS dot."
  },
  {
    "startSec": 233.98,
    "endSec": 235.86,
    "text": "You unfold a massive paper city"
  },
  {
    "startSec": 235.78,
    "endSec": 237.62,
    "text": "map that snaps across your face"
  },
  {
    "startSec": 237.54,
    "endSec": 238.14,
    "text": "in the wind."
  },
  {
    "startSec": 238.5,
    "endSec": 240.1,
    "text": "After losing a wrestling match folding"
  },
  {
    "startSec": 240.02,
    "endSec": 241.46,
    "text": "it back up, you ask a"
  },
  {
    "startSec": 241.38,
    "endSec": 242.38,
    "text": "stranger for directions."
  },
  {
    "startSec": 242.92,
    "endSec": 243.9,
    "text": "\"Easy,\" he says."
  },
  {
    "startSec": 244.24,
    "endSec": 245.66,
    "text": "\"Left at the bakery, past the"
  },
  {
    "startSec": 245.58,
    "endSec": 247.72,
    "text": "red gas station\u2014actually wait, they painted"
  },
  {
    "startSec": 247.64,
    "endSec": 249.54,
    "text": "it yellow last week!\" You hand"
  },
  {
    "startSec": 249.46,
    "endSec": 251.34,
    "text": "over the cash envelope\u2014then swing by"
  },
  {
    "startSec": 251.26,
    "endSec": 252.46,
    "text": "another friend's place nearby."
  },
  {
    "startSec": 252.94,
    "endSec": 255.14,
    "text": "Before, you'd text \"Hey, you home?\""
  },
  {
    "startSec": 255.42,
    "endSec": 257.1,
    "text": "and watch three typing dots bounce"
  },
  {
    "startSec": 257.02,
    "endSec": 258.16,
    "text": "back. Now?"
  },
  {
    "startSec": 258.48,
    "endSec": 259.92,
    "text": "You climb the stairs and knock"
  },
  {
    "startSec": 259.84,
    "endSec": 260.82,
    "text": "like it's 1995\u2026"
  },
  {
    "startSec": 261.5,
    "endSec": 263.04,
    "text": "only to realize they left twenty"
  },
  {
    "startSec": 262.96,
    "endSec": 263.54,
    "text": "minutes ago."
  },
  {
    "startSec": 263.74,
    "endSec": 265.08,
    "text": "So you scribble a note and"
  },
  {
    "startSec": 265.0,
    "endSec": 265.82,
    "text": "tape it to the door."
  },
  {
    "startSec": 266.32,
    "endSec": 267.42,
    "text": "And keeping up with someone in"
  },
  {
    "startSec": 267.34,
    "endSec": 267.94,
    "text": "another city?"
  },
  {
    "startSec": 268.36,
    "endSec": 270.1,
    "text": "You're back to buying envelopes, licking"
  },
  {
    "startSec": 270.02,
    "endSec": 272.22,
    "text": "stamps, dropping handwritten letters in a"
  },
  {
    "startSec": 272.14,
    "endSec": 274.38,
    "text": "street mailbox, and waiting four whole"
  },
  {
    "startSec": 274.3,
    "endSec": 275.8,
    "text": "days just to get a reply"
  },
  {
    "startSec": 275.72,
    "endSec": 277.98,
    "text": "saying: \"Haha yeah, I'm free Saturday.\""
  },
  {
    "startSec": 278.5,
    "endSec": 280.14,
    "text": "Even shopping flips overnight."
  },
  {
    "startSec": 280.54,
    "endSec": 281.82,
    "text": "Need new headphones or shoes?"
  },
  {
    "startSec": 281.74,
    "endSec": 284.58,
    "text": "No two-day shipping\u2014and no scrolling through"
  },
  {
    "startSec": 284.5,
    "endSec": 286.4,
    "text": "two thousand five-star reviews first."
  },
  {
    "startSec": 286.82,
    "endSec": 288.1,
    "text": "You walk into a real shop,"
  },
  {
    "startSec": 288.28,
    "endSec": 289.54,
    "text": "turn the box in your hands,"
  },
  {
    "startSec": 289.76,
    "endSec": 290.94,
    "text": "and look the clerk dead in"
  },
  {
    "startSec": 290.86,
    "endSec": 292.28,
    "text": "the eye: \"Be honest\u2026"
  },
  {
    "startSec": 292.66,
    "endSec": 295.1,
    "text": "is this actually good?\" Hungry at"
  },
  {
    "startSec": 295.02,
    "endSec": 295.7,
    "text": "eleven at night?"
  },
  {
    "startSec": 296.08,
    "endSec": 297.6,
    "text": "No delivery apps showing a little"
  },
  {
    "startSec": 297.52,
    "endSec": 298.76,
    "text": "car approaching your door."
  },
  {
    "startSec": 299.18,
    "endSec": 300.64,
    "text": "You cook from a stained paper"
  },
  {
    "startSec": 300.56,
    "endSec": 302.74,
    "text": "cookbook, walk down the block, or"
  },
  {
    "startSec": 302.66,
    "endSec": 304.12,
    "text": "dig through a drawer of crumpled"
  },
  {
    "startSec": 304.04,
    "endSec": 305.8,
    "text": "takeout flyers and call on a"
  },
  {
    "startSec": 305.72,
    "endSec": 307.6,
    "text": "landline\u2014praying it isn't busy."
  },
  {
    "startSec": 308.26,
    "endSec": 310.16,
    "text": "Work and school transform just as"
  },
  {
    "startSec": 310.08,
    "endSec": 312.78,
    "text": "fast. No Zoom, no Slack, no"
  },
  {
    "startSec": 312.7,
    "endSec": 315.16,
    "text": "cloud docs, and no AI summarizing"
  },
  {
    "startSec": 315.08,
    "endSec": 316.66,
    "text": "thirty pages in three seconds."
  },
  {
    "startSec": 317.14,
    "endSec": 318.9,
    "text": "Offices fill back up with metal"
  },
  {
    "startSec": 318.82,
    "endSec": 321.46,
    "text": "filing cabinets, loud fax machines, and"
  },
  {
    "startSec": 321.38,
    "endSec": 324.68,
    "text": "real in-person meetings\u2014while students haul backpacks"
  },
  {
    "startSec": 324.6,
    "endSec": 326.74,
    "text": "stuffed with heavy textbooks and handwritten"
  },
  {
    "startSec": 326.66,
    "endSec": 329.36,
    "text": "notebooks. When Friday night arrives, there's"
  },
  {
    "startSec": 329.28,
    "endSec": 330.88,
    "text": "no Netflix menu to scroll for"
  },
  {
    "startSec": 330.8,
    "endSec": 331.4,
    "text": "forty minutes."
  },
  {
    "startSec": 331.82,
    "endSec": 333.28,
    "text": "You walk to a packed local"
  },
  {
    "startSec": 333.2,
    "endSec": 335.24,
    "text": "DVD rental store, where half the"
  },
  {
    "startSec": 335.16,
    "endSec": 336.7,
    "text": "neighborhood is racing for the last"
  },
  {
    "startSec": 336.62,
    "endSec": 337.66,
    "text": "copy of the new movie."
  },
  {
    "startSec": 338.12,
    "endSec": 339.26,
    "text": "Want to share a cool sunset"
  },
  {
    "startSec": 339.18,
    "endSec": 340.9,
    "text": "photo? You don't post it for"
  },
  {
    "startSec": 340.82,
    "endSec": 342.56,
    "text": "likes\u2014you print it at a photo"
  },
  {
    "startSec": 342.48,
    "endSec": 344.14,
    "text": "shop, slide it into an album,"
  },
  {
    "startSec": 344.38,
    "endSec": 345.4,
    "text": "and pass it around the living"
  },
  {
    "startSec": 345.32,
    "endSec": 347.38,
    "text": "room. And maybe the funniest loss"
  },
  {
    "startSec": 347.3,
    "endSec": 349.16,
    "text": "isn't even big\u2014it's tiny."
  },
  {
    "startSec": 349.6,
    "endSec": 350.98,
    "text": "You can no longer settle a"
  },
  {
    "startSec": 350.9,
    "endSec": 352.04,
    "text": "dumb argument with Google."
  },
  {
    "startSec": 352.5,
    "endSec": 353.94,
    "text": "When your friend swears an actor"
  },
  {
    "startSec": 353.86,
    "endSec": 355.54,
    "text": "was in a 2008 movie and"
  },
  {
    "startSec": 355.46,
    "endSec": 357.42,
    "text": "you swear he wasn't, nobody can"
  },
  {
    "startSec": 357.34,
    "endSec": 358.42,
    "text": "check in three seconds."
  },
  {
    "startSec": 358.8,
    "endSec": 360.78,
    "text": "You just argue passionately for forty"
  },
  {
    "startSec": 360.7,
    "endSec": 362.42,
    "text": "minutes\u2026 and go to bed never"
  },
  {
    "startSec": 362.34,
    "endSec": 363.26,
    "text": "knowing who was right."
  },
  {
    "startSec": 363.18,
    "endSec": 365.52,
    "text": "Fast-forward one full year."
  },
  {
    "startSec": 365.92,
    "endSec": 367.68,
    "text": "Everyone assumed losing the internet would"
  },
  {
    "startSec": 367.6,
    "endSec": 368.7,
    "text": "destroy society."
  },
  {
    "startSec": 368.62,
    "endSec": 371.58,
    "text": "And sure\u2014global markets slowed down, remote"
  },
  {
    "startSec": 371.5,
    "endSec": 373.64,
    "text": "jobs vanished, and quick errands started"
  },
  {
    "startSec": 373.56,
    "endSec": 375.34,
    "text": "taking hours instead of milliseconds."
  },
  {
    "startSec": 375.84,
    "endSec": 377.58,
    "text": "Yet look closely at the city"
  },
  {
    "startSec": 377.5,
    "endSec": 378.34,
    "text": "one year later."
  },
  {
    "startSec": 378.86,
    "endSec": 380.34,
    "text": "Nobody lies awake at two in"
  },
  {
    "startSec": 380.26,
    "endSec": 382.5,
    "text": "the morning doomscrolling bad news or"
  },
  {
    "startSec": 382.42,
    "endSec": 383.9,
    "text": "comparing their real life to a"
  },
  {
    "startSec": 383.82,
    "endSec": 384.9,
    "text": "stranger's highlight reel."
  },
  {
    "startSec": 385.34,
    "endSec": 387.7,
    "text": "Your brain stops chasing ten-second dopamine"
  },
  {
    "startSec": 387.62,
    "endSec": 389.76,
    "text": "hits. Your attention span heals."
  },
  {
    "startSec": 390.3,
    "endSec": 391.9,
    "text": "Evenings feel twice as long."
  },
  {
    "startSec": 392.3,
    "endSec": 393.94,
    "text": "You memorize your best friend's phone"
  },
  {
    "startSec": 393.86,
    "endSec": 394.44,
    "text": "number again."
  },
  {
    "startSec": 394.82,
    "endSec": 396.06,
    "text": "You know your neighbors' names."
  },
  {
    "startSec": 396.52,
    "endSec": 398.5,
    "text": "Kids play outside until the streetlights"
  },
  {
    "startSec": 398.42,
    "endSec": 401.04,
    "text": "flicker on, caf\u00e9s and bookstores overflow,"
  },
  {
    "startSec": 401.56,
    "endSec": 403.18,
    "text": "and nobody glances down at a"
  },
  {
    "startSec": 403.1,
    "endSec": 404.8,
    "text": "glowing screen every thirty seconds."
  },
  {
    "startSec": 405.34,
    "endSec": 406.04,
    "text": "Weirdly enough\u2026"
  },
  {
    "startSec": 406.42,
    "endSec": 408.68,
    "text": "the world got slower, harder, and"
  },
  {
    "startSec": 408.6,
    "endSec": 410.8,
    "text": "way less convenient\u2014yet for the first"
  },
  {
    "startSec": 410.72,
    "endSec": 412.98,
    "text": "time in years, almost nobody feels"
  },
  {
    "startSec": 412.9,
    "endSec": 415.24,
    "text": "lonely. Then comes a quiet Tuesday"
  },
  {
    "startSec": 415.16,
    "endSec": 417.46,
    "text": "night. You're relaxing in your warm"
  },
  {
    "startSec": 417.38,
    "endSec": 419.72,
    "text": "lamp-lit bedroom, halfway through a real"
  },
  {
    "startSec": 419.64,
    "endSec": 421.82,
    "text": "paperback book, completely at peace."
  },
  {
    "startSec": 422.38,
    "endSec": 424.12,
    "text": "Across the room, your old phone"
  },
  {
    "startSec": 424.04,
    "endSec": 425.5,
    "text": "gathers dust on the corner of"
  },
  {
    "startSec": 425.42,
    "endSec": 425.92,
    "text": "your desk."
  },
  {
    "startSec": 425.84,
    "endSec": 428.5,
    "text": "Suddenly\u2014ding. You freeze."
  },
  {
    "startSec": 429.0,
    "endSec": 430.4,
    "text": "Your book drops onto the blanket."
  },
  {
    "startSec": 430.64,
    "endSec": 432.8,
    "text": "On that dusty glass, one tiny"
  },
  {
    "startSec": 432.72,
    "endSec": 434.82,
    "text": "green Wi-Fi bar flickers to life."
  },
  {
    "startSec": 435.28,
    "endSec": 437.36,
    "text": "You walk over slowly, staring in"
  },
  {
    "startSec": 437.28,
    "endSec": 440.46,
    "text": "disbelief\u2014and all at once, fifty thousand"
  },
  {
    "startSec": 440.38,
    "endSec": 442.46,
    "text": "notifications explode onto the screen."
  },
  {
    "startSec": 442.92,
    "endSec": 443.64,
    "text": "Missed messages."
  },
  {
    "startSec": 443.94,
    "endSec": 445.22,
    "text": "Emails. Group chats."
  },
  {
    "startSec": 445.52,
    "endSec": 446.24,
    "text": "Breaking news."
  },
  {
    "startSec": 446.52,
    "endSec": 448.24,
    "text": "Memes. Password resets."
  },
  {
    "startSec": 448.7,
    "endSec": 450.44,
    "text": "Wait\u2026 the internet is back?"
  },
  {
    "startSec": 450.9,
    "endSec": 452.76,
    "text": "You stand there holding that glowing"
  },
  {
    "startSec": 452.68,
    "endSec": 454.4,
    "text": "screen in one hand, while through"
  },
  {
    "startSec": 454.32,
    "endSec": 455.9,
    "text": "your window you can still hear"
  },
  {
    "startSec": 455.82,
    "endSec": 457.66,
    "text": "your neighbors laughing outside under the"
  },
  {
    "startSec": 457.58,
    "endSec": 460.7,
    "text": "stars. Be completely honest: after one"
  },
  {
    "startSec": 460.62,
    "endSec": 462.14,
    "text": "full year of real life\u2026"
  },
  {
    "startSec": 462.44,
    "endSec": 464.06,
    "text": "if that little Wi-Fi symbol popped"
  },
  {
    "startSec": 463.98,
    "endSec": 465.84,
    "text": "back up tomorrow, would you reconnect"
  },
  {
    "startSec": 465.76,
    "endSec": 467.64,
    "text": "in two seconds\u2014or leave it off"
  },
  {
    "startSec": 467.56,
    "endSec": 469.56,
    "text": "forever? Drop your answer in the"
  },
  {
    "startSec": 469.48,
    "endSec": 472.24,
    "text": "comments, and subscribe to Nexalph Studio\u2014because"
  },
  {
    "startSec": 472.16,
    "endSec": 473.78,
    "text": "next time, we're finding out what"
  },
  {
    "startSec": 473.7,
    "endSec": 475.5,
    "text": "happens if nobody on Earth had"
  },
  {
    "startSec": 475.42,
    "endSec": 477.04,
    "text": "to pay taxes ever again."
  }
];
