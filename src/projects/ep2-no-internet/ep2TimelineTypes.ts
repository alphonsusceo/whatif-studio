import { HeroPosePreset } from "../../engine/heroCharacter";
import { HeroExpression } from "../../engine/heroFaceRig";
import { FloatingFxMode } from "../../engine/heroPropsAndBubbles";

export type Ep2SetId = "setA" | "setB" | "setC" | "setD" | "setE" | "setF" | "setG";
export type Ep2MoodId = "dark_coldopen" | "morning_day" | "warm_night" | "chaos_overcast" | "sunny_day" | "evening_neon" | "golden_sunset" | "starry_night";

export type CameraEase = "smooth" | "easeOut" | "easeIn" | "linear";
export type PhoneInsertMode = "no_service" | "airplane_mode" | "call_failed";
export type VisualInsertMode = "shampoo_label" | "venmo_vs_cash" | "no_bus_tracker" | "calendar_birthday";

export interface HudBadgeSpec {
  icon: string;
  title: string;
  subtitle: string;
}

export interface CameraKeyframe {
  /** Global video timestamp in seconds */
  t: number;
  pos: [number, number, number];
  look: [number, number, number];
  fov?: number;
  /** Optional explicit depth-of-field focus distance for animated rack-focus pulls! */
  focusDist?: number;
  /** Depth-of-field bokeh aperture (0 = crisp wide, 0.0024-0.0032 = creamy close-up bokeh!) */
  aperture?: number;
  maxblur?: number;
  /** If true, hard-cut instantaneously to this angle at timestamp t (reference6 cinema rhythm!) */
  cut?: boolean;
  /** Motion curve from THIS keyframe to the next keyframe */
  ease?: CameraEase;
  /** Optional full-frame macro smartphone insert (like reference6 0:16 phone closeup!) */
  phoneInsert?: PhoneInsertMode;
  /** Optional interactive animated cutaway insert (like reference6 4:30-5:00!) */
  visualInsert?: VisualInsertMode;
  /** Optional top-left animated info/timer badge (like reference6's "23:04 | 11 MIN"!) */
  hudBadge?: HudBadgeSpec;
}

export interface HeroActionCue {
  t: number;
  pos: [number, number, number];
  rotY: number;
  pose: HeroPosePreset;
  expr: HeroExpression;
  vfx?: FloatingFxMode;
  talk?: boolean;
  /** Explicitly show smartphone in right hand (even during walk or waving_taxi) */
  holdPhone?: boolean;
  /** Only set true across an intentional hard cinema cut to a different spot */
  teleport?: boolean;
}

export interface Ep2SceneSegment {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
  set: Ep2SetId;
  mood: Ep2MoodId;
  /** Optional on-screen chapter card (e.g. "7:02 AM", "1 MONTH LATER", "1 YEAR LATER") */
  chapterTitle?: string;
  chapterDuration?: number;
  /** Smooth one-camera continuous keyframes inside this environment */
  cameraPath: CameraKeyframe[];
  /** Hero position, pose, expression & Stage 4 VFX cues inside this environment */
  heroCues: HeroActionCue[];
  /** Optional subtle dip-to-black fade at start (for major time jumps) */
  fadeInSec?: number;
}

export interface CaptionCue {
  startSec: number;
  endSec: number;
  text: string;
}
