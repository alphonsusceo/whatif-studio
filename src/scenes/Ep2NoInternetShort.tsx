import React, { useEffect, useRef } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { buildWhatIfCharacter, WhatIfCharacterRig } from "../engine/character";
import { DoFConfig, WhatIfRenderer } from "../engine/dofRenderer";
import { applyHeroPose, buildNexalphHero, NexalphHeroRig } from "../engine/heroCharacter";
import {
  buildFloatingVfxShowcase,
  buildHandheldPropsKit,
  FloatingVfxShowcase,
  HandheldPropsKit,
} from "../engine/heroPropsAndBubbles";
import { clayMat, createStylizedMesh } from "../engine/materials";
import { buildSetABedroom, SetABedroomRig } from "../worlds/ep2/setABedroom";
import { buildSetBCityStreet, SetBCityStreetRig } from "../worlds/ep2/setBCityStreet";
import { buildSetCCityBus, SetCCityBusRig } from "../worlds/ep2/setCCityBus";
import { buildSetDRooftop, SetDRooftopRig } from "../worlds/ep2/setDRooftop";
import { buildSetEOfficeLibrary, SetEOfficeLibraryRig } from "../worlds/ep2/setEOfficeLibrary";
import { buildSetFLocalShop, SetFLocalShopRig } from "../worlds/ep2/setFLocalShop";
import { buildSetGLivingRoom, SetGLivingRoomRig } from "../worlds/ep2/setGLivingRoom";
import { createSignTexture } from "../worlds/ep2/ep2Textures";
import {
  EP2_SHORT_CHAPTERS,
  EP2_SHORT_SHOTS,
  ShortCardInsert,
  ShortCustomPose,
  ShortExtraActor,
  ShortShot,
} from "../projects/ep2-no-internet/ep2ShortTimeline";
import { CaptionTone, EP2_SHORT_CAPTIONS, EP2_SHORT_DURATION_SEC } from "../projects/ep2-no-internet/shortCaptions";
import { Ep2MoodId } from "../projects/ep2-no-internet/ep2TimelineTypes";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeOutBack = (x: number) => {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function toneColor(tone: CaptionTone): string {
  if (tone === "red") return "#ff4d5a";
  if (tone === "green") return "#34d399";
  if (tone === "gold") return "#ffe04a";
  return "#ffffff";
}

function getSetTime(shot: ShortShot, t: number): number {
  if (!shot.setTimeMap) return t;
  const m = shot.setTimeMap;
  const u = clamp01((t - m.fromStart) / Math.max(0.01, m.fromEnd - m.fromStart));
  return lerp(m.toStart, m.toEnd, u);
}

/** Builds a real 3D teal shampoo bottle prop with white INGREDIENTS label for Hero's hand! */
function buildHandheldShampoo(): THREE.Group {
  const g = new THREE.Group();
  const body = createStylizedMesh(
    new THREE.CylinderGeometry(0.058, 0.066, 0.24, 14),
    clayMat("#2bb0a3", { roughness: 0.42 }),
    { outline: 0.003 }
  );
  const cap = createStylizedMesh(
    new THREE.CylinderGeometry(0.036, 0.042, 0.05, 12),
    clayMat("#f8fafc", { roughness: 0.45 }),
    { outline: 0.002 }
  );
  cap.position.y = 0.14;
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.095, 0.14),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("SHAMPOO", "INGREDIENTS", { bg: "#ffffff", fg: "#0f766e", accent: "#334155" }),
      roughness: 0.6,
    })
  );
  label.position.set(0, 0, 0.064);
  g.add(body, cap, label);
  // Seated upright cleanly inside Hero's hands, forward of hoodie drawstrings (ZERO clipping!)
  g.position.set(0.0, 0.04, 0.11);
  g.rotation.set(-0.35, 0.15, 0.0);
  return g;
}

/** Builds a real 3D blue PRO AUDIO retail box for Hero to hold up when asking the clerk! */
function buildHandheldProductBox(): THREE.Group {
  const g = new THREE.Group();
  const tex = createSignTexture("PRO AUDIO", "NO REVIEWS!", { bg: "#1d4ed8", fg: "#ffffff", accent: "#fde047" });
  const box = createStylizedMesh(
    new THREE.BoxGeometry(0.24, 0.22, 0.18),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 }),
    { outline: 0.003 }
  );
  g.add(box);
  g.position.set(0.08, 0.06, 0.14);
  g.rotation.set(0.12, 0.35, 0.05);
  return g;
}

