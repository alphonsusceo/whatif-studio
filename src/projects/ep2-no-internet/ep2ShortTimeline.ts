import { HeroPosePreset } from "../../engine/heroCharacter";
import { HeroExpression } from "../../engine/heroFaceRig";
import { FloatingFxMode } from "../../engine/heroPropsAndBubbles";
import { Ep2MoodId, Ep2SetId } from "./ep2TimelineTypes";

export type ShortCardInsert =
  | "phone_no_service"
  | "phone_airplane"
  | "no_tiktok_shorts"
  | "shampoo_ingredients"
  | "youtube_x"
  | "venmo_vs_bus"
  | "bus_tracker"
  | "no_mom_number"
  | "zero_reviews"
  | "argue_timer"
  | "sleep_2am"
  | "wifi_green_bar"
  | "notif_storm"
  | "final_poll";

export type ShortExtraProp = "none" | "shampoo" | "product_box" | "envelope" | "book";

export type ShortCustomPose =
  | "none"
  | "wake_grab_phone"
  | "reach_ceiling_high"
  | "knock_door"
  | "hold_box_ask"
  | "beg_neighbor"
  | "sleep_bed_peaceful"
  | "sleep_bed_mad"
  | "sit_bed_read"
  | "wave_neighbor"
  | "chat_friends"
  | "squint_road"
  | "argue_hands";

export interface ShortExtraActor {
  slot: 0 | 1;
  pos: [number, number, number];
  rotY: number;
  shirtColor: string;
  skinColor: string;
  pose: "grumpy_crossed" | "wave_friendly" | "chat_laugh" | "stranded_phone";
  expr: "glare" | "happy" | "shocked" | "worried";
  talk?: boolean;
}

export interface ShortChapterSlam {
  text: string;
  accent: string;
  startSec: number;
  endSec: number;
}

export interface ShortSetTimeMap {
  fromStart: number;
  fromEnd: number;
  toStart: number;
  toEnd: number;
}

export interface ShortShot {
  id: string;
  startSec: number;
  endSec: number;
  set: Ep2SetId;
  mood: Ep2MoodId;
  camFrom: [number, number, number];
  camTo: [number, number, number];
  lookFrom: [number, number, number];
  lookTo: [number, number, number];
  fovFrom: number;
  fovTo: number;
  rollDeg?: number;
  flash?: number;
  punchZoom?: boolean;
  aperture?: number;
  maxblur?: number;
  heroPos: [number, number, number];
  heroToPos?: [number, number, number];
  heroRotY: number;
  heroPose: HeroPosePreset;
  customPose?: ShortCustomPose;
  heroExpr: HeroExpression;
  heroVfx?: FloatingFxMode;
  holdPhone?: boolean;
  extraProp?: ShortExtraProp;
  heroTalk?: boolean;
  heroVisible?: boolean;
  /** Only true when Hero is actually riding INSIDE the moving bus! (Fixes floating at bus stop!) */
  insideBus?: boolean;
  /** Optional extra interactive characters (grumpy neighbor, friendly neighbor, rooftop friends!) */
  extras?: ShortExtraActor[];
  card?: ShortCardInsert;
  setTimeMap?: ShortSetTimeMap;
  fadeInSec?: number;
}

export const EP2_SHORT_CHAPTERS: ShortChapterSlam[] = [
  { text: "7:02 AM • BLACKOUT", accent: "#ef4444", startSec: 0.05, endSec: 2.85 },
  { text: "MINUTE 1", accent: "#38bdf8", startSec: 12.36, endSec: 14.05 },
  { text: "HOUR 1 • CHAOS", accent: "#f97316", startSec: 25.90, endSec: 28.60 },
  { text: "DAY 1 • SHOCK", accent: "#facc15", startSec: 46.32, endSec: 48.90 },
  { text: "WEEK 1 • NEW LIFE", accent: "#a855f7", startSec: 67.94, endSec: 70.85 },
  { text: "1 YEAR LATER", accent: "#22c55e", startSec: 92.94, endSec: 96.10 },
  { text: "ONE QUIET NIGHT...", accent: "#fbbf24", startSec: 108.80, endSec: 111.75 },
];

/**
 * 9:16 KINETIC CINEMA SHORT (v2 — FULL VIDEO AUDIT REBUILD)
 * Every single shot directly visualizes the spoken voiceover with real acting,
 * interactive neighbors/friends, zero floating/clipping, zero UI-over-face occlusion!
 */
