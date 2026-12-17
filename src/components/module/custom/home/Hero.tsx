'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Beat definition for the 45-second architectural narrative timeline.
 */
interface FilmBeat {
  min: number;
  max: number;
  num: string;
  tag: string;
  title: string;
  desc: string;
}

const DURATION = 45.0;
const INTRO_SCROLL_PX = 520;
const FLOORS = 24;
const FLOOR_H = 1.25;
const TOWER_W = 12.0;
const TOWER_D = 9.6;
const TOTAL_H = FLOORS * FLOOR_H; // 30
const HERO_FLOOR_IDX = 17; // Floor 18 (0-indexed)
const HERO_Y = HERO_FLOOR_IDX * FLOOR_H;

const BEATS: FilmBeat[] = [
  {
    min: 0,
    max: 6,
    num: '01 / 07',
    tag: '00:00 – 00:06',
    title: 'Foundation & Piling',
    desc: 'Deep bored concrete piles beneath a heavy mat foundation anchor the 24-story tower.',
  },
  {
    min: 6,
    max: 12,
    num: '02 / 07',
    tag: '00:06 – 00:12',
    title: 'Core & Vertical Systems',
    desc: 'Reinforced concrete shear core, animated glass elevator, and color-coded MEP risers.',
  },
  {
    min: 12,
    max: 18,
    num: '03 / 07',
    tag: '00:12 – 00:18',
    title: 'Structural Rise & Crown',
    desc: 'Twenty-four slabs with champagne-gold columns and Low-E curtain wall lock into elevation.',
  },
  {
    min: 18,
    max: 24,
    num: '04 / 07',
    tag: '00:18 – 00:24',
    title: 'Approaching Suite 18A',
    desc: 'Upper floors open smoothly in an architectural cutaway as the camera glides to Floor 18.',
  },
  {
    min: 24,
    max: 32,
    num: '05 / 07',
    tag: '00:24 – 00:32',
    title: 'Living Salon & Kitchen',
    desc: 'Soft warm architectural lighting brings the oak lounge and Calacatta marble island to life.',
  },
  {
    min: 32,
    max: 41,
    num: '06 / 07',
    tag: '00:32 – 00:41',
    title: 'Master Suite & Layout',
    desc: 'Calm, unobstructed view across the full floorplate with zero wall clipping.',
  },
  {
    min: 41,
    max: 46,
    num: '07 / 07',
    tag: '00:41 – 00:45',
    title: 'Completed Tower Finale',
    desc: 'The facade seals back into place, revealing the fully completed 24-story tower.',
  },
];

// Math helpers
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOut = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Procedural Canvas PBR Texture Generators (zero external asset URLs).
 */
function makeConcreteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4200; i++) {
    const v = 188 + Math.floor(Math.random() * 34);
    ctx.fillStyle = `rgba(${v},${v + 3},${v + 7},0.32)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  ctx.strokeStyle = 'rgba(100,116,139,0.22)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeOakTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#8b6e4e';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    const shade = (y / 16) % 2 === 0 ? 6 : -6;
    ctx.fillStyle = `rgb(${139 + shade},${110 + shade},${78 + shade})`;
    ctx.fillRect(0, y, 256, 15);
    ctx.fillStyle = 'rgba(65,48,32,0.28)';
    ctx.fillRect(0, y + 15, 256, 1);
    for (let g = 0; g < 18; g++) {
      ctx.fillStyle = `rgba(92,68,44,${0.08 + Math.random() * 0.1})`;
      ctx.fillRect(0, y + Math.random() * 14, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2.5);
  return tex;
}

function makeMarbleTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ece9e2';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) {
    ctx.strokeStyle =
      i % 2 === 0 ? 'rgba(130,126,120,0.22)' : 'rgba(196,170,126,0.2)';
    ctx.lineWidth = 1 + Math.random() * 1.8;
    ctx.beginPath();
    let x = 0;
    let y = Math.random() * 256;
    ctx.moveTo(x, y);
    while (x < 256) {
      x += 18;
      y += (Math.random() - 0.5) * 26;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  return new THREE.CanvasTexture(c);
}

function makeSkyTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#38bdf8');
  grad.addColorStop(0.32, '#7dd3fc');
  grad.addColorStop(0.55, '#bae6fd');
  grad.addColorStop(0.72, '#e0f2fe');
  grad.addColorStop(0.85, '#f8fafc');
  grad.addColorStop(1.0, '#ffffff');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 512);
  return new THREE.CanvasTexture(c);
}

function makeStonePlazaTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#e7e5e4';
  ctx.fillRect(0, 0, 512, 512);
  const tile = 64;
  for (let y = 0; y < 512; y += tile) {
    for (let x = 0; x < 512; x += tile) {
      const shade = 228 + Math.floor(Math.random() * 18);
      ctx.fillStyle = `rgb(${shade},${shade - 2},${shade - 5})`;
      ctx.fillRect(x + 1, y + 1, tile - 2, tile - 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  return tex;
}

function makeGrassTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#65a30d';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6500; i++) {
    const g = 135 + Math.floor(Math.random() * 45);
    ctx.fillStyle = `rgba(${75 + Math.floor(Math.random() * 25)},${g},${28 + Math.floor(Math.random() * 20)},0.45)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(28, 28);
  return tex;
}

