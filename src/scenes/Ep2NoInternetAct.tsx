import React, { useEffect, useRef } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { DoFConfig, WhatIfRenderer } from "../engine/dofRenderer";
import { applyHeroPose, buildNexalphHero, NexalphHeroRig } from "../engine/heroCharacter";
import { buildFloatingVfxShowcase, buildHandheldPropsKit, FloatingVfxShowcase, HandheldPropsKit } from "../engine/heroPropsAndBubbles";
import { buildSetABedroom, SetABedroomRig } from "../worlds/ep2/setABedroom";
import { buildSetBCityStreet, SetBCityStreetRig } from "../worlds/ep2/setBCityStreet";
import { buildSetCCityBus, SetCCityBusRig } from "../worlds/ep2/setCCityBus";
import { buildSetDRooftop, SetDRooftopRig } from "../worlds/ep2/setDRooftop";
import { buildSetEOfficeLibrary, SetEOfficeLibraryRig } from "../worlds/ep2/setEOfficeLibrary";
import { buildSetFLocalShop, SetFLocalShopRig } from "../worlds/ep2/setFLocalShop";
import { buildSetGLivingRoom, SetGLivingRoomRig } from "../worlds/ep2/setGLivingRoom";
import { EP2_SCENES } from "../projects/ep2-no-internet/ep2DirectorTimeline";
import {
  CameraEase,
  CameraKeyframe,
  Ep2MoodId,
  Ep2SceneSegment,
  HeroActionCue,
  HudBadgeSpec,
  PhoneInsertMode,
  VisualInsertMode,
} from "../projects/ep2-no-internet/ep2TimelineTypes";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
const applyEase = (x: number, ease: CameraEase = "smooth") => {
  const t = clamp01(x);
  if (ease === "linear") return t;
  if (ease === "easeOut") return 1 - (1 - t) * (1 - t) * (1 - t);
  if (ease === "easeIn") return t * t * t;
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpAngle = (a: number, b: number, t: number) => {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
};

function shotPushProgress(path: CameraKeyframe[], t: number): number {
  if (path.length < 2) return 0;
  let i = 0;
  for (let k = 0; k < path.length - 1; k++) {
    if (t >= path[k].t && t < path[k + 1].t) { i = k; break; }
  }
  let s = i;
  while (s > 0 && !path[s].cut) s--;
  let e = i + 1;
  while (e < path.length - 1 && !path[e].cut) e++;
  const len = Math.max(0.5, path[e].t - path[s].t);
  const x = clamp01((t - path[s].t) / len);
  return x * x * (3 - 2 * x) * 0.6 + x * 0.4; // gentle ease, never a hard stop
}

function sampleCameraPath(path: CameraKeyframe[], t: number): {
  pos: THREE.Vector3;
  look: THREE.Vector3;
  fov: number;
  focusDist?: number;
  aperture: number;
  maxblur: number;
  phoneInsert?: PhoneInsertMode;
  visualInsert?: VisualInsertMode;
  hudBadge?: HudBadgeSpec;
  insertLocalT: number;
} {
  if (path.length === 0) {
    return {
      pos: new THREE.Vector3(0, 2, 5),
      look: new THREE.Vector3(0, 1.3, 0),
      fov: 44,
      aperture: 0,
      maxblur: 0.008,
      insertLocalT: 0,
    };
  }
  if (t <= path[0].t || path.length === 1) {
    const k = path[0];
    return {
      pos: new THREE.Vector3(...k.pos),
      look: new THREE.Vector3(...k.look),
      fov: k.fov ?? 44,
      aperture: k.aperture ?? 0,
      maxblur: k.maxblur ?? 0.01,
      phoneInsert: k.phoneInsert,
      visualInsert: k.visualInsert,
      hudBadge: k.hudBadge,
      insertLocalT: Math.max(0, t - k.t),
    };
  }
  const last = path[path.length - 1];
  if (t >= last.t) {
    return {
      pos: new THREE.Vector3(...last.pos),
      look: new THREE.Vector3(...last.look),
      fov: last.fov ?? 44,
      aperture: last.aperture ?? 0,
      maxblur: last.maxblur ?? 0.01,
      phoneInsert: last.phoneInsert,
      visualInsert: last.visualInsert,
      hudBadge: last.hudBadge,
      insertLocalT: Math.max(0, t - last.t),
    };
  }
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    if (t >= a.t && t < b.t) {
      // If the NEXT keyframe is a hard cinema cut, HOLD on `a` (no slow drift into a cut!)
      if (b.cut) {
        return {
          pos: new THREE.Vector3(...a.pos),
          look: new THREE.Vector3(...a.look),
          fov: a.fov ?? 44,
          aperture: a.aperture ?? 0,
          maxblur: a.maxblur ?? 0.01,
          phoneInsert: a.phoneInsert,
          visualInsert: a.visualInsert,
          hudBadge: a.hudBadge,
          insertLocalT: t - a.t,
        };
      }
      const rawU = (t - a.t) / Math.max(0.001, b.t - a.t);
      const u = applyEase(rawU, a.ease ?? "smooth");
      return {
        pos: new THREE.Vector3(
          lerp(a.pos[0], b.pos[0], u),
          lerp(a.pos[1], b.pos[1], u),
          lerp(a.pos[2], b.pos[2], u)
        ),
        look: new THREE.Vector3(
          lerp(a.look[0], b.look[0], u),
          lerp(a.look[1], b.look[1], u),
          lerp(a.look[2], b.look[2], u)
        ),
        fov: lerp(a.fov ?? 44, b.fov ?? 44, u),
        focusDist:
          a.focusDist !== undefined && b.focusDist !== undefined
            ? lerp(a.focusDist, b.focusDist, u)
            : a.focusDist,
        aperture: lerp(a.aperture ?? 0, b.aperture ?? 0, u),
        maxblur: lerp(a.maxblur ?? 0.01, b.maxblur ?? 0.01, u),
        phoneInsert: a.phoneInsert,
        visualInsert: a.visualInsert,
        hudBadge: a.hudBadge,
        insertLocalT: t - a.t,
      };
    }
  }
  return {
    pos: new THREE.Vector3(...last.pos),
    look: new THREE.Vector3(...last.look),
    fov: last.fov ?? 44,
    aperture: last.aperture ?? 0,
    maxblur: last.maxblur ?? 0.01,
    phoneInsert: last.phoneInsert,
    visualInsert: last.visualInsert,
    hudBadge: last.hudBadge,
    insertLocalT: Math.max(0, t - last.t),
  };
}