/** Applies custom story-specific acting poses so Hero actually performs every VO action! */
function applyCustomShortPose(hero: NexalphHeroRig, pose: ShortCustomPose, t: number, localT: number): void {
  const b = Math.sin(t * 2.2);
  if (pose === "wake_grab_phone") {
    const wake = easeOutCubic(localT / 0.85);
    hero.hips.position.y = 0.56 + b * 0.004;
    hero.leftHip.rotation.x = -1.35;
    hero.rightHip.rotation.x = -1.35;
    hero.leftKnee.rotation.x = 1.35;
    hero.rightKnee.rotation.x = 1.35;
    hero.torso.rotation.x = lerp(0.32, 0.12, wake);
    hero.head.rotation.x = lerp(0.45, 0.18, wake);
    hero.rightShoulder.rotation.set(lerp(-0.25, -0.88, wake), -0.15, 0.12);
    hero.rightElbow.rotation.set(lerp(-0.35, -0.82, wake), 0, 0);
    hero.leftShoulder.rotation.set(-0.32, 0.16, -0.16);
    hero.leftElbow.rotation.set(-0.55, 0, 0);
  } else if (pose === "reach_ceiling_high") {
    // Raises right arm HIGH UP & OUTWARD to the right side — phone 100% visible above head, zero chin/back clipping!
    const lift = easeOutCubic(localT / 0.45);
    const wave = Math.sin(localT * 3.0) * 0.14;
    hero.hips.position.y = 0.68 + b * 0.005;
    hero.torso.rotation.z = -0.05 * lift;
    hero.torso.rotation.x = -0.04 * lift;
    hero.head.rotation.set(-0.24 * lift, 0.22 + wave * 0.4, 0.05);
    hero.rightShoulder.rotation.set(-2.15 * lift, -0.08, -0.68 + wave);
    hero.rightElbow.rotation.set(-0.22, 0, 0);
    hero.leftShoulder.rotation.set(0.06, 0.04, 0.20);
    hero.leftElbow.rotation.set(-0.18, 0, 0);
  } else if (pose === "knock_door") {
    // 3 crisp knocks synced to SFX at localT = 0.27, 0.51, 0.75 (global 76.02, 76.26, 76.50), then leans ear in!
    const k1 = Math.exp(-Math.pow(localT - 0.27, 2) * 180);
    const k2 = Math.exp(-Math.pow(localT - 0.51, 2) * 180);
    const k3 = Math.exp(-Math.pow(localT - 0.75, 2) * 180);
    const knock = k1 + k2 + k3;
    const listen = easeOutCubic((localT - 1.05) / 0.45);
    hero.torso.rotation.x = 0.08 + knock * 0.08 + listen * 0.10;
    hero.head.rotation.set(0.04, listen * -0.35, listen * 0.12);
    hero.rightShoulder.rotation.set(-1.35 - knock * 0.28 + listen * 0.55, -0.08, -0.14);
    hero.rightElbow.rotation.set(-0.85 + knock * 0.45, 0, 0);
    hero.leftShoulder.rotation.set(-0.18, 0.12, 0.18);
    hero.leftElbow.rotation.set(-0.35, 0, 0);
  } else if (pose === "hold_box_ask") {
    // Holds 3D PRO AUDIO box UP toward clerk with left hand while gesturing/asking with right hand!
    const gest = Math.sin(t * 5.2) * 0.14;
    hero.torso.rotation.x = 0.06;
    hero.head.rotation.set(-0.04, Math.sin(t * 2.1) * 0.08, Math.sin(t * 1.8) * 0.05);
    hero.leftShoulder.rotation.set(-1.12, 0.18, 0.12);
    hero.leftElbow.rotation.set(-0.55, 0, 0);
    hero.rightShoulder.rotation.set(-0.82 + gest, -0.16, -0.34 - gest * 0.5);
    hero.rightElbow.rotation.set(-0.72, 0, 0.22);
  } else if (pose === "beg_neighbor") {
    // Leans forward pleading with both hands toward grumpy neighbor!
    const plead = Math.sin(t * 6.0) * 0.12;
    hero.torso.rotation.x = 0.20;
    hero.head.rotation.set(-0.14, Math.sin(t * 2.5) * 0.08, 0.08);
    hero.leftShoulder.rotation.set(-1.05 + plead, 0.25, 0.08);
    hero.leftElbow.rotation.set(-0.68, 0, 0.25);
    hero.rightShoulder.rotation.set(-1.05 - plead, -0.25, -0.08);
    hero.rightElbow.rotation.set(-0.68, 0, -0.25);
  } else if (pose === "squint_road") {
    // Hand raised near brow squinting down the empty road waiting for bus!
    const scan = Math.sin(t * 1.6) * 0.32;
    hero.torso.rotation.x = 0.10;
    hero.torso.rotation.y = scan * 0.4;
    hero.head.rotation.set(-0.04, scan * 0.75, 0);
    hero.rightShoulder.rotation.set(-1.72, -0.18, -0.32);
    hero.rightElbow.rotation.set(-1.12, 0, 0.22);
    hero.leftShoulder.rotation.set(-0.22, 0.10, 0.18);
    hero.leftElbow.rotation.set(-0.42, 0, 0);
  } else if (pose === "argue_hands") {
    // Vigorous back-and-forth two-handed arguing!
    const g1 = Math.sin(t * 7.8) * 0.28;
    const g2 = Math.cos(t * 6.4) * 0.24;
    hero.torso.rotation.x = 0.10 + Math.abs(g1) * 0.08;
    hero.head.rotation.set(-0.04, Math.sin(t * 4.5) * 0.10, g1 * 0.18);
    hero.leftShoulder.rotation.set(-0.98 + g1, 0.22, 0.28 + g2 * 0.4);
    hero.leftElbow.rotation.set(-0.68, 0, 0);
    hero.rightShoulder.rotation.set(-1.05 - g2, -0.22, -0.28 - g1 * 0.4);
    hero.rightElbow.rotation.set(-0.68, 0, 0);
  } else if (pose === "sleep_bed_mad") {
    // Slumped angrily on bed glaring upward!
    hero.hips.position.y = 0.54;
    hero.leftHip.rotation.x = -1.35;
    hero.rightHip.rotation.x = -1.35;
    hero.leftKnee.rotation.x = 1.35;
    hero.rightKnee.rotation.x = 1.35;
    hero.torso.rotation.x = -0.18;
    hero.head.rotation.set(-0.12, Math.sin(t * 3.0) * 0.08, 0.06);
    hero.leftShoulder.rotation.set(-0.48, 0.35, -0.18);
    hero.leftElbow.rotation.set(-1.15, 0, 0.35);
    hero.rightShoulder.rotation.set(-0.48, -0.35, 0.18);
    hero.rightElbow.rotation.set(-1.15, 0, -0.35);
  } else if (pose === "sleep_bed_peaceful") {
    // Actually LYING HORIZONTALLY ASLEEP on top of the mattress with eyes gently closed!
    hero.root.rotation.x = -Math.PI / 2;
    hero.hips.position.set(0, 0.14 + b * 0.006, 0);
    hero.torso.rotation.set(0, 0, 0);
    hero.head.rotation.set(0.06, 0.22, 0.12);
    hero.leftShoulder.rotation.set(0.08, 0, 0.26);
    hero.leftElbow.rotation.set(-0.35, 0, 0);
    hero.rightShoulder.rotation.set(0.08, 0, -0.26);
    hero.rightElbow.rotation.set(-0.35, 0, 0);
    hero.leftHip.rotation.set(0.04, 0, 0.05);
    hero.rightHip.rotation.set(0.04, 0, -0.05);
  } else if (pose === "sit_bed_read") {
    // Comfortably SEATED on bed reading paperback book!
    hero.hips.position.y = 0.56 + b * 0.004;
    hero.leftHip.rotation.x = -1.35;
    hero.rightHip.rotation.x = -1.35;
    hero.leftKnee.rotation.x = 1.35;
    hero.rightKnee.rotation.x = 1.35;
    hero.torso.rotation.x = 0.14 + b * 0.01;
    hero.head.rotation.set(0.28, Math.sin(t * 0.8) * 0.05, 0);
    hero.leftShoulder.rotation.set(-0.74, 0.22, 0.14);
    hero.leftElbow.rotation.set(-0.98, 0, 0.18);
    hero.rightShoulder.rotation.set(-0.74, -0.22, -0.14);
    hero.rightElbow.rotation.set(-0.98, 0, -0.18);
  } else if (pose === "wave_neighbor") {
    // Warm enthusiastic wave at neighbor!
    const wv = Math.sin(t * 7.5) * 0.26;
    hero.torso.rotation.z = -0.04;
    hero.head.rotation.set(-0.04, 0.14, 0.05);
    hero.rightShoulder.rotation.set(-2.25, 0, -0.35 + wv);
    hero.rightElbow.rotation.set(-0.35, 0, -0.14 + wv * 0.5);
    hero.leftShoulder.rotation.set(-0.18, 0.08, 0.18);
    hero.leftElbow.rotation.set(-0.35, 0, 0);
  } else if (pose === "chat_friends") {
    // Actively turning left & right chatting and laughing with rooftop friends!
    const turn = Math.sin(t * 1.45) * 0.36;
    const gest = Math.sin(t * 4.8) * 0.18;
    hero.torso.rotation.y = turn * 0.35;
    hero.head.rotation.set(-0.04 + Math.sin(t * 3.2) * 0.04, turn * 0.72, Math.sin(t * 2.1) * 0.04);
    hero.rightShoulder.rotation.set(-0.78 + gest, -0.18, -0.26);
    hero.rightElbow.rotation.set(-0.75, 0, 0);
    hero.leftShoulder.rotation.set(-0.62 - gest * 0.7, 0.18, 0.24);
    hero.leftElbow.rotation.set(-0.68, 0, 0);
  }
}

