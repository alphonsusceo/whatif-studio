import React, { useEffect, useRef } from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { DoFConfig, WhatIfRenderer } from "../engine/dofRenderer";
import { applyHeroPose, buildNexalphHero, NexalphHeroRig } from "../engine/heroCharacter";
import {
  buildFloatingVfxShowcase,
  buildHandheldPropsKit,
  FloatingVfxShowcase,
  HandheldPropsKit,
} from "../engine/heroPropsAndBubbles";
import { buildSetABedroom, SetABedroomRig } from "../worlds/ep2/setABedroom";
import { buildSetBCityStreet, SetBCityStreetRig } from "../worlds/ep2/setBCityStreet";
import { buildSetCCityBus, SetCCityBusRig } from "../worlds/ep2/setCCityBus";
import { buildSetDRooftop, SetDRooftopRig } from "../worlds/ep2/setDRooftop";
import { buildSetEOfficeLibrary, SetEOfficeLibraryRig } from "../worlds/ep2/setEOfficeLibrary";
import { buildSetFLocalShop, SetFLocalShopRig } from "../worlds/ep2/setFLocalShop";
import { buildSetGLivingRoom, SetGLivingRoomRig } from "../worlds/ep2/setGLivingRoom";
import { EP2_SHORT_CHAPTERS, EP2_SHORT_SHOTS, ShortCardInsert, ShortShot } from "../projects/ep2-no-internet/ep2ShortTimeline";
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
  vfx: FloatingVfxShowcase;
  setA?: SetABedroomRig;
  setB?: SetBCityStreetRig;
  setC?: SetCCityBusRig;
  setD?: SetDRooftopRig;
  setE?: SetEOfficeLibraryRig;
  setF?: SetFLocalShopRig;
  setG?: SetGLivingRoomRig;
}