function sampleHeroCue(cues: HeroActionCue[], t: number): {
  pos: [number, number, number];
  rotY: number;
  pose: HeroActionCue["pose"];
  cue: HeroActionCue;
} {
  let active = cues[0];
  let next: HeroActionCue | null = null;
  for (let i = 0; i < cues.length; i++) {
    if (t >= cues[i].t) {
      active = cues[i];
      next = i + 1 < cues.length ? cues[i + 1] : null;
    }
  }
  if (next && !next.teleport && next.t - active.t > 0.05) {
    const dx = next.pos[0] - active.pos[0];
    const dy = next.pos[1] - active.pos[1];
    const dz = next.pos[2] - active.pos[2];
    const dist = Math.hypot(dx, dy, dz);

    if (dist > 0.06) {
      const span = next.t - active.t;
      // Explicit "walk" cue walks the whole span; otherwise auto-walk smoothly over the last portion so hero NEVER teleports!
      const walkStart = active.pose === "walk" ? active.t : Math.max(active.t, next.t - Math.min(2.4, span * 0.55));
      if (t >= walkStart) {
        const u = smoothstep((t - walkStart) / Math.max(0.05, next.t - walkStart));
        const travelRotY = Math.atan2(dx, dz);
        // Face travel direction while walking, smoothly turning into arrival rotY at the end
        const rot = u > 0.82 ? lerpAngle(travelRotY, next.rotY, (u - 0.82) / 0.18) : lerpAngle(active.rotY, travelRotY, Math.min(1, u * 4.5));
        return {
          pos: [
            lerp(active.pos[0], next.pos[0], u),
            lerp(active.pos[1], next.pos[1], u),
            lerp(active.pos[2], next.pos[2], u),
          ],
          rotY: rot,
          pose: "walk",
          cue: active,
        };
      }
    }
  }
  return { pos: active.pos, rotY: active.rotY, pose: active.pose, cue: active };
}

interface Handles {
  engine: WhatIfRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  hemi: THREE.HemisphereLight;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  heroHolder: THREE.Group;
  hero: NexalphHeroRig;
  propsKit: HandheldPropsKit;
  vfx: FloatingVfxShowcase;
  setA?: SetABedroomRig;
  setB?: SetBCityStreetRig;
  setC?: SetCCityBusRig;
  setD?: SetDRooftopRig;
  setE?: SetEOfficeLibraryRig;
  setF?: SetFLocalShopRig;
  setG?: SetGLivingRoomRig;
}

export interface Ep2NoInternetActProps {
  startSec: number;
  audioFile?: string;
}

/**
 * NEXALPH STUDIO — EPISODE 2 (16:9 LONG-FORM CINEMA ENGINE)
 * "What If the Internet Permanently Shut Down Tomorrow?"
 *
 * Renders any time window [startSec, startSec + duration] with:
 * - Seamless One-Camera Continuous Choreography inside each of our 7 Movie Sets (A-G)
 * - Upgraded Royal-Blue Hoodie Hero Mascot + 2048x1024 Face Rig + Live Lip-Sync
 * - Full Stage 4 VFX & Auto-Camera-Facing 3D Thought Bubbles
 * - True Cinematic Lighting Moods + Depth-of-Field Bokeh + 2.35:1 Film Letterbox
 */