function animateExtraActor(rig: WhatIfCharacterRig, spec: ShortExtraActor, t: number): void {
  rig.root.visible = true;
  rig.root.position.set(...spec.pos);
  rig.root.rotation.set(0, spec.rotY, 0);
  rig.hips.position.y = 0.68 + Math.sin(t * 2.2 + spec.slot) * 0.005;
  rig.torso.rotation.set(0, 0, 0);
  rig.head.rotation.set(0, 0, 0);
  rig.leftHip.rotation.set(0, 0, 0);
  rig.rightHip.rotation.set(0, 0, 0);
  rig.leftKnee.rotation.set(0, 0, 0);
  rig.rightKnee.rotation.set(0, 0, 0);

  if (spec.pose === "grumpy_crossed") {
    rig.torso.rotation.x = -0.06;
    rig.head.rotation.y = Math.sin(t * 3.8) * 0.22; // shaking head NO!
    rig.leftShoulder.rotation.set(-0.48, 0.35, -0.18);
    rig.leftElbow.rotation.set(-1.12, 0, 0.35);
    rig.rightShoulder.rotation.set(-0.48, -0.35, 0.18);
    rig.rightElbow.rotation.set(-1.12, 0, -0.35);
  } else if (spec.pose === "wave_friendly") {
    const wv = Math.sin(t * 7.2 + 0.8) * 0.28;
    rig.head.rotation.y = Math.sin(t * 2.0) * 0.12;
    rig.rightShoulder.rotation.set(-2.22, 0, -0.34 + wv);
    rig.rightElbow.rotation.set(-0.34, 0, -0.14 + wv * 0.5);
    rig.leftShoulder.rotation.set(-0.20, 0.08, 0.18);
    rig.leftElbow.rotation.set(-0.35, 0, 0);
  } else if (spec.pose === "chat_laugh") {
    const g = Math.sin(t * 5.2 + spec.slot * 2.1) * 0.22;
    rig.torso.rotation.y = Math.sin(t * 1.6 + spec.slot) * 0.10;
    rig.head.rotation.set(Math.sin(t * 4.2 + spec.slot) * 0.06, Math.sin(t * 1.8 + spec.slot) * 0.18, 0);
    rig.rightShoulder.rotation.set(-0.82 + g, -0.16, -0.24);
    rig.rightElbow.rotation.set(-0.72, 0, 0);
    rig.leftShoulder.rotation.set(-0.56 - g * 0.6, 0.16, 0.22);
    rig.leftElbow.rotation.set(-0.62, 0, 0);
  } else if (spec.pose === "stranded_phone") {
    rig.head.rotation.set(0.28, Math.sin(t * 2.4) * 0.28, 0);
    rig.rightShoulder.rotation.set(-0.92, -0.14, -0.06);
    rig.rightElbow.rotation.set(-0.78, 0, 0);
    rig.leftShoulder.rotation.set(-0.32, 0.14, 0.24);
    rig.leftElbow.rotation.set(-0.55, 0, 0);
  }

  rig.face.update({
    expression: spec.expr,
    talk: spec.talk ? Math.max(0, Math.sin(t * 14 + spec.slot * 1.7) * 0.6) : 0,
  });
}

interface Handles {
  engine: WhatIfRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  hemi: THREE.HemisphereLight;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  eyeLight: THREE.PointLight;
  heroHolder: THREE.Group;
  hero: NexalphHeroRig;
  propsKit: HandheldPropsKit;
  shampooProp: THREE.Group;
  productBoxProp: THREE.Group;
  vfx: FloatingVfxShowcase;
  extras: [WhatIfCharacterRig, WhatIfCharacterRig];
  setA?: SetABedroomRig;
  setB?: SetBCityStreetRig;
  setC?: SetCCityBusRig;
  setD?: SetDRooftopRig;
  setE?: SetEOfficeLibraryRig;
  setF?: SetFLocalShopRig;
  setG?: SetGLivingRoomRig;
}