export const EP2_SHORT_SHOTS: ShortShot[] = [
  // ================= ACT 0: COLD OPEN HOOK (0.00 - 12.36s) =================
  {
    id: "01_wake_grab_phone",
    startSec: 0.00, endSec: 2.10,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.35, 1.82, 1.35], camTo: [-0.12, 1.62, 0.85],
    lookFrom: [-1.58, 1.24, -0.75], lookTo: [-1.58, 1.28, -0.75],
    fovFrom: 56, fovTo: 50, aperture: 0.0014, maxblur: 0.009,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.15,
    heroPose: "sit_bed_scroll", customPose: "wake_grab_phone", heroExpr: "neutral", holdPhone: true,
    setTimeMap: { fromStart: 0, fromEnd: 2.1, toStart: 0, toEnd: 2.1 },
  },
  {
    id: "02_freeze_cu",
    startSec: 2.10, endSec: 3.70,
    set: "setA", mood: "dark_coldopen",
    camFrom: [-0.22, 1.56, 0.52], camTo: [-0.38, 1.54, 0.28],
    lookFrom: [-1.58, 1.30, -0.75], lookTo: [-1.58, 1.32, -0.75],
    fovFrom: 50, fovTo: 45, rollDeg: -3.0, punchZoom: true, aperture: 0.0022, maxblur: 0.011,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.12,
    heroPose: "sit_bed_shock", heroExpr: "shocked", holdPhone: true,
  },
  {
    id: "03_no_bars_phone_macro",
    startSec: 3.70, endSec: 9.85,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.22, 1.62, 1.45], camTo: [-0.10, 1.56, 1.05],
    lookFrom: [-1.58, 1.24, -0.75], lookTo: [-1.58, 1.26, -0.75],
    fovFrom: 58, fovTo: 54, flash: 0.22, aperture: 0.0030, maxblur: 0.015,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.10,
    heroPose: "sit_bed_shock", heroExpr: "panic_wavy", holdPhone: true,
    // Full dark-backdrop macro phone: 0 BARS from the very first frame of "No bars"!
    card: "phone_no_service",
  },
  {
    id: "04_not_coming_back",
    startSec: 9.85, endSec: 12.36,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.65, 1.72, 2.05], camTo: [0.22, 1.60, 1.45],
    lookFrom: [-1.05, 1.28, -0.55], lookTo: [-1.05, 1.30, -0.55],
    fovFrom: 58, fovTo: 50, rollDeg: 2.5, punchZoom: true, flash: 0.22, aperture: 0.0018, maxblur: 0.010,
    heroPos: [-1.05, 0.0, -0.55], heroRotY: 0.65,
    heroPose: "jolt_stand", heroExpr: "hurt_vulnerable", holdPhone: true,
  },

  // ================= ACT 1A: MINUTE 1 — RESET RITUAL (12.36 - 25.90s) =================
  {
    id: "05_dont_panic_scan",
    startSec: 12.36, endSec: 14.15,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.85, 1.65, 2.15], camTo: [0.45, 1.62, 1.65],
    lookFrom: [-0.65, 1.28, -0.15], lookTo: [-0.65, 1.30, -0.15],
    fovFrom: 56, fovTo: 52, aperture: 0.0016, maxblur: 0.009,
    heroPos: [-0.65, 0.0, -0.15], heroRotY: 0.35,
    heroPose: "panic_spin_scan", heroExpr: "thinking", holdPhone: true,
  },
  {
    id: "06_airplane_mode",
    startSec: 14.15, endSec: 16.12,
    set: "setA", mood: "dark_coldopen",
    // Framed lower (lookY=1.68) so Airplane Mode card floats CLEANLY ABOVE Hero's head!
    camFrom: [0.45, 1.62, 2.25], camTo: [0.25, 1.58, 1.92],
    lookFrom: [-0.65, 1.68, -0.15], lookTo: [-0.65, 1.70, -0.15],
    fovFrom: 58, fovTo: 54, punchZoom: true, aperture: 0.0018, maxblur: 0.010,
    heroPos: [-0.65, 0.0, -0.15], heroRotY: 0.28,
    heroPose: "sit_bed_shock", heroExpr: "worried", holdPhone: true,
    card: "phone_airplane",
  },
  {
    id: "07_unplug_router",
    startSec: 16.12, endSec: 18.08,
    set: "setA", mood: "dark_coldopen",
    // Clean 3/4 view showing Hero reaching down to router + LED cleanly clicking OFF (no orange flare!)
    camFrom: [0.25, 1.62, -0.55], camTo: [0.55, 1.48, -1.05],
    lookFrom: [1.65, 1.12, -2.55], lookTo: [1.65, 1.04, -2.85],
    fovFrom: 58, fovTo: 52, aperture: 0.0012, maxblur: 0.007,
    heroPos: [1.78, 0.0, -1.92], heroRotY: 2.95,
    heroPose: "unplug_router", heroExpr: "worried", holdPhone: false,
    // Maps strictly into router OFF (30.35-31.30) so LED shuts completely off without blinding flare!
    setTimeMap: { fromStart: 16.12, fromEnd: 18.08, toStart: 30.20, toEnd: 31.28 },
  },
  {
    id: "08_phone_to_ceiling",
    startSec: 18.08, endSec: 21.80,
    set: "setA", mood: "dark_coldopen",
    // Custom pose raises right arm HIGH ABOVE HEAD to the side — 100% clear of Hero's panic face!
    camFrom: [0.95, 1.28, 2.65], camTo: [0.55, 1.34, 2.25],
    lookFrom: [-0.65, 1.55, 0.15], lookTo: [-0.65, 1.62, 0.15],
    fovFrom: 62, fovTo: 56, rollDeg: -2.2, punchZoom: true, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-0.65, 0.0, 0.15], heroRotY: 0.35,
    heroPose: "idle", customPose: "reach_ceiling_high", heroExpr: "panic_wavy", holdPhone: true,
  },
  {
    id: "09_look_window_chaos_glimpse",
    startSec: 21.80, endSec: 23.85,
    set: "setB", mood: "chaos_overcast",
    // High-angle window-POV looking down at frozen gridlocked street & stranded crowds ("Then you look out the window...")
    camFrom: [-1.8, 5.4, 7.2], camTo: [-3.4, 4.4, 5.4],
    lookFrom: [-5.8, 1.2, -1.2], lookTo: [-6.2, 1.2, -1.5],
    fovFrom: 62, fovTo: 54, aperture: 0.0003, maxblur: 0.002,
    heroPos: [-2.8, 0.18, -3.5], heroRotY: 0.25, heroVisible: false,
    heroPose: "idle", heroExpr: "shocked",
  },
  {
    id: "10_stomach_drops_cu",
    startSec: 23.85, endSec: 25.90,
    set: "setA", mood: "dark_coldopen",
    // Clean front close-up with ZERO monitor corner poking in foreground!
    camFrom: [-0.95, 1.64, -0.35], camTo: [-0.72, 1.62, -0.78],
    lookFrom: [-0.35, 1.38, -2.05], lookTo: [-0.35, 1.40, -2.05],
    fovFrom: 50, fovTo: 44, rollDeg: 3.4, punchZoom: true, aperture: 0.0024, maxblur: 0.012,
    heroPos: [-0.35, 0.0, -2.05], heroRotY: -0.28,
    heroPose: "phone_glow", heroExpr: "shocked", holdPhone: true,
  },

  // ================= ACT 1B: HOUR 1 — CITY CHAOS (25.90 - 46.32s) =================
  {
    id: "11_traffic_red_light_and_cars",
    startSec: 25.90, endSec: 27.60,
    set: "setB", mood: "chaos_overcast",
    // Frames BOTH the glowing RED traffic light at top AND the gridlocked cars with blinking hazards below!
    camFrom: [-2.65, 2.35, 6.85], camTo: [-3.85, 2.15, 5.85],
    lookFrom: [-6.40, 2.35, 0.65], lookTo: [-6.40, 2.45, 0.55],
    fovFrom: 64, fovTo: 58, flash: 0.28, punchZoom: true, aperture: 0.0003, maxblur: 0.002,
    heroPos: [-2.8, 0.18, -3.5], heroRotY: 0.25, heroVisible: false,
    heroPose: "idle", heroExpr: "shocked",
  },
  {
    id: "12_delivery_rider_stranded",
    startSec: 27.60, endSec: 31.98,
    set: "setB", mood: "chaos_overcast",
    // Clean open street lane (z=-0.25 -> -0.75, ZERO pole/NPC clipping!) with stranded rider staring confused at dead phone beside bike!
    camFrom: [-2.95, 1.68, -0.15], camTo: [-3.55, 1.64, -0.68],
    lookFrom: [-4.65, 1.28, -2.35], lookTo: [-4.65, 1.30, -2.35],
    fovFrom: 58, fovTo: 50, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-4.95, 0.18, -2.75], heroRotY: 0.45,
    heroPose: "panic_spin_scan", heroExpr: "worried", heroVfx: "gps_lost", holdPhone: true,
    extras: [
      { slot: 0, pos: [-4.15, 0.18, -2.65], rotY: -0.45, shirtColor: "#f59e0b", skinColor: "#f1d7bf", pose: "stranded_phone", expr: "shocked" },
    ],
  },
  {
    id: "13_cafe_walk_and_tap",
    startSec: 31.98, endSec: 34.86,
    set: "setB", mood: "chaos_overcast",
    // Camera tucked cleanly on sidewalk at z=-3.65 (clear of z=-2.95 walkers & green NPC!) watching Hero walk up and TAP phone!
    camFrom: [-7.25, 1.72, -3.55], camTo: [-7.62, 1.64, -4.05],
    lookFrom: [-8.58, 1.32, -5.45], lookTo: [-8.58, 1.34, -5.70],
    fovFrom: 56, fovTo: 50, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-7.95, 0.18, -4.35], heroToPos: [-8.48, 0.18, -4.82], heroRotY: 2.95,
    heroPose: "tap_phone_pay", heroExpr: "thinking", holdPhone: true,
    setTimeMap: { fromStart: 31.98, fromEnd: 34.86, toStart: 61.5, toEnd: 63.3 },
  },
  {
    id: "14_declined_1_slam",
    startSec: 34.86, endSec: 35.80,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-8.62, 1.48, -4.35], camTo: [-8.60, 1.44, -4.62],
    lookFrom: [-8.58, 1.32, -5.74], lookTo: [-8.58, 1.34, -5.74],
    fovFrom: 60, fovTo: 54, rollDeg: -2.6, flash: 0.28, punchZoom: true, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-7.55, 0.18, -4.75], heroRotY: 2.55,
    heroPose: "tap_phone_pay", heroExpr: "shocked", holdPhone: true,
    setTimeMap: { fromStart: 34.86, fromEnd: 35.80, toStart: 63.20, toEnd: 63.65 },
  },
  {
    id: "15_debit_card_declined",
    startSec: 35.80, endSec: 37.76,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-8.62, 1.48, -4.30], camTo: [-8.58, 1.44, -4.58],
    lookFrom: [-8.58, 1.34, -5.74], lookTo: [-8.58, 1.36, -5.74],
    fovFrom: 60, fovTo: 54, rollDeg: 2.2, flash: 0.22, punchZoom: true, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-7.55, 0.18, -4.75], heroRotY: 2.55,
    heroPose: "shrug", heroExpr: "panic_wavy", holdPhone: false,
    setTimeMap: { fromStart: 35.80, fromEnd: 37.76, toStart: 63.95, toEnd: 65.50 },
  },
  {
    id: "16_pat_pockets_clear",
    startSec: 37.76, endSec: 40.70,
    set: "setB", mood: "chaos_overcast",
    // Camera at z=-3.65 (strictly NORTH of z=-2.95 walker lane!) -> ZERO background NPCs ever walk through lens!
    camFrom: [-9.25, 1.72, -3.55], camTo: [-8.95, 1.70, -3.85],
    lookFrom: [-8.45, 1.40, -5.05], lookTo: [-8.45, 1.42, -5.05],
    fovFrom: 58, fovTo: 52, aperture: 0.0016, maxblur: 0.009,
    heroPos: [-8.45, 0.18, -5.05], heroRotY: -0.35,
    heroPose: "pat_pockets", heroExpr: "panic_wavy", holdPhone: false,
  },
  {
    id: "17_cash_only_sign",
    startSec: 40.70, endSec: 43.80,
    set: "setB", mood: "chaos_overcast",
    // Clean front of CASH ONLY sign at z=-4.15 (strictly behind walker lane -> ZERO black head wipe!)
    camFrom: [-11.45, 2.02, -3.85], camTo: [-11.50, 2.02, -4.45],
    lookFrom: [-11.55, 1.90, -5.94], lookTo: [-11.55, 1.92, -5.94],
    fovFrom: 56, fovTo: 48, punchZoom: true, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-9.85, 0.18, -4.85], heroRotY: -0.45,
    heroPose: "shrug", heroExpr: "worried", holdPhone: false,
  },
  {
    id: "18_atm_goes_blank",
    startSec: 43.80, endSec: 46.32,
    set: "setB", mood: "chaos_overcast",
    camFrom: [1.02, 1.74, -4.52], camTo: [0.96, 1.72, -4.72],
    lookFrom: [0.92, 1.60, -5.64], lookTo: [0.92, 1.62, -5.64],
    fovFrom: 76, fovTo: 68, rollDeg: -1.8, flash: 0.18, aperture: 0.0010, maxblur: 0.006,
    heroPos: [2.35, 0.18, -3.65], heroRotY: -2.1,
    heroPose: "phone_glow", heroExpr: "shocked", holdPhone: true,
    // Green CONNECTING -> BLACK POWER-OFF BLANK SCREEN right on "go blank"!
    setTimeMap: { fromStart: 43.80, fromEnd: 46.32, toStart: 79.40, toEnd: 80.16 },
  },

  // ================= ACT 2A: DAY 1 — THE REAL SHOCK (46.32 - 67.94s) =================
  {
    id: "19_day1_morning_wide",
    startSec: 46.32, endSec: 49.18,
    set: "setA", mood: "morning_day",
    fadeInSec: 0.35, flash: 0.24,
    camFrom: [0.65, 2.02, 3.25], camTo: [0.15, 1.80, 2.35],
    lookFrom: [-0.85, 1.26, -0.35], lookTo: [-0.85, 1.30, -0.35],
    fovFrom: 60, fovTo: 54, aperture: 0.0008, maxblur: 0.005,
    heroPos: [-0.85, 0.0, -0.35], heroRotY: 0.28,
    heroPose: "panic_spin_scan", heroExpr: "shocked", holdPhone: true,
  },
  {
    id: "20_no_tiktok_no_shorts",
    startSec: 49.18, endSec: 51.62,
    set: "setA", mood: "morning_day",
    // Framed lower (lookY=1.68) so TikTok/Shorts X cards sit cleanly ABOVE Hero's face!
    camFrom: [0.45, 1.64, 2.25], camTo: [0.22, 1.60, 1.92],
    lookFrom: [-0.85, 1.68, -0.35], lookTo: [-0.85, 1.70, -0.35],
    fovFrom: 60, fovTo: 56, rollDeg: 2.2, punchZoom: true, aperture: 0.0018, maxblur: 0.010,
    heroPos: [-0.85, 0.0, -0.35], heroRotY: 0.22,
    heroPose: "panic_burst", heroExpr: "panic_wavy", holdPhone: true,
    card: "no_tiktok_shorts",
  },
  {
    id: "21_shampoo_bottle_real_prop",
    startSec: 51.62, endSec: 54.52,
    set: "setA", mood: "morning_day",
    // Hero holds a REAL 3D TEAL SHAMPOO BOTTLE (NOT a book!) + card cleanly above head!
    camFrom: [0.42, 1.64, 2.45], camTo: [0.72, 1.58, 2.05],
    lookFrom: [2.15, 1.52, 0.45], lookTo: [2.15, 1.54, 0.45],
    fovFrom: 58, fovTo: 54, aperture: 0.0020, maxblur: 0.011,
    heroPos: [2.15, 0.0, 0.45], heroRotY: -0.45,
    heroPose: "reading_book", extraProp: "shampoo", heroExpr: "exhausted", holdPhone: false,
    card: "shampoo_ingredients",
  },
  {
    id: "22_sink_leaks_macro",
    startSec: 54.52, endSec: 56.06,
    set: "setA", mood: "morning_day",
    camFrom: [1.85, 1.44, 1.15], camTo: [2.25, 1.34, 0.85],
    lookFrom: [3.48, 1.12, 0.10], lookTo: [3.48, 1.14, 0.10],
    fovFrom: 48, fovTo: 42, punchZoom: true, aperture: 0.0022, maxblur: 0.011,
    heroPos: [2.15, 0.0, 0.35], heroRotY: 1.45,
    heroPose: "shrug", heroExpr: "shocked", holdPhone: false,
  },
  {
    id: "23_no_youtube_tutorial",
    startSec: 56.06, endSec: 57.86,
    set: "setA", mood: "morning_day",
    // Framed lower (lookY=1.72) so NO VIDEO modal floats cleanly ABOVE Hero's face!
    camFrom: [0.35, 1.66, 2.35], camTo: [0.62, 1.62, 1.98],
    lookFrom: [2.15, 1.72, 0.25], lookTo: [2.15, 1.74, 0.25],
    fovFrom: 60, fovTo: 56, rollDeg: -2.4, aperture: 0.0018, maxblur: 0.010,
    heroPos: [2.15, 0.0, 0.25], heroRotY: -0.65,
    heroPose: "shrug", heroExpr: "panicked", heroVfx: "youtube_x", holdPhone: false,
    card: "youtube_x",
  },
  {
    id: "24_beg_grumpy_neighbor",
    startSec: 57.86, endSec: 60.08,
    set: "setB", mood: "sunny_day",
    // Both Hero & Grumpy Neighbor framed cleanly side-by-side (camera z=-3.45 clears walker lane!)
    camFrom: [5.48, 1.72, -3.45], camTo: [5.48, 1.70, -3.65],
    lookFrom: [5.46, 1.38, -4.95], lookTo: [5.46, 1.40, -4.95],
    fovFrom: 64, fovTo: 58, aperture: 0.0012, maxblur: 0.007,
    heroPos: [5.02, 0.18, -4.85], heroRotY: 1.15,
    heroPose: "idle", customPose: "beg_neighbor", heroExpr: "hurt_vulnerable", heroTalk: true, holdPhone: false,
    extras: [
      { slot: 0, pos: [5.92, 0.18, -4.95], rotY: -1.15, shirtColor: "#64748b", skinColor: "#e8c4a6", pose: "grumpy_crossed", expr: "glare" },
    ],
  },
  {
    id: "25_50_bucks_no_cashapp_grounded",
    startSec: 60.08, endSec: 62.86,
    set: "setB", mood: "sunny_day",
    // Open storefront sidewalk at x=10.6 (ZERO tree trunk, ZERO bench, ZERO floating!)
    camFrom: [11.05, 1.76, -3.45], camTo: [10.90, 1.74, -3.65],
    lookFrom: [10.60, 1.70, -4.95], lookTo: [10.60, 1.72, -4.95],
    fovFrom: 62, fovTo: 58, flash: 0.14, aperture: 0.0016, maxblur: 0.009,
    heroPos: [10.60, 0.18, -4.95], heroRotY: 0.25,
    heroPose: "cash_envelope", extraProp: "envelope", heroExpr: "thinking", holdPhone: false,
    card: "venmo_vs_bus",
  },
  {
    id: "26_bus_ride_envelope",
    startSec: 62.86, endSec: 65.40,
    set: "setC", mood: "sunny_day",
    // INSIDE the moving bus (`insideBus: true` applies bus bounce cleanly!)
    camFrom: [0.05, 1.88, 3.35], camTo: [-0.25, 1.80, 2.55],
    lookFrom: [0.05, 1.38, -0.35], lookTo: [0.05, 1.40, -0.35],
    fovFrom: 62, fovTo: 56, aperture: 0.0012, maxblur: 0.007,
    heroPos: [0.05, 0.0, -0.25], heroRotY: 0.28,
    heroPose: "cash_envelope", extraProp: "envelope", heroExpr: "exhausted", holdPhone: false,
    insideBus: true,
  },
  {
    id: "27_no_bus_tracker_at_stop",
    startSec: 65.40, endSec: 67.94,
    set: "setB", mood: "sunny_day",
    // Open sunny curb at x=11.4 (ZERO bus wall, ZERO bench, ZERO floating!) squinting down road + BUS 42 tracker card cleanly ABOVE head!
    camFrom: [10.55, 1.72, -3.45], camTo: [10.75, 1.70, -3.65],
    lookFrom: [11.35, 1.68, -4.85], lookTo: [11.35, 1.70, -4.85],
    fovFrom: 62, fovTo: 58, aperture: 0.0016, maxblur: 0.009,
    heroPos: [11.35, 0.18, -4.85], heroRotY: -0.45,
    heroPose: "idle", customPose: "squint_road", heroExpr: "worried", holdPhone: false,
    insideBus: false,
    card: "bus_tracker",
  },

  // ================= ACT 2B: WEEK 1 — LIFE FLIPS (67.94 - 92.94s) =================
  {
    id: "28_week1_walking_street",
    startSec: 67.94, endSec: 71.22,
    set: "setB", mood: "sunny_day",
    fadeInSec: 0.30, flash: 0.20,
    // Clean sidewalk east of stoop (x=7.2..8.2) -> ZERO green-shirt pedestrian occlusion!
    camFrom: [9.45, 1.92, -2.25], camTo: [8.85, 1.82, -2.85],
    lookFrom: [7.65, 1.32, -4.55], lookTo: [6.85, 1.36, -4.55],
    fovFrom: 60, fovTo: 54, aperture: 0.0008, maxblur: 0.005,
    heroPos: [8.35, 0.18, -4.55], heroToPos: [6.75, 0.18, -4.55], heroRotY: -1.45,
    heroPose: "walk", heroExpr: "thinking", holdPhone: false,
    setTimeMap: { fromStart: 67.94, fromEnd: 71.22, toStart: 120, toEnd: 124 },
  },
  {
    id: "29_mom_phone_number_clear",
    startSec: 71.22, endSec: 73.40,
    set: "setB", mood: "sunny_day",
    // 100% clear of green pedestrian! Hero faces camera scratching head confused + card cleanly ABOVE head!
    camFrom: [7.85, 1.76, -2.45], camTo: [7.55, 1.74, -2.85],
    lookFrom: [6.85, 1.72, -4.55], lookTo: [6.85, 1.74, -4.55],
    fovFrom: 58, fovTo: 54, aperture: 0.0018, maxblur: 0.010,
    heroPos: [6.85, 0.18, -4.55], heroRotY: 0.38,
    heroPose: "shrug", heroExpr: "worried", holdPhone: true,
    card: "no_mom_number",
  },
  {
    id: "30_climb_stoop_stairs",
    startSec: 73.40, endSec: 75.75,
    set: "setB", mood: "sunny_day",
    // Hero ACTUALLY CLIMBS THE STOOP STAIRS (y=0.18 -> 0.54, z=-4.25 -> -5.15) with camera cleanly on right (ZERO green pedestrian!)
    camFrom: [7.15, 1.88, -3.55], camTo: [6.85, 1.92, -4.05],
    lookFrom: [5.40, 1.38, -4.75], lookTo: [5.40, 1.58, -5.25],
    fovFrom: 58, fovTo: 52, aperture: 0.0012, maxblur: 0.007,
    heroPos: [5.40, 0.18, -4.15], heroToPos: [5.40, 0.54, -5.18], heroRotY: 3.10,
    heroPose: "walk", heroExpr: "worried", holdPhone: false,
  },
  {
    id: "31_knock_door_real",
    startSec: 75.75, endSec: 78.48,
    set: "setB", mood: "sunny_day",
    // Hero PHYSICALLY RAISES ARM & KNOCKS 3 TIMES on the brown door synced to knock SFX, then leans ear in praying!
    camFrom: [6.95, 1.92, -4.15], camTo: [6.55, 1.90, -4.45],
    lookFrom: [5.40, 1.62, -5.55], lookTo: [5.40, 1.65, -5.75],
    fovFrom: 54, fovTo: 48, punchZoom: true, aperture: 0.0014, maxblur: 0.008,
    heroPos: [5.40, 0.54, -5.18], heroRotY: 3.10,
    heroPose: "idle", customPose: "knock_door", heroExpr: "worried", holdPhone: false,
  },
  {
    id: "32_shop_zero_reviews",
    startSec: 78.48, endSec: 80.90,
    set: "setF", mood: "morning_day",
    flash: 0.14,
    // Card cleanly ABOVE both heads (`lookY=1.68`) + Hero holding real PRO AUDIO box!
    camFrom: [1.85, 1.82, 2.55], camTo: [1.45, 1.76, 2.05],
    lookFrom: [-0.25, 1.68, -2.15], lookTo: [-0.25, 1.70, -2.15],
    fovFrom: 64, fovTo: 58, aperture: 0.0016, maxblur: 0.009,
    heroPos: [-0.65, 0.0, -0.95], heroRotY: 2.55,
    heroPose: "idle", customPose: "hold_box_ask", extraProp: "product_box", heroExpr: "thinking", holdPhone: false,
    card: "zero_reviews",
  },
  {
    id: "33_hold_box_ask_clerk",
    startSec: 80.90, endSec: 85.40,
    set: "setF", mood: "morning_day",
    // Hero holds the 3D PRO AUDIO box UP toward the clerk and actively gestures/asks!
    camFrom: [1.95, 1.78, 2.15], camTo: [1.35, 1.70, 1.55],
    lookFrom: [-0.22, 1.34, -2.25], lookTo: [-0.18, 1.38, -2.45],
    fovFrom: 62, fovTo: 56, aperture: 0.0014, maxblur: 0.008,
    heroPos: [-0.65, 0.0, -0.95], heroRotY: 2.45,
    heroPose: "idle", customPose: "hold_box_ask", extraProp: "product_box", heroExpr: "worried", heroTalk: true, holdPhone: false,
  },
  {
    id: "34_living_room_argue_both_visible",
    startSec: 85.40, endSec: 90.85,
    set: "setG", mood: "warm_night",
    flash: 0.14,
    // Camera stays WIDE (z=4.25 -> 3.95, fov=64) so BOTH Hero & Friend stay 100% inside the 9:16 frame! ZERO phone in hand!
    camFrom: [2.25, 1.88, 4.35], camTo: [2.25, 1.82, 3.95],
    lookFrom: [2.30, 1.28, -1.15], lookTo: [2.30, 1.30, -1.15],
    fovFrom: 64, fovTo: 60, rollDeg: 1.8, aperture: 0.0010, maxblur: 0.006,
    heroPos: [1.18, 0.0, -0.95], heroRotY: 1.38,
    heroPose: "idle", customPose: "argue_hands", heroExpr: "glare", heroTalk: true, holdPhone: false,
    card: "argue_timer",
  },
  {
    id: "35_go_to_bed_mad",
    startSec: 90.85, endSec: 92.94,
    set: "setA", mood: "warm_night",
    // REAL VISUAL PAYOFF for "and go to bed mad"! Hero slumped angrily on bed glaring at the ceiling!
    camFrom: [-0.15, 1.72, 1.15], camTo: [-0.45, 1.62, 0.65],
    lookFrom: [-1.58, 1.18, -0.75], lookTo: [-1.58, 1.22, -0.75],
    fovFrom: 54, fovTo: 48, rollDeg: -2.8, punchZoom: true, aperture: 0.0022, maxblur: 0.011,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.15,
    heroPose: "sit_bed_scroll", customPose: "sleep_bed_mad", heroExpr: "strain", holdPhone: false,
  },

  // ================= ACT 3: ONE YEAR LATER — REAL VISUALS FOR EVERY LINE! (92.94 - 108.75s) =================
  {
    id: "36_year1_slower_manual_walk",
    startSec: 92.94, endSec: 98.20,
    set: "setB", mood: "sunny_day",
    fadeInSec: 0.40, flash: 0.18,
    // "Fast-forward one year. Life got slower, harder, and way less convenient." -> Hero walking steadily carrying physical book & envelope!
    camFrom: [11.2, 1.88, -1.85], camTo: [8.8, 1.78, -2.15],
    lookFrom: [10.4, 1.32, -4.45], lookTo: [8.0, 1.36, -4.45],
    fovFrom: 60, fovTo: 54, aperture: 0.0010, maxblur: 0.006,
    heroPos: [10.8, 0.18, -4.45], heroToPos: [7.8, 0.18, -4.45], heroRotY: -1.55,
    heroPose: "walk", extraProp: "book", heroExpr: "relieved", holdPhone: false,
  },
  {
    id: "37_no_2am_doomscrolling_sleep",
    startSec: 98.20, endSec: 101.40,
    set: "setA", mood: "warm_night",
    // "Yet nobody lies awake at two in the morning doomscrolling." -> Hero peacefully sleeping/resting on bed with eyes closed & phone off!
    camFrom: [0.25, 1.75, 1.45], camTo: [-0.12, 1.66, 1.05],
    lookFrom: [-1.58, 1.48, -0.75], lookTo: [-1.58, 1.50, -0.75],
    fovFrom: 56, fovTo: 50, aperture: 0.0022, maxblur: 0.012,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.15,
    heroPose: "sit_bed_scroll", customPose: "sleep_bed_peaceful", heroExpr: "relieved", holdPhone: false,
    card: "sleep_2am",
  },
  {
    id: "38_know_neighbors_names",
    startSec: 101.40, endSec: 103.50,
    set: "setB", mood: "sunny_day",
    // Camera at z=-3.45 (strictly NORTH of z=-3.35 walker lane -> ZERO passing pedestrian can ever block Hero or Neighbor!)
    camFrom: [11.05, 1.72, -3.45], camTo: [11.05, 1.70, -3.65],
    lookFrom: [11.05, 1.38, -4.95], lookTo: [11.05, 1.40, -4.95],
    fovFrom: 64, fovTo: 58, aperture: 0.0012, maxblur: 0.007,
    heroPos: [10.58, 0.18, -4.95], heroRotY: 1.05,
    heroPose: "idle", customPose: "wave_neighbor", heroExpr: "joy_laugh", heroTalk: true, holdPhone: false,
    extras: [
      { slot: 0, pos: [11.52, 0.18, -4.95], rotY: -1.05, shirtColor: "#10b981", skinColor: "#f2d5bc", pose: "wave_friendly", expr: "happy", talk: true },
    ],
  },
  {
    id: "39_rooftop_friends_not_lonely",
    startSec: 103.50, endSec: 108.75,
    set: "setD", mood: "starry_night",
    // Camera pulled back slightly (z=2.35 -> 1.75) + friends closer (±0.78) so ALL 3 FRIENDS' FULL FACES & BODIES fit inside 9:16!
    camFrom: [0.30, 1.56, 2.35], camTo: [-0.20, 1.54, 1.75],
    lookFrom: [0.0, 1.32, -2.35], lookTo: [0.0, 1.34, -2.35],
    fovFrom: 64, fovTo: 58, aperture: 0.0014, maxblur: 0.008,
    heroPos: [0.0, 0.0, -2.35], heroRotY: 0.12,
    heroPose: "idle", customPose: "chat_friends", heroExpr: "joy_laugh", heroTalk: true, holdPhone: false,
    extras: [
      { slot: 0, pos: [-0.82, 0.0, -2.20], rotY: 0.95, shirtColor: "#f97316", skinColor: "#f0d2b6", pose: "chat_laugh", expr: "happy", talk: true },
      { slot: 1, pos: [0.82, 0.0, -2.20], rotY: -0.95, shirtColor: "#a855f7", skinColor: "#d9a87c", pose: "chat_laugh", expr: "happy", talk: true },
    ],
  },

  // ================= ACT 4: TWIST & CLIFFHANGER (108.75 - 127.60s) =================
  {
    id: "40_quiet_night_sit_bed_book",
    startSec: 108.75, endSec: 112.12,
    set: "setA", mood: "warm_night",
    fadeInSec: 0.40,
    // Hero SEATED comfortably on the bed reading a book (NOT standing bolt upright!)
    camFrom: [0.35, 1.72, 1.45], camTo: [-0.05, 1.62, 0.95],
    lookFrom: [-1.58, 1.24, -0.75], lookTo: [-1.58, 1.26, -0.75],
    fovFrom: 56, fovTo: 50, aperture: 0.0018, maxblur: 0.010,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.15,
    heroPose: "reading_book", customPose: "sit_bed_read", extraProp: "book", heroExpr: "relieved", holdPhone: false,
  },
  {
    id: "41_ding_freeze_shock",
    startSec: 112.12, endSec: 113.16,
    set: "setA", mood: "warm_night",
    camFrom: [0.22, 1.64, 1.45], camTo: [-0.08, 1.60, 1.02],
    lookFrom: [-1.15, 1.32, -0.45], lookTo: [-1.15, 1.34, -0.45],
    fovFrom: 52, fovTo: 46, rollDeg: -3.5, flash: 0.32, punchZoom: true, aperture: 0.0022, maxblur: 0.011,
    heroPos: [-1.15, 0.0, -0.45], heroRotY: 0.45,
    heroPose: "jolt_stand", heroExpr: "shocked", holdPhone: true,
  },
  {
    id: "42_green_wifi_bar_clear",
    startSec: 113.16, endSec: 116.04,
    set: "setA", mood: "warm_night",
    // Framed lower (lookY=1.68) so 1 BAR WI-FI card sits cleanly ABOVE Hero's head (ZERO eye overlap!)
    camFrom: [0.42, 1.64, 2.25], camTo: [0.18, 1.58, 1.88],
    lookFrom: [-0.55, 1.68, -0.35], lookTo: [-0.55, 1.70, -0.35],
    fovFrom: 58, fovTo: 54, flash: 0.16, aperture: 0.0020, maxblur: 0.011,
    heroPos: [-0.55, 0.0, -0.35], heroRotY: 0.22,
    heroPose: "phone_glow", heroExpr: "shocked", holdPhone: true,
    card: "wifi_green_bar",
  },
  {
    id: "43_50k_notif_explosion",
    startSec: 116.04, endSec: 119.80,
    set: "setA", mood: "warm_night",
    // Hero framed lower (lookY=1.72) so 5-card stack floats cleanly ABOVE Hero's head while he recoils!
    camFrom: [0.55, 1.68, 2.55], camTo: [0.25, 1.60, 2.15],
    lookFrom: [-0.45, 1.74, -0.35], lookTo: [-0.45, 1.76, -0.35],
    fovFrom: 62, fovTo: 58, rollDeg: 2.5, flash: 0.28, punchZoom: true, aperture: 0.0018, maxblur: 0.010,
    heroPos: [-0.45, 0.0, -0.35], heroRotY: 0.15,
    heroPose: "panic_burst", heroExpr: "panicked", heroVfx: "notif_storm", holdPhone: true,
    card: "notif_storm",
  },
  {
    id: "44_be_honest_hook",
    startSec: 119.80, endSec: 122.76,
    set: "setA", mood: "warm_night",
    camFrom: [0.22, 1.60, 1.62], camTo: [0.02, 1.58, 1.35],
    lookFrom: [-0.45, 1.32, -0.35], lookTo: [-0.45, 1.34, -0.35],
    fovFrom: 52, fovTo: 48, aperture: 0.0024, maxblur: 0.012,
    heroPos: [-0.45, 0.0, -0.35], heroRotY: 0.12,
    heroPose: "shrug", heroExpr: "smug", heroVfx: "gold_question", heroTalk: true, holdPhone: true,
  },
  {
    id: "45_final_choice_poll",
    startSec: 122.76, endSec: 127.60,
    set: "setA", mood: "warm_night",
    camFrom: [0.28, 1.64, 2.08], camTo: [0.08, 1.60, 1.78],
    lookFrom: [-0.45, 1.18, -0.35], lookTo: [-0.45, 1.20, -0.35],
    fovFrom: 58, fovTo: 54, flash: 0.12, aperture: 0.0020, maxblur: 0.011,
    heroPos: [-0.45, 0.0, -0.35], heroRotY: 0.08,
    heroPose: "shrug", heroExpr: "smug", heroTalk: true, holdPhone: true,
    card: "final_poll",
  },
];