export const Ep2NoInternetAct: React.FC<Ep2NoInternetActProps> = ({
  startSec,
  audioFile = "ep2-no-internet-mix.wav",
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handlesRef = useRef<Handles | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new WhatIfRenderer(canvas, width, height);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#070a15");
    scene.fog = new THREE.FogExp2("#070a15", 0.015);
    engine.attachEnvironment(scene, 0.22);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.08, 160);

    const hemi = new THREE.HemisphereLight("#e8dfff", "#2c223c", 0.56);
    const keyLight = new THREE.DirectionalLight("#fff1dc", 1.32);
    keyLight.position.set(5.5, 9.5, 6.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 36;
    keyLight.shadow.camera.left = -14;
    keyLight.shadow.camera.right = 14;
    keyLight.shadow.camera.top = 14;
    keyLight.shadow.camera.bottom = -14;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.radius = 4;
    keyLight.shadow.normalBias = 0.02;

    const rimLight = new THREE.DirectionalLight("#b8a6ff", 0.85);
    rimLight.position.set(-4.5, 5.2, -5.0);
    scene.add(hemi, keyLight, rimLight);
    const eyeLight = new THREE.PointLight("#fff3e6", 0.0, 14, 1.6);
    eyeLight.name = "eyeLight";
    scene.add(eyeLight);

    const heroHolder = new THREE.Group();
    const hero = buildNexalphHero({
      hoodieColor: "#2b70e4",
      neckStyle: "charcoal",
      legStyle: "joggers",
      eyeStyle: "sclera",
      outlineMultiplier: 0.95,
      pocketPhone: true,
    });
    heroHolder.add(hero.root);

    const propsKit = buildHandheldPropsKit();
    hero.rightHandAnchor.add(propsKit.phoneGroup);
    hero.rightHandAnchor.add(propsKit.cashEnvelopeGroup);
    hero.leftHandAnchor.add(propsKit.bookGroup);

    const vfx = buildFloatingVfxShowcase();
    heroHolder.add(vfx.group);
    scene.add(heroHolder);

    handlesRef.current = {
      engine, scene, camera, hemi, keyLight, rimLight,
      heroHolder, hero, propsKit, vfx,
    };

    return () => {
      hero.dispose();
      engine.dispose();
      handlesRef.current = null;
    };
  }, [width, height]);

  const t = startSec + frame / fps;

  // Find active scene segment
  const activeScene: Ep2SceneSegment =
    EP2_SCENES.find((s) => t >= s.startSec && t < s.endSec) ?? EP2_SCENES[EP2_SCENES.length - 1];

  useEffect(() => {
    const h = handlesRef.current;
    if (!h) return;

    const {
      engine, scene, camera, hemi, keyLight, rimLight,
      heroHolder, hero, propsKit, vfx,
    } = h;

    // 1. Lazy-build ONLY the active 3D Movie Set on demand (7x faster startup & lower VRAM!)
    if (activeScene.set === "setA" && !h.setA) { h.setA = buildSetABedroom(); scene.add(h.setA.root); }
    if (activeScene.set === "setB" && !h.setB) { h.setB = buildSetBCityStreet(); scene.add(h.setB.root); }
    if (activeScene.set === "setC" && !h.setC) { h.setC = buildSetCCityBus(); scene.add(h.setC.root); }
    if (activeScene.set === "setD" && !h.setD) { h.setD = buildSetDRooftop(); scene.add(h.setD.root); }
    if (activeScene.set === "setE" && !h.setE) { h.setE = buildSetEOfficeLibrary(); scene.add(h.setE.root); }
    if (activeScene.set === "setF" && !h.setF) { h.setF = buildSetFLocalShop(); scene.add(h.setF.root); }
    if (activeScene.set === "setG" && !h.setG) { h.setG = buildSetGLivingRoom(); scene.add(h.setG.root); }

    if (h.setA) h.setA.root.visible = activeScene.set === "setA";
    if (h.setB) h.setB.root.visible = activeScene.set === "setB";
    if (h.setC) h.setC.root.visible = activeScene.set === "setC";
    if (h.setD) h.setD.root.visible = activeScene.set === "setD";
    if (h.setE) h.setE.root.visible = activeScene.set === "setE";
    if (h.setF) h.setF.root.visible = activeScene.set === "setF";
    if (h.setG) h.setG.root.visible = activeScene.set === "setG";

    // 2. Apply Cinematic Lighting Mood
    const mood: Ep2MoodId = activeScene.mood;
    if (mood === "dark_coldopen") {
      // Reference6-calibrated midnight bedroom: moody indigo chiaroscuro calibrated to YAVG 115-140!
      scene.background = new THREE.Color("#2a2c52");
      (scene.fog as THREE.FogExp2).color.set("#2a2c52");
      (scene.fog as THREE.FogExp2).density = 0.012;
      hemi.color.set("#a9a8e8");
      hemi.groundColor.set("#3a3358");
      hemi.intensity = 0.78;
      keyLight.color.set("#c9d4ff");
      keyLight.intensity = 0.95;
      rimLight.color.set("#b4d0ff");
      rimLight.intensity = 0.95;
      engine.attachEnvironment(scene, 0.16);
      engine.setExposure(0.96);
      h.setA?.setMood("dark_coldopen");
    } else if (mood === "warm_night") {
      scene.background = new THREE.Color("#1a1529");
      (scene.fog as THREE.FogExp2).color.set("#1a1529");
      (scene.fog as THREE.FogExp2).density = 0.015;
      hemi.color.set("#e6d8ff");
      hemi.groundColor.set("#2c1e38");
      hemi.intensity = 0.48;
      keyLight.color.set("#ffdfa8");
      keyLight.intensity = 0.95;
      rimLight.color.set("#c0a8ff");
      rimLight.intensity = 0.75;
      engine.attachEnvironment(scene, 0.18);
      engine.setExposure(0.90);
      h.setA?.setMood("warm_night_twist");
    } else if (mood === "chaos_overcast") {
      // Warm 9 AM storybook directional sunlight + pastel lavender-blue shadow fill (no sterile flat grey!)
      scene.background = new THREE.Color("#a8c7e8");
      (scene.fog as THREE.FogExp2).color.set("#b6d0ec");
      (scene.fog as THREE.FogExp2).density = 0.009;
      hemi.color.set("#eef4ff");
      hemi.groundColor.set("#6b7999");
      hemi.intensity = 0.72;
      keyLight.color.set("#fff0d4");
      keyLight.intensity = 1.48;
      rimLight.color.set("#c8deff");
      rimLight.intensity = 0.55;
      engine.attachEnvironment(scene, 0.24);
      engine.setExposure(0.90);
      h.setB?.setMood("sunny_afternoon");
    } else if (mood === "evening_neon") {
      scene.background = new THREE.Color("#141933");
      (scene.fog as THREE.FogExp2).color.set("#141933");
      (scene.fog as THREE.FogExp2).density = 0.012;
      hemi.color.set("#6b82c4");
      hemi.groundColor.set("#1c1830");
      hemi.intensity = 0.40;
      keyLight.color.set("#ffd18c");
      keyLight.intensity = 0.78;
      rimLight.color.set("#82aaff");
      rimLight.intensity = 0.90;
      engine.attachEnvironment(scene, 0.14);
      engine.setExposure(0.92);
      h.setB?.setMood("evening_neon");
    } else if (mood === "golden_sunset") {
      scene.background = new THREE.Color("#d98b68");
      (scene.fog as THREE.FogExp2).color.set("#d98b68");
      (scene.fog as THREE.FogExp2).density = 0.010;
      hemi.color.set("#ffdbb3");
      hemi.groundColor.set("#4a2d4c");
      hemi.intensity = 0.62;
      keyLight.color.set("#ffb866");
      keyLight.intensity = 1.72;
      rimLight.color.set("#ff91b8");
      rimLight.intensity = 0.80;
      engine.attachEnvironment(scene, 0.22);
      engine.setExposure(0.88);
      h.setD?.setMood("golden_sunset");
    } else if (mood === "starry_night") {
      scene.background = new THREE.Color("#11152c");
      (scene.fog as THREE.FogExp2).color.set("#11152c");
      (scene.fog as THREE.FogExp2).density = 0.010;
      hemi.color.set("#5c72b5");
      hemi.groundColor.set("#181429");
      hemi.intensity = 0.36;
      keyLight.color.set("#ffd18c");
      keyLight.intensity = 0.82;
      rimLight.color.set("#82aaff");
      rimLight.intensity = 0.95;
      engine.attachEnvironment(scene, 0.14);
      engine.setExposure(0.92);
      h.setD?.setMood("starry_night");
    } else {
      // morning_day / sunny_day
      scene.background = new THREE.Color("#b4d2ee");
      (scene.fog as THREE.FogExp2).color.set("#b4d2ee");
      (scene.fog as THREE.FogExp2).density = 0.008;
      hemi.color.set("#f2f7ff");
      hemi.groundColor.set("#6b7f99");
      hemi.intensity = 0.76;
      keyLight.color.set("#fff6e6");
      keyLight.intensity = 1.42;
      rimLight.color.set("#cde4ff");
      rimLight.intensity = 0.45;
      engine.attachEnvironment(scene, 0.26);
      engine.setExposure(0.86);
      h.setA?.setMood("morning_day");
      h.setB?.setMood("sunny_afternoon");
      h.setC?.sky.setSkyPreset("daylight");
    }

    // 3. Update active set real-time animations
    if (activeScene.set === "setA") h.setA?.update(t);
    else if (activeScene.set === "setB") h.setB?.update(t);
    else if (activeScene.set === "setC") h.setC?.update(t);
    else if (activeScene.set === "setD") h.setD?.update(t);
    else if (activeScene.set === "setE") h.setE?.update(t);
    else if (activeScene.set === "setF") h.setF?.update(t);
    else if (activeScene.set === "setG") h.setG?.update(t);

    // 4. Drive Hero Position, Pose, Props, Face Rig & Stage 4 VFX!
    const { pos, rotY, pose, cue } = sampleHeroCue(activeScene.heroCues, t);
    const busBounceY = activeScene.set === "setC" && h.setC ? h.setC.busBodyGroup.position.y + 0.16 : 0;
    heroHolder.position.set(pos[0], pos[1] + busBounceY, pos[2]);
    heroHolder.rotation.set(0, rotY, 0);

    applyHeroPose(hero, pose, t, Math.max(0, t - cue.t));

    const showPhone =
      Boolean(cue.holdPhone) ||
      pose === "phone_glow" ||
      pose === "sit_bed_scroll" ||
      pose === "sit_bed_shock" ||
      pose === "jolt_stand" ||
      pose === "panic_spin_scan" ||
      pose === "reach_ceiling" ||
      pose === "tap_phone_pay" ||
      pose === "panic_burst";
    propsKit.phoneGroup.visible = showPhone;
    // Never show pocket phone when Hero is already holding a phone OR in front-facing/bent poses where it clips the hoodie!
    hero.setPocketPhoneVisible(
      !showPhone &&
        pose !== "pat_pockets" &&
        pose !== "slump_defeated" &&
        pose !== "determined_chin_up" &&
        pose !== "lean_listen" &&
        pose !== "unplug_router" &&
        pose !== "shrug"
    );
    propsKit.cashEnvelopeGroup.visible = pose === "cash_envelope";
    propsKit.bookGroup.visible = pose === "reading_book";
    propsKit.setPhoneScreen(pose === "panic_burst" ? "notifications" : "no_service");
    // Controlled soft cyan phone fill (0.11 in dark mode = zero #FFFFFF hoodie blowout; 0 outdoors in daylight!)
    propsKit.phoneLight.intensity = showPhone && (mood === "dark_coldopen" || mood === "warm_night") ? 0.11 : 0;

    // Natural auto-blink + subtle alive eye-darts + expressive lip-sync
    const blinkCycle = t % 3.8;
    const blink = blinkCycle > 3.63 ? Math.sin(((blinkCycle - 3.63) / 0.17) * Math.PI) : 0;
    const talk = cue.talk ? Math.max(0, Math.sin(t * 15) * 0.55 + Math.sin(t * 23) * 0.35 + 0.12) : 0;
    const lookX = Math.sin(t * 1.45) * 0.28 + Math.sin(t * 3.1) * 0.14;
    const lookY = pose === "sit_bed_scroll" || pose === "sit_bed_shock" ? 0.25 : Math.cos(t * 1.1) * 0.12;
    hero.face.update({
      expression: cue.expr,
      eyeStyle: "sclera",
      blink,
      talk,
      lookX,
      lookY,
      time: t,
    });

    // Stage 4 VFX auto-facing camera
    vfx.setMode(cue.vfx ?? "none");
    vfx.group.rotation.y = -rotY;
    vfx.update(t);

    // 5. One-Camera Continuous Glide!
    const camState = sampleCameraPath(activeScene.cameraPath, t);
    // Operator-grade handheld breathing: deterministic, sub-pixel-smooth micro drift (never random jitter)
    const sway = 0.0035;
    const swayX = Math.sin(t * 0.83) * sway + Math.sin(t * 2.1 + 1.3) * sway * 0.35;
    const swayY = Math.sin(t * 0.61 + 0.7) * sway * 0.8 + Math.sin(t * 1.9) * sway * 0.25;
    camera.position.copy(camState.pos);
    // Slow cinematic push-in (3.5% dolly toward subject across every shot; skipped on UI inserts)
    if (!camState.phoneInsert && !camState.visualInsert) {
      const push = shotPushProgress(activeScene.cameraPath, t) * 0.035;
      camera.position.lerp(camState.look, push);
    }
    camera.position.x += swayX;
    camera.position.y += swayY;
    camera.fov = camState.fov;
    camera.updateProjectionMatrix();
    const lookSway = camState.look.clone();
    lookSway.x += Math.sin(t * 0.7 + 2.0) * 0.006;
    lookSway.y += Math.sin(t * 0.9) * 0.005;
    camera.lookAt(lookSway);

    // Cinematographer's soft eye-light riding the lens: keeps faces creamy-white, kills grey mud in dark rooms
    const eye = scene.getObjectByName("eyeLight") as THREE.PointLight | undefined;
    if (eye) {
      eye.position.copy(camera.position);
      const night = mood === "dark_coldopen" || mood === "warm_night" || mood === "evening_neon" || mood === "starry_night";
      eye.intensity = night ? 0.85 : 0.22;
      eye.color.set(night ? "#ffe9d6" : "#fff6ec");
    }
    engine.setGradeTime(frame / fps);

    const dof: DoFConfig = {
      enabled: camState.aperture > 0.0001,
      focus: camState.focusDist ?? camera.position.distanceTo(camState.look),
      // Dirtier foreground / creamier bokeh (f/1.8-f/2.8 feel): +40% aperture, +25% max blur
      aperture: camState.aperture * 1.4,
      maxblur: camState.maxblur * 1.25,
    };

    engine.render(scene, camera, dof);
  }, [frame, fps, t, activeScene]);

  // Subtle chapter card opacity (e.g. "7:02 AM", "1 MONTH LATER", "1 YEAR LATER")
  const localT = t - activeScene.startSec;
  const chapDur = activeScene.chapterDuration ?? 2.8;
  const showChapter = Boolean(activeScene.chapterTitle && localT >= 0.15 && localT <= chapDur);
  const chapOpacity = showChapter
    ? Math.min(clamp01((localT - 0.15) / 0.35), clamp01((chapDur - localT) / 0.45))
    : 0;

  // Optional dip-from-black on major time jumps
  const fadeInSec = activeScene.fadeInSec ?? 0;
  const blackFadeOpacity = fadeInSec > 0 ? 1 - clamp01(localT / fadeInSec) : 0;

  // Macro Smartphone Screen Insert & Interactive Visual Cutaways (reference6 4:30-5:00 style!)
  const camMeta = sampleCameraPath(activeScene.cameraPath, t);
  const phoneInsert = camMeta.phoneInsert;
  const visualInsert = camMeta.visualInsert;
  const hudBadge = camMeta.hudBadge;
  const insT = camMeta.insertLocalT;
  const airplaneOn = phoneInsert === "airplane_mode" && insT > 0.55 && insT < 1.55;

  return (
    <AbsoluteFill style={{ backgroundColor: "#050508" }}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />

      {/* Lens-edge softness: out-of-focus foreground rim (dirty-foreground bokeh feel) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backdropFilter: "blur(3.5px)",
          WebkitMaskImage: "radial-gradient(ellipse at center, transparent 58%, black 100%)",
          maskImage: "radial-gradient(ellipse at center, transparent 58%, black 100%)",
        }}
      />

      {/* Macro Smartphone Screen Insert Overlay (sharp glowing phone over blurred dark room!) */}
      {phoneInsert && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at center, rgba(40,34,70,0.14) 0%, rgba(14,12,30,0.46) 100%)",
            backdropFilter: "blur(13px) saturate(1.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1100,
          }}
        >
          <div
            style={{
              width: 310,
              height: 560,
              borderRadius: 42,
              background: "linear-gradient(160deg, #1b2236 0%, #0b1020 100%)",
              border: "7px solid #2b3348",
              boxShadow: "0 34px 80px rgba(0,0,0,0.55), 0 0 48px rgba(56, 189, 248, 0.22), inset 0 0 0 2px rgba(255,255,255,0.08)",
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: "#f8fafc",
              fontFamily: "'Segoe UI', Inter, Arial, sans-serif",
              position: "relative",
              transformStyle: "preserve-3d",
              transform: `rotateY(${-14 + Math.sin(insT * 0.9) * 3}deg) rotateX(${8 + Math.cos(insT * 0.7) * 2}deg) rotateZ(${-3 + Math.sin(insT * 1.3) * 1.2}deg) translateY(${Math.sin(insT * 1.1) * 4}px) scale(${0.96 + Math.min(1, insT * 0.14) * 0.08})`,
            }}
          >
            {/* Glass reflection streak */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 34,
                pointerEvents: "none",
                background: "linear-gradient(115deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0) 32%)",
              }}
            />
            {/* Thumb hand entering from the lower right, resting on the glass */}
            <div
              style={{
                position: "absolute",
                right: -46,
                bottom: -58 + Math.sin(insT * 1.6) * 5,
                width: 120,
                height: 190,
                borderRadius: "60px 60px 40px 40px",
                background: "linear-gradient(160deg, #f4e9de 0%, #d9c7b6 100%)",
                transform: "rotate(-24deg)",
                boxShadow: "0 10px 26px rgba(0,0,0,0.35)",
                pointerEvents: "none",
              }}
            />
            {/* Status Bar */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 15, fontWeight: 700, opacity: 0.9 }}>
              <span style={{ color: "#f87171" }}>{airplaneOn ? "✈ AIRPLANE" : "No Service"}</span>
              <div style={{ width: 68, height: 18, borderRadius: 12, backgroundColor: "#05070e" }} />
              <span style={{ color: "#94a3b8" }}>84%</span>
            </div>

            {phoneInsert === "no_service" && (
              <div style={{ textAlign: "center", marginTop: -24 }}>
                <div style={{ fontSize: 16, letterSpacing: "0.14em", color: "#94a3b8", fontWeight: 600 }}>TUESDAY, OCT 14</div>
                <div style={{ fontSize: 82, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: "#e0f2fe" }}>7:02</div>
                {/* Animated Signal Bars Dropping 4 -> 2 -> 0! */}
                <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 6, height: 28, marginTop: 14 }}>
                  {[10, 16, 22, 28].map((bh, idx) => {
                    const activeBars = insT < 0.45 ? 4 : insT < 0.85 ? 2 : insT < 1.15 ? 1 : 0;
                    const lit = idx < activeBars;
                    return (
                      <div
                        key={bh}
                        style={{
                          width: 9,
                          height: bh,
                          borderRadius: 3,
                          backgroundColor: lit ? "#38bdf8" : "rgba(148,163,184,0.22)",
                        }}
                      />
                    );
                  })}
                </div>
                <div
                  style={{
                    marginTop: 20,
                    padding: "18px 16px",
                    borderRadius: 20,
                    background: insT >= 1.0 ? "rgba(220, 38, 38, 0.24)" : "rgba(51, 65, 85, 0.35)",
                    border: insT >= 1.0 ? "2px solid rgba(248, 113, 113, 0.9)" : "2px solid rgba(148, 163, 184, 0.45)",
                    boxShadow: insT >= 1.0 ? "0 0 28px rgba(239, 68, 68, 0.35)" : "none",
                    transform: insT >= 1.0 && insT < 1.35 ? `scale(${1 + Math.sin((insT - 1.0) * 18) * 0.04})` : "none",
                  }}
                >
                  <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: "0.08em", color: "#ffffff" }}>
                    {insT < 1.0 ? "SEARCHING..." : "NO SERVICE"}
                  </div>
                  <div style={{ fontSize: 14, marginTop: 6, color: insT < 1.0 ? "#cbd5e1" : "#fecaca", fontWeight: 600 }}>
                    {insT < 1.0 ? "Connecting to 5G / Wi-Fi..." : "0 Bars • Cellular & Wi-Fi Unreachable"}
                  </div>
                </div>
              </div>
            )}

            {phoneInsert === "airplane_mode" && (
              <div style={{ marginTop: -12 }}>
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 18, color: "#e2e8f0" }}>Settings</div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 18px",
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.08)",
                    marginBottom: 14,
                  }}
                >
                  <span style={{ fontSize: 18, fontWeight: 700 }}>✈ Airplane Mode</span>
                  <div
                    style={{
                      width: 56,
                      height: 30,
                      borderRadius: 99,
                      backgroundColor: airplaneOn ? "#f59e0b" : "#334155",
                      padding: 3,
                      display: "flex",
                      justifyContent: airplaneOn ? "flex-end" : "flex-start",
                    }}
                  >
                    <div style={{ width: 24, height: 24, borderRadius: "50%", backgroundColor: "#ffffff" }} />
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 18px",
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.05)",
                    marginBottom: 24,
                  }}
                >
                  <span style={{ fontSize: 16, color: "#cbd5e1" }}>Wi-Fi</span>
                  <span style={{ fontSize: 15, fontWeight: 700, color: "#f87171" }}>Unable to Join</span>
                </div>
                <div style={{ textAlign: "center", fontSize: 15, fontWeight: 700, color: "#fca5a5" }}>
                  {airplaneOn ? "Resetting radios..." : "Still No Service"}
                </div>
              </div>
            )}

            {phoneInsert === "call_failed" && (
              <div style={{ textAlign: "center", marginTop: -16 }}>
                <div style={{ fontSize: 15, color: insT < 0.95 ? "#38bdf8" : "#f87171", fontWeight: 700, letterSpacing: "0.1em" }}>
                  {insT < 0.95 ? "DIALING..." : "DISCONNECTED"}
                </div>
                <div style={{ fontSize: 26, fontWeight: 800, marginTop: 6, color: "#f8fafc" }}>Internet Provider</div>
                <div style={{ fontSize: 16, color: "#94a3b8", marginTop: 4 }}>1-800-NET-HELP</div>
                {insT < 0.95 ? (
                  <div
                    style={{
                      marginTop: 48,
                      padding: "16px 16px",
                      borderRadius: 18,
                      background: "rgba(56, 189, 248, 0.16)",
                      border: "2px solid rgba(56, 189, 248, 0.7)",
                    }}
                  >
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#e0f2fe" }}>CALLING...</div>
                    <div style={{ fontSize: 14, color: "#bae6fd", marginTop: 6 }}>Waiting for carrier signal</div>
                  </div>
                ) : (
                  <div
                    style={{
                      marginTop: 46,
                      padding: "18px 16px",
                      borderRadius: 18,
                      background: "rgba(220, 38, 38, 0.28)",
                      border: "2px solid #ef4444",
                      boxShadow: "0 0 28px rgba(239, 68, 68, 0.4)",
                      transform: `scale(${1 + Math.sin((insT - 0.95) * 14) * 0.03})`,
                    }}
                  >
                    <div style={{ fontSize: 24, fontWeight: 900, color: "#ffffff" }}>CALL FAILED</div>
                    <div style={{ fontSize: 14, color: "#fecaca", marginTop: 6 }}>No Carrier Line Detected</div>
                  </div>
                )}
              </div>
            )}

            {/* Home indicator bar */}
            <div style={{ width: 112, height: 5, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.35)", margin: "0 auto" }} />
          </div>
        </div>
      )}

      {/* Interactive Reference6-Style Visual Cutaway Inserts (Shampoo Label, Venmo vs Cash, Bus Tracker, Birthday Calendar!) */}
      {visualInsert && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at center, rgba(12,18,34,0.52) 0%, rgba(5,7,14,0.82) 100%)",
            backdropFilter: "blur(7px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Segoe UI', Inter, Arial, sans-serif",
          }}
        >
          {visualInsert === "shampoo_label" && (
            <div
              style={{
                width: 390,
                padding: "30px 32px",
                borderRadius: 32,
                background: "linear-gradient(155deg, #2bb0a3 0%, #147a72 100%)",
                border: "5px solid #99f6e4",
                boxShadow: "0 24px 64px rgba(0,0,0,0.65)",
                transform: `scale(${0.95 + Math.min(1, insT * 0.25) * 0.08}) rotate(${Math.sin(insT * 1.5) * 1.1}deg)`,
              }}
            >
              <div style={{ background: "#f8fafc", borderRadius: 20, padding: "22px 24px", color: "#0f172a" }}>
                <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.14em", color: "#0d9488" }}>ULTRA-FRESH SHAMPOO</div>
                <div style={{ fontSize: 26, fontWeight: 900, marginTop: 4, marginBottom: 14, borderBottom: "2px solid #cbd5e1", paddingBottom: 8 }}>
                  INGREDIENTS
                </div>
                <div style={{ fontSize: 16, lineHeight: 1.55, fontWeight: 600, color: "#334155" }}>
                  Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine,{" "}
                  <span style={{ backgroundColor: insT > 0.8 ? "#fef08a" : "transparent", padding: "1px 4px", borderRadius: 4, fontWeight: 800 }}>
                    Methylchloroisothiazolinone
                  </span>
                  , Methylisothiazolinone, Sodium Chloride, Citric Acid, Fragrance.
                </div>
                <div style={{ marginTop: 16, fontSize: 13, fontWeight: 700, color: "#64748b", textAlign: "right" }}>
                  Reading time: 14 minutes • 0 Wi-Fi
                </div>
              </div>
            </div>
          )}

          {visualInsert === "venmo_vs_cash" && (
            <div style={{ display: "flex", gap: 28, alignItems: "stretch" }}>
              <div
                style={{
                  width: 320,
                  padding: "26px 26px",
                  borderRadius: 26,
                  background: "linear-gradient(160deg, #064e3b 0%, #022c22 100%)",
                  border: "3px solid #34d399",
                  color: "#ecfdf5",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
                  opacity: insT < 2.2 ? 1 : 0.45,
                  transform: `scale(${insT < 2.2 ? 1.03 : 0.96})`,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.14em", color: "#6ee7b7" }}>BEFORE</div>
                <div style={{ fontSize: 44, fontWeight: 900, marginTop: 8 }}>$50.00</div>
                <div style={{ fontSize: 18, fontWeight: 700, marginTop: 10, color: "#a7f3d0" }}>3 Taps • Instant Send</div>
                <div style={{ marginTop: 18, padding: "10px 14px", borderRadius: 12, background: "rgba(52,211,153,0.22)", fontSize: 22, fontWeight: 900, textAlign: "center" }}>
                  ⚡ 4 SECONDS
                </div>
              </div>
              <div
                style={{
                  width: 320,
                  padding: "26px 26px",
                  borderRadius: 26,
                  background: "linear-gradient(160deg, #7f1d1d 0%, #450a0a 100%)",
                  border: "3px solid #f87171",
                  color: "#fef2f2",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
                  opacity: insT >= 1.5 ? 1 : 0.35,
                  transform: `scale(${insT >= 1.5 ? 1.04 : 0.95})`,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.14em", color: "#fca5a5" }}>NOW (NO INTERNET)</div>
                <div style={{ fontSize: 24, fontWeight: 900, marginTop: 12 }}>Bank Passbook Line</div>
                <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6, color: "#fecaca" }}>+ Envelope + Bus Ride</div>
                <div style={{ marginTop: 22, padding: "10px 14px", borderRadius: 12, background: "rgba(248,113,113,0.25)", fontSize: 22, fontWeight: 900, textAlign: "center" }}>
                  🚌 90 MINUTES
                </div>
              </div>
            </div>
          )}

          {visualInsert === "no_bus_tracker" && (
            <div
              style={{
                width: 340,
                padding: "28px 28px",
                borderRadius: 34,
                background: "linear-gradient(160deg, #1e293b 0%, #0f172a 100%)",
                border: "6px solid #334155",
                color: "#f8fafc",
                textAlign: "center",
                boxShadow: "0 24px 64px rgba(0,0,0,0.7)",
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: "0.14em", color: "#fbbf24" }}>BUS 42 LIVE TRACKER</div>
              <div style={{ fontSize: 64, fontWeight: 900, margin: "16px 0", color: "#f87171" }}>??? MIN</div>
              <div style={{ padding: "12px 16px", borderRadius: 14, background: "rgba(239,68,68,0.22)", border: "2px solid #ef4444", fontSize: 16, fontWeight: 800 }}>
                NO GPS SIGNAL • LOOK DOWN ROAD
              </div>
            </div>
          )}

          {visualInsert === "calendar_birthday" && (
            <div
              style={{
                width: 440,
                padding: "26px 30px",
                borderRadius: 24,
                background: "#fffdf7",
                border: "5px solid #dc2626",
                color: "#1e293b",
                boxShadow: "0 24px 64px rgba(0,0,0,0.65)",
                transform: `scale(${0.96 + Math.min(1, insT * 0.2) * 0.08})`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "3px solid #e2e8f0", paddingBottom: 10 }}>
                <span style={{ fontSize: 28, fontWeight: 900, color: "#b91c1c" }}>OCTOBER</span>
                <span style={{ fontSize: 15, fontWeight: 800, color: "#64748b" }}>PAPER REMINDERS ONLY</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 18, textAlign: "center" }}>
                {["15", "16", "17", "18"].map((day) => (
                  <div
                    key={day}
                    style={{
                      padding: "16px 8px",
                      borderRadius: 14,
                      background: day === "18" ? "#fef2f2" : "#f1f5f9",
                      border: day === "18" ? "4px solid #dc2626" : "2px solid #cbd5e1",
                      fontSize: 26,
                      fontWeight: 900,
                      color: day === "18" ? "#dc2626" : "#334155",
                      transform: day === "18" ? `scale(${1 + Math.sin(insT * 8) * 0.06})` : "none",
                    }}
                  >
                    {day}
                    {day === "18" && <div style={{ fontSize: 11, fontWeight: 800, marginTop: 4 }}>🎂 B-DAY!</div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Top-Left Animated Timer / Context Badge (reference6 "23:04 | 11 MIN" style!) */}
      {hudBadge && (
        <div
          style={{
            position: "absolute",
            top: "10.5%",
            left: "3.5%",
            backgroundColor: "rgba(15, 23, 42, 0.86)",
            border: "2px solid rgba(251, 191, 36, 0.85)",
            borderRadius: 18,
            padding: "10px 18px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#f8fafc",
            fontFamily: "'Segoe UI', Inter, Arial, sans-serif",
            boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
          }}
        >
          <span style={{ fontSize: 26 }}>{hudBadge.icon}</span>
          <div>
            <div style={{ fontSize: 19, fontWeight: 900, letterSpacing: "0.04em", color: "#fde047" }}>{hudBadge.title}</div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: "#cbd5e1", textTransform: "uppercase" }}>{hudBadge.subtitle}</div>
          </div>
        </div>
      )}

      {/* 2.03:1 Univisium Film Letterbox Bars (exact reference6.mp4 6.2% measured framing!) */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "6.2%", backgroundColor: "#050508" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "6.2%", backgroundColor: "#050508" }} />

      {/* Optional Chapter Time-Jump Title Card */}
      {showChapter && (
        <div
          style={{
            position: "absolute",
            top: "8.2%",
            right: "3.5%",
            opacity: chapOpacity,
            backgroundColor: "rgba(10, 12, 24, 0.82)",
            border: "1px solid rgba(147, 197, 253, 0.55)",
            padding: "7px 20px",
            borderRadius: 999,
            color: "#f8fafc",
            fontFamily: "'Segoe UI', Inter, Arial, sans-serif",
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            boxShadow: "0 8px 28px rgba(0,0,0,0.45)",
          }}
        >
          {activeScene.chapterTitle}
        </div>
      )}

      {/* Dip-from-black transition overlay */}
      {blackFadeOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#050508",
            opacity: blackFadeOpacity,
            pointerEvents: "none",
          }}
        />
      )}

      <Audio src={staticFile(audioFile)} startFrom={Math.round(startSec * fps)} />
    </AbsoluteFill>
  );
};