/**
 * NEXALPH STUDIO — 9:16 KINETIC CINEMA SHORT ENGINE
 * "What If the Internet Permanently Shut Down Tomorrow?" (2:07.6 | 720x1280 @ 30fps)
 *
 * Brand-new Shorts animation style:
 * - Full-bleed vertical 9:16 framing (zero black letterbox bars!)
 * - Nexalph Hero v2 sculpted hoodie + 10-state expressive 2D-on-3D face rig
 * - Fast ~2.2s average cuts with spring snap-zoom, Dutch-angle panic tilts & subtle impact flashes
 * - Floating glassmorphic kinetic UI card inserts (upper-mid safe zone)
 * - Word-by-word karaoke pop captions with semantic color highlights (bottom safe zone)
 * - Real SFX pack + 4-act music bed mastered to -15.0 LUFS (-1.0 dBTP)
 */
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
      engine, scene, camera, hemi, keyLight, rimLight, eyeLight,
      heroHolder, hero, propsKit, vfx,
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
      heroHolder, hero, propsKit, vfx,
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

    // 2. Apply vibrant punchy mood lighting (tuned brighter for mobile screens!)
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
      hemi.intensity = 0.46;
      keyLight.color.set("#ffd494");
      keyLight.intensity = 0.95;
      rimLight.color.set("#8bb4ff");
      rimLight.intensity = 1.05;
      engine.attachEnvironment(scene, 0.16);
      engine.setExposure(0.96);
      h.setD?.setMood("starry_night");
    } else {
      // morning_day / sunny_day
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

    // 3. Drive real-time set animations (with optional cue remapping for router/POS/ATM!)
    const mappedT = getSetTime(shot, t);
    if (shot.set === "setA") h.setA?.update(mappedT);
    else if (shot.set === "setB") h.setB?.update(mappedT);
    else if (shot.set === "setC") h.setC?.update(mappedT);
    else if (shot.set === "setD") h.setD?.update(mappedT);
    else if (shot.set === "setE") h.setE?.update(mappedT);
    else if (shot.set === "setF") h.setF?.update(mappedT);
    else if (shot.set === "setG") h.setG?.update(mappedT);

    // 4. Drive Hero position, acting, handheld props & expressive face!
    heroHolder.visible = shot.heroVisible !== false;
    const walkU = easeOutCubic(u);
    const hx = shot.heroToPos ? lerp(shot.heroPos[0], shot.heroToPos[0], walkU) : shot.heroPos[0];
    const hy = shot.heroToPos ? lerp(shot.heroPos[1], shot.heroToPos[1], walkU) : shot.heroPos[1];
    const hz = shot.heroToPos ? lerp(shot.heroPos[2], shot.heroToPos[2], walkU) : shot.heroPos[2];
    const busBounceY = shot.set === "setC" && h.setC ? h.setC.busBodyGroup.position.y + 0.16 : 0;
    heroHolder.position.set(hx, hy + busBounceY, hz);
    heroHolder.rotation.set(0, shot.heroRotY, 0);

    applyHeroPose(hero, shot.heroPose, t, localT);

    const showPhone =
      Boolean(shot.holdPhone) ||
      shot.heroPose === "phone_glow" ||
      shot.heroPose === "sit_bed_scroll" ||
      shot.heroPose === "sit_bed_shock" ||
      shot.heroPose === "jolt_stand" ||
      shot.heroPose === "panic_spin_scan" ||
      shot.heroPose === "reach_ceiling" ||
      shot.heroPose === "tap_phone_pay" ||
      shot.heroPose === "panic_burst";
    propsKit.phoneGroup.visible = showPhone;
    hero.setPocketPhoneVisible(
      !showPhone &&
        shot.heroPose !== "pat_pockets" &&
        shot.heroPose !== "slump_defeated" &&
        shot.heroPose !== "determined_chin_up" &&
        shot.heroPose !== "lean_listen" &&
        shot.heroPose !== "unplug_router" &&
        shot.heroPose !== "shrug"
    );
    propsKit.cashEnvelopeGroup.visible = shot.heroPose === "cash_envelope";
    propsKit.bookGroup.visible = shot.heroPose === "reading_book";
    propsKit.setPhoneScreen(shot.heroPose === "panic_burst" || shot.card === "wifi_green_bar" ? "notifications" : "no_service");
    propsKit.phoneLight.intensity = showPhone && (mood === "dark_coldopen" || mood === "warm_night") ? 0.14 : 0;

    // Alive blink + gaze darts + dynamic lip-sync
    const blinkCycle = t % 3.4;
    const blink = blinkCycle > 3.23 ? Math.sin(((blinkCycle - 3.23) / 0.17) * Math.PI) : 0;
    const talk = shot.heroTalk ? Math.max(0, Math.sin(t * 16) * 0.55 + Math.sin(t * 25) * 0.35 + 0.12) : 0;
    hero.face.update({
      expression: shot.heroExpr,
      eyeStyle: "sclera",
      blink,
      talk,
      lookX: Math.sin(t * 1.6) * 0.25 + Math.sin(t * 3.4) * 0.12,
      lookY: shot.heroPose === "sit_bed_scroll" || shot.heroPose === "sit_bed_shock" ? 0.22 : Math.cos(t * 1.2) * 0.10,
      time: t,
    });

    vfx.setMode(shot.heroVfx ?? "none");
    vfx.group.rotation.y = -shot.heroRotY;
    vfx.update(t);

    // 5. Kinetic 9:16 Camera (continuous drift + spring snap-zoom + Dutch roll!)
    const camU = easeOutCubic(u * 0.92 + 0.08 * u);
    const px = lerp(shot.camFrom[0], shot.camTo[0], camU);
    const py = lerp(shot.camFrom[1], shot.camTo[1], camU);
    const pz = lerp(shot.camFrom[2], shot.camTo[2], camU);
    const lx = lerp(shot.lookFrom[0], shot.lookTo[0], camU);
    const ly = lerp(shot.lookFrom[1], shot.lookTo[1], camU);
    const lz = lerp(shot.lookFrom[2], shot.lookTo[2], camU);

    // Subtle organic handheld energy (stronger on panic shots!)
    const isPanic = shot.heroExpr === "panicked" || shot.heroExpr === "panic_wavy" || shot.heroExpr === "strain";
    const shakeAmp = isPanic ? 0.011 : 0.004;
    const punchFov = shot.punchZoom ? (1 - easeOutBack(Math.min(1, localT / 0.26))) * 6.5 : 0;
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

    // Soft lens eye-light keeps Hero face luminous in dark scenes
    eyeLight.position.copy(camera.position);
    const night = mood === "dark_coldopen" || mood === "warm_night" || mood === "starry_night";
    eyeLight.intensity = night ? 0.88 : 0.24;
    eyeLight.color.set(night ? "#ffebd8" : "#fff7ee");

    engine.setGradeTime(t);
    const dof: DoFConfig = {
      enabled: (shot.aperture ?? 0) > 0.0001,
      focus: camera.position.distanceTo(new THREE.Vector3(lx, ly, lz)),
      aperture: (shot.aperture ?? 0) * 1.35,
      maxblur: (shot.maxblur ?? 0.010) * 1.2,
    };
    engine.render(scene, camera, dof);
  }, [frame, fps, t, shot, localT, u]);

  // Active overlays
  const activeChapter = EP2_SHORT_CHAPTERS.find((c) => t >= c.startSec && t < c.endSec);
  const chapPop = activeChapter ? easeOutBack(Math.min(1, (t - activeChapter.startSec) / 0.28)) : 0;
  const chapFade = activeChapter
    ? Math.min(clamp01((t - activeChapter.startSec) / 0.16), clamp01((activeChapter.endSec - t) / 0.28))
    : 0;

  const activeCaption = EP2_SHORT_CAPTIONS.find((c) => t >= c.startSec && t < c.endSec);
  const progressPct = Math.min(100, (t / EP2_SHORT_DURATION_SEC) * 100);
  const flashOpacity = shot.flash ? shot.flash * Math.max(0, 1 - localT / 0.18) : 0;
  const fadeBlackOpacity = shot.fadeInSec ? Math.max(0, 1 - localT / shot.fadeInSec) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#090b16", overflow: "hidden" }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ width: "100%", height: "100%", display: "block" }}
      />

      {/* Subtle soft corner vignette for mobile cinema depth (zero black bars!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(ellipse at center, transparent 56%, rgba(8,10,24,0.34) 100%)",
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

      {/* Kinetic Chapter Slam Pill (top safe zone) */}
      {activeChapter && (
        <div
          style={{
            position: "absolute",
            top: "5.2%",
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

      {/* 9:16 Native Kinetic Diegetic UI Card Insert (cleanly ABOVE captions zone!) */}
      {shot.card && <KineticCardOverlay card={shot.card} localT={localT} t={t} />}

      {/* Word-by-Word Kinetic Karaoke Captions (mobile Shorts safe zone!) */}
      {activeCaption && (
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            top: "73.5%",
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

      {/* Subtle White Impact Flash on Slam Cuts */}
      {flashOpacity > 0.01 && (
        <div style={{ position: "absolute", inset: 0, backgroundColor: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} />
      )}

      {/* Dip-from-black on major time jumps */}
      {fadeBlackOpacity > 0.01 && (
        <div style={{ position: "absolute", inset: 0, backgroundColor: "#060812", opacity: fadeBlackOpacity, pointerEvents: "none" }} />
      )}

      {/* Broadcast-Normalized -15.0 LUFS Voice + Real SFX Pack + 4-Act Music Mix */}
      <Audio src={staticFile("ep2-short-mix.wav")} />
    </AbsoluteFill>
  );
};

// =========================================================================
// 9:16-NATIVE KINETIC DIEGETIC UI CARD OVERLAYS
// Always positioned cleanly in upper-center (top 14%..64%) so captions NEVER collide!
// =========================================================================
const KineticCardOverlay: React.FC<{ card: ShortCardInsert; localT: number; t: number }> = ({ card, localT, t }) => {
  const pop = easeOutBack(Math.min(1, localT / 0.28));
  const tilt = Math.sin(t * 1.4) * 1.6;
  const font = "'Segoe UI', Inter, Arial, sans-serif";
  // Smart vertical zone per card so Hero's face & eyes stay visible whenever possible!
  const isPollLower = card === "final_poll";
  const isUpperCompact = card === "shampoo_ingredients" || card === "notif_storm" || card === "phone_airplane" || card === "no_tiktok_shorts" || card === "youtube_x" || card === "venmo_vs_bus" || card === "bus_tracker" || card === "no_mom_number" || card === "zero_reviews" || card === "wifi_green_bar";
  const topPct = isPollLower ? "47%" : isUpperCompact ? "4.5%" : card === "phone_no_service" ? "7%" : "12%";
  const boxHeight = isPollLower ? "25%" : isUpperCompact ? "39%" : card === "phone_no_service" ? "54%" : "50%";
  const cardScale = isUpperCompact ? 0.84 : card === "phone_no_service" ? 0.88 : 1.0;

  return (
    <>
      {card === "phone_no_service" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 50% 34%, rgba(12,16,38,0.42) 0%, rgba(6,8,20,0.68) 100%)",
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
        <div style={{ transform: `scale(${cardScale * (0.78 + pop * 0.22)}) rotate(${tilt * 0.5}deg)`, fontFamily: font }}>
        {card === "phone_no_service" && (() => {
          const isNoService = localT >= 4.55; // "No service." hits at t=8.30 (localT = 4.60)
          const bars = localT < 0.9 ? 4 : localT < 1.8 ? 2 : localT < 2.8 ? 1 : 0;
          return (
            <div
              style={{
                width: 340,
                height: 550,
                borderRadius: 44,
                background: "linear-gradient(160deg, #1b243d 0%, #090e1d 100%)",
                border: `7px solid ${isNoService ? "#ef4444" : "#334155"}`,
                boxShadow: `0 28px 65px rgba(0,0,0,0.62), 0 0 42px ${isNoService ? "rgba(239,68,68,0.45)" : "rgba(56,189,248,0.28)"}`,
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "#f8fafc",
                transform: `rotateY(-8deg) rotateX(5deg) scale(${isNoService && localT < 4.95 ? 1.07 : 1})`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 800 }}>
                <span style={{ color: isNoService ? "#f87171" : "#94a3b8" }}>{isNoService ? "No Service" : "Searching..."}</span>
                <div style={{ width: 72, height: 18, borderRadius: 10, backgroundColor: "#04060c" }} />
                <span style={{ color: "#cbd5e1" }}>84%</span>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 15, letterSpacing: "0.14em", color: "#94a3b8", fontWeight: 700 }}>TUESDAY • OCT 14</div>
                <div style={{ fontSize: 84, fontWeight: 900, lineHeight: 1.02, color: "#e0f2fe" }}>7:02</div>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 8, height: 34, marginTop: 18 }}>
                  {[12, 19, 26, 34].map((bh, idx) => (
                    <div
                      key={bh}
                      style={{
                        width: 11,
                        height: bh,
                        borderRadius: 3,
                        backgroundColor: idx < bars ? "#38bdf8" : "rgba(148,163,184,0.2)",
                        boxShadow: idx < bars ? "0 0 10px rgba(56,189,248,0.65)" : "none",
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 26,
                    padding: "20px 14px",
                    borderRadius: 20,
                    background: isNoService ? "rgba(220,38,38,0.32)" : "rgba(51,65,85,0.45)",
                    border: `3px solid ${isNoService ? "#f87171" : "#64748b"}`,
                  }}
                >
                  <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "0.06em" }}>
                    {isNoService ? "NO SERVICE" : "NO WI-FI"}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: isNoService ? "#fecaca" : "#cbd5e1", marginTop: 6 }}>
                    {isNoService ? "0 Bars • Global Network Offline" : "Lost Signal • Retrying..."}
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
            <div style={{ width: 350, borderRadius: 36, background: "#111827ee", border: "5px solid #334155", padding: "28px 26px", color: "#fff", boxShadow: "0 26px 60px rgba(0,0,0,0.6)" }}>
              <div style={{ fontSize: 22, fontWeight: 900, marginBottom: 18 }}>Settings</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.09)", padding: "18px 20px", borderRadius: 18 }}>
                <span style={{ fontSize: 22, fontWeight: 800 }}>✈ Airplane Mode</span>
                <div style={{ width: 66, height: 34, borderRadius: 99, padding: 4, backgroundColor: on ? "#f59e0b" : "#334155", display: "flex", justifyContent: on ? "flex-end" : "flex-start" }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: "#fff" }} />
                </div>
              </div>
              <div style={{ marginTop: 18, padding: "16px", borderRadius: 16, textAlign: "center", background: "rgba(239,68,68,0.25)", border: "2px solid #ef4444", fontSize: 19, fontWeight: 900, color: "#fecaca" }}>
                {on ? "RESETTING RADIOS..." : "STILL NO SERVICE ✕"}
              </div>
            </div>
          );
        })()}

        {card === "no_tiktok_shorts" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
            <div style={{ width: 380, padding: "24px 28px", borderRadius: 28, background: "#111827f0", border: "4px solid #ff2c55", boxShadow: "0 20px 50px rgba(255,44,85,0.38)", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" }}>
              <span style={{ fontSize: 34, fontWeight: 900 }}>TikTok</span>
              <span style={{ fontSize: 42, fontWeight: 900, color: "#ff4d5a" }}>✕</span>
            </div>
            {localT > 1.15 && (
              <div style={{ width: 380, padding: "24px 28px", borderRadius: 28, background: "#111827f0", border: "4px solid #ef4444", boxShadow: "0 20px 50px rgba(239,68,68,0.42)", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff", transform: `scale(${0.8 + easeOutBack(Math.min(1, (localT - 1.15) / 0.25)) * 0.2})` }}>
                <span style={{ fontSize: 34, fontWeight: 900 }}>YT Shorts</span>
                <span style={{ fontSize: 42, fontWeight: 900, color: "#ff4d5a" }}>✕</span>
              </div>
            )}
          </div>
        )}

        {card === "shampoo_ingredients" && (
          <div style={{ width: 420, padding: "24px", borderRadius: 34, background: "linear-gradient(155deg, #2bb0a3 0%, #0f766e 100%)", border: "6px solid #99f6e4", boxShadow: "0 24px 64px rgba(0,0,0,0.62)" }}>
            <div style={{ background: "#f8fafc", borderRadius: 22, padding: "24px 26px", color: "#0f172a" }}>
              <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: "0.14em", color: "#0d9488" }}>ULTRA-FRESH SHAMPOO</div>
              <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4, borderBottom: "3px solid #cbd5e1", paddingBottom: 8 }}>INGREDIENTS</div>
              <div style={{ fontSize: 19, lineHeight: 1.55, fontWeight: 600, color: "#334155", marginTop: 12 }}>
                Aqua, Sodium Laureth Sulfate,{" "}
                <span style={{ backgroundColor: "#fde047", padding: "1px 5px", borderRadius: 5, fontWeight: 900 }}>
                  Methylchloroisothiazolinone
                </span>
                , Citric Acid, Fragrance.
              </div>
              <div style={{ marginTop: 14, fontSize: 14, fontWeight: 800, color: "#64748b", textAlign: "right" }}>0 Wi-Fi • Reading time: 14 min</div>
            </div>
          </div>
        )}

        {card === "youtube_x" && (
          <div style={{ width: 410, padding: "28px 26px", borderRadius: 30, background: "#0f172af2", border: "4px solid #ef4444", textAlign: "center", color: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,0.6)" }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#fca5a5", letterSpacing: "0.14em" }}>SEARCHING TUTORIAL...</div>
            <div style={{ fontSize: 30, fontWeight: 900, marginTop: 10 }}>“How to fix leaking sink”</div>
            <div style={{ marginTop: 20, padding: "16px", borderRadius: 16, background: "#dc2626", fontSize: 28, fontWeight: 900, letterSpacing: "0.06em" }}>
              ✕ NO VIDEO • 0 BARS
            </div>
          </div>
        )}

        {card === "venmo_vs_bus" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 400 }}>
            <div style={{ padding: "20px 26px", borderRadius: 24, background: "linear-gradient(155deg, #065f46, #022c22)", border: "3px solid #34d399", color: "#ecfdf5", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#6ee7b7", letterSpacing: "0.12em" }}>BEFORE</div>
                <div style={{ fontSize: 34, fontWeight: 900 }}>$50.00 App</div>
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#6ee7b7" }}>⚡ 4 SEC</div>
            </div>
            <div style={{ padding: "20px 26px", borderRadius: 24, background: "linear-gradient(155deg, #991b1b, #450a0a)", border: "3px solid #f87171", color: "#fef2f2", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#fca5a5", letterSpacing: "0.12em" }}>NOW (NO CASH APP)</div>
                <div style={{ fontSize: 28, fontWeight: 900 }}>Envelope + Bus</div>
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#fecaca" }}>🚌 90 MIN</div>
            </div>
          </div>
        )}

        {card === "bus_tracker" && (
          <div style={{ width: 380, padding: "28px", borderRadius: 34, background: "#0f172af0", border: "5px solid #fbbf24", textAlign: "center", color: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,0.65)" }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: "#fbbf24", letterSpacing: "0.14em" }}>BUS 42 LIVE TRACKER</div>
            <div style={{ fontSize: 70, fontWeight: 900, color: "#f87171", margin: "12px 0" }}>??? MIN</div>
            <div style={{ padding: "12px 16px", borderRadius: 14, background: "rgba(239,68,68,0.26)", border: "2px solid #ef4444", fontSize: 17, fontWeight: 800 }}>
              NO GPS • JUST STARE DOWN THE ROAD
            </div>
          </div>
        )}

        {card === "no_mom_number" && (
          <div style={{ width: 390, padding: "28px", borderRadius: 32, background: "#111827f2", border: "4px solid #60a5fa", color: "#fff", textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,0.65)" }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#93c5fd", letterSpacing: "0.14em" }}>CONTACTS OFFLINE</div>
            <div style={{ fontSize: 36, fontWeight: 900, marginTop: 10 }}>❤️ Mom</div>
            <div style={{ marginTop: 14, padding: "16px", borderRadius: 16, background: "rgba(239,68,68,0.22)", border: "2px dashed #f87171", fontSize: 30, fontWeight: 900, letterSpacing: "0.08em", color: "#fecaca" }}>
              (???) ???-????
            </div>
          </div>
        )}

        {card === "zero_reviews" && (
          <div style={{ width: 390, padding: "26px", borderRadius: 30, background: "#0f172af0", border: "4px solid #fbbf24", color: "#fff", textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,0.6)" }}>
            <div style={{ fontSize: 42, letterSpacing: 6, color: "#475569" }}>☆☆☆☆☆</div>
            <div style={{ fontSize: 38, fontWeight: 900, color: "#f87171", marginTop: 8 }}>0 REVIEWS</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#cbd5e1", marginTop: 6 }}>Ask the clerk & pray 🙏</div>
          </div>
        )}

        {card === "argue_timer" && (
          <div style={{ width: 380, padding: "26px", borderRadius: 30, background: "#1e1b4bf2", border: "4px solid #f43f5e", color: "#fff", textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,0.65)" }}>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#fda4af", letterSpacing: "0.14em" }}>NO GOOGLE • 2008 MOVIE ACTOR</div>
            <div style={{ fontSize: 66, fontWeight: 900, color: "#fde047", margin: "8px 0" }}>
              {String(Math.min(40, Math.floor(localT * 14))).padStart(2, "0")}:00
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#f8fafc" }}>Still arguing... Going to bed mad 😤</div>
          </div>
        )}

        {card === "wifi_green_bar" && (
          <div style={{ width: 360, padding: "36px 28px", borderRadius: 40, background: "linear-gradient(160deg, #0b192c 0%, #050a14 100%)", border: "6px solid #22c55e", textAlign: "center", color: "#fff", boxShadow: "0 0 60px rgba(34,197,94,0.55)" }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#86efac", letterSpacing: "0.14em" }}>SIGNAL DETECTED</div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 10, height: 64, margin: "24px 0" }}>
              {[18, 32, 48, 64].map((bh, idx) => (
                <div
                  key={bh}
                  style={{
                    width: 16,
                    height: bh,
                    borderRadius: 5,
                    backgroundColor: idx === 0 && Math.sin(t * 14) > -0.3 ? "#22c55e" : "rgba(148,163,184,0.22)",
                    boxShadow: idx === 0 ? "0 0 22px #22c55e" : "none",
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#4ade80" }}>1 BAR • WI-FI</div>
          </div>
        )}

        {card === "notif_storm" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 7, width: 410 }}>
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
                    padding: "9px 15px",
                    borderRadius: 18,
                    background: "rgba(255,255,255,0.96)",
                    color: "#0f172a",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.42)",
                    transform: `translateX(${(i % 2 === 0 ? -1 : 1) * (1 - np) * 180}px) scale(${0.86 + np * 0.14})`,
                  }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: n.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19 }}>{n.icon}</div>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 900 }}>{n.title}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>{n.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {card === "final_poll" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 410 }}>
            <div style={{ textAlign: "center", fontSize: 19, fontWeight: 900, color: "#fde047", textShadow: "0 3px 10px rgba(0,0,0,0.8)", letterSpacing: "0.08em" }}>
              COMMENT YOUR CHOICE 👇
            </div>
            <div style={{ padding: "14px 18px", borderRadius: 20, background: "linear-gradient(155deg, #16a34a, #14532d)", border: "3.5px solid #86efac", color: "#fff", fontSize: 24, fontWeight: 900, textAlign: "center", boxShadow: "0 14px 32px rgba(22,163,74,0.45)" }}>
              📶 RECONNECT IN 2 SEC
            </div>
            <div style={{ padding: "14px 18px", borderRadius: 20, background: "linear-gradient(155deg, #dc2626, #7f1d1d)", border: "3.5px solid #fca5a5", color: "#fff", fontSize: 24, fontWeight: 900, textAlign: "center", boxShadow: "0 14px 32px rgba(220,38,38,0.45)" }}>
              📵 TURN IT OFF FOREVER
            </div>
          </div>
        )}
        </div>
      </div>
    </>
  );
};
