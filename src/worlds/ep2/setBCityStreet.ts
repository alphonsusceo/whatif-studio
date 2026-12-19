import * as THREE from "three";
import { buildWhatIfCharacter, WhatIfCharacterRig } from "../../engine/character";
import { porcelainMat } from "../../engine/heroMaterials";
import { clayMat, createStylizedMesh } from "../../engine/materials";
import { buildPixarSkyAndClouds, buildStylizedTree, PixarSkyRig } from "./ep2SkyAndTrees";
import { createBrickTexture, createRoadTexture, createSignTexture } from "./ep2Textures";

export type SetBMood = "chaos_overcast" | "sunny_afternoon" | "evening_neon";

export interface SetBCityStreetRig {
  root: THREE.Group;
  sky: PixarSkyRig;
  dvdSignMat: THREE.MeshStandardMaterial;
  streetLights: THREE.PointLight[];
  lampBulbMats: THREE.MeshStandardMaterial[];
  redTrafficMat: THREE.MeshStandardMaterial;
  setMood: (mood: SetBMood) => void;
  update: (t: number) => void;
}

function createSidewalkTileTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#c9ced8";
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "#9da5b4";
  ctx.lineWidth = 4;
  for (let i = 0; i <= size; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(11, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * SET B (UPGRADED MOVIE EDITION): DOWNTOWN CITY STREET
 * - Pixar 3D Gradient Sky Dome + Drifting Sculpted 3D Clay Clouds + Distant Skyline
 * - Bean & Brew Café with SEE-THROUGH glass, lit interior counter, espresso machine, pendant lights, CASH ONLY & DECLINED POS
 * - Realistic City Bank with CENTER DOUBLE GLASS ENTRANCE DOORS (showing lit marble lobby inside!)
 *   + SEPARATE RIGHT-WING ATM VESTIBULE ("ATM OFFLINE / NO NETWORK")
 * - Friend's Brick Apartment with paneled door, wrought-iron stoop railings, framed upper windows & iconic US MAIL box
 * - Retro VIDEO & DVD RENTAL Store with SEE-THROUGH glass revealing lit interior shelves packed with colorful DVD cases!
 * - Organic Multi-Canopy Pixar Trees with branches & planters + detailed Pixar cars + crosswalk + fire hydrant!
 */
export function buildSetBCityStreet(): SetBCityStreetRig {
  const root = new THREE.Group();

  // 1. Pixar Sky Dome & Drifting 3D Puffy Clay Clouds
  const sky = buildPixarSkyAndClouds();
  root.add(sky.group);

  // 2. Road, Zebra Crosswalk & Tiled Sidewalks with Concrete Curbs
  const roadTex = createRoadTexture();
  roadTex.repeat.set(6, 1);
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 8.6),
    new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.88 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0, 2.3);
  road.receiveShadow = true;
  root.add(road);

  // Crisp White Zebra Crosswalk Stripes near Traffic Light!
  const stripeMat = clayMat("#edf1f7", { roughness: 0.85 });
  for (let i = 0; i < 6; i++) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.56), stripeMat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(-5.8, 0.012, -0.8 + i * 1.15);
    root.add(stripe);
  }

  const swTex = createSidewalkTileTexture();
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: swTex, roughness: 0.86 });
  const backSidewalk = createStylizedMesh(new THREE.BoxGeometry(54, 0.18, 5.2), sidewalkMat, { outline: 0.004 });
  backSidewalk.position.set(0, 0.09, -4.4);
  const frontSidewalk = createStylizedMesh(new THREE.BoxGeometry(54, 0.18, 4.0), sidewalkMat, { outline: 0.004 });
  frontSidewalk.position.set(0, 0.09, 8.4);
  root.add(backSidewalk, frontSidewalk);

  // Shared Architectural Glass Material (True See-Through Storefront Glass!)
  const storefrontGlassMat = new THREE.MeshPhysicalMaterial({
    color: "#d8eeff",
    roughness: 0.12,
    metalness: 0.05,
    transparent: true,
    opacity: 0.24,
    reflectivity: 0.8,
  });
  const mullionMat = clayMat("#2c3240", { roughness: 0.45, metalness: 0.4 });
  const chromeMat = clayMat("#e2e8f0", { roughness: 0.25, metalness: 0.82 });

  const brickRed = createBrickTexture("#b86655", "#e2d9ce");
  const brickWarm = createBrickTexture("#c98b5b", "#e6dfd5");
  const brickSlate = createBrickTexture("#556682", "#cad2de");

  // =========================================================================
  // 1. CORNER CAFÉ ("BEAN & BREW" — SEE-THROUGH GLASS + REAL LIT INTERIOR!)
  // =========================================================================
  const cafe = new THREE.Group();
  cafe.position.set(-10.2, 0.18, -8.4);

  // Hollow shell (left, right, back, upper facade, roof) so we see RIGHT INSIDE the café!
  const cafeBrickMat = new THREE.MeshStandardMaterial({ map: brickWarm, roughness: 0.82 });
  const cBack = new THREE.Mesh(new THREE.BoxGeometry(6.0, 5.6, 0.28), clayMat("#f2e4d0"));
  cBack.position.set(0, 2.8, -1.85);
  const cLeft = createStylizedMesh(new THREE.BoxGeometry(0.42, 5.6, 4.4), cafeBrickMat, { outline: 0.006 });
  cLeft.position.set(-2.85, 2.8, 0.2);
  const cRight = createStylizedMesh(new THREE.BoxGeometry(0.42, 5.6, 4.4), cafeBrickMat, { outline: 0.006 });
  cRight.position.set(2.85, 2.8, 0.2);
  const cUpper = createStylizedMesh(new THREE.BoxGeometry(6.1, 2.6, 4.4), cafeBrickMat, { outline: 0.007 });
  cUpper.position.set(0, 4.35, 0.2);
  const cRoof = createStylizedMesh(new THREE.BoxGeometry(6.4, 0.34, 4.7), clayMat("#4a3832"), { outline: 0.006 });
  cRoof.position.set(0, 5.75, 0.2);
  const cFloor = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.08, 4.1), clayMat("#8c6244"));
  cFloor.position.set(0, 0.04, 0.15);

  // Lit Interior Café Counter, Chrome Espresso Machine, Pendant Lamps & Menu Board!
  const cIntCounter = createStylizedMesh(new THREE.BoxGeometry(3.8, 1.02, 0.72), clayMat("#784d32"), { outline: 0.004 });
  cIntCounter.position.set(0.2, 0.52, -0.35);
  const cEspresso = createStylizedMesh(new THREE.BoxGeometry(0.62, 0.48, 0.44), chromeMat, { outline: 0.003 });
  cEspresso.position.set(-0.65, 1.26, -0.35);
  const cPastry = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.46), storefrontGlassMat);
  cPastry.position.set(0.85, 1.24, -0.35);
  const cMenu = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 1.05),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("ESPRESSO $4", "LATTE • PASTRIES", { bg: "#1f2937", fg: "#fde68a", accent: "#f8fafc" }),
    })
  );
  cMenu.position.set(0.2, 2.15, -1.68);
  const cIntLight = new THREE.PointLight("#ffca7a", 1.8, 6.5, 1.6);
  cIntLight.position.set(0, 2.55, 0.2);
  for (const px of [-1.2, 0.1, 1.4]) {
    const pend = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 12, 10),
      new THREE.MeshStandardMaterial({ color: "#fff3c4", emissive: "#ffbe55", emissiveIntensity: 1.9 })
    );
    pend.position.set(px, 2.62, 0.25);
    cafe.add(pend);
  }

  // Real Transparent Storefront Glass + Framed Mullions!
  const cGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.85), storefrontGlassMat);
  cGlass.position.set(0, 1.52, 2.38);
  for (const mx of [-2.58, -0.85, 0.85, 2.58]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.95, 0.12), mullionMat);
    m.position.set(mx, 1.52, 2.38);
    cafe.add(m);
  }
  const cBaseKick = createStylizedMesh(new THREE.BoxGeometry(5.4, 0.34, 0.16), clayMat("#4a3832"), { outline: 0.004 });
  cBaseKick.position.set(0, 0.17, 2.38);

  // Striped Red-and-Cream Awning
  const awningGroup = new THREE.Group();
  awningGroup.position.set(0, 3.16, 2.85);
  awningGroup.rotation.x = 0.28;
  for (let i = 0; i < 9; i++) {
    const seg = createStylizedMesh(
      new THREE.BoxGeometry(0.62, 0.18, 1.35),
      clayMat(i % 2 === 0 ? "#c9423a" : "#f7f3eb"),
      { outline: 0.003 }
    );
    seg.position.x = -2.48 + i * 0.62;
    awningGroup.add(seg);
  }

  // Handwritten "CASH ONLY" sign taped onto the glass!
  const cashOnlySign = createStylizedMesh(
    new THREE.BoxGeometry(1.55, 0.82, 0.04),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("CASH ONLY", "NO CARDS / NO WIFI", {
        bg: "#fffdf5",
        fg: "#dc2626",
        accent: "#1e293b",
        border: "#dc2626",
      }),
      roughness: 0.72,
    }),
    { outline: 0.003 }
  );
  cashOnlySign.position.set(-1.35, 1.92, 2.46);
  cashOnlySign.rotation.z = -0.04;

  // Sidewalk Pickup Counter (seated cleanly between mullions x=0.85..2.58, zero glass clipping!) + Glowing Red "DECLINED" Card Terminal
  const extCounter = createStylizedMesh(new THREE.BoxGeometry(1.18, 1.02, 0.44), clayMat("#7d5034"), { outline: 0.004 });
  extCounter.position.set(1.70, 0.51, 2.64);
  const posScreenMat = new THREE.MeshStandardMaterial({
    map: createSignTexture("DECLINED", "NO NETWORK", { bg: "#991b1b", fg: "#ffffff", accent: "#fecaca" }),
    emissive: "#ef4444",
    emissiveIntensity: 0.75,
  });
  const posScreen = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.08), posScreenMat);
  posScreen.position.set(1.62, 1.20, 2.66);
  posScreen.rotation.x = -0.22;

  // Animated Debit Card prop that taps the POS terminal on "Debit card? Declined." (t=63.9-65.5s!)
  const debitCard = createStylizedMesh(
    new THREE.BoxGeometry(0.22, 0.14, 0.012),
    clayMat("#1d4ed8", { roughness: 0.32, metalness: 0.2 }),
    { outline: 0.002 }
  );
  const cardChip = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.035, 0.016),
    clayMat("#facc15", { roughness: 0.25, metalness: 0.7 })
  );
  cardChip.position.set(-0.055, 0.01, 0);
  debitCard.add(cardChip);
  debitCard.position.set(1.62, 1.18, 3.05);
  debitCard.rotation.set(-0.35, 0.18, -0.12);
  debitCard.visible = false;

  const cafeBanner = createStylizedMesh(
    new THREE.BoxGeometry(4.4, 0.88, 0.16),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("BEAN & BREW", "COFFEE SHOP", { bg: "#3b2720", fg: "#fde68a", accent: "#f8fafc" }),
    }),
    { outline: 0.005 }
  );
  cafeBanner.position.set(0, 4.35, 2.48);

  cafe.add(
    cBack, cLeft, cRight, cUpper, cRoof, cFloor,
    cIntCounter, cEspresso, cPastry, cMenu, cIntLight,
    cGlass, cBaseKick, awningGroup, cashOnlySign, extCounter, posScreen, debitCard, cafeBanner
  );
  root.add(cafe);

  // =========================================================================
  // 2. REALISTIC CITY BANK: CENTER DOUBLE GLASS DOORS + LOBBY + SIDE ATM ALCOVE!
  // =========================================================================
  const bank = new THREE.Group();
  bank.position.set(-1.8, 0.18, -8.5);
  const stoneMat = clayMat("#dfe2e8", { roughness: 0.78 });
  const stoneTrimMat = clayMat("#c2c8d4", { roughness: 0.74 });

  // Bank upper floor & side walls (hollow center lobby behind glass doors!)
  const bBack = new THREE.Mesh(new THREE.BoxGeometry(8.2, 6.8, 0.30), clayMat("#e9edf2"));
  bBack.position.set(0, 3.4, -2.0);
  const bLeftWall = createStylizedMesh(new THREE.BoxGeometry(2.6, 6.8, 4.8), stoneMat, { outline: 0.006 });
  bLeftWall.position.set(-2.95, 3.4, 0.2);
  const bRightWall = createStylizedMesh(new THREE.BoxGeometry(2.6, 6.8, 4.8), stoneMat, { outline: 0.006 });
  bRightWall.position.set(2.95, 3.4, 0.2);
  const bUpper = createStylizedMesh(new THREE.BoxGeometry(8.5, 3.4, 4.8), stoneMat, { outline: 0.007 });
  bUpper.position.set(0, 5.1, 0.2);
  const bCornice = createStylizedMesh(new THREE.BoxGeometry(9.0, 0.58, 5.2), stoneTrimMat, { outline: 0.007 });
  bCornice.position.set(0, 7.05, 0.2);
  const bLobbyFloor = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.10, 4.5), clayMat("#cdd4df"));
  bLobbyFloor.position.set(0, 0.05, 0.2);

  // Visible Lit Bank Interior Lobby behind the Double Glass Doors!
  const tellerCounter = createStylizedMesh(new THREE.BoxGeometry(3.1, 1.12, 0.65), clayMat("#6b5344"), { outline: 0.004 });
  tellerCounter.position.set(0, 0.56, -0.75);
  const tellerMarble = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 0.76), porcelainMat("#f4f6fa"));
  tellerMarble.position.set(0, 1.15, -0.75);
  const lobbyLight = new THREE.PointLight("#fff0d4", 1.7, 6.0, 1.6);
  lobbyLight.position.set(0, 2.85, 0.4);
  const lobbySign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.52),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("TELLERS", "PASSBOOK ONLY", { bg: "#1e293b", fg: "#f8fafc", accent: "#93c5fd" }),
    })
  );
  lobbySign.position.set(0, 2.25, -1.82);

  // REAL CENTER DOUBLE GLASS ENTRANCE DOORS (with Chrome Handles & Stone Steps!)
  const doorStep = createStylizedMesh(new THREE.BoxGeometry(3.2, 0.16, 0.72), stoneTrimMat, { outline: 0.004 });
  doorStep.position.set(0, 0.08, 2.82);
  for (const ds of [-1, 1]) {
    const doorPane = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 2.75), storefrontGlassMat);
    doorPane.position.set(ds * 0.64, 1.55, 2.58);
    // Dark metal door perimeter frame + chrome push-bar handle!
    const topF = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.09, 0.10), mullionMat);
    topF.position.set(ds * 0.64, 2.92, 2.58);
    const botF = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.16, 0.10), mullionMat);
    botF.position.set(ds * 0.64, 0.22, 2.58);
    const sideF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.78, 0.10), mullionMat);
    sideF.position.set(ds * 1.24, 1.55, 2.58);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.52, 8), chromeMat);
    handle.position.set(ds * 0.14, 1.32, 2.66);
    bank.add(doorPane, topF, botF, sideF, handle);
  }
  const centerMullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.82, 0.10), mullionMat);
  centerMullion.position.set(0, 1.55, 2.58);

  // Fluted Classical Stone Columns flanking the main doors!
  for (const cx of [-3.65, -1.68, 1.68, 3.65]) {
    const col = createStylizedMesh(new THREE.CylinderGeometry(0.24, 0.27, 5.1, 16), porcelainMat("#eef0f5"), { outline: 0.005 });
    col.position.set(cx, 2.75, 2.72);
    const cap = createStylizedMesh(new THREE.BoxGeometry(0.66, 0.22, 0.66), stoneTrimMat, { outline: 0.004 });
    cap.position.set(cx, 5.32, 2.72);
    bank.add(col, cap);
  }

  // DEDICATED SIDE ATM ALCOVE built cleanly into the RIGHT WING (separate from Bank Doors!)
  const atmAlcove = new THREE.Group();
  atmAlcove.position.set(2.72, 0.16, 2.66);
  const atmCanopy = createStylizedMesh(
    new THREE.BoxGeometry(1.48, 0.42, 0.58),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("ATM", "24 HOURS", { bg: "#1d4ed8", fg: "#ffffff", accent: "#93c5fd" }),
      emissive: "#2563eb",
      emissiveIntensity: 0.45,
    }),
    { outline: 0.004 }
  );
  atmCanopy.position.set(0, 2.28, 0.12);
  const atmFrame = createStylizedMesh(new THREE.BoxGeometry(1.18, 1.88, 0.28), clayMat("#2c3852"), { outline: 0.005 });
  atmFrame.position.set(0, 1.12, 0.04);
  const atmOnlineTex = createSignTexture("CITY BANK ATM", "CONNECTING...", { bg: "#064e3b", fg: "#34d399", accent: "#d1fae5" });
  const atmOfflineTex = createSignTexture("ATM OFFLINE", "NO NETWORK", { bg: "#1e1b4b", fg: "#f87171", accent: "#e2e8f0" });
  const atmScreenMat = new THREE.MeshStandardMaterial({
    map: atmOnlineTex,
    emissive: "#10b981",
    emissiveIntensity: 0.55,
  });
  const atmScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.54), atmScreenMat);
  atmScreen.position.set(0, 1.44, 0.20);
  // Metallic keypad shelf & cash dispenser slot
  const atmKeypad = createStylizedMesh(new THREE.BoxGeometry(0.82, 0.14, 0.24), chromeMat, { outline: 0.003 });
  atmKeypad.position.set(0, 0.96, 0.22);
  const atmSlot = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.06), clayMat("#111827"));
  atmSlot.position.set(0, 0.68, 0.20);
  atmAlcove.add(atmCanopy, atmFrame, atmScreen, atmKeypad, atmSlot);

  // Left Wing Framed Bank Window + Mounted Live News TV Display (turns to static at t=85.4s!)
  const leftWinFrame = createStylizedMesh(new THREE.BoxGeometry(1.38, 1.82, 0.14), mullionMat, { outline: 0.004 });
  leftWinFrame.position.set(-2.72, 1.55, 2.62);
  const leftWinPane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.22, 1.66),
    new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.35 })
  );
  leftWinPane.position.set(-2.72, 1.55, 2.68);
  const newsLiveTex = createSignTexture("LIVE NEWS", "GLOBAL OUTAGE", { bg: "#991b1b", fg: "#ffffff", accent: "#fde047" });
  const newsStaticTex = createSignTexture("NO SIGNAL", "▓▒░ STATIC ░▒▓", { bg: "#334155", fg: "#e2e8f0", accent: "#94a3b8" });
  const newsScreenMat = new THREE.MeshStandardMaterial({
    map: newsLiveTex,
    emissive: "#ef4444",
    emissiveIntensity: 0.55,
  });
  const newsTvBox = createStylizedMesh(new THREE.BoxGeometry(1.12, 0.72, 0.10), clayMat("#111827"), { outline: 0.003 });
  newsTvBox.position.set(-2.72, 1.72, 2.74);
  const newsScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.00, 0.58), newsScreenMat);
  newsScreen.position.set(-2.72, 1.72, 2.80);

  const bankSign = createStylizedMesh(
    new THREE.BoxGeometry(5.2, 0.92, 0.18),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("CITY BANK", "EST. 1954", { bg: "#1e293b", fg: "#f8fafc", accent: "#fde68a" }),
    }),
    { outline: 0.005 }
  );
  bankSign.position.set(0, 5.98, 2.68);

  bank.add(
    bBack, bLeftWall, bRightWall, bUpper, bCornice, bLobbyFloor,
    tellerCounter, tellerMarble, lobbyLight, lobbySign,
    doorStep, centerMullion, atmAlcove, leftWinFrame, leftWinPane, newsTvBox, newsScreen, bankSign
  );
  root.add(bank);

  // =========================================================================
  // 3. FRIEND'S BRICK APARTMENT STOOP + ICONIC BLUE STREET MAILBOX
  // =========================================================================
  const stoop = new THREE.Group();
  stoop.position.set(5.4, 0.18, -8.3);
  const stoopBldg = createStylizedMesh(
    new THREE.BoxGeometry(5.0, 6.0, 4.6),
    new THREE.MeshStandardMaterial({ map: brickRed, roughness: 0.84 }),
    { outline: 0.008 }
  );
  stoopBldg.position.y = 3.0;
  const stoopCornice = createStylizedMesh(new THREE.BoxGeometry(5.3, 0.34, 4.9), clayMat("#6b463d"), { outline: 0.006 });
  stoopCornice.position.y = 6.12;

  // Recessed Paneled Front Door + Brass Handle + Transom Window + Iron Railings
  const doorFrame = createStylizedMesh(new THREE.BoxGeometry(1.42, 2.55, 0.18), clayMat("#f1ede6"), { outline: 0.004 });
  doorFrame.position.set(0, 1.75, 2.30);
  const frontDoor = createStylizedMesh(new THREE.BoxGeometry(1.16, 2.28, 0.14), clayMat("#5e3c28"), { outline: 0.004 });
  frontDoor.position.set(0, 1.65, 2.34);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), clayMat("#eab308", { metalness: 0.8, roughness: 0.25 }));
  knob.position.set(0.42, 1.48, 2.44);
  for (let i = 0; i < 3; i++) {
    const step = createStylizedMesh(
      new THREE.BoxGeometry(1.95, 0.18, 0.44 + (2 - i) * 0.34),
      clayMat("#adb4c2"),
      { outline: 0.004 }
    );
    step.position.set(0, 0.09 + i * 0.18, 2.54 + (2 - i) * 0.16);
    stoop.add(step);
  }
  // Wrought-iron handrails flanking the steps
  for (const rs of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.35, 8), mullionMat);
    rail.position.set(rs * 0.94, 0.82, 2.86);
    rail.rotation.x = 0.42;
    stoop.add(rail);
  }
  // Framed Upper Apartment Windows with Stone Sills & Warm Curtains
  for (const wx of [-1.25, 1.25]) {
    const wf = createStylizedMesh(new THREE.BoxGeometry(1.22, 1.52, 0.14), clayMat("#f1ede6"), { outline: 0.004 });
    wf.position.set(wx, 4.35, 2.32);
    const wp = new THREE.Mesh(
      new THREE.PlaneGeometry(1.02, 1.32),
      new THREE.MeshStandardMaterial({ color: "#ffe9b8", emissive: "#ffbe55", emissiveIntensity: 0.28 })
    );
    wp.position.set(wx, 4.35, 2.40);
    const sill = createStylizedMesh(new THREE.BoxGeometry(1.36, 0.12, 0.26), stoneTrimMat, { outline: 0.003 });
    sill.position.set(wx, 3.56, 2.38);
    stoop.add(wf, wp, sill);
  }
  stoop.add(stoopBldg, stoopCornice, doorFrame, frontDoor, knob);
  root.add(stoop);

  // Iconic Rounded Blue Street Mailbox on the Sidewalk Curb (positioned cleanly clear of the ATM queue!)
  const mailbox = new THREE.Group();
  mailbox.position.set(3.75, 0.18, -2.35);
  const mbBase = createStylizedMesh(new THREE.BoxGeometry(0.62, 0.85, 0.58), clayMat("#2558b8"), { outline: 0.005 });
  mbBase.position.y = 0.68;
  const mbTop = createStylizedMesh(new THREE.CylinderGeometry(0.29, 0.29, 0.62, 16), clayMat("#2558b8"), { outline: 0.005 });
  mbTop.rotation.z = Math.PI / 2;
  mbTop.position.y = 1.12;
  const mbLegs = createStylizedMesh(new THREE.BoxGeometry(0.56, 0.26, 0.52), clayMat("#1d3e82"), { outline: 0.004 });
  mbLegs.position.y = 0.13;
  const mbSlot = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.08, 0.06), clayMat("#12244a"));
  mbSlot.position.set(0, 1.05, 0.30);
  const mbSign = new THREE.Mesh(
    new THREE.PlaneGeometry(0.48, 0.24),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("US MAIL", "4-DAY REPLY", { bg: "#1d4ed8", fg: "#ffffff", accent: "#fde047" }),
    })
  );
  mbSign.position.set(0, 0.72, 0.30);
  mailbox.add(mbBase, mbTop, mbLegs, mbSlot, mbSign);
  root.add(mailbox);

  // =========================================================================
  // 4. RETRO "VIDEO & DVD RENTAL" STORE (SEE-THROUGH GLASS + REAL LIT DVD SHELVES!)
  // =========================================================================
  const dvdShop = new THREE.Group();
  dvdShop.position.set(11.8, 0.18, -8.4);
  const dvdBrickMat = new THREE.MeshStandardMaterial({ map: brickSlate, roughness: 0.82 });

  // Hollow shell so viewers see RIGHT THROUGH the glass into the stocked DVD shop!
  const dBack = new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.6, 0.28), clayMat("#1e293b"));
  dBack.position.set(0, 2.8, -2.0);
  const dLeft = createStylizedMesh(new THREE.BoxGeometry(0.42, 5.6, 4.6), dvdBrickMat, { outline: 0.006 });
  dLeft.position.set(-3.05, 2.8, 0.2);
  const dRight = createStylizedMesh(new THREE.BoxGeometry(0.42, 5.6, 4.6), dvdBrickMat, { outline: 0.006 });
  dRight.position.set(3.05, 2.8, 0.2);
  const dUpper = createStylizedMesh(new THREE.BoxGeometry(6.5, 2.4, 4.6), dvdBrickMat, { outline: 0.007 });
  dUpper.position.set(0, 4.45, 0.2);
  const dRoof = createStylizedMesh(new THREE.BoxGeometry(6.8, 0.34, 4.9), clayMat("#1e293b"), { outline: 0.006 });
  dRoof.position.set(0, 5.75, 0.2);
  const dFloor = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.08, 4.3), clayMat("#2e3750"));
  dFloor.position.set(0, 0.04, 0.15);

  // REAL LIT DVD STORE INTERIOR: 3 Shelves packed with Colorful Miniature DVD Cases + Neon Banner!
  const dvdIntLight = new THREE.PointLight("#93c5fd", 2.0, 7.0, 1.5);
  dvdIntLight.position.set(0, 2.75, 0.6);
  const newRelBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 0.62),
    new THREE.MeshStandardMaterial({
      map: createSignTexture("NEW RELEASES", "ACTION • COMEDY • SCI-FI", { bg: "#1e1b4b", fg: "#facc15", accent: "#38bdf8" }),
      emissive: "#eab308",
      emissiveIntensity: 0.5,
    })
  );
  newRelBanner.position.set(0, 2.55, -1.82);

  const dvdColors = ["#ef4444", "#3b82f6", "#f59e0b", "#10b981", "#a855f7", "#ec4899", "#f8fafc"];
  for (let row = 0; row < 2; row++) {
    const rack = new THREE.Group();
    rack.position.set(row === 0 ? -1.25 : 1.15, 0, -0.35);
    const shelfFrame = createStylizedMesh(new THREE.BoxGeometry(2.05, 1.85, 0.42), clayMat("#334155"), { outline: 0.003 });
    shelfFrame.position.y = 0.92;
    rack.add(shelfFrame);

    // 3 tiers of colorful DVD movie cases standing right on the shelves!
    for (let tier = 0; tier < 3; tier++) {
      for (let c = 0; c < 7; c++) {
        const dvdCase = new THREE.Mesh(
          new THREE.BoxGeometry(0.20, 0.34, 0.08),
          new THREE.MeshStandardMaterial({ color: dvdColors[(row * 5 + tier * 3 + c) % dvdColors.length], roughness: 0.4 })
        );
        dvdCase.position.set(-0.78 + c * 0.26, 0.42 + tier * 0.52, 0.24);
        rack.add(dvdCase);
      }
    }
    dvdShop.add(rack);
  }

  // Real Transparent Storefront Glass + Framed Mullions + Double Door!
  const dGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.95), storefrontGlassMat);
  dGlass.position.set(0, 1.62, 2.48);
  for (const mx of [-2.8, -0.95, 0.95, 2.8]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.05, 0.12), mullionMat);
    m.position.set(mx, 1.62, 2.48);
    dvdShop.add(m);
  }
  const dKick = createStylizedMesh(new THREE.BoxGeometry(5.8, 0.28, 0.16), clayMat("#1e293b"), { outline: 0.004 });
  dKick.position.set(0, 0.14, 2.48);

  const dvdSignMat = new THREE.MeshStandardMaterial({
    map: createSignTexture("VIDEO & DVD", "RENTAL • OPEN", {
      bg: "#1e1b4b",
      fg: "#facc15",
      accent: "#38bdf8",
      border: "#facc15",
    }),
    emissive: "#eab308",
    emissiveIntensity: 0.65,
    roughness: 0.35,
  });
  const dvdMarquee = createStylizedMesh(new THREE.BoxGeometry(5.2, 1.18, 0.24), dvdSignMat, { outline: 0.006 });
  dvdMarquee.position.set(0, 4.35, 2.58);

  dvdShop.add(dBack, dLeft, dRight, dUpper, dRoof, dFloor, dvdIntLight, newRelBanner, dGlass, dKick, dvdMarquee);
  root.add(dvdShop);

  // =========================================================================
  // 5. BACKGROUND CITY SKYLINE (Gives Real Urban Depth Behind Storefronts!)
  // =========================================================================
  const bgSkyline = new THREE.Group();
  const bgSpecs: Array<[number, number, number, number, string]> = [
    [-22, 12, 6.5, -20, "#687a99"],
    [-14, 16, 5.8, -24, "#5c6d8c"],
    [-6, 13, 6.2, -22, "#7385a3"],
    [2, 18, 6.0, -25, "#5a6b8a"],
    [10, 14, 6.4, -22, "#6c7e9e"],
    [19, 17, 6.2, -24, "#5d6e8d"],
  ];
  for (const [bx, bh, bw, bz, col] of bgSpecs) {
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(bw, bh, 5.0),
      clayMat(col, { roughness: 0.9 })
    );
    tower.position.set(bx, bh / 2, bz);
    bgSkyline.add(tower);
  }
  root.add(bgSkyline);

  // =========================================================================
  // 6. TRAFFIC LIGHT, UPGRADED PIXAR CARS, STREETLAMPS, ORGANIC TREES & HYDRANT
  // =========================================================================
  const traffic = new THREE.Group();
  traffic.position.set(-6.4, 0.18, -2.15);
  const tPole = createStylizedMesh(new THREE.CylinderGeometry(0.08, 0.10, 4.9, 12), clayMat("#2c313f"), { outline: 0.005 });
  tPole.position.y = 2.45;
  const tArm = createStylizedMesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 10), clayMat("#2c313f"), { outline: 0.004 });
  tArm.rotation.x = Math.PI / 2;
  tArm.position.set(0, 4.65, 1.35);
  const tBox = createStylizedMesh(new THREE.BoxGeometry(0.42, 1.05, 0.36), clayMat("#1e222e"), { outline: 0.005 });
  tBox.position.set(0, 4.25, 2.45);
  const redTrafficMat = new THREE.MeshStandardMaterial({
    color: "#ff3344",
    emissive: "#ff1122",
    emissiveIntensity: 2.2,
  });
  const redBulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), redTrafficMat);
  redBulb.position.set(0, 4.54, 2.62);
  const redBulbSide = redBulb.clone();
  redBulbSide.position.set(0.20, 4.54, 2.45);
  traffic.add(tPole, tArm, tBox, redBulb, redBulbSide);
  root.add(traffic);

  // Upgraded Detailed Pixar Cartoon Cars (headlights, taillights, blinking hazards, bumpers, hubcaps!)
  const hazardMats: THREE.MeshStandardMaterial[] = [];
  const trafficCars: THREE.Group[] = [];
  const makeDetailedCar = (x: number, z: number, color: string, rotY = 0) => {
    const car = new THREE.Group();
    car.position.set(x, 0, z);
    car.rotation.y = rotY;
    const bodyMat = porcelainMat(color, { roughness: 0.42 });
    const lower = createStylizedMesh(new THREE.BoxGeometry(2.85, 0.70, 1.46), bodyMat, { outline: 0.006 });
    lower.position.y = 0.56;
    const cabin = createStylizedMesh(new THREE.BoxGeometry(1.52, 0.62, 1.28), bodyMat, { outline: 0.005 });
    cabin.position.set(-0.12, 1.16, 0);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.44, 1.14), clayMat("#7db8de", { roughness: 0.18 }));
    glass.position.set(-0.12, 1.18, 0);
    const bumperF = createStylizedMesh(new THREE.BoxGeometry(0.16, 0.22, 1.50), clayMat("#374151"), { outline: 0.003 });
    bumperF.position.set(1.44, 0.34, 0);
    const bumperB = bumperF.clone();
    bumperB.position.x = -1.44;
    car.add(lower, cabin, glass, bumperF, bumperB);

    // Glowing headlights (+X front), red taillights (-X rear), and amber blinking hazard lights!
    const headMat = new THREE.MeshStandardMaterial({ color: "#fff8d6", emissive: "#ffe49e", emissiveIntensity: 1.5 });
    const tailMat = new THREE.MeshStandardMaterial({ color: "#ff4455", emissive: "#ff2233", emissiveIntensity: 1.4 });
    const hazMat = new THREE.MeshStandardMaterial({ color: "#f59e0b", emissive: "#f59e0b", emissiveIntensity: 1.6 });
    hazardMats.push(hazMat);
    for (const lz of [-0.48, 0.48]) {
      const hl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), headMat);
      hl.position.set(1.42, 0.62, lz);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.24), tailMat);
      tl.position.set(-1.42, 0.62, lz);
      const hzF = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), hazMat);
      hzF.position.set(1.43, 0.48, lz * 1.22);
      const hzB = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), hazMat);
      hzB.position.set(-1.43, 0.48, lz * 1.22);
      car.add(hl, tl, hzF, hzB);
    }

    // Wheels with silver hubcaps
    for (const wx of [-0.88, 0.88]) {
      for (const wz of [-0.74, 0.74]) {
        const w = createStylizedMesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 16), clayMat("#232733"), { outline: 0.004 });
        w.rotation.x = Math.PI / 2;
        w.position.set(wx, 0.32, wz);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.24, 12), chromeMat);
        hub.rotation.x = Math.PI / 2;
        hub.position.set(wx, 0.32, wz);
        car.add(w, hub);
      }
    }
    trafficCars.push(car);
    return car;
  };
  root.add(makeDetailedCar(-9.4, 1.1, "#e05a47", 0.03));
  root.add(makeDetailedCar(-13.2, 1.15, "#3b82f6", 0.01));
  root.add(makeDetailedCar(4.6, 3.6, "#eab308", Math.PI - 0.03));

  // Distant Commercial Airplane + Fading Contrail overhead (for "Overhead, flights halt.")
  const skyPlane = new THREE.Group();
  skyPlane.position.set(-3.5, 13.8, -16.5);
  skyPlane.rotation.y = 0.22;
  const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 2.2, 8, 12), porcelainMat("#f8fafc"));
  fuselage.rotation.z = Math.PI / 2;
  const wings = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 3.4), porcelainMat("#e2e8f0"));
  wings.position.set(0.1, -0.02, 0);
  const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.65, 0.08), clayMat("#2563eb"));
  tailFin.position.set(-1.12, 0.34, 0);
  const contrail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.24, 7.5, 8),
    new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.38 })
  );
  contrail.rotation.z = Math.PI / 2;
  contrail.position.set(-5.2, 0, 0);
  skyPlane.add(fuselage, wings, tailFin, contrail);
  root.add(skyPlane);

  // Parked Delivery Bicycle cleanly BESIDE the stranded delivery rider (rider is at x=-5.3, z=-2.55 -> bike at x=-4.48, z=-2.22, zero clipping!)
  const deliveryBike = new THREE.Group();
  deliveryBike.position.set(-4.48, 0.18, -2.22);
  deliveryBike.rotation.set(0, 0.22, 0.10); // gentle kickstand lean!
  const bikeFrameMat = clayMat("#1e293b", { roughness: 0.45, metalness: 0.35 });
  const tireMat = clayMat("#18181b", { roughness: 0.85 });
  const rimMat = clayMat("#cbd5e1", { roughness: 0.3, metalness: 0.7 });
  for (const wx of [-0.52, 0.52]) {
    const tire = createStylizedMesh(new THREE.TorusGeometry(0.30, 0.042, 10, 22), tireMat, { outline: 0.003 });
    tire.position.set(wx, 0.32, 0);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.018, 8, 18), rimMat);
    rim.position.set(wx, 0.32, 0);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 10), rimMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.set(wx, 0.32, 0);
    deliveryBike.add(tire, rim, hub);
  }
  // Diamond frame tubes + fork + handlebars + seat + kickstand
  const addTube = (p1: [number, number, number], p2: [number, number, number], r = 0.022, mat = bikeFrameMat) => {
    const v1 = new THREE.Vector3(...p1);
    const v2 = new THREE.Vector3(...p2);
    const len = v1.distanceTo(v2);
    const mesh = createStylizedMesh(new THREE.CylinderGeometry(r, r, len, 8), mat, { outline: 0.002 });
    mesh.position.copy(v1).add(v2).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
    deliveryBike.add(mesh);
  };
  addTube([-0.52, 0.32, 0], [-0.05, 0.34, 0]); // chainstay
  addTube([-0.52, 0.32, 0], [-0.14, 0.74, 0]); // seatstay
  addTube([-0.05, 0.34, 0], [-0.18, 0.84, 0]); // seat tube
  addTube([-0.05, 0.34, 0], [0.34, 0.76, 0]);  // down tube
  addTube([-0.14, 0.74, 0], [0.34, 0.76, 0]);  // top tube
  addTube([0.52, 0.32, 0], [0.30, 0.94, 0]);   // front fork + stem
  addTube([0.30, 0.94, -0.24], [0.30, 0.94, 0.24], 0.020, rimMat); // handlebars
  addTube([-0.08, 0.32, -0.02], [-0.18, 0.02, -0.22], 0.014, rimMat); // kickstand
  const bikeSeat = createStylizedMesh(new THREE.BoxGeometry(0.22, 0.06, 0.12), clayMat("#334155"), { outline: 0.002 });
  bikeSeat.position.set(-0.20, 0.86, 0);
  // Rear orange insulated delivery box mounted over back wheel!
  const rearRack = createStylizedMesh(new THREE.BoxGeometry(0.42, 0.04, 0.26), bikeFrameMat, { outline: 0.002 });
  rearRack.position.set(-0.54, 0.68, 0);
  const rearBox = createStylizedMesh(new THREE.BoxGeometry(0.38, 0.34, 0.32), clayMat("#ea580c", { roughness: 0.58 }), { outline: 0.004 });
  rearBox.position.set(-0.54, 0.87, 0);
  deliveryBike.add(bikeSeat, rearRack, rearBox);
  root.add(deliveryBike);

  // Streetlamps (positioned cleanly between buildings so ZERO signs are blocked!)
  const streetLights: THREE.PointLight[] = [];
  const lampBulbMats: THREE.MeshStandardMaterial[] = [];
  for (const lx of [-13.6, 2.2, 8.3]) {
    const lp = new THREE.Group();
    lp.position.set(lx, 0.18, -2.25);
    const pole = createStylizedMesh(new THREE.CylinderGeometry(0.06, 0.08, 4.3, 10), clayMat("#2b3140"), { outline: 0.004 });
    pole.position.y = 2.15;
    const bMat = new THREE.MeshStandardMaterial({ color: "#fff3c4", emissive: "#ffbe55", emissiveIntensity: 0.4 });
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), bMat);
    globe.position.y = 4.42;
    const pt = new THREE.PointLight("#ffbe66", 0.0, 11, 1.7);
    pt.position.y = 4.25;
    lp.add(pole, globe, pt);
    root.add(lp);
    streetLights.push(pt);
    lampBulbMats.push(bMat);
  }

  // Organic Multi-Canopy Pixar Street Trees (with branches & planters!)
  for (const [tx, tz, sc] of [[-14.6, -3.2, 1.15], [8.1, -3.3, 1.05], [16.2, -3.2, 1.12]]) {
    const tr = buildStylizedTree({ scale: sc, planter: true });
    tr.position.set(tx, 0.18, tz);
    root.add(tr);
  }

  // Cute Red Fire Hydrant on curb beside Café
  const hydrant = new THREE.Group();
  hydrant.position.set(-7.4, 0.18, -2.15);
  const hBody = createStylizedMesh(new THREE.CylinderGeometry(0.12, 0.15, 0.56, 12), clayMat("#dc2626"), { outline: 0.004 });
  hBody.position.y = 0.28;
  const hCap = createStylizedMesh(new THREE.SphereGeometry(0.13, 12, 10), clayMat("#dc2626"), { outline: 0.004 });
  hCap.position.y = 0.58;
  hydrant.add(hBody, hCap);
  root.add(hydrant);

  // =========================================================================
  // 7. LIVING DOWNTOWN CROWD (Frozen Phone-Starers, Delivery Rider, Café Barista,
  //    5-Person Bank/ATM Queue & Animated Pedestrians — ZERO Ghost Town!)
  // =========================================================================
  const crowdGroup = new THREE.Group();
  const darkPhoneGeo = new THREE.BoxGeometry(0.09, 0.17, 0.016);
  const darkPhoneMat = new THREE.MeshStandardMaterial({ color: "#141824", roughness: 0.2, metalness: 0.6 });
  const deadScreenGeo = new THREE.PlaneGeometry(0.078, 0.15);
  const deadScreenMat = new THREE.MeshStandardMaterial({ color: "#1e293b", emissive: "#475569", emissiveIntensity: 0.25 });

  const makeHeldPhone = () => {
    const g = new THREE.Group();
    const b = new THREE.Mesh(darkPhoneGeo, darkPhoneMat);
    const s = new THREE.Mesh(deadScreenGeo, deadScreenMat);
    s.position.z = 0.009;
    g.add(b, s);
    return g;
  };

  interface AnimatedNpc {
    rig: WhatIfCharacterRig;
    role: "phone_stare" | "queue" | "barista" | "walker";
    baseX: number;
    baseZ: number;
    baseRotY: number;
    phase: number;
    walkRange?: number;
    walkSpeed?: number;
  }
  const npcs: AnimatedNpc[] = [];

  // A. Frozen Sidewalk Citizens staring at dead phones + Stranded Delivery Rider!
  const streetFolks: Array<{
    x: number;
    z: number;
    rotY: number;
    skin: string;
    color: string;
    pants: string;
    style: "hoodie" | "student" | "teacher";
    hair: "none" | "bun" | "teacher_sides";
    hairCol?: string;
    glasses?: boolean;
    deliveryPack?: boolean;
  }> = [
    { x: -12.6, z: -3.2, rotY: 0.35, skin: "#f1e3d3", color: "#d95d46", pants: "#374151", style: "hoodie", hair: "bun", hairCol: "#3b2720" },
    { x: -7.2, z: -3.5, rotY: -0.25, skin: "#e8c4a0", color: "#2d8a68", pants: "#2e3545", style: "student", hair: "none", glasses: true },
    // Stranded Delivery Rider on curb near crosswalk with bright orange thermal backpack!
    { x: -5.3, z: -2.55, rotY: 0.55, skin: "#d6a77a", color: "#f59e0b", pants: "#1f2937", style: "hoodie", hair: "none", deliveryPack: true },
    { x: -3.9, z: -3.6, rotY: 0.15, skin: "#f5e6d8", color: "#8b5cf6", pants: "#3b3f52", style: "student", hair: "bun", hairCol: "#1e1b24" },
    { x: 4.5, z: -3.4, rotY: -0.45, skin: "#c9946b", color: "#0d9488", pants: "#334155", style: "teacher", hair: "teacher_sides", hairCol: "#475569", glasses: true },
    { x: 8.8, z: -3.6, rotY: -0.20, skin: "#f0d8c0", color: "#e11d48", pants: "#374151", style: "hoodie", hair: "none" },
  ];

  streetFolks.forEach((f, idx) => {
    const rig = buildWhatIfCharacter({
      skinColor: f.skin,
      outfitStyle: f.style,
      outfitColor: f.color,
      pantsColor: f.pants,
      hairStyle: f.hair,
      hairColor: f.hairCol,
      glasses: f.glasses,
    });
    rig.root.position.set(f.x, 0.18, f.z);
    rig.root.rotation.y = f.rotY;
    // Attach dead smartphone cleanly inside right white mitten palm!
    const ph = makeHeldPhone();
    ph.position.set(0.0, -0.26, 0.08);
    ph.rotation.set(-0.35, 0, 0);
    rig.rightElbow.add(ph);

    if (f.deliveryPack) {
      const pack = createStylizedMesh(
        new THREE.BoxGeometry(0.42, 0.46, 0.30),
        clayMat("#ea580c", { roughness: 0.6 }),
        { outline: 0.005 }
      );
      pack.position.set(0, 0.34, -0.24);
      rig.torso.add(pack);
    }

    crowdGroup.add(rig.root);
    npcs.push({ rig, role: "phone_stare", baseX: f.x, baseZ: f.z, baseRotY: f.rotY, phase: idx * 1.3 });
  });

  // B. Café Barista inside Bean & Brew (visible right behind the pickup counter & glass!)
  const barista = buildWhatIfCharacter({
    skinColor: "#f2d6bc",
    outfitStyle: "teacher",
    outfitColor: "#3f6212",
    pantsColor: "#1f2937",
    hairStyle: "bun",
    hairColor: "#4a2c1d",
  });
  barista.root.position.set(-8.65, 0.22, -6.55);
  barista.root.rotation.y = 0.08;
  crowdGroup.add(barista.root);
  npcs.push({ rig: barista, role: "barista", baseX: -8.65, baseZ: -6.55, baseRotY: 0.08, phase: 0.4 });

  // C. 5-Person Frustrated Queue lined up outside City Bank & ATM Alcove!
  // ATM Alcove is at world x = -1.8 + 2.72 = 0.92, z = -8.5 + 2.66 = -5.84
  // First person stands slightly offset (x=0.45) so ATM screen is 100% readable & zero camera/head clipping!
  // All 5 stay cleanly west of the blue mailbox (x=3.75, z=-2.35)!
  const queueSpecs: Array<[number, number, number, string, string, "hoodie" | "student" | "teacher", "none" | "bun" | "teacher_sides"]> = [
    [0.42, -4.72, Math.PI - 0.35, "#f1e0cc", "#c2410c", "teacher", "teacher_sides"],
    [0.95, -4.08, Math.PI + 0.06, "#d9a87c", "#0f766e", "hoodie", "none"],
    [1.35, -3.55, Math.PI + 0.28, "#f4dfd0", "#be185d", "student", "bun"],
    [1.82, -3.22, Math.PI + 0.52, "#e0b892", "#65a30d", "hoodie", "none"],
    [2.32, -3.08, Math.PI + 0.78, "#f0d4b8", "#b45309", "student", "none"],
  ];
  queueSpecs.forEach(([qx, qz, qRot, skin, col, style, hair], idx) => {
    const rig = buildWhatIfCharacter({
      skinColor: skin,
      outfitStyle: style,
      outfitColor: col,
      pantsColor: "#334155",
      hairStyle: hair,
      hairColor: "#292524",
    });
    rig.root.position.set(qx, 0.18, qz);
    rig.root.rotation.y = qRot;
    crowdGroup.add(rig.root);
    npcs.push({ rig, role: "queue", baseX: qx, baseZ: qz, baseRotY: qRot, phase: idx * 1.1 });
  });

  // D. 4 Walking Background Pedestrians along both sidewalks so the city feels genuinely alive!
  const walkers: Array<[number, number, string, string, number, number]> = [
    [-8.0, 7.1, "#f2dcc6", "#65a30d", 10.0, 0.28],
    [7.5, 7.6, "#d4a276", "#9333ea", -10.0, 0.24],
    [-12.5, -2.95, "#e8c4a0", "#0284c7", 5.2, 0.22],
    [12.0, -3.35, "#f1e0cc", "#ea580c", -6.5, 0.20],
  ];
  walkers.forEach(([wx, wz, skin, col, range, spd], idx) => {
    const rig = buildWhatIfCharacter({
      skinColor: skin,
      outfitStyle: idx % 2 === 0 ? "hoodie" : "student",
      outfitColor: col,
      pantsColor: "#1e293b",
      hairStyle: idx % 2 === 0 ? "bun" : "none",
      hairColor: "#27272a",
    });
    rig.root.position.set(wx, 0.18, wz);
    crowdGroup.add(rig.root);
    npcs.push({ rig, role: "walker", baseX: wx, baseZ: wz, baseRotY: range > 0 ? Math.PI / 2 : -Math.PI / 2, phase: idx * 1.7, walkRange: range, walkSpeed: spd });
  });

  root.add(crowdGroup);

  const setMood = (mood: SetBMood) => {
    const isEvening = mood === "evening_neon";
    sky.setSkyPreset(isEvening ? "night" : mood === "chaos_overcast" ? "overcast" : "daylight");
    dvdSignMat.emissiveIntensity = isEvening ? 1.55 : 0.45;
    streetLights.forEach((l) => (l.intensity = isEvening ? 2.6 : 0.0));
    lampBulbMats.forEach((m) => (m.emissiveIntensity = isEvening ? 2.2 : 0.25));
  };

  setMood("sunny_afternoon");

  const update = (t: number) => {
    sky.update(t);
    redTrafficMat.emissiveIntensity = 1.6 + Math.sin(t * 4.5) * 0.45;

    // Blinking amber hazard lights + subtle engine-idle vibration on gridlocked cars!
    const hazOn = Math.sin(t * 7.5) > 0 ? 2.1 : 0.15;
    for (const hm of hazardMats) hm.emissiveIntensity = hazOn;
    trafficCars.forEach((car, i) => {
      car.position.y = Math.sin(t * 22 + i * 2.1) * 0.003;
    });

    // Distant commercial airplane gliding slowly overhead
    skyPlane.position.x = -5.0 + (t - 80) * 0.35;

    // 2-Beat Café POS "DECLINED" flash + animated debit card tap ("Declined. Debit card? Declined.")
    const flash1 = Math.exp(-Math.pow(t - 63.35, 2) * 18);
    const flash2 = Math.exp(-Math.pow(t - 64.75, 2) * 18);
    posScreenMat.emissiveIntensity = 0.65 + (flash1 + flash2) * 1.35;
    if (t >= 63.95 && t <= 65.85) {
      debitCard.visible = true;
      const tapU = Math.exp(-Math.pow(t - 64.70, 2) * 14);
      debitCard.position.set(1.62, 1.24 - tapU * 0.04, 3.06 - tapU * 0.30);
      debitCard.rotation.set(-0.35 + tapU * 0.25, 0.16, -0.10);
    } else {
      debitCard.visible = false;
    }

    // Live Animated ATM Shutdown synced to "until the ATMs go blank too" (t=79.95s)!
    if (t < 79.95) {
      if (atmScreenMat.map !== atmOnlineTex) {
        atmScreenMat.map = atmOnlineTex;
        atmScreenMat.needsUpdate = true;
      }
      atmScreenMat.emissive.set("#10b981");
      atmScreenMat.emissiveIntensity = 0.45 + Math.sin(t * 5.0) * 0.12;
    } else if (t < 80.18) {
      // Brief power-drop black/flicker beat
      atmScreenMat.emissive.set("#000000");
      atmScreenMat.emissiveIntensity = 0.0;
    } else {
      if (atmScreenMat.map !== atmOfflineTex) {
        atmScreenMat.map = atmOfflineTex;
        atmScreenMat.needsUpdate = true;
      }
      atmScreenMat.emissive.set("#6366f1");
      atmScreenMat.emissiveIntensity = 0.62;
    }

    // Live News TV in City Bank window snapping to CRT static snow ("Live news turns to static." t=85.4s)!
    if (t < 85.45) {
      if (newsScreenMat.map !== newsLiveTex) {
        newsScreenMat.map = newsLiveTex;
        newsScreenMat.needsUpdate = true;
      }
      newsScreenMat.emissive.set("#ef4444");
      newsScreenMat.emissiveIntensity = 0.50 + Math.sin(t * 6.0) * 0.10;
    } else {
      if (newsScreenMat.map !== newsStaticTex) {
        newsScreenMat.map = newsStaticTex;
        newsScreenMat.needsUpdate = true;
      }
      newsScreenMat.emissive.set("#cbd5e1");
      newsScreenMat.emissiveIntensity = 0.35 + (Math.sin(t * 47.0) > 0 ? 0.30 : 0.05);
    }

    // Animate every citizen with grounded, natural film acting (zero bouncing!)
    for (const npc of npcs) {
      const { rig, role, phase } = npc;
      if (role === "phone_stare") {
        // Holding dead phone cleanly forward (zero torso clipping!), glancing between phone & street
        rig.rightShoulder.rotation.set(-0.84 + Math.sin(t * 1.8 + phase) * 0.04, 0, -0.05);
        rig.rightElbow.rotation.set(-0.76, 0, 0);
        rig.leftShoulder.rotation.set(-0.14, 0, 0.14);
        rig.leftElbow.rotation.set(-0.26 + Math.sin(t * 2.2 + phase) * 0.08, 0, 0);
        rig.head.rotation.x = 0.20 + Math.sin(t * 1.1 + phase) * 0.07;
        rig.head.rotation.y = Math.sin(t * 0.85 + phase) * 0.24;
        rig.hips.position.y = 0.68 + Math.sin(t * 2.0 + phase) * 0.004;
        rig.face.update({ expression: phase % 2 > 1 ? "shocked" : "worried" });
      } else if (role === "barista") {
        // Shaking head & gesturing toward the CASH ONLY sign!
        rig.head.rotation.y = Math.sin(t * 3.4) * 0.22;
        rig.rightShoulder.rotation.set(-0.78 + Math.sin(t * 2.8) * 0.14, 0, -0.30);
        rig.rightElbow.rotation.set(-0.52, 0, 0);
        rig.leftShoulder.rotation.set(-0.30, 0, 0.24);
        rig.leftElbow.rotation.set(-0.58, 0, 0);
        rig.face.update({ expression: "worried", talk: Math.max(0, Math.sin(t * 8.5) * 0.55) });
      } else if (role === "queue") {
        // Frustrated bank queue: grounded feet, leaning out to check ATM, gesturing & talking to neighbor!
        rig.hips.position.y = 0.68 + Math.sin(t * 1.9 + phase) * 0.004;
        rig.torso.rotation.z = Math.sin(t * 0.9 + phase) * 0.05;
        rig.head.rotation.y = Math.sin(t * 1.25 + phase) * 0.34;
        rig.head.rotation.x = Math.sin(t * 0.8 + phase) * 0.08;
        rig.rightShoulder.rotation.set(-0.48 + Math.sin(t * 2.2 + phase) * 0.22, 0, -0.20);
        rig.rightElbow.rotation.set(-0.70, 0, 0);
        rig.leftShoulder.rotation.set(-0.22, 0, 0.18);
        rig.leftElbow.rotation.set(-0.42, 0, 0);
        rig.face.update({ expression: phase < 1.5 ? "glare" : "worried" });
      } else if (role === "walker") {
        const range = npc.walkRange ?? 8;
        const spd = npc.walkSpeed ?? 0.25;
        const cyc = (t * spd + phase * 0.2) % 2;
        const goingForward = cyc < 1;
        const frac = goingForward ? cyc : 2 - cyc;
        rig.root.position.x = npc.baseX + range * frac;
        rig.root.rotation.y = (range > 0 ? 1 : -1) * (goingForward ? Math.PI / 2 : -Math.PI / 2);
        const w = t * 5.8 + phase;
        rig.leftHip.rotation.x = Math.sin(w) * 0.42;
        rig.rightHip.rotation.x = -Math.sin(w) * 0.42;
        rig.leftShoulder.rotation.x = -Math.sin(w) * 0.32;
        rig.rightShoulder.rotation.x = Math.sin(w) * 0.32;
        rig.hips.position.y = 0.68 + Math.abs(Math.sin(w)) * 0.014;
        rig.face.update({ expression: "worried" });
      }
    }
  };

  return {
    root,
    sky,
    dvdSignMat,
    streetLights,
    lampBulbMats,
    redTrafficMat,
    setMood,
    update,
  };
}