export const Ep2NoInternetShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handlesRef = useRef<Handles | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new WhatIfRenderer(canvas, width, height);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1f2345");
    scene.fog = new THREE.FogExp2("#1f2345", 0.012);
    engine.attachEnvironment(scene, 0.22);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.08, 160);

    const hemi = new THREE.HemisphereLight("#e8dfff", "#2c223c", 0.65);
    const keyLight = new THREE.DirectionalLight("#fff1dc", 1.38);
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
    keyLight.shadow.radius = 3;
    keyLight.shadow.normalBias = 0.02;

    const rimLight = new THREE.DirectionalLight("#b8a6ff", 0.88);
    rimLight.position.set(-4.5, 5.2, -5.0);
    const eyeLight = new THREE.PointLight("#fff3e6", 0.35, 14, 1.6);
    scene.add(hemi, keyLight, rimLight, eyeLight);

    const heroHolder = new THREE.Group();
    const hero = buildNexalphHero({
      hoodieColor: "#2b70e4",
      neckStyle: "charcoal",
      legStyle: "joggers",
      eyeStyle: "sclera",
      outlineMultiplier: 1.05,
      pocketPhone: false,
    });
    heroHolder.add(hero.root);

    const propsKit = buildHandheldPropsKit();
    // Kill the harsh cyan chest-zipper hotspot completely!
    propsKit.phoneLight.intensity = 0;
    hero.rightHandAnchor.add(propsKit.phoneGroup);
    hero.rightHandAnchor.add(propsKit.cashEnvelopeGroup);
    hero.leftHandAnchor.add(propsKit.bookGroup);

    const shampooProp = buildHandheldShampoo();
    shampooProp.visible = false;
    hero.leftHandAnchor.add(shampooProp);

    const productBoxProp = buildHandheldProductBox();
    productBoxProp.visible = false;
    hero.leftHandAnchor.add(productBoxProp);

    const vfx = buildFloatingVfxShowcase();
    heroHolder.add(vfx.group);
    scene.add(heroHolder);

    // 2 Interactive Supporting Actors (Grumpy Neighbor, Friendly Neighbor, Rooftop Friends, Stranded Rider!)
    const extra0 = buildWhatIfCharacter({
      skinColor: "#f0d2b6",
      outfitStyle: "hoodie",
      outfitColor: "#10b981",
      pantsColor: "#334155",
      hairStyle: "none",
      blush: false,
    });
    const extra1 = buildWhatIfCharacter({
      skinColor: "#d9a87c",
      outfitStyle: "hoodie",
      outfitColor: "#a855f7",
      pantsColor: "#1e293b",
      hairStyle: "bun",
      hairColor: "#292524",
      blush: true,
    });
    extra0.root.visible = false;
    extra1.root.visible = false;
    scene.add(extra0.root, extra1.root);

    handlesRef.current = {
      engine, scene, camera, hemi, keyLight, rimLight, eyeLight,
      heroHolder, hero, propsKit, shampooProp, productBoxProp, vfx,
      extras: [extra0, extra1],
    };

    return () => {
      hero.dispose();
      engine.dispose();
      handlesRef.current = null;
    };
  }, [width, height]);

  const t = frame / fps;
  const shot: ShortShot =
    EP2_SHORT_SHOTS.find((s) => t >= s.startSec && t < s.endSec) ??
    EP2_SHORT_SHOTS[EP2_SHORT_SHOTS.length - 1];
  const localT = Math.max(0, t - shot.startSec);
  const shotDur = Math.max(0.05, shot.endSec - shot.startSec);
  const u = clamp01(localT / shotDur);

  useEffect(() => {
    const h = handlesRef.current;
    if (!h) return;

    const {
      engine, scene, camera, hemi, keyLight, rimLight, eyeLight,
      heroHolder, hero, propsKit, shampooProp, productBoxProp, vfx, extras,
    } = h;

    // 1. Lazy-build active 3D set
    if (shot.set === "setA" && !h.setA) { h.setA = buildSetABedroom(); scene.add(h.setA.root); }
    if (shot.set === "setB" && !h.setB) { h.setB = buildSetBCityStreet(); scene.add(h.setB.root); }
    if (shot.set === "setC" && !h.setC) { h.setC = buildSetCCityBus(); scene.add(h.setC.root); }
    if (shot.set === "setD" && !h.setD) { h.setD = buildSetDRooftop(); scene.add(h.setD.root); }
    if (shot.set === "setE" && !h.setE) { h.setE = buildSetEOfficeLibrary(); scene.add(h.setE.root); }
    if (shot.set === "setF" && !h.setF) { h.setF = buildSetFLocalShop(); scene.add(h.setF.root); }
    if (shot.set === "setG" && !h.setG) { h.setG = buildSetGLivingRoom(); scene.add(h.setG.root); }

    if (h.setA) h.setA.root.visible = shot.set === "setA";
    if (h.setB) h.setB.root.visible = shot.set === "setB";
    if (h.setC) h.setC.root.visible = shot.set === "setC";
    if (h.setD) h.setD.root.visible = shot.set === "setD";
    if (h.setE) h.setE.root.visible = shot.set === "setE";
    if (h.setF) h.setF.root.visible = shot.set === "setF";
    if (h.setG) h.setG.root.visible = shot.set === "setG";

    // 2. Apply vibrant punchy mood lighting
    const mood: Ep2MoodId = shot.mood;
    if (mood === "dark_coldopen") {
      scene.background = new THREE.Color("#2b2e5a");
      (scene.fog as THREE.FogExp2).color.set("#2b2e5a");
      (scene.fog as THREE.FogExp2).density = 0.011;
      hemi.color.set("#b4b6f5");
      hemi.groundColor.set("#3e3660");
      hemi.intensity = 0.85;
      keyLight.color.set("#d4ddff");
      keyLight.intensity = 1.05;
      rimLight.color.set("#99cbff");
      rimLight.intensity = 1.05;
      engine.attachEnvironment(scene, 0.18);
      engine.setExposure(1.00);
      h.setA?.setMood("dark_coldopen");
    } else if (mood === "warm_night") {
      scene.background = new THREE.Color("#201a33");
      (scene.fog as THREE.FogExp2).color.set("#201a33");
      (scene.fog as THREE.FogExp2).density = 0.013;
      hemi.color.set("#eeddff");
      hemi.groundColor.set("#342342");
      hemi.intensity = 0.58;
      keyLight.color.set("#ffdfa8");
      keyLight.intensity = 1.08;
      rimLight.color.set("#c4aaff");
      rimLight.intensity = 0.88;
      engine.attachEnvironment(scene, 0.20);
      engine.setExposure(0.96);
      h.setA?.setMood("warm_night_twist");
    } else if (mood === "chaos_overcast") {
      scene.background = new THREE.Color("#a8c8ec");
      (scene.fog as THREE.FogExp2).color.set("#b8d4f0");
      (scene.fog as THREE.FogExp2).density = 0.008;
      hemi.color.set("#f2f6ff");
      hemi.groundColor.set("#7280a0");
      hemi.intensity = 0.78;
      keyLight.color.set("#fff0d4");
      keyLight.intensity = 1.52;
      rimLight.color.set("#cde0ff");
      rimLight.intensity = 0.58;
      engine.attachEnvironment(scene, 0.25);
      engine.setExposure(0.92);
      h.setB?.setMood("sunny_afternoon");
    } else if (mood === "golden_sunset") {
      scene.background = new THREE.Color("#df8c66");
      (scene.fog as THREE.FogExp2).color.set("#df8c66");
      (scene.fog as THREE.FogExp2).density = 0.009;
      hemi.color.set("#ffe1bc");
      hemi.groundColor.set("#523352");
      hemi.intensity = 0.68;
      keyLight.color.set("#ffbb68");
      keyLight.intensity = 1.78;
      rimLight.color.set("#ff9ec4");
      rimLight.intensity = 0.90;
      engine.attachEnvironment(scene, 0.24);
      engine.setExposure(0.92);
      h.setD?.setMood("golden_sunset");
    } else if (mood === "starry_night") {
      scene.background = new THREE.Color("#141936");
      (scene.fog as THREE.FogExp2).color.set("#141936");
      (scene.fog as THREE.FogExp2).density = 0.009;
      hemi.color.set("#6e84cc");
      hemi.groundColor.set("#1d1832");
      hemi.intensity = 0.52;
      keyLight.color.set("#ffd494");
      keyLight.intensity = 1.02;
      rimLight.color.set("#8bb4ff");
      rimLight.intensity = 1.05;
      engine.attachEnvironment(scene, 0.18);
      engine.setExposure(0.98);
      h.setD?.setMood("starry_night");
    } else {
      scene.background = new THREE.Color("#b4d5f5");
      (scene.fog as THREE.FogExp2).color.set("#b4d5f5");
      (scene.fog as THREE.FogExp2).density = 0.007;
      hemi.color.set("#f4f8ff");
      hemi.groundColor.set("#6f84a0");
      hemi.intensity = 0.80;
      keyLight.color.set("#fff6e8");
      keyLight.intensity = 1.46;
      rimLight.color.set("#cfe5ff");
      rimLight.intensity = 0.50;
      engine.attachEnvironment(scene, 0.26);
      engine.setExposure(0.90);
      h.setA?.setMood("morning_day");
      h.setB?.setMood("sunny_afternoon");
      h.setC?.sky.setSkyPreset("daylight");
    }

    // 3. Drive real-time set animations
    const mappedT = getSetTime(shot, t);
    if (shot.set === "setA") h.setA?.update(mappedT);
    else if (shot.set === "setB") h.setB?.update(mappedT);
    else if (shot.set === "setC") h.setC?.update(mappedT);
    else if (shot.set === "setD") h.setD?.update(mappedT);
    else if (shot.set === "setE") h.setE?.update(mappedT);
    else if (shot.set === "setF") h.setF?.update(mappedT);
    else if (shot.set === "setG") h.setG?.update(mappedT);

    // 4. Drive Hero Position, Grounding (FIXED busBounceY!), Acting & Real Handheld Props!
    heroHolder.visible = shot.heroVisible !== false;
    const walkU = easeOutCubic(u);
    const hx = shot.heroToPos ? lerp(shot.heroPos[0], shot.heroToPos[0], walkU) : shot.heroPos[0];
    const hy = shot.heroToPos ? lerp(shot.heroPos[1], shot.heroToPos[1], walkU) : shot.heroPos[1];
    const hz = shot.heroToPos ? lerp(shot.heroPos[2], shot.heroToPos[2], walkU) : shot.heroPos[2];
    // CRITICAL FIX: ONLY apply busBounceY when Hero is actually riding INSIDE the bus!
    const busBounceY = shot.insideBus && h.setC ? h.setC.busBodyGroup.position.y + 0.16 : 0;
    heroHolder.position.set(hx, hy + busBounceY, hz);
    heroHolder.rotation.set(0, shot.heroRotY, 0);

    hero.root.rotation.set(0, 0, 0);
    applyHeroPose(hero, shot.heroPose, t, localT);
    if (shot.customPose && shot.customPose !== "none") {
      applyCustomShortPose(hero, shot.customPose, t, localT);
    }

    const showPhone = Boolean(shot.holdPhone);
    propsKit.phoneGroup.visible = showPhone;
    hero.setPocketPhoneVisible(false); // Never randomly spawn phantom chest phone!
    propsKit.cashEnvelopeGroup.visible = shot.extraProp === "envelope" || shot.heroPose === "cash_envelope";
    propsKit.bookGroup.visible = shot.extraProp === "book";
    shampooProp.visible = shot.extraProp === "shampoo";
    productBoxProp.visible = shot.extraProp === "product_box";
    propsKit.setPhoneScreen(shot.heroPose === "panic_burst" || shot.card === "wifi_green_bar" ? "notifications" : "no_service");
    propsKit.phoneLight.intensity = 0; // Zero harsh chest-zipper hotspot!

    // Alive blink + gaze darts + peaceful closed eyes for 2 AM sleep!
    const isSleeping = shot.customPose === "sleep_bed_peaceful";
    const isWaking = shot.customPose === "wake_grab_phone" && localT < 0.45;
    const blinkCycle = t % 3.4;
    const blink = isSleeping ? 1.0 : isWaking ? 1 - localT / 0.45 : blinkCycle > 3.23 ? Math.sin(((blinkCycle - 3.23) / 0.17) * Math.PI) : 0;
    const talk = shot.heroTalk ? Math.max(0, Math.sin(t * 16) * 0.55 + Math.sin(t * 25) * 0.35 + 0.12) : 0;
    hero.face.update({
      expression: shot.heroExpr,
      eyeStyle: "sclera",
      blink,
      talk,
      lookX: Math.sin(t * 1.6) * 0.25 + Math.sin(t * 3.4) * 0.12,
      lookY: shot.heroPose === "sit_bed_scroll" || shot.heroPose === "sit_bed_shock" ? 0.20 : Math.cos(t * 1.2) * 0.10,
      time: t,
    });

    vfx.setMode(shot.heroVfx ?? "none");
    vfx.group.rotation.y = -shot.heroRotY;
    vfx.update(t);

    // 5. Drive Interactive Extra Characters (Grumpy Neighbor, Friendly Neighbor, Rooftop Friends, Stranded Rider!)
    extras[0].root.visible = false;
    extras[1].root.visible = false;
    if (shot.extras) {
      for (const spec of shot.extras) {
        animateExtraActor(extras[spec.slot], spec, t);
      }
    }

    // 6. Kinetic 9:16 Camera
    const camU = easeOutCubic(u * 0.92 + 0.08 * u);
    const px = lerp(shot.camFrom[0], shot.camTo[0], camU);
    const py = lerp(shot.camFrom[1], shot.camTo[1], camU);
    const pz = lerp(shot.camFrom[2], shot.camTo[2], camU);
    const lx = lerp(shot.lookFrom[0], shot.lookTo[0], camU);
    const ly = lerp(shot.lookFrom[1], shot.lookTo[1], camU);
    const lz = lerp(shot.lookFrom[2], shot.lookTo[2], camU);

    const isPanic = shot.heroExpr === "panicked" || shot.heroExpr === "panic_wavy" || shot.heroExpr === "strain";
    const shakeAmp = isPanic ? 0.009 : 0.0035;
    const punchFov = shot.punchZoom ? (1 - easeOutBack(Math.min(1, localT / 0.26))) * 6.0 : 0;
    const baseFov = lerp(shot.fovFrom, shot.fovTo, camU);

    camera.position.set(
      px + Math.sin(t * 2.1 + 0.7) * shakeAmp,
      py + Math.cos(t * 1.7 + 1.3) * shakeAmp * 0.8,
      pz
    );
    camera.fov = Math.max(36, baseFov + punchFov);
    camera.updateProjectionMatrix();
    camera.lookAt(lx, ly, lz);

    if (shot.rollDeg) {
      const rollIn = easeOutCubic(Math.min(1, localT / 0.28));
      camera.rotateZ(((shot.rollDeg * rollIn) * Math.PI) / 180);
    }

    eyeLight.position.copy(camera.position);
    const night = mood === "dark_coldopen" || mood === "warm_night" || mood === "starry_night";
    eyeLight.intensity = night ? 0.85 : 0.24;
    eyeLight.color.set(night ? "#ffebd8" : "#fff7ee");

    engine.setGradeTime(t);
    const dof: DoFConfig = {
      enabled: (shot.aperture ?? 0) > 0.0001,
      focus: camera.position.distanceTo(new THREE.Vector3(lx, ly, lz)),
      aperture: (shot.aperture ?? 0) * 1.3,
      maxblur: (shot.maxblur ?? 0.010) * 1.15,
    };
    engine.render(scene, camera, dof);
  }, [frame, fps, t, shot, localT, u]);

  const activeChapter = EP2_SHORT_CHAPTERS.find((c) => t >= c.startSec && t < c.endSec);
  const chapPop = activeChapter ? easeOutBack(Math.min(1, (t - activeChapter.startSec) / 0.28)) : 0;
  const chapFade = activeChapter
    ? Math.min(clamp01((t - activeChapter.startSec) / 0.16), clamp01((activeChapter.endSec - t) / 0.28))
    : 0;

  const activeCaption = EP2_SHORT_CAPTIONS.find((c) => t >= c.startSec && t < c.endSec);
  const progressPct = Math.min(100, (t / EP2_SHORT_DURATION_SEC) * 100);
  const flashOpacity = shot.flash ? shot.flash * Math.max(0, 1 - localT / 0.18) : 0;
  const fadeBlackOpacity = shot.fadeInSec ? Math.max(0, 1 - localT / shot.fadeInSec) : 0;
  const captionTop = shot.card === "final_poll" ? "76.5%" : "73.5%";

  return (
    <AbsoluteFill style={{ backgroundColor: "#090b16", overflow: "hidden" }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ width: "100%", height: "100%", display: "block" }}
      />

      {/* Soft cinematic corner vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(ellipse at center, transparent 56%, rgba(8,10,24,0.32) 100%)",
        }}
      />

      {/* Top Retention Progress Bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, backgroundColor: "rgba(255,255,255,0.16)" }}>
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            background: "linear-gradient(90deg, #38bdf8 0%, #facc15 55%, #ef4444 100%)",
            boxShadow: "0 0 12px rgba(250,204,21,0.65)",
          }}
        />
      </div>

      {/* Kinetic Chapter Slam Pill */}
      {activeChapter && !shot.card && (
        <div
          style={{
            position: "absolute",
            top: "5.0%",
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: chapFade,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(10, 13, 28, 0.86)",
              border: `2.5px solid ${activeChapter.accent}`,
              borderRadius: 999,
              padding: "10px 26px",
              boxShadow: `0 10px 30px rgba(0,0,0,0.45), 0 0 22px ${activeChapter.accent}55`,
              transform: `scale(${0.75 + chapPop * 0.25})`,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: activeChapter.accent, boxShadow: `0 0 10px ${activeChapter.accent}` }} />
            <span
              style={{
                fontFamily: "'Segoe UI', 'Arial Black', sans-serif",
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: "0.10em",
                color: "#f8fafc",
                textTransform: "uppercase",
              }}
            >
              {activeChapter.text}
            </span>
          </div>
        </div>
      )}

      {/* 9:16 Kinetic Diegetic UI Card Insert (strictly clear of faces!) */}
      {shot.card && <KineticCardOverlay card={shot.card} localT={localT} t={t} />}

      {/* Word-by-Word Kinetic Karaoke Captions */}
      {activeCaption && (
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            top: captionTop,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            columnGap: 24,
            rowGap: 8,
            pointerEvents: "none",
          }}
        >
          {activeCaption.words.map((wd, idx) => {
            const isActive = t >= wd.t && t < wd.end + 0.08;
            const spoken = t >= wd.t;
            const pop = isActive ? easeOutBack(Math.min(1, (t - wd.t) / 0.14)) : 0;
            const color = isActive ? toneColor(wd.tone === "white" ? "gold" : wd.tone) : spoken ? toneColor(wd.tone) : "rgba(255,255,255,0.72)";
            const scale = isActive ? 1.0 + pop * 0.11 : 1.0;
            return (
              <span
                key={`${wd.t}-${idx}`}
                style={{
                  fontFamily: "'Arial Black', 'Segoe UI', Impact, sans-serif",
                  fontWeight: 900,
                  fontSize: 42,
                  lineHeight: 1.12,
                  letterSpacing: "0.01em",
                  color,
                  display: "inline-block",
                  padding: "0 2px",
                  transform: `scale(${scale}) rotate(${isActive && idx % 2 === 1 ? -1.0 : isActive ? 0.9 : 0}deg)`,
                  WebkitTextStroke: "3px #110d1b",
                  paintOrder: "stroke fill",
                  textShadow: isActive
                    ? "0 5px 0 #110d1b, 0 0 22px rgba(255,224,74,0.45)"
                    : "0 4px 0 #110d1b, 0 8px 18px rgba(0,0,0,0.45)",
                }}
              >
                {wd.w}
              </span>
            );
          })}
        </div>
      )}

      {flashOpacity > 0.01 && (
        <div style={{ position: "absolute", inset: 0, backgroundColor: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} />
      )}
      {fadeBlackOpacity > 0.01 && (
        <div style={{ position: "absolute", inset: 0, backgroundColor: "#060812", opacity: fadeBlackOpacity, pointerEvents: "none" }} />
      )}

      <Audio src={staticFile("ep2-short-mix.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// 9:16 KINETIC UI CARD OVERLAYS — ZERO FACE OCCLUSION!
// =========================================================================
const KineticCardOverlay: React.FC<{ card: ShortCardInsert; localT: number; t: number }> = ({ card, localT, t }) => {
  const pop = easeOutBack(Math.min(1, localT / 0.28));
  const tilt = Math.sin(t * 1.4) * 1.2;
  const font = "'Segoe UI', Inter, Arial, sans-serif";

  const isMacroPhone = card === "phone_no_service";
  const isPollLower = card === "final_poll";
  const isArgueCenter = card === "argue_timer";

  // Every upper card sits strictly in top 3%..33% (scale 0.76) so Hero's face below is 100% unobstructed!
  const topPct = isPollLower ? "48%" : isArgueCenter ? "13%" : isMacroPhone ? "8%" : "3.2%";
  const boxHeight = isPollLower ? "24%" : isArgueCenter ? "36%" : isMacroPhone ? "56%" : "30%";
  const cardScale = isMacroPhone ? 0.90 : isPollLower ? 0.92 : isArgueCenter ? 0.88 : 0.76;

  return (
    <>
      {isMacroPhone && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 50% 36%, rgba(12,16,38,0.84) 0%, rgba(5,7,18,0.95) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: topPct,
          height: boxHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          perspective: 1000,
        }}
      >
        <div style={{ transform: `scale(${cardScale * (0.78 + pop * 0.22)}) rotate(${tilt * 0.4}deg)`, fontFamily: font }}>
          {card === "phone_no_service" && (() => {
            const isNoService = localT >= 4.50;
            return (
              <div
                style={{
                  width: 340,
                  height: 550,
                  borderRadius: 44,
                  background: "linear-gradient(160deg, #1b243d 0%, #090e1d 100%)",
                  border: `7px solid ${isNoService ? "#ef4444" : "#334155"}`,
                  boxShadow: `0 28px 65px rgba(0,0,0,0.68), 0 0 48px ${isNoService ? "rgba(239,68,68,0.52)" : "rgba(56,189,248,0.28)"}`,
                  padding: "22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  color: "#f8fafc",
                  transform: `rotateY(-6deg) rotateX(4deg) scale(${isNoService && localT < 4.95 ? 1.06 : 1})`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 800 }}>
                  <span style={{ color: "#f87171" }}>No Service</span>
                  <div style={{ width: 72, height: 18, borderRadius: 10, backgroundColor: "#04060c" }} />
                  <span style={{ color: "#cbd5e1" }}>84%</span>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 15, letterSpacing: "0.14em", color: "#94a3b8", fontWeight: 700 }}>TUESDAY • OCT 14</div>
                  <div style={{ fontSize: 84, fontWeight: 900, lineHeight: 1.02, color: "#e0f2fe" }}>7:02</div>
                  {/* 0 BARS right from the start when VO says "No bars, no Wi-Fi"! */}
                  <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 8, height: 34, marginTop: 18 }}>
                    {[12, 19, 26, 34].map((bh) => (
                      <div key={bh} style={{ width: 11, height: bh, borderRadius: 3, backgroundColor: "rgba(148,163,184,0.2)" }} />
                    ))}
                  </div>
                  <div
                    style={{
                      marginTop: 26,
                      padding: "20px 14px",
                      borderRadius: 20,
                      background: isNoService ? "rgba(220,38,38,0.34)" : "rgba(51,65,85,0.45)",
                      border: `3px solid ${isNoService ? "#f87171" : "#64748b"}`,
                    }}
                  >
                    <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "0.06em" }}>
                      {isNoService ? "NO SERVICE" : "0 BARS • NO WI-FI"}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: isNoService ? "#fecaca" : "#cbd5e1", marginTop: 6 }}>
                      {isNoService ? "Global Network Permanently Offline" : "Cellular & Wi-Fi Unreachable"}
                    </div>
                  </div>
                </div>
                <div style={{ width: 110, height: 5, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.3)", margin: "0 auto" }} />
              </div>
            );
          })()}

          {card === "phone_airplane" && (() => {
            const on = localT > 0.55 && localT < 1.38;
            return (
              <div style={{ width: 380, borderRadius: 32, background: "#111827f2", border: "5px solid #334155", padding: "22px 24px", color: "#fff", boxShadow: "0 22px 50px rgba(0,0,0,0.6)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.09)", padding: "16px 20px", borderRadius: 16 }}>
                  <span style={{ fontSize: 23, fontWeight: 800 }}>✈ Airplane Mode</span>
                  <div style={{ width: 66, height: 34, borderRadius: 99, padding: 4, backgroundColor: on ? "#f59e0b" : "#334155", display: "flex", justifyContent: on ? "flex-end" : "flex-start" }}>
                    <div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: "#fff" }} />
                  </div>
                </div>
                <div style={{ marginTop: 14, padding: "12px", borderRadius: 14, textAlign: "center", background: "rgba(239,68,68,0.28)", border: "2px solid #ef4444", fontSize: 19, fontWeight: 900, color: "#fecaca" }}>
                  {on ? "RESETTING RADIOS..." : "STILL NO SERVICE ✕"}
                </div>
              </div>
            );
          })()}

          {card === "no_tiktok_shorts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
              <div style={{ width: 380, padding: "18px 26px", borderRadius: 24, background: "#111827f2", border: "4px solid #ff2c55", boxShadow: "0 18px 40px rgba(255,44,85,0.38)", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" }}>
                <span style={{ fontSize: 32, fontWeight: 900 }}>TikTok</span>
                <span style={{ fontSize: 40, fontWeight: 900, color: "#ff4d5a" }}>✕</span>
              </div>
              {localT > 1.15 && (
                <div style={{ width: 380, padding: "18px 26px", borderRadius: 24, background: "#111827f2", border: "4px solid #ef4444", boxShadow: "0 18px 40px rgba(239,68,68,0.42)", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" }}>
                  <span style={{ fontSize: 32, fontWeight: 900 }}>YT Shorts</span>
                  <span style={{ fontSize: 40, fontWeight: 900, color: "#ff4d5a" }}>✕</span>
                </div>
              )}
            </div>
          )}

          {card === "shampoo_ingredients" && (
            <div style={{ width: 420, padding: "20px", borderRadius: 30, background: "linear-gradient(155deg, #2bb0a3 0%, #0f766e 100%)", border: "5px solid #99f6e4", boxShadow: "0 20px 55px rgba(0,0,0,0.62)" }}>
              <div style={{ background: "#f8fafc", borderRadius: 20, padding: "18px 22px", color: "#0f172a" }}>
                <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: "0.14em", color: "#0d9488" }}>ULTRA-FRESH SHAMPOO</div>
                <div style={{ fontSize: 25, fontWeight: 900, marginTop: 2, borderBottom: "3px solid #cbd5e1", paddingBottom: 6 }}>INGREDIENTS</div>
                <div style={{ fontSize: 18, lineHeight: 1.5, fontWeight: 600, color: "#334155", marginTop: 10 }}>
                  Aqua, Sodium Laureth Sulfate,{" "}
                  <span style={{ backgroundColor: "#fde047", padding: "1px 5px", borderRadius: 5, fontWeight: 900 }}>
                    Methylchloroisothiazolinone
                  </span>
                  , Citric Acid, Fragrance.
                </div>
              </div>
            </div>
          )}

          {card === "youtube_x" && (
            <div style={{ width: 420, padding: "22px 24px", borderRadius: 28, background: "#0f172af4", border: "4px solid #ef4444", textAlign: "center", color: "#fff", boxShadow: "0 22px 50px rgba(0,0,0,0.6)" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#fca5a5", letterSpacing: "0.14em" }}>YOUTUBE TUTORIALS</div>
              <div style={{ fontSize: 27, fontWeight: 900, marginTop: 6 }}>“How to fix leaking sink”</div>
              <div style={{ marginTop: 14, padding: "12px", borderRadius: 14, background: "#dc2626", fontSize: 25, fontWeight: 900 }}>
                ✕ NO VIDEO • 0 BARS
              </div>
            </div>
          )}

          {card === "venmo_vs_bus" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 410 }}>
              <div style={{ padding: "16px 22px", borderRadius: 22, background: "linear-gradient(155deg, #065f46, #022c22)", border: "3px solid #34d399", color: "#ecfdf5", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#6ee7b7", letterSpacing: "0.12em" }}>BEFORE</div>
                  <div style={{ fontSize: 30, fontWeight: 900 }}>$50 Cash App</div>
                </div>
                <div style={{ fontSize: 23, fontWeight: 900, color: "#6ee7b7" }}>⚡ 4 SEC</div>
              </div>
              <div style={{ padding: "16px 22px", borderRadius: 22, background: "linear-gradient(155deg, #991b1b, #450a0a)", border: "3px solid #f87171", color: "#fef2f2", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#fca5a5", letterSpacing: "0.12em" }}>NOW (NO INTERNET)</div>
                  <div style={{ fontSize: 26, fontWeight: 900 }}>Envelope + Bus</div>
                </div>
                <div style={{ fontSize: 23, fontWeight: 900, color: "#fecaca" }}>🚌 90 MIN</div>
              </div>
            </div>
          )}

          {card === "bus_tracker" && (
            <div style={{ width: 390, padding: "22px", borderRadius: 30, background: "#0f172af2", border: "5px solid #fbbf24", textAlign: "center", color: "#fff", boxShadow: "0 22px 50px rgba(0,0,0,0.65)" }}>
              <div style={{ fontSize: 15, fontWeight: 900, color: "#fbbf24", letterSpacing: "0.14em" }}>BUS 42 LIVE TRACKER</div>
              <div style={{ fontSize: 62, fontWeight: 900, color: "#f87171", margin: "8px 0" }}>??? MIN</div>
              <div style={{ padding: "10px 14px", borderRadius: 12, background: "rgba(239,68,68,0.28)", border: "2px solid #ef4444", fontSize: 16, fontWeight: 800 }}>
                NO GPS • JUST WAIT & STARE
              </div>
            </div>
          )}

          {card === "no_mom_number" && (
            <div style={{ width: 400, padding: "22px", borderRadius: 30, background: "#111827f4", border: "4px solid #60a5fa", color: "#fff", textAlign: "center", boxShadow: "0 22px 50px rgba(0,0,0,0.65)" }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#93c5fd", letterSpacing: "0.14em" }}>CONTACTS OFFLINE</div>
              <div style={{ fontSize: 32, fontWeight: 900, marginTop: 6 }}>❤️ Mom</div>
              <div style={{ marginTop: 10, padding: "12px", borderRadius: 14, background: "rgba(239,68,68,0.24)", border: "2px dashed #f87171", fontSize: 28, fontWeight: 900, letterSpacing: "0.08em", color: "#fecaca" }}>
                (???) ???-????
              </div>
            </div>
          )}

          {card === "zero_reviews" && (
            <div style={{ width: 390, padding: "20px", borderRadius: 28, background: "#0f172af2", border: "4px solid #fbbf24", color: "#fff", textAlign: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }}>
              <div style={{ fontSize: 38, letterSpacing: 6, color: "#64748b" }}>☆☆☆☆☆</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: "#f87171", marginTop: 4 }}>0 ONLINE REVIEWS</div>
            </div>
          )}

          {card === "argue_timer" && (
            <div style={{ width: 380, padding: "22px", borderRadius: 28, background: "#1e1b4bf2", border: "4px solid #f43f5e", color: "#fff", textAlign: "center", boxShadow: "0 22px 55px rgba(0,0,0,0.65)" }}>
              <div style={{ fontSize: 14, fontWeight: 900, color: "#fda4af", letterSpacing: "0.14em" }}>NO GOOGLE • 2008 MOVIE ACTOR</div>
              <div style={{ fontSize: 60, fontWeight: 900, color: "#fde047", margin: "6px 0" }}>
                {String(Math.min(40, Math.floor(localT * 8.5))).padStart(2, "0")}:00
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, color: "#f8fafc" }}>Still arguing... Nobody knows 😤</div>
            </div>
          )}

          {card === "sleep_2am" && (
            <div style={{ width: 360, padding: "18px 24px", borderRadius: 26, background: "#0f172af0", border: "3.5px solid #34d399", color: "#fff", textAlign: "center", boxShadow: "0 18px 45px rgba(0,0,0,0.55)" }}>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#86efac" }}>2:00 AM</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#cbd5e1", marginTop: 4 }}>📵 ZERO DOOMSCROLLING • ASLEEP</div>
            </div>
          )}

          {card === "wifi_green_bar" && (
            <div style={{ width: 360, padding: "24px 24px", borderRadius: 34, background: "linear-gradient(160deg, #0b192c 0%, #050a14 100%)", border: "5px solid #22c55e", textAlign: "center", color: "#fff", boxShadow: "0 0 50px rgba(34,197,94,0.55)" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#86efac", letterSpacing: "0.14em" }}>SIGNAL DETECTED</div>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 10, height: 50, margin: "14px 0" }}>
                {[14, 26, 38, 50].map((bh, idx) => (
                  <div
                    key={bh}
                    style={{
                      width: 14,
                      height: bh,
                      borderRadius: 4,
                      backgroundColor: idx === 0 && Math.sin(t * 14) > -0.3 ? "#22c55e" : "rgba(148,163,184,0.22)",
                      boxShadow: idx === 0 ? "0 0 18px #22c55e" : "none",
                    }}
                  />
                ))}
              </div>
              <div style={{ fontSize: 30, fontWeight: 900, color: "#4ade80" }}>1 BAR • WI-FI</div>
            </div>
          )}

          {card === "notif_storm" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 410 }}>
              {[
                { bg: "#ef4444", icon: "📞", title: "999+ Missed Calls", sub: "Mom, Boss, 48 others" },
                { bg: "#3b82f6", icon: "💬", title: "42,108 Messages", sub: "Group Chat went crazy" },
                { bg: "#f59e0b", icon: "🔥", title: "BREAKING NEWS", sub: "Internet just came back?!" },
                { bg: "#8b5cf6", icon: "✉️", title: "6,842 Emails", sub: "Password expired ×19" },
                { bg: "#10b981", icon: "🎵", title: "1,024 Memes", sub: "Sent 365 days ago" },
              ].map((n, i) => {
                const show = localT >= i * 0.22;
                if (!show) return null;
                const np = easeOutBack(Math.min(1, (localT - i * 0.22) / 0.22));
                return (
                  <div
                    key={n.title}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "8px 14px",
                      borderRadius: 16,
                      background: "rgba(255,255,255,0.96)",
                      color: "#0f172a",
                      boxShadow: "0 10px 24px rgba(0,0,0,0.42)",
                      transform: `translateX(${(i % 2 === 0 ? -1 : 1) * (1 - np) * 180}px) scale(${0.86 + np * 0.14})`,
                    }}
                  >
                    <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: n.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{n.icon}</div>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 900 }}>{n.title}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>{n.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {card === "final_poll" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 9, width: 400 }}>
              <div style={{ textAlign: "center", fontSize: 18, fontWeight: 900, color: "#fde047", textShadow: "0 3px 10px rgba(0,0,0,0.85)", letterSpacing: "0.08em" }}>
                COMMENT YOUR CHOICE 👇
              </div>
              <div style={{ padding: "12px 16px", borderRadius: 18, background: "linear-gradient(155deg, #16a34a, #14532d)", border: "3px solid #86efac", color: "#fff", fontSize: 22, fontWeight: 900, textAlign: "center", boxShadow: "0 14px 30px rgba(22,163,74,0.45)" }}>
                📶 RECONNECT IN 2 SEC
              </div>
              <div style={{ padding: "12px 16px", borderRadius: 18, background: "linear-gradient(155deg, #dc2626, #7f1d1d)", border: "3px solid #fca5a5", color: "#fff", fontSize: 22, fontWeight: 900, textAlign: "center", boxShadow: "0 14px 30px rgba(220,38,38,0.45)" }}>
                📵 TURN IT OFF FOREVER
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
