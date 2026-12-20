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
  | "wifi_green_bar"
  | "notif_storm"
  | "final_poll";

export interface ShortChapterSlam {
  text: string;
  accent: string;
  startSec: number;
  endSec: number;
}

export interface ShortSetTimeMap {
  /** Maps global short video time [fromStart, fromEnd] -> set local animation time [toStart, toEnd] */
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
  /** Camera start & end for smooth continuous push/pan (9:16 vertical FOV 48-64!) */
  camFrom: [number, number, number];
  camTo: [number, number, number];
  lookFrom: [number, number, number];
  lookTo: [number, number, number];
  fovFrom: number;
  fovTo: number;
  /** Optional Dutch-angle roll in degrees for kinetic Shorts energy */
  rollDeg?: number;
  /** Optional slight white impact flash on cut start (0..0.38) */
  flash?: number;
  /** Optional spring snap-zoom on cut start (0..0.14) */
  punchZoom?: boolean;
  /** Depth-of-field bokeh aperture (0 = deep wide, 0.0022-0.0032 = creamy close-up) */
  aperture?: number;
  maxblur?: number;
  /** Hero acting state */
  heroPos: [number, number, number];
  heroToPos?: [number, number, number];
  heroRotY: number;
  heroPose: HeroPosePreset;
  heroExpr: HeroExpression;
  heroVfx?: FloatingFxMode;
  holdPhone?: boolean;
  heroTalk?: boolean;
  heroVisible?: boolean;
  /** Optional 9:16 kinetic UI card insert floating cleanly above the captions zone */
  card?: ShortCardInsert;
  /** Optional remapped time fed into setA/setB internal cue animations */
  setTimeMap?: ShortSetTimeMap;
  /** Optional dip-from-black duration on major time skips */
  fadeInSec?: number;
}

export const EP2_SHORT_CHAPTERS: ShortChapterSlam[] = [
  { text: "7:02 AM • BLACKOUT", accent: "#ef4444", startSec: 0.05, endSec: 2.85 },
  { text: "MINUTE 1", accent: "#38bdf8", startSec: 12.36, endSec: 15.10 },
  { text: "HOUR 1 • CHAOS", accent: "#f97316", startSec: 25.90, endSec: 28.80 },
  { text: "DAY 1 • SHOCK", accent: "#facc15", startSec: 46.32, endSec: 49.00 },
  { text: "WEEK 1 • NEW LIFE", accent: "#a855f7", startSec: 67.94, endSec: 70.85 },
  { text: "1 YEAR LATER", accent: "#22c55e", startSec: 92.94, endSec: 96.40 },
  { text: "ONE QUIET NIGHT...", accent: "#fbbf24", startSec: 108.80, endSec: 111.75 },
];

/**
 * 9:16 KINETIC CINEMA SHORT — "What If the Internet Permanently Shut Down Tomorrow?"
 * 58 fast, hyper-expressive shots synced to exact Whisper timestamps in short-words.json!
 * Average shot length: ~2.18s | Zero static mannequins | Zero 16:9 clipping!
 */