function makeFacadeTexture(baseHex: string, glassHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 512);
  const cols = 8;
  const rows = 24;
  const cw = 256 / cols;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillStyle = glassHex;
      ctx.fillRect(col * cw + 3, r * rh + 3, cw - 6, rh - 6);
      // Subtle sky reflection highlight
      if ((r + col) % 3 === 0) {
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(col * cw + 4, r * rh + 4, cw - 8, (rh - 8) * 0.45);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollTrackRef = useRef<HTMLElement | null>(null);

  // Mutable animation refs (avoid React re-renders inside the 60fps loop)
  const targetTRef = useRef(0);
  const currentTRef = useRef(0);
  const activeBeatRef = useRef(0);
  const introTargetRef = useRef(0);
  const introCurrentRef = useRef(0);

  // UI State
  const [introProgress, setIntroProgress] = useState(0);
  const [hudVisible, setHudVisible] = useState(true);
  const [beat, setBeat] = useState<FilmBeat>(BEATS[0]);

  // Three.js Scene & Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xe0f2fe, 0.0036);

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.15,
      300
    );

    // Realistic Sky Dome
    const skyTex = makeSkyTexture();
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(240, 32, 24),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    scene.add(skyDome);

    // Soft Architectural Clouds
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 1,
      metalness: 0,
      transparent: true,
      opacity: 0.88,
    });
    const cloudCoords = [
      [-55, 58, -65, 1.3],
      [48, 64, -72, 1.5],
      [10, 70, -90, 1.8],
      [-70, 52, 25, 1.2],
      [75, 56, 30, 1.4],
    ];
    cloudCoords.forEach(([cx, cy, cz, sc]) => {
      const cg = new THREE.Group();
      [
        [0, 0, 0, 4.5],
        [-3.6, -0.6, 0.8, 3.2],
        [3.8, -0.5, -0.6, 3.4],
      ].forEach(([ox, oy, oz, r]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), cloudMat);
        puff.position.set(ox, oy, oz);
        puff.scale.set(1.3, 0.65, 0.9);
        cg.add(puff);
      });
      cg.position.set(cx, cy, cz);
      cg.scale.setScalar(sc);
      scene.add(cg);
    });

    // Lighting Rig (bright natural architectural daylight)
    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0xd6d3d1, 1.35));

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
    keyLight.position.set(38, 62, 36);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -45;
    keyLight.shadow.camera.right = 45;
    keyLight.shadow.camera.top = 45;
    keyLight.shadow.camera.bottom = -45;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 160;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.82);
    rimLight.position.set(-36, 28, -28);
    scene.add(rimLight);

    // Procedural Textures & Materials
    const concreteTex = makeConcreteTexture();
    const oakTex = makeOakTexture();
    const marbleTex = makeMarbleTexture();
    const stoneTex = makeStonePlazaTexture();
    const grassTex = makeGrassTexture();
    const facadeLimestoneTex = makeFacadeTexture('#e2e8f0', '#60a5fa');
    const facadeSandstoneTex = makeFacadeTexture('#e7e5e4', '#475569');

    const matConcrete = new THREE.MeshStandardMaterial({
      map: concreteTex,
      roughness: 0.72,
      metalness: 0.08,
    });
    const matCore = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      map: concreteTex,
      roughness: 0.78,
      metalness: 0.12,
    });
    const matGold = new THREE.MeshStandardMaterial({
      color: 0xd4b483,
      roughness: 0.34,
      metalness: 0.72,
    });
    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.06,
      metalness: 0.28,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });

    // Site, Skyline & Tower Group
    const towerGroup = new THREE.Group();
    scene.add(towerGroup);

    // Lush Landscaped Ground Lawn
    const lawn = new THREE.Mesh(
      new THREE.PlaneGeometry(260, 260),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.95 })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.y = -0.06;
    lawn.receiveShadow = true;
    towerGroup.add(lawn);

    // Urban Asphalt Roads & Lane Markings
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.88 });
    const roadFront = new THREE.Mesh(new THREE.PlaneGeometry(260, 9.5), roadMat);
    roadFront.rotation.x = -Math.PI / 2;
    roadFront.position.set(0, -0.03, 31);
    roadFront.receiveShadow = true;
    towerGroup.add(roadFront);

    const roadSide = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 260), roadMat);
    roadSide.rotation.x = -Math.PI / 2;
    roadSide.position.set(31, -0.025, 0);
    roadSide.receiveShadow = true;
    towerGroup.add(roadSide);

    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    for (let sx = -90; sx <= 90; sx += 10) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.28), stripeMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(sx, -0.015, 31);
      towerGroup.add(dash);
    }

    // Travertine Stone Architectural Plaza
    const plaza = new THREE.Mesh(
      new THREE.BoxGeometry(52, 0.5, 52),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.72, metalness: 0.04 })
    );
    plaza.position.y = -0.25;
    plaza.receiveShadow = true;
    towerGroup.add(plaza);

    // Plaza Perimeter Curb
    const curb = new THREE.Mesh(
      new THREE.BoxGeometry(53, 0.14, 53),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.78 })
    );
    curb.position.y = -0.06;
    curb.receiveShadow = true;
    towerGroup.add(curb);

    // Reflecting Pool with Stone Coping & Shimmering Water
    const poolCoping = new THREE.Mesh(
      new THREE.BoxGeometry(19.2, 0.18, 7.2),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55 })
    );
    poolCoping.position.set(0, 0.02, 11.5);
    poolCoping.receiveShadow = true;
    towerGroup.add(poolCoping);

    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 6),
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        roughness: 0.08,
        metalness: 0.35,
        transparent: true,
        opacity: 0.82,
      })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.12, 11.5);
    towerGroup.add(pool);

    // Realistic Landscaped Trees around the Plaza
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const leafMat1 = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
    const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.82 });
    [
      [-21, 18],
      [-21, 6],
      [-21, -8],
      [-21, -19],
      [21, 18],
      [21, 6],
      [21, -8],
      [21, -19],
      [-13, 21],
      [13, 21],
    ].forEach(([tx, tz], idx) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.2, 8), trunkMat);
      trunk.position.y = 1.1;
      trunk.castShadow = true;
      tree.add(trunk);

      const canopyA = new THREE.Mesh(
        new THREE.SphereGeometry(1.45, 10, 10),
        idx % 2 === 0 ? leafMat1 : leafMat2
      );
      canopyA.position.y = 2.85;
      canopyA.castShadow = true;
      tree.add(canopyA);

      const canopyB = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 10), leafMat2);
      canopyB.position.set(0.6, 2.4, 0.4);
      canopyB.castShadow = true;
      tree.add(canopyB);

      tree.position.set(tx, 0, tz);
      towerGroup.add(tree);
    });

    // Realistic Surrounding City Skyline with Glass & Stone Facades
    const skyMatLimestone = new THREE.MeshStandardMaterial({
      map: facadeLimestoneTex,
      roughness: 0.45,
      metalness: 0.25,
    });
    const skyMatSandstone = new THREE.MeshStandardMaterial({
      map: facadeSandstoneTex,
      roughness: 0.55,
      metalness: 0.18,
    });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 });
    [
      [-32, -26, 11, 22, 10, 0],
      [-18, -34, 12, 30, 10, 1],
      [22, -32, 12, 26, 11, 0],
      [42, -16, 11, 20, 12, 1],
      [-42, 6, 10, 17, 12, 0],
      [44, 14, 10, 21, 11, 1],
      [-44, -12, 9, 14, 10, 1],
      [4, -40, 14, 24, 10, 0],
    ].forEach(([x, z, w, h, d, variant]) => {
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        variant === 0 ? skyMatLimestone : skyMatSandstone
      );
      b.position.set(x, h / 2, z);
      b.castShadow = true;
      b.receiveShadow = true;
      towerGroup.add(b);

      // Rooftop mechanical penthouse
      const ph = new THREE.Mesh(new THREE.BoxGeometry(w * 0.45, 2.2, d * 0.45), roofMat);
      ph.position.set(x, h + 1.1, z);
      towerGroup.add(ph);
    });

    // Deep Piling & Mat Foundation (raised slightly to prevent z-fighting with plaza)
    const pileGroup = new THREE.Group();
    const pileGeo = new THREE.CylinderGeometry(0.32, 0.32, 5.5, 10);
    for (let ix = 0; ix < 4; ix++) {
      for (let iz = 0; iz < 3; iz++) {
        const p = new THREE.Mesh(pileGeo, matConcrete);
        p.position.set(-4.2 + ix * 2.8, -3.1, -3.0 + iz * 3.0);
        pileGroup.add(p);
      }
    }
    const matPad = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W + 2.4, 0.9, TOWER_D + 2.4),
      matConcrete
    );
    matPad.position.y = -0.38;
    pileGroup.add(matPad);
    towerGroup.add(pileGroup);

    // Central Core & Animated Glass Elevator
    const coreMesh = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, TOTAL_H + 0.6, 3.2),
      matCore
    );
    coreMesh.position.y = (TOTAL_H + 0.6) / 2;
    towerGroup.add(coreMesh);

    const elevatorCab = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 1.05, 0.85),
      new THREE.MeshStandardMaterial({
        color: 0xf3d6a2,
        emissive: 0xd4b483,
        emissiveIntensity: 0.75,
        roughness: 0.25,
      })
    );
    elevatorCab.position.set(0, 2, 1.55);
    towerGroup.add(elevatorCab);

    // Color-coded MEP Risers
    const mepGroup = new THREE.Group();
    const riserGeo = new THREE.CylinderGeometry(0.11, 0.11, TOTAL_H, 8);
    const rTeal = new THREE.Mesh(
      riserGeo,
      new THREE.MeshStandardMaterial({ color: 0x4da8a8, roughness: 0.4 })
    );
    rTeal.position.set(-2.5, TOTAL_H / 2, 1.8);
    const rCopper = new THREE.Mesh(
      riserGeo,
      new THREE.MeshStandardMaterial({ color: 0xc87f54, roughness: 0.4 })
    );
    rCopper.position.set(2.5, TOTAL_H / 2, 1.8);
    mepGroup.add(rTeal, rCopper);
    towerGroup.add(mepGroup);

    // 24 Floor Slabs, Columns & Curtain Wall
    const floorItems: Array<{
      unit: THREE.Group;
      fGlassMat: THREE.MeshPhysicalMaterial;
      index: number;
    }> = [];

    const colCoords = [
      [-5.6, -4.4],
      [0, -4.4],
      [5.6, -4.4],
      [-5.6, 0],
      [5.6, 0],
      [-5.6, 4.4],
      [0, 4.4],
      [5.6, 4.4],
    ];
    const slabGeo = new THREE.BoxGeometry(TOWER_W, 0.16, TOWER_D);
    const trimGeo = new THREE.BoxGeometry(TOWER_W + 0.14, 0.06, TOWER_D + 0.14);
    const colGeo = new THREE.BoxGeometry(0.22, FLOOR_H, 0.22);
    const glassFrontGeo = new THREE.PlaneGeometry(TOWER_W, FLOOR_H - 0.12);
    const glassSideGeo = new THREE.PlaneGeometry(TOWER_D, FLOOR_H - 0.12);

    for (let f = 0; f < FLOORS; f++) {
      const unit = new THREE.Group();
      unit.position.y = f * FLOOR_H;

      const slab = new THREE.Mesh(slabGeo, matConcrete);
      slab.position.y = FLOOR_H;
      slab.castShadow = true;
      slab.receiveShadow = true;
      unit.add(slab);

      const trim = new THREE.Mesh(trimGeo, matGold);
      trim.position.y = FLOOR_H - 0.07;
      unit.add(trim);

      colCoords.forEach(([cx, cz]) => {
        const col = new THREE.Mesh(colGeo, matGold);
        col.position.set(cx, FLOOR_H / 2, cz);
        unit.add(col);
      });

      const fGlassMat = f === HERO_FLOOR_IDX ? matGlass.clone() : matGlass;
      const gFront = new THREE.Mesh(glassFrontGeo, fGlassMat);
      gFront.position.set(0, FLOOR_H / 2, TOWER_D / 2 + 0.04);
      unit.add(gFront);

      const gBack = new THREE.Mesh(glassFrontGeo, matGlass);
      gBack.position.set(0, FLOOR_H / 2, -TOWER_D / 2 - 0.04);
      gBack.rotation.y = Math.PI;
      unit.add(gBack);

      const gRight = new THREE.Mesh(glassSideGeo, matGlass);
      gRight.position.set(TOWER_W / 2 + 0.04, FLOOR_H / 2, 0);
      gRight.rotation.y = Math.PI / 2;
      unit.add(gRight);

      const gLeft = new THREE.Mesh(glassSideGeo, matGlass);
      gLeft.position.set(-TOWER_W / 2 - 0.04, FLOOR_H / 2, 0);
      gLeft.rotation.y = -Math.PI / 2;
      unit.add(gLeft);

      towerGroup.add(unit);
      floorItems.push({ unit, fGlassMat, index: f });
    }

    // Rooftop Sky-Garden Crown
    const crown = new THREE.Group();
    crown.position.y = TOTAL_H + 0.1;
    const crownRing = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W + 0.5, 0.72, TOWER_D + 0.5),
      matGold
    );
    crownRing.position.y = 0.45;
    crown.add(crownRing);
    const treeMat = new THREE.MeshStandardMaterial({
      color: 0x4f6d52,
      roughness: 0.9,
    });
    [
      [-3.6, -2.1],
      [3.5, -2.0],
      [-3.0, 2.2],
      [3.2, 2.1],
    ].forEach(([tx, tz]) => {
      const tree = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 10, 10),
        treeMat
      );
      tree.position.set(tx, 1.0, tz);
      crown.add(tree);
    });
    towerGroup.add(crown);

    // Suite 18A — Detailed Cutaway Luxury Interior
    const suite = new THREE.Group();
    suite.position.set(0, HERO_Y, 0);
    suite.visible = false;
    scene.add(suite);

    const oakFloor = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W - 0.25, 0.06, TOWER_D - 0.25),
      new THREE.MeshStandardMaterial({
        map: oakTex,
        roughness: 0.62,
        metalness: 0.06,
      })
    );
    oakFloor.position.y = 0.08;
    oakFloor.receiveShadow = true;
    suite.add(oakFloor);

    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xd8d2c7,
      roughness: 0.88,
    });
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W - 0.25, 1.35, 0.14),
      wallMat
    );
    backWall.position.set(0, 0.75, -TOWER_D / 2 + 0.18);
    suite.add(backWall);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.35, TOWER_D - 0.25),
      wallMat
    );
    leftWall.position.set(-TOWER_W / 2 + 0.18, 0.75, 0);
    suite.add(leftWall);

    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.35, TOWER_D - 0.25),
      wallMat
    );
    rightWall.position.set(TOWER_W / 2 - 0.18, 0.75, 0);
    suite.add(rightWall);

    const divWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.95, 4.6),
      wallMat
    );
    divWall.position.set(0.95, 0.56, -1.6);
    suite.add(divWall);

    const divCap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 4.62), matGold);
    divCap.position.set(0.95, 1.05, -1.6);
    suite.add(divCap);

    // Living Room
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.02, 3.2),
      new THREE.MeshStandardMaterial({ color: 0xcbc3b6, roughness: 0.95 })
    );
    rug.position.set(-2.9, 0.12, 1.35);
    suite.add(rug);

    const sofaMat = new THREE.MeshStandardMaterial({
      color: 0x6f6961,
      roughness: 0.9,
    });
    const cushionMat = new THREE.MeshStandardMaterial({
      color: 0xdfd8cd,
      roughness: 0.92,
    });
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.34, 0.95), sofaMat);
    sofa.position.set(-2.9, 0.28, 2.05);
    suite.add(sofa);
    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 0.44, 0.2),
      sofaMat
    );
    sofaBack.position.set(-2.9, 0.5, 2.42);
    suite.add(sofaBack);
    const sofaChaise = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.34, 1.45),
      sofaMat
    );
    sofaChaise.position.set(-3.92, 0.28, 1.25);
    suite.add(sofaChaise);
    const armR = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.46, 0.95),
      sofaMat
    );
    armR.position.set(-1.38, 0.34, 2.05);
    suite.add(armR);
    [
      [-3.6, 2.25],
      [-2.2, 2.25],
      [-3.85, 1.75],
    ].forEach(([cx, cz]) => {
      const cush = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.26, 0.16),
        cushionMat
      );
      cush.position.set(cx, 0.54, cz);
      suite.add(cush);
    });

    const lampPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.04, 1.15, 8),
      matGold
    );
    lampPole.position.set(-4.75, 0.68, 2.35);
    suite.add(lampPole);
    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.24, 0.28, 12),
      new THREE.MeshStandardMaterial({
        color: 0xf7ecd7,
        emissive: 0xffd7a3,
        emissiveIntensity: 0.45,
        roughness: 0.7,
      })
    );
    lampShade.position.set(-4.75, 1.28, 2.35);
    suite.add(lampShade);

    const table = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.18, 0.72),
      new THREE.MeshStandardMaterial({
        color: 0x383430,
        roughness: 0.32,
        metalness: 0.25,
      })
    );
    table.position.set(-2.65, 0.2, 0.95);
    suite.add(table);
    const tableTray = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.03, 0.32),
      matGold
    );
    tableTray.position.set(-2.65, 0.3, 0.95);
    suite.add(tableTray);

    const tvConsole = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.28, 0.42),
      new THREE.MeshStandardMaterial({ color: 0x3e3228, roughness: 0.55 })
    );
    tvConsole.position.set(-2.9, 0.25, -0.35);
    suite.add(tvConsole);
    const tvScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.85, 0.06),
      new THREE.MeshStandardMaterial({
        color: 0x111318,
        roughness: 0.2,
        metalness: 0.6,
      })
    );
    tvScreen.position.set(-2.9, 0.84, -0.45);
    suite.add(tvScreen);

    // Kitchen Island & Dining
    const island = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.52, 0.95),
      new THREE.MeshStandardMaterial({
        map: marbleTex,
        roughness: 0.26,
        metalness: 0.08,
      })
    );
    island.position.set(-2.7, 0.37, -2.5);
    suite.add(island);
    const stoolMat = new THREE.MeshStandardMaterial({
      color: 0x3b3530,
      roughness: 0.6,
    });
    [-3.45, -2.7, -1.95].forEach((sx) => {
      const stool = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.14, 0.36, 10),
        stoolMat
      );
      stool.position.set(sx, 0.28, -1.8);
      suite.add(stool);
    });
    [-3.2, -2.2].forEach((px) => {
      const pend = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 10),
        new THREE.MeshStandardMaterial({
          color: 0xfff0d4,
          emissive: 0xffd7a3,
          emissiveIntensity: 0.75,
        })
      );
      pend.position.set(px, 1.32, -2.5);
      suite.add(pend);
    });

    const dining = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.38, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x624b36, roughness: 0.5 })
    );
    dining.position.set(-0.25, 0.3, -2.35);
    suite.add(dining);
    const chairMat = new THREE.MeshStandardMaterial({
      color: 0xc2b9ac,
      roughness: 0.85,
    });
    [
      [-0.65, -1.72],
      [0.15, -1.72],
      [-0.65, -2.98],
      [0.15, -2.98],
    ].forEach(([chx, chz]) => {
      const chair = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.32, 0.32),
        chairMat
      );
      chair.position.set(chx, 0.26, chz);
      suite.add(chair);
    });

    // Master Suite
    const bed = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.28, 2.25),
      new THREE.MeshStandardMaterial({ color: 0xdcd6cb, roughness: 0.9 })
    );
    bed.position.set(3.2, 0.25, -1.75);
    suite.add(bed);

    const headboard = new THREE.Mesh(
      new THREE.BoxGeometry(2.28, 0.68, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x564130, roughness: 0.68 })
    );
    headboard.position.set(3.2, 0.45, -2.9);
    suite.add(headboard);

    [2.68, 3.72].forEach((px) => {
      const pillow = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.14, 0.4),
        new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.95 })
      );
      pillow.position.set(px, 0.44, -2.5);
      suite.add(pillow);
    });

    const bedThrow = new THREE.Mesh(
      new THREE.BoxGeometry(2.12, 0.06, 0.8),
      new THREE.MeshStandardMaterial({ color: 0x8d7b66, roughness: 0.92 })
    );
    bedThrow.position.set(3.2, 0.42, -1.0);
    suite.add(bedThrow);

    [1.82, 4.58].forEach((nx) => {
      const ns = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.34, 0.44),
        new THREE.MeshStandardMaterial({ color: 0x45372c, roughness: 0.6 })
      );
      ns.position.set(nx, 0.26, -2.62);
      suite.add(ns);
      const lamp = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.13, 0.2, 10),
        new THREE.MeshStandardMaterial({
          color: 0xf7ecd7,
          emissive: 0xffd7a3,
          emissiveIntensity: 0.55,
        })
      );
      lamp.position.set(nx, 0.53, -2.62);
      suite.add(lamp);
    });

    const wardrobe = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 1.05, 2.4),
      new THREE.MeshStandardMaterial({ color: 0x3b3530, roughness: 0.55 })
    );
    wardrobe.position.set(5.35, 0.62, -1.5);
    suite.add(wardrobe);
    const wardrobeTrim = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.85, 0.05),
      matGold
    );
    wardrobeTrim.position.set(5.04, 0.62, -1.5);
    suite.add(wardrobeTrim);

    // Indoor Planters & Wall Art
    const plantMat = new THREE.MeshStandardMaterial({
      color: 0x4b6e4e,
      roughness: 0.9,
    });
    const potMat = new THREE.MeshStandardMaterial({
      color: 0xded9d0,
      roughness: 0.7,
    });
    [
      [-5.2, -3.9],
      [5.1, 3.6],
    ].forEach(([plx, plz]) => {
      const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.18, 0.42, 10),
        potMat
      );
      pot.position.set(plx, 0.31, plz);
      suite.add(pot);
      const bush = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 10, 10),
        plantMat
      );
      bush.position.set(plx, 0.68, plz);
      suite.add(bush);
    });
    const artFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.72, 0.05),
      matGold
    );
    artFrame.position.set(3.2, 0.95, -4.52);
    suite.add(artFrame);
    const artCanvas = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 0.6, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x333c48, roughness: 0.8 })
    );
    artCanvas.position.set(3.2, 0.95, -4.51);
    suite.add(artCanvas);

    // Soft natural interior lights
    const ptLiving = new THREE.PointLight(0xffd7a3, 0, 12, 1.8);
    ptLiving.position.set(-2.9, 1.85, 1.2);
    suite.add(ptLiving);

    const ptKitchen = new THREE.PointLight(0xffe9cc, 0, 10, 1.8);
    ptKitchen.position.set(-2.1, 1.85, -2.4);
    suite.add(ptKitchen);

    const ptMaster = new THREE.PointLight(0xffd29e, 0, 10, 1.8);
    ptMaster.position.set(3.2, 1.85, -1.6);
    suite.add(ptMaster);

    // Camera Keyframes
    const CAM_KEYS = [
      { t: 0.0, pos: new THREE.Vector3(28, 10, 32), tgt: new THREE.Vector3(0, 2, 0) },
      { t: 9.0, pos: new THREE.Vector3(32, 18, 30), tgt: new THREE.Vector3(0, 11, 0) },
      { t: 18.0, pos: new THREE.Vector3(26, 26, 36), tgt: new THREE.Vector3(0, 16, 0) },
      { t: 23.5, pos: new THREE.Vector3(-2.6, HERO_Y + 4.4, 11.2), tgt: new THREE.Vector3(-1.2, HERO_Y + 0.45, -0.4) },
      { t: 32.0, pos: new THREE.Vector3(1.8, HERO_Y + 4.2, 10.6), tgt: new THREE.Vector3(1.2, HERO_Y + 0.45, -0.8) },
      { t: 40.5, pos: new THREE.Vector3(0.0, HERO_Y + 5.0, 12.2), tgt: new THREE.Vector3(0.0, HERO_Y + 0.35, -0.8) },
      { t: 45.0, pos: new THREE.Vector3(28, 22, 42), tgt: new THREE.Vector3(0, 15, 0) },
    ];

    const lookTarget = new THREE.Vector3();
    function sampleCamera(timeSec: number) {
      let i = 0;
      while (i < CAM_KEYS.length - 2 && timeSec > CAM_KEYS[i + 1].t) i++;
      const a = CAM_KEYS[i];
      const b = CAM_KEYS[i + 1];
      const k = easeInOut(seg(timeSec, a.t, b.t));
      camera.position.lerpVectors(a.pos, b.pos, k);
      lookTarget.lerpVectors(a.tgt, b.tgt, k);
      camera.lookAt(lookTarget);
    }

    // Scroll & Resize listeners
    const onScroll = () => {
      introTargetRef.current = clamp01(window.scrollY / INTRO_SCROLL_PX);

      const track = scrollTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const effectiveScroll = Math.max(0, -rect.top - INTRO_SCROLL_PX);
      const effectiveRange = Math.max(1, maxScroll - INTRO_SCROLL_PX);
      targetTRef.current = clamp01(effectiveScroll / effectiveRange) * DURATION;
      setHudVisible(-rect.top <= maxScroll + 80);
    };

    onScroll();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    // 60fps Animation Loop
    let rafId = 0;
    let lastIntroRounded = -1;

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      // Smoothly damp opening intro overlay progress
      introCurrentRef.current +=
        (introTargetRef.current - introCurrentRef.current) * 0.12;
      const easedIntro = easeOut(clamp01(introCurrentRef.current));
      const introRounded = Math.round(easedIntro * 1000) / 1000;
      if (introRounded !== lastIntroRounded) {
        lastIntroRounded = introRounded;
        setIntroProgress(easedIntro);
      }

      currentTRef.current += (targetTRef.current - currentTRef.current) * 0.1;
      const t = currentTRef.current;

      // Exterior construction progress
      const pPile = easeOut(seg(t, 0.0, 4.5));
      const pCore = easeOut(seg(t, 2.5, 10.0));
      const pFloors = seg(t, 5.0, 16.5);
      const pCrown = easeOut(seg(t, 15.0, 18.0));

      pileGroup.scale.set(Math.max(0.001, pPile), 1, Math.max(0.001, pPile));
      const coreScaleY = Math.max(0.001, pCore);
      coreMesh.scale.y = coreScaleY;
      coreMesh.position.y = ((TOTAL_H + 0.6) * coreScaleY) / 2;
      mepGroup.scale.y = coreScaleY;

      elevatorCab.position.y = lerp(
        1.5,
        Math.max(2, TOTAL_H * pCore - 2),
        (Math.sin(t * 0.6) + 1) * 0.5
      );

      const inCutaway = t >= 20.5 && t < 41.5;

      floorItems.forEach((item) => {
        const start = (item.index / FLOORS) * 0.8;
        const fp = easeOut(seg(pFloors, start, start + 0.2));
        const isBuilt = fp > 0.01;

        if (inCutaway && item.index >= HERO_FLOOR_IDX) {
          item.unit.visible = false;
        } else {
          item.unit.visible = isBuilt;
          item.unit.scale.set(
            Math.max(0.001, fp),
            Math.max(0.001, fp),
            Math.max(0.001, fp)
          );
          if (item.index === HERO_FLOOR_IDX) {
            item.fGlassMat.opacity = inCutaway ? 0.0 : 0.34;
          }
        }
      });

      coreMesh.visible = !inCutaway && pCore > 0.01;
      mepGroup.visible = !inCutaway && pCore > 0.1;
      elevatorCab.visible = !inCutaway && pCore > 0.2;
      crown.visible = !inCutaway && pCrown > 0.01;
      crown.position.y = TOTAL_H + 0.1 + (1 - pCrown) * 2.5;

      // Suite 18A lighting
      suite.visible = inCutaway;
      ptLiving.intensity = easeOut(seg(t, 22.0, 26.0)) * 1.05;
      ptKitchen.intensity = easeOut(seg(t, 25.0, 29.0)) * 0.95;
      ptMaster.intensity = easeOut(seg(t, 29.0, 33.5)) * 1.0;

      sampleCamera(t);
      renderer.render(scene, camera);

      const beatIdx = BEATS.findIndex((b) => t >= b.min && t < b.max);
      if (beatIdx !== -1 && beatIdx !== activeBeatRef.current) {
        activeBeatRef.current = beatIdx;
        setBeat(BEATS[beatIdx]);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      concreteTex.dispose();
      oakTex.dispose();
      marbleTex.dispose();
      skyTex.dispose();
      stoneTex.dispose();
      grassTex.dispose();
      facadeLimestoneTex.dispose();
      facadeSandstoneTex.dispose();
      renderer.dispose();
    };
  }, []);

  const introDismissed = introProgress >= 0.98;
  const hudOpacity = hudVisible ? clamp01((introProgress - 0.45) / 0.55) : 0;

  return (
    <div id="showcase" className="relative w-full overflow-x-clip bg-white text-[#0B1648]">
      {/* Fixed 3D Stage (stays locked even after the 45s film ends) */}
      <div
        className="fixed inset-0 z-0 h-screen w-screen overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 42%, rgba(29, 78, 216, 0.08), rgba(248, 250, 252, 0.95) 70%), #ffffff',
        }}
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      </div>

      {/* 1. Opening Brand Intro Overlay (Buttonless Scroll-Split) */}
      <div
        aria-hidden={introDismissed}
        className={`fixed inset-0 z-30 flex flex-col justify-between pt-16 ${
          introDismissed ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {/* Top & Bottom Parting Architectural Split Panels (seamless at scrollY=0) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[calc(50%+1px)] bg-white"
          style={{
            transform: `translate3d(0, -${introProgress * 100}%, 0)`,
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-white"
          style={{
            background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
            transform: `translate3d(0, ${introProgress * 100}%, 0)`,
          }}
        />

        {/* Subtle Architectural Radial Glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: Math.max(0, 1 - introProgress * 1.4),
            background:
              'radial-gradient(circle at 78% 42%, rgba(29, 78, 216, 0.06), transparent 52%), radial-gradient(circle at 20% 75%, rgba(185, 28, 28, 0.04), transparent 45%)',
          }}
        />

        {/* Editorial Real Estate Content (lifts, fades, and unblurs smoothly on scroll) */}
        <div
          className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-6 py-7 sm:px-10 md:py-10"
          style={{
            opacity: Math.max(0, 1 - introProgress * 1.25),
            transform: `translate3d(0, -${introProgress * 44}px, 0)`,
            filter: `blur(${introProgress * 6}px)`,
          }}
        >
          {/* Top Eyebrow */}
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-200/80 bg-blue-50/90 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#B91C1C]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1D4ED8]">
                BTS Developer&apos;s LTD / Zenki Developer Group
              </span>
            </div>
            <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400 sm:inline">
              Dhaka &bull; Commercial &amp; Residential
            </span>
          </div>

          {/* Balanced 2-Column Real Estate Showcase */}
          <div className="my-auto grid grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-12">
            {/* Left: Editorial Headline & Vision */}
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-[#0B1648] sm:text-5xl lg:text-6xl">
                Building icons that define tomorrow.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                BTS Developer&apos;s LTD &amp; Zenki Developer Limited Group unite
                precision structural engineering, landmark commercial towers, and
                bespoke residential sanctuaries built for generations.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1648]/80">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                  Luxury Residences
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" />
                  Commercial Skylines
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0B1648]" />
                  BNBC &amp; Zone 4 Compliant
                </span>
              </div>
            </div>

            {/* Right: Architectural Property Dossier Card (buttonless) */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B91C1C]">
                      Flagship Development
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#0B1648]">
                      BTS Signature Tower &amp; Estates
                    </p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.jpg"
                    alt="BTS Developer's LTD Crest"
                    className="h-11 w-11 rounded-lg bg-white object-contain p-0.5 ring-1 ring-slate-200"
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-slate-200/70">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Signature Residence
                    </p>
                    <p className="mt-1 font-semibold text-[#0B1648]">
                      Suite 18A &middot; 2,460 sq ft
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-slate-200/70">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Facade System
                    </p>
                    <p className="mt-1 font-semibold text-[#0B1648]">
                      Low-E Curtain Glass
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-slate-200/70">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Crown &amp; Plaza
                    </p>
                    <p className="mt-1 font-semibold text-[#0B1648]">
                      Sky-Garden &amp; Pool
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-slate-200/70">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Engineering
                    </p>
                    <p className="mt-1 font-semibold text-[#0B1648]">
                      Deep Piling &amp; Core
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  <span>Interactive 3D Construction Tour</span>
                  <span className="font-semibold text-[#1D4ED8]">45s Experience</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Hairline Stats & Minimal Scroll to Unveil Progress */}
          <div className="space-y-4 border-t border-slate-200 pt-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="border-l-2 border-[#1D4ED8] pl-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Vertical Scale
                </p>
                <p className="mt-0.5 text-base font-bold text-[#0B1648]">
                  24+ Floors
                </p>
              </div>
              <div className="border-l-2 border-[#B91C1C] pl-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Structural Standard
                </p>
                <p className="mt-0.5 text-base font-bold text-[#0B1648]">
                  Zone 4 Seismic Engineered
                </p>
              </div>
              <div className="border-l-2 border-[#0B1648] pl-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Delivery Scope
                </p>
                <p className="mt-0.5 text-base font-bold text-[#0B1648]">
                  Turnkey Interior &amp; Exterior
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B91C1C]">
                Scroll to Unveil
              </span>
              <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#B91C1C]"
                  style={{ width: `${Math.max(8, Math.round(introProgress * 100))}%` }}
                />
              </div>
              <span className="font-mono text-[10px] font-semibold text-[#0B1648]">
                {Math.round(introProgress * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Fixed HUD Layer (Phase Narrative Card) */}
      <div
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-500"
        style={{ opacity: hudOpacity }}
      >
        {/* Phase Narrative Card */}
        <div className="pointer-events-none absolute bottom-6 left-5 max-w-md md:bottom-10 md:left-10">
          <div
            className="rounded-2xl border border-slate-200/90 bg-white/88 px-4 py-3.5 shadow-lg"
            style={{
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            <div className="mb-2 flex items-center gap-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B91C1C]">
                {beat.num}
              </span>
              <span className="h-px w-7 bg-[#1D4ED8]/40" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1D4ED8]">
                {beat.tag}
              </span>
            </div>
            <h2 className="mb-1.5 text-2xl font-semibold leading-[1.1] tracking-tight text-[#0B1648] sm:text-3xl">
              {beat.title}
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              {beat.desc}
            </p>
          </div>
        </div>
      </div>

      {/* 1600vh Scroll Track */}
      <section ref={scrollTrackRef} className="pointer-events-none relative z-[1] h-[1600vh] w-full" />
    </div>
  );
}