export const EP2_SHORT_SHOTS: ShortShot[] = [
  // ================= ACT 0: COLD OPEN HOOK (0.00 - 12.36s) =================
  {
    id: "01_wake_bed",
    startSec: 0.00, endSec: 1.80,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.35, 1.85, 1.35], camTo: [-0.15, 1.62, 0.85],
    lookFrom: [-1.58, 1.24, -0.75], lookTo: [-1.58, 1.28, -0.75],
    fovFrom: 56, fovTo: 52, aperture: 0.0014, maxblur: 0.009,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.15,
    heroPose: "sit_bed_scroll", heroExpr: "neutral", holdPhone: true,
    setTimeMap: { fromStart: 0, fromEnd: 1.8, toStart: 0, toEnd: 1.8 },
  },
  {
    id: "02_freeze_cu",
    startSec: 1.80, endSec: 3.70,
    set: "setA", mood: "dark_coldopen",
    camFrom: [-0.25, 1.56, 0.48], camTo: [-0.42, 1.54, 0.24],
    lookFrom: [-1.58, 1.30, -0.75], lookTo: [-1.58, 1.32, -0.75],
    fovFrom: 50, fovTo: 46, rollDeg: -3.2, punchZoom: true, aperture: 0.0022, maxblur: 0.011,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.12,
    heroPose: "sit_bed_shock", heroExpr: "shocked", holdPhone: true,
  },
  {
    id: "03_no_bars_phone_card",
    startSec: 3.70, endSec: 9.85,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.22, 1.62, 1.45], camTo: [-0.10, 1.56, 1.05],
    lookFrom: [-1.58, 1.22, -0.75], lookTo: [-1.58, 1.25, -0.75],
    fovFrom: 58, fovTo: 54, flash: 0.22, aperture: 0.0028, maxblur: 0.014,
    heroPos: [-1.58, 0.0, -0.75], heroRotY: 1.10,
    heroPose: "sit_bed_shock", heroExpr: "panic_wavy", holdPhone: true,
    card: "phone_no_service",
  },
  {
    id: "04_not_coming_back",
    startSec: 9.85, endSec: 12.36,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.55, 1.72, 1.95], camTo: [0.15, 1.58, 1.35],
    lookFrom: [-1.15, 1.26, -0.62], lookTo: [-1.15, 1.28, -0.62],
    fovFrom: 58, fovTo: 50, rollDeg: 2.8, punchZoom: true, flash: 0.24, aperture: 0.0018, maxblur: 0.010,
    heroPos: [-1.15, 0.0, -0.62], heroRotY: 0.72,
    heroPose: "jolt_stand", heroExpr: "hurt_vulnerable", holdPhone: true,
  },

  // ================= ACT 1A: MINUTE 1 — RESET RITUAL (12.36 - 25.90s) =================
  {
    id: "05_dont_panic_scan",
    startSec: 12.36, endSec: 14.15,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.85, 1.65, 2.15], camTo: [0.45, 1.62, 1.65],
    lookFrom: [-0.65, 1.24, -0.15], lookTo: [-0.65, 1.26, -0.15],
    fovFrom: 56, fovTo: 52, aperture: 0.0016, maxblur: 0.009,
    heroPos: [-0.65, 0.0, -0.15], heroRotY: 0.35,
    heroPose: "panic_spin_scan", heroExpr: "thinking", holdPhone: true,
  },
  {
    id: "06_airplane_mode",
    startSec: 14.15, endSec: 16.12,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.25, 1.58, 1.55], camTo: [-0.05, 1.55, 1.25],
    lookFrom: [-0.65, 1.26, -0.15], lookTo: [-0.65, 1.26, -0.15],
    fovFrom: 56, fovTo: 54, punchZoom: true, aperture: 0.0026, maxblur: 0.014,
    heroPos: [-0.65, 0.0, -0.15], heroRotY: 0.25,
    heroPose: "phone_glow", heroExpr: "worried", holdPhone: true,
    card: "phone_airplane",
  },
  {
    id: "07_unplug_router",
    startSec: 16.12, endSec: 18.08,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.65, 1.50, -0.75], camTo: [1.05, 1.38, -1.42],
    lookFrom: [1.72, 1.02, -2.55], lookTo: [1.66, 0.96, -2.92],
    fovFrom: 58, fovTo: 50, aperture: 0.0014, maxblur: 0.008,
    heroPos: [1.82, 0.0, -1.85], heroRotY: 3.05,
    heroPose: "unplug_router", heroExpr: "worried", holdPhone: false,
    // Powers router OFF cleanly -> amber boot flicker -> blinking red!
    setTimeMap: { fromStart: 16.12, fromEnd: 18.08, toStart: 30.10, toEnd: 31.95 },
  },
  {
    id: "08_phone_to_ceiling",
    startSec: 18.08, endSec: 21.80,
    set: "setA", mood: "dark_coldopen",
    camFrom: [1.35, 1.24, 2.35], camTo: [0.95, 1.30, 1.95],
    lookFrom: [-0.72, 1.56, 0.15], lookTo: [-0.72, 1.62, 0.15],
    fovFrom: 62, fovTo: 56, rollDeg: -2.4, punchZoom: true, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-0.72, 0.0, 0.15], heroRotY: 0.80,
    heroPose: "reach_ceiling", heroExpr: "panic_wavy", holdPhone: true,
  },
  {
    id: "09_look_window_walk",
    startSec: 21.80, endSec: 23.85,
    set: "setA", mood: "dark_coldopen",
    camFrom: [-0.85, 1.72, 1.25], camTo: [-0.45, 1.68, 0.05],
    lookFrom: [-0.12, 1.48, -2.85], lookTo: [0.05, 1.62, -3.95],
    fovFrom: 58, fovTo: 52, aperture: 0.0010, maxblur: 0.006,
    heroPos: [-0.55, 0.0, -0.55], heroToPos: [-0.15, 0.0, -2.25], heroRotY: 3.05,
    heroPose: "walk", heroExpr: "shocked", holdPhone: true,
  },
  {
    id: "10_stomach_drops_cu",
    startSec: 23.85, endSec: 25.90,
    set: "setA", mood: "dark_coldopen",
    camFrom: [0.75, 1.64, -0.65], camTo: [0.48, 1.62, -1.05],
    lookFrom: [-0.15, 1.38, -2.25], lookTo: [-0.15, 1.42, -2.25],
    fovFrom: 50, fovTo: 44, rollDeg: 3.6, punchZoom: true, aperture: 0.0024, maxblur: 0.012,
    heroPos: [-0.15, 0.0, -2.25], heroRotY: 0.35,
    heroPose: "phone_glow", heroExpr: "shocked", holdPhone: true,
  },

  // ================= ACT 1B: HOUR 1 — CITY CHAOS (25.90 - 46.32s) =================
  {
    id: "11_traffic_red_light",
    startSec: 25.90, endSec: 27.60,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-8.95, 1.65, 5.25], camTo: [-8.15, 1.85, 4.45],
    lookFrom: [-6.40, 3.35, 0.35], lookTo: [-6.40, 3.85, 0.35],
    fovFrom: 60, fovTo: 54, flash: 0.30, punchZoom: true, aperture: 0.0004, maxblur: 0.003,
    heroPos: [-2.8, 0.18, -3.5], heroRotY: 0.25,
    heroPose: "phone_glow", heroExpr: "shocked", holdPhone: true,
  },
  {
    id: "12_delivery_rider_stranded",
    startSec: 27.60, endSec: 29.80,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-2.35, 1.82, 1.45], camTo: [-2.95, 1.72, 0.65],
    lookFrom: [-4.75, 1.18, -2.42], lookTo: [-4.75, 1.22, -2.42],
    fovFrom: 58, fovTo: 52, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-3.45, 0.18, -3.65], heroRotY: -0.45,
    heroPose: "panic_spin_scan", heroExpr: "worried", holdPhone: true,
  },
  {
    id: "13_gps_vanished_street",
    startSec: 29.80, endSec: 31.98,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-1.15, 2.35, 4.85], camTo: [-2.35, 1.95, 3.15],
    lookFrom: [-5.65, 1.28, -2.65], lookTo: [-6.25, 1.28, -2.85],
    fovFrom: 62, fovTo: 56, rollDeg: -2.0, aperture: 0.0006, maxblur: 0.004,
    heroPos: [-3.85, 0.18, -3.65], heroToPos: [-6.25, 0.18, -3.95], heroRotY: -1.35,
    heroPose: "walk", heroExpr: "panicked", heroVfx: "gps_lost", holdPhone: true,
  },
  {
    id: "14_cafe_tap_phone",
    startSec: 31.98, endSec: 34.86,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-7.05, 1.88, -1.95], camTo: [-7.45, 1.72, -2.75],
    lookFrom: [-8.58, 1.32, -5.65], lookTo: [-8.58, 1.34, -5.74],
    fovFrom: 56, fovTo: 50, aperture: 0.0014, maxblur: 0.008,
    heroPos: [-8.58, 0.18, -4.65], heroRotY: 3.14,
    heroPose: "tap_phone_pay", heroExpr: "thinking", holdPhone: true,
    setTimeMap: { fromStart: 31.98, fromEnd: 34.86, toStart: 61.5, toEnd: 63.3 },
  },
  {
    id: "15_declined_1_slam",
    startSec: 34.86, endSec: 35.80,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-8.66, 1.50, -4.15], camTo: [-8.62, 1.44, -4.45],
    lookFrom: [-8.58, 1.32, -5.74], lookTo: [-8.58, 1.34, -5.74],
    fovFrom: 62, fovTo: 56, rollDeg: -2.8, flash: 0.28, punchZoom: true, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-7.72, 0.18, -4.75], heroRotY: 2.55,
    heroPose: "tap_phone_pay", heroExpr: "shocked", holdPhone: true,
    setTimeMap: { fromStart: 34.86, fromEnd: 35.80, toStart: 63.20, toEnd: 63.65 },
  },
  {
    id: "16_debit_card_declined",
    startSec: 35.80, endSec: 37.76,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-8.64, 1.50, -4.12], camTo: [-8.60, 1.44, -4.42],
    lookFrom: [-8.58, 1.34, -5.74], lookTo: [-8.58, 1.36, -5.74],
    fovFrom: 62, fovTo: 56, rollDeg: 2.2, flash: 0.22, punchZoom: true, aperture: 0.0012, maxblur: 0.007,
    heroPos: [-7.65, 0.18, -4.75], heroRotY: 2.55,
    heroPose: "shrug", heroExpr: "panic_wavy", holdPhone: false,
    // Fires animated debit card tap + 2nd DECLINED flash!
    setTimeMap: { fromStart: 35.80, fromEnd: 37.76, toStart: 63.95, toEnd: 65.50 },
  },
  {
    id: "17_pat_pockets_panic",
    startSec: 37.76, endSec: 40.70,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-9.85, 1.82, -1.75], camTo: [-9.35, 1.78, -2.25],
    lookFrom: [-8.62, 1.42, -4.75], lookTo: [-8.62, 1.45, -4.75],
    fovFrom: 56, fovTo: 50, aperture: 0.0018, maxblur: 0.010,
    heroPos: [-8.62, 0.18, -4.75], heroRotY: -0.35,
    heroPose: "pat_pockets", heroExpr: "panic_wavy", holdPhone: false,
  },
  {
    id: "18_cash_only_sign",
    startSec: 40.70, endSec: 43.80,
    set: "setB", mood: "chaos_overcast",
    camFrom: [-11.35, 2.02, -2.15], camTo: [-11.45, 2.04, -3.15],
    lookFrom: [-11.55, 1.88, -5.94], lookTo: [-11.55, 1.92, -5.94],
    fovFrom: 52, fovTo: 44, punchZoom: true, aperture: 0.0014, maxblur: 0.008,
    heroPos: [-9.85, 0.18, -4.65], heroRotY: -0.45,
    heroPose: "shrug", heroExpr: "worried", holdPhone: false,
  },
  {
    id: "19_atm_goes_blank",
    startSec: 43.80, endSec: 46.32,
    set: "setB", mood: "chaos_overcast",
    camFrom: [1.02, 1.74, -4.52], camTo: [0.96, 1.72, -4.72],
    lookFrom: [0.92, 1.60, -5.64], lookTo: [0.92, 1.62, -5.64],
    fovFrom: 76, fovTo: 68, rollDeg: -1.8, flash: 0.18, aperture: 0.0010, maxblur: 0.006,
    heroPos: [2.35, 0.18, -3.65], heroRotY: -2.1,
    heroPose: "phone_glow", heroExpr: "shocked", holdPhone: true,
    // Green CONNECTING... -> Black power drop -> ATM OFFLINE!
    setTimeMap: { fromStart: 43.80, fromEnd: 46.32, toStart: 79.35, toEnd: 81.20 },
  },

  // ================= ACT 2A: DAY 1 — THE REAL SHOCK (46.32 - 67.94s) =================
  {
    id: "20_day1_morning_wide",
    startSec: 46.32, endSec: 49.18,
    set: "setA", mood: "morning_day",
    fadeInSec: 0.35, flash: 0.25,
    camFrom: [0.65, 2.05, 3.35], camTo: [0.15, 1.82, 2.45],
    lookFrom: [-0.85, 1.24, -0.35], lookTo: [-0.85, 1.28, -0.35],
    fovFrom: 60, fovTo: 54, aperture: 0.0008, maxblur: 0.005,
    heroPos: [-0.85, 0.0, -0.35], heroRotY: 0.28,
    heroPose: "jolt_stand", heroExpr: "shocked", holdPhone: true,
  },
  {
    id: "21_no_tiktok_no_shorts",
    startSec: 49.18, endSec: 51.62,
    set: "setA", mood: "morning_day",
    camFrom: [0.45, 1.62, 1.85], camTo: [0.15, 1.56, 1.35],
    lookFrom: [-0.85, 1.26, -0.35], lookTo: [-0.85, 1.28, -0.35],
    fovFrom: 56, fovTo: 50, rollDeg: 2.5, punchZoom: true, aperture: 0.0024, maxblur: 0.013,
    heroPos: [-0.85, 0.0, -0.35], heroRotY: 0.22,
    heroPose: "panic_burst", heroExpr: "panic_wavy", holdPhone: true,
    card: "no_tiktok_shorts",
  },
  {
    id: "22_shampoo_bottle",
    startSec: 51.62, endSec: 54.52,
    set: "setA", mood: "morning_day",
    camFrom: [0.45, 1.62, 2.35], camTo: [0.75, 1.56, 1.95],
    lookFrom: [2.25, 1.44, 0.45], lookTo: [2.25, 1.46, 0.45],
    fovFrom: 58, fovTo: 54, aperture: 0.0022, maxblur: 0.012,
    heroPos: [2.15, 0.0, 0.45], heroRotY: -0.45,
    heroPose: "reading_book", heroExpr: "exhausted", holdPhone: false,
    card: "shampoo_ingredients",
  },
  {
    id: "23_sink_leaks_macro",
    startSec: 54.52, endSec: 56.06,
    set: "setA", mood: "morning_day",
    camFrom: [1.85, 1.44, 1.15], camTo: [2.25, 1.34, 0.85],
    lookFrom: [3.48, 1.12, 0.10], lookTo: [3.48, 1.14, 0.10],
    fovFrom: 48, fovTo: 42, punchZoom: true, aperture: 0.0022, maxblur: 0.011,
    heroPos: [2.15, 0.0, 0.35], heroRotY: 1.45,
    heroPose: "shrug", heroExpr: "shocked", holdPhone: false,
  },
  {
    id: "24_no_youtube_tutorial",
    startSec: 56.06, endSec: 57.86,
    set: "setA", mood: "morning_day",
    camFrom: [0.55, 1.62, 1.95], camTo: [0.85, 1.58, 1.55],
    lookFrom: [2.15, 1.28, 0.25], lookTo: [2.15, 1.30, 0.25],
    fovFrom: 56, fovTo: 50, rollDeg: -2.8, aperture: 0.0024, maxblur: 0.013,
    heroPos: [2.15, 0.0, 0.25], heroRotY: -0.95,
    heroPose: "shrug", heroExpr: "panicked", heroVfx: "youtube_x", holdPhone: false,
    card: "youtube_x",
  },
  {
    id: "25_beg_grumpy_neighbor",
    startSec: 57.86, endSec: 60.08,
    set: "setA", mood: "morning_day",
    camFrom: [0.25, 1.68, 2.25], camTo: [0.65, 1.62, 1.75],
    lookFrom: [2.15, 1.24, 0.25], lookTo: [2.15, 1.26, 0.25],
    fovFrom: 56, fovTo: 52, aperture: 0.0018, maxblur: 0.010,
    heroPos: [2.15, 0.0, 0.25], heroRotY: -0.65,
    heroPose: "slump_defeated", heroExpr: "hurt_vulnerable", holdPhone: false,
  },
  {
    id: "26_50_bucks_no_cashapp",
    startSec: 60.08, endSec: 62.86,
    set: "setC", mood: "sunny_day",
    camFrom: [-2.85, 1.78, -1.25], camTo: [-3.25, 1.72, -1.85],
    lookFrom: [-4.40, 1.24, -4.65], lookTo: [-4.40, 1.26, -4.65],
    fovFrom: 58, fovTo: 52, flash: 0.16, aperture: 0.0024, maxblur: 0.013,
    heroPos: [-4.40, 0.0, -4.65], heroRotY: 0.25,
    heroPose: "cash_envelope", heroExpr: "thinking", holdPhone: false,
    card: "venmo_vs_bus",
  },
  {
    id: "27_bus_ride_envelope",
    startSec: 62.86, endSec: 65.40,
    set: "setC", mood: "sunny_day",
    camFrom: [0.05, 1.88, 3.35], camTo: [-0.25, 1.80, 2.55],
    lookFrom: [0.05, 1.38, -0.35], lookTo: [0.05, 1.40, -0.35],
    fovFrom: 62, fovTo: 56, aperture: 0.0012, maxblur: 0.007,
    heroPos: [0.05, 0.0, -0.25], heroRotY: 0.28,
    heroPose: "cash_envelope", heroExpr: "exhausted", holdPhone: false,
  },
  {
    id: "28_no_bus_tracker",
    startSec: 65.40, endSec: 67.94,
    set: "setC", mood: "sunny_day",
    camFrom: [-0.45, 1.82, 2.25], camTo: [-0.25, 1.78, 1.85],
    lookFrom: [0.05, 1.38, -0.25], lookTo: [0.05, 1.42, -0.25],
    fovFrom: 58, fovTo: 54, aperture: 0.0024, maxblur: 0.013,
    heroPos: [0.05, 0.0, -0.25], heroRotY: 0.35,
    heroPose: "waving_taxi", heroExpr: "worried", holdPhone: false,
    card: "bus_tracker",
  },

  // ================= ACT 2B: WEEK 1 — LIFE FLIPS (67.94 - 92.94s) =================
  {
    id: "29_week1_sunny_street",
    startSec: 67.94, endSec: 71.22,
    set: "setB", mood: "sunny_day",
    fadeInSec: 0.30, flash: 0.22,
    camFrom: [2.25, 2.15, 2.25], camTo: [3.15, 1.92, 0.85],
    lookFrom: [5.05, 1.38, -4.65], lookTo: [5.15, 1.42, -4.95],
    fovFrom: 62, fovTo: 56, aperture: 0.0008, maxblur: 0.005,
    heroPos: [4.65, 0.18, -3.55], heroToPos: [5.25, 0.18, -4.45], heroRotY: 2.95,
    heroPose: "walk", heroExpr: "thinking", holdPhone: false,
    setTimeMap: { fromStart: 67.94, fromEnd: 71.22, toStart: 120, toEnd: 124 },
  },
  {
    id: "30_mom_phone_number",
    startSec: 71.22, endSec: 73.40,
    set: "setB", mood: "sunny_day",
    camFrom: [3.85, 1.88, -1.65], camTo: [4.15, 1.84, -2.15],
    lookFrom: [5.15, 1.42, -4.45], lookTo: [5.15, 1.45, -4.45],
    fovFrom: 56, fovTo: 52, aperture: 0.0024, maxblur: 0.013,
    heroPos: [5.15, 0.18, -4.45], heroRotY: -0.35,
    heroPose: "phone_glow", heroExpr: "worried", holdPhone: true,
    card: "no_mom_number",
  },
  {
    id: "31_cant_text_you_home",
    startSec: 73.40, endSec: 75.14,
    set: "setB", mood: "sunny_day",
    camFrom: [6.45, 1.86, -1.45], camTo: [6.15, 1.82, -2.05],
    lookFrom: [5.25, 1.42, -4.75], lookTo: [5.25, 1.46, -4.95],
    fovFrom: 56, fovTo: 50, aperture: 0.0016, maxblur: 0.009,
    heroPos: [5.25, 0.18, -4.55], heroRotY: 3.05,
    heroPose: "shrug", heroExpr: "exhausted", holdPhone: true,
  },
  {
    id: "32_climb_stairs_knock",
    startSec: 75.14, endSec: 78.48,
    set: "setB", mood: "sunny_day",
    camFrom: [4.15, 1.98, -1.85], camTo: [4.65, 1.92, -2.65],
    lookFrom: [5.40, 1.62, -5.85], lookTo: [5.40, 1.68, -5.92],
    fovFrom: 56, fovTo: 48, punchZoom: true, aperture: 0.0014, maxblur: 0.008,
    heroPos: [5.40, 0.54, -5.15], heroRotY: 3.08,
    heroPose: "tap_phone_pay", heroExpr: "worried", holdPhone: false,
  },
  {
    id: "33_shop_zero_reviews",
    startSec: 78.48, endSec: 80.90,
    set: "setF", mood: "morning_day",
    flash: 0.16,
    camFrom: [1.35, 1.85, 2.75], camTo: [0.95, 1.75, 2.15],
    lookFrom: [-0.35, 1.28, -2.15], lookTo: [-0.35, 1.32, -2.15],
    fovFrom: 60, fovTo: 54, aperture: 0.0020, maxblur: 0.011,
    heroPos: [-0.65, 0.0, -0.95], heroRotY: 2.95,
    heroPose: "idle", heroExpr: "thinking", heroVfx: "reviews_vanish", holdPhone: false,
    card: "zero_reviews",
  },
  {
    id: "34_ask_clerk_honest",
    startSec: 80.90, endSec: 85.40,
    set: "setF", mood: "morning_day",
    camFrom: [2.05, 1.82, 2.45], camTo: [1.45, 1.72, 1.75],
    lookFrom: [-0.25, 1.34, -2.25], lookTo: [-0.22, 1.36, -2.45],
    fovFrom: 64, fovTo: 58, aperture: 0.0014, maxblur: 0.008,
    heroPos: [-0.65, 0.0, -0.95], heroRotY: 2.55,
    heroPose: "shrug", heroExpr: "worried", heroTalk: true, holdPhone: false,
  },
  {
    id: "35_living_room_argue",
    startSec: 85.40, endSec: 89.18,
    set: "setG", mood: "warm_night",
    flash: 0.14,
    camFrom: [2.15, 1.88, 3.85], camTo: [2.15, 1.78, 3.15],
    lookFrom: [2.28, 1.22, -1.15], lookTo: [2.28, 1.26, -1.15],
    fovFrom: 62, fovTo: 56, rollDeg: 2.2, aperture: 0.0012, maxblur: 0.007,
    heroPos: [1.15, 0.0, -0.95], heroRotY: 1.42,
    heroPose: "shrug", heroExpr: "glare", heroVfx: "debate_2008", heroTalk: true, holdPhone: false,
  },
  {
    id: "36_argue_40_min",
    startSec: 89.18, endSec: 92.94,
    set: "setG", mood: "warm_night",
    camFrom: [2.15, 1.76, 3.15], camTo: [2.05, 1.70, 2.55],
    lookFrom: [2.22, 1.26, -1.10], lookTo: [2.22, 1.30, -1.10],
    fovFrom: 58, fovTo: 52, rollDeg: -2.4, punchZoom: true, aperture: 0.0024, maxblur: 0.013,
    heroPos: [1.15, 0.0, -0.95], heroRotY: 1.35,
    heroPose: "panic_burst", heroExpr: "strain", heroTalk: true, holdPhone: false,
    card: "argue_timer",
  },

  // ================= ACT 3: ONE YEAR LATER — PEACE (92.94 - 108.75s) =================
  {
    id: "37_year1_rooftop_wide",
    startSec: 92.94, endSec: 98.20,
    set: "setD", mood: "golden_sunset",
    fadeInSec: 0.45, flash: 0.20,
    camFrom: [5.4, 3.8, 5.2], camTo: [2.6, 2.15, 2.6],
    lookFrom: [-0.25, 1.28, -2.55], lookTo: [0.0, 1.34, -2.55],
    fovFrom: 62, fovTo: 54, aperture: 0.0006, maxblur: 0.004,
    heroPos: [0.0, 0.0, -2.55], heroRotY: 0.25,
    heroPose: "determined_chin_up", heroExpr: "relieved", holdPhone: false,
  },
  {
    id: "38_no_doomscrolling_stars",
    startSec: 98.20, endSec: 103.10,
    set: "setD", mood: "starry_night",
    camFrom: [1.95, 1.72, 1.55], camTo: [1.15, 1.62, 0.45],
    lookFrom: [0.0, 1.38, -2.55], lookTo: [0.0, 1.42, -2.55],
    fovFrom: 56, fovTo: 50, aperture: 0.0022, maxblur: 0.012,
    heroPos: [0.0, 0.0, -2.55], heroRotY: 0.18,
    heroPose: "idle", heroExpr: "happy", holdPhone: false,
  },
  {
    id: "39_nobody_feels_lonely",
    startSec: 103.10, endSec: 108.75,
    set: "setD", mood: "starry_night",
    camFrom: [-1.45, 1.64, 0.85], camTo: [-0.85, 1.58, -0.05],
    lookFrom: [0.0, 1.40, -2.55], lookTo: [0.0, 1.44, -2.55],
    fovFrom: 52, fovTo: 46, aperture: 0.0026, maxblur: 0.014,
    heroPos: [0.0, 0.0, -2.55], heroRotY: -0.10,
    heroPose: "idle", heroExpr: "joy_laugh", holdPhone: false,
  },

  // ================= ACT 4: TWIST & CLIFFHANGER (108.75 - 127.60s) =================
  {
    id: "40_quiet_night_book",
    startSec: 108.75, endSec: 112.12,
    set: "setA", mood: "warm_night",
    fadeInSec: 0.40,
    camFrom: [0.45, 1.72, 2.25], camTo: [-0.05, 1.58, 1.55],
    lookFrom: [-1.45, 1.24, -0.45], lookTo: [-1.45, 1.26, -0.45],
    fovFrom: 56, fovTo: 50, aperture: 0.0018, maxblur: 0.010,
    heroPos: [-1.45, 0.0, -0.45], heroRotY: 0.48,
    heroPose: "reading_book", heroExpr: "relieved", holdPhone: false,
  },
  {
    id: "41_ding_freeze_shock",
    startSec: 112.12, endSec: 113.16,
    set: "setA", mood: "warm_night",
    camFrom: [0.15, 1.62, 1.35], camTo: [-0.15, 1.58, 0.92],
    lookFrom: [-1.25, 1.32, -0.45], lookTo: [-1.25, 1.34, -0.45],
    fovFrom: 50, fovTo: 44, rollDeg: -3.8, flash: 0.34, punchZoom: true, aperture: 0.0024, maxblur: 0.012,
    heroPos: [-1.25, 0.0, -0.45], heroRotY: 0.25,
    heroPose: "jolt_stand", heroExpr: "shocked", holdPhone: true,
  },
  {
    id: "42_green_wifi_bar",
    startSec: 113.16, endSec: 116.04,
    set: "setA", mood: "warm_night",
    camFrom: [0.35, 1.62, 1.75], camTo: [0.05, 1.56, 1.25],
    lookFrom: [-0.55, 1.28, -0.35], lookTo: [-0.55, 1.30, -0.35],
    fovFrom: 56, fovTo: 52, flash: 0.16, aperture: 0.0028, maxblur: 0.015,
    heroPos: [-0.55, 0.0, -0.35], heroRotY: 0.22,
    heroPose: "phone_glow", heroExpr: "shocked", holdPhone: true,
    card: "wifi_green_bar",
  },
  {
    id: "43_50k_notif_explosion",
    startSec: 116.04, endSec: 119.80,
    set: "setA", mood: "warm_night",
    camFrom: [0.45, 1.68, 2.45], camTo: [0.15, 1.58, 1.95],
    lookFrom: [-0.45, 1.56, -0.35], lookTo: [-0.45, 1.58, -0.35],
    fovFrom: 60, fovTo: 56, rollDeg: 2.5, flash: 0.28, punchZoom: true, aperture: 0.0020, maxblur: 0.011,
    heroPos: [-0.45, 0.0, -0.35], heroRotY: 0.15,
    heroPose: "panic_burst", heroExpr: "panicked", heroVfx: "notif_storm", holdPhone: true,
    card: "notif_storm",
  },
  {
    id: "44_be_honest_hook",
    startSec: 119.80, endSec: 122.76,
    set: "setA", mood: "warm_night",
    camFrom: [0.18, 1.58, 1.48], camTo: [-0.02, 1.56, 1.22],
    lookFrom: [-0.45, 1.34, -0.35], lookTo: [-0.45, 1.36, -0.35],
    fovFrom: 50, fovTo: 46, aperture: 0.0026, maxblur: 0.013,
    heroPos: [-0.45, 0.0, -0.35], heroRotY: 0.12,
    heroPose: "phone_glow", heroExpr: "smug", heroVfx: "gold_question", heroTalk: true, holdPhone: true,
  },
  {
    id: "45_final_choice_poll",
    startSec: 122.76, endSec: 127.60,
    set: "setA", mood: "warm_night",
    camFrom: [0.22, 1.62, 1.92], camTo: [0.02, 1.58, 1.64],
    lookFrom: [-0.45, 1.18, -0.35], lookTo: [-0.45, 1.20, -0.35],
    fovFrom: 56, fovTo: 52, flash: 0.14, aperture: 0.0022, maxblur: 0.012,
    heroPos: [-0.45, 0.0, -0.35], heroRotY: 0.08,
    heroPose: "phone_glow", heroExpr: "smug", heroTalk: true, holdPhone: true,
    card: "final_poll",
  },
];
