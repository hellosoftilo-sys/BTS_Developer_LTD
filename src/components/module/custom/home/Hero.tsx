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
  grad.addColorStop(0.0, '#4a89dc');
  grad.addColorStop(0.28, '#7eb2e8');
  grad.addColorStop(0.56, '#bdd4ec');
  grad.addColorStop(0.78, '#dce6f0');
  grad.addColorStop(0.92, '#f1e4d5');
  grad.addColorStop(1.0, '#f6ebe0');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 512);
  return new THREE.CanvasTexture(c);
}

function makeContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.85)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.38)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function makeWovenRugTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#d6cfc4';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(140, 128, 114, 0.14)' : 'rgba(255, 250, 244, 0.16)';
    ctx.fillRect(0, y, 256, 1.5);
  }
  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle = 'rgba(120, 110, 98, 0.08)';
    ctx.fillRect(x, 0, 1.5, 256);
  }
  // Subtle woven border frame
  ctx.strokeStyle = 'rgba(15, 36, 66, 0.22)';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 236);
  return new THREE.CanvasTexture(c);
}

function makeStonePlazaTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#c8c3ba';
  ctx.fillRect(0, 0, 512, 512);
  const tile = 64;
  for (let y = 0; y < 512; y += tile) {
    for (let x = 0; x < 512; x += tile) {
      const base = 212 + Math.floor(Math.random() * 14);
      ctx.fillStyle = `rgb(${base},${base - 3},${base - 8})`;
      ctx.fillRect(x + 1.5, y + 1.5, tile - 3, tile - 3);
    }
  }
  for (let i = 0; i < 6500; i++) {
    const v = 175 + Math.floor(Math.random() * 55);
    ctx.fillStyle = `rgba(${v},${v - 2},${v - 5},0.16)`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 1.5, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  return tex;
}

function makeGrassTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#3b4d2b';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) {
    const r = 42 + Math.floor(Math.random() * 34);
    const g = 60 + Math.floor(Math.random() * 38);
    const b = 30 + Math.floor(Math.random() * 22);
    ctx.fillStyle = `rgba(${r},${g},${b},0.48)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(32, 32);
  return tex;
}

function makeWaterBumpTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 160; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const w = 16 + Math.random() * 38;
    const shade = Math.random() > 0.5 ? 'rgba(210,210,210,0.18)' : 'rgba(50,50,50,0.18)';
    ctx.fillStyle = shade;
    ctx.fillRect(x, y, w, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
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
  const rows = 26;
  const cw = 256 / cols;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    // Spandrel band
    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.fillRect(0, r * rh, 256, 3);
    for (let col = 0; col < cols; col++) {
      // Recessed window bay
      ctx.fillStyle = glassHex;
      ctx.fillRect(col * cw + 3, r * rh + 4, cw - 6, rh - 7);
      // Subtle interior curtain/reflection variation
      if ((r * 7 + col * 3) % 5 === 0) {
        ctx.fillStyle = 'rgba(226, 232, 240, 0.16)';
        ctx.fillRect(col * cw + 4, r * rh + 5, cw - 8, (rh - 9) * 0.55);
      } else if ((r + col) % 4 === 0) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
        ctx.fillRect(col * cw + 4, r * rh + 5, cw - 8, rh - 9);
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
    renderer.toneMappingExposure = 1.0;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xd8e2ec, 0.0085);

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

    // Procedural PMREM Environment Map for Realistic Glass, Water & Metal Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(
      new THREE.SphereGeometry(40, 16, 12),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide })
    );
    envScene.add(envSky);
    const envRT = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    envSky.geometry.dispose();
    (envSky.material as THREE.Material).dispose();

    // Golden-Hour Cinema Lighting Rig (warm key vs cool shadow contrast)
    scene.add(new THREE.HemisphereLight(0xcde2f8, 0x3b4252, 0.55));

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(46, 56, 36);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -52;
    keyLight.shadow.camera.right = 52;
    keyLight.shadow.camera.top = 52;
    keyLight.shadow.camera.bottom = -52;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 175;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7ca7e8, 0.6);
    rimLight.position.set(-40, 28, -32);
    scene.add(rimLight);

    // Procedural Textures & Materials
    const concreteTex = makeConcreteTexture();
    const oakTex = makeOakTexture();
    const marbleTex = makeMarbleTexture();
    const stoneTex = makeStonePlazaTexture();
    const grassTex = makeGrassTexture();
    const waterBumpTex = makeWaterBumpTexture();
    const contactShadowTex = makeContactShadowTexture();
    const wovenRugTex = makeWovenRugTexture();
    const facadeSlateTex = makeFacadeTexture('#cbd5e1', '#64748b');
    const facadeMutedTex = makeFacadeTexture('#e2e8f0', '#94a3b8');

    const matConcrete = new THREE.MeshStandardMaterial({
      map: concreteTex,
      roughness: 0.76,
      metalness: 0.08,
    });
    const matSlabEdge = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.58,
      metalness: 0.05,
    });
    const matCore = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      map: concreteTex,
      roughness: 0.82,
      metalness: 0.12,
    });
    const matNavySteel = new THREE.MeshStandardMaterial({
      color: 0x0f2442,
      roughness: 0.32,
      metalness: 0.68,
    });
    const matGold = new THREE.MeshStandardMaterial({
      color: 0xd4b483,
      roughness: 0.34,
      metalness: 0.72,
    });
    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a5f,
      roughness: 0.08,
      metalness: 0.35,
      envMapIntensity: 1.6,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    });

    // Site, Skyline & Tower Group
    const towerGroup = new THREE.Group();
    scene.add(towerGroup);

    // Natural Olive-Emerald Landscaped Ground Lawn
    const lawn = new THREE.Mesh(
      new THREE.PlaneGeometry(260, 260),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.95, metalness: 0.0 })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.y = -0.06;
    lawn.receiveShadow = true;
    towerGroup.add(lawn);

    // Urban Asphalt Roads & Lane Markings
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 });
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

    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    for (let sx = -90; sx <= 90; sx += 10) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.28), stripeMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(sx, -0.015, 31);
      towerGroup.add(dash);
    }

    // Travertine Architectural Paver Plaza
    const plaza = new THREE.Mesh(
      new THREE.BoxGeometry(52, 0.5, 52),
      new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.78, metalness: 0.03 })
    );
    plaza.position.y = -0.25;
    plaza.receiveShadow = true;
    towerGroup.add(plaza);

    // Crisp Raised Stone Curb around Plaza Perimeter
    const curb = new THREE.Mesh(
      new THREE.BoxGeometry(53.2, 0.18, 53.2),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.68 })
    );
    curb.position.y = -0.07;
    curb.receiveShadow = true;
    towerGroup.add(curb);

    // Architectural Water Basin with Dark Slate Coping & Animated Ripples
    const poolCoping = new THREE.Mesh(
      new THREE.BoxGeometry(19.2, 0.22, 7.2),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.52, metalness: 0.08 })
    );
    poolCoping.position.set(0, 0.03, 11.5);
    poolCoping.castShadow = true;
    poolCoping.receiveShadow = true;
    towerGroup.add(poolCoping);

    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 6),
      new THREE.MeshPhysicalMaterial({
        color: 0x1e3a5f,
        roughness: 0.08,
        metalness: 0.65,
        bumpMap: waterBumpTex,
        bumpScale: 0.025,
        envMapIntensity: 1.5,
        transparent: true,
        opacity: 0.88,
      })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.15, 11.5);
    towerGroup.add(pool);

    // Organic Multi-Layered Architectural Trees (no sphere-on-stick)
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x3e2f24, roughness: 0.92 });
    const foliageMats = [
      new THREE.MeshStandardMaterial({ color: 0x4d6647, roughness: 0.88 }),
      new THREE.MeshStandardMaterial({ color: 0x586843, roughness: 0.88 }),
      new THREE.MeshStandardMaterial({ color: 0x2d4732, roughness: 0.88 }),
    ];
    [
      [-21, 18, 1.0],
      [-21, 6, 0.92],
      [-21, -8, 1.05],
      [-21, -19, 0.95],
      [21, 18, 0.98],
      [21, 6, 1.06],
      [21, -8, 0.9],
      [21, -19, 1.0],
      [-13, 21, 0.94],
      [13, 21, 0.96],
    ].forEach(([tx, tz, sc], idx) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.28, 2.5, 8), barkMat);
      trunk.position.y = 1.25;
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      tree.add(trunk);

      // 2-3 angled branching limbs
      [
        [0.45, 2.2, 0.2, 0.5],
        [-0.4, 2.3, -0.25, -0.45],
        [0.15, 2.4, -0.35, 0.35],
      ].forEach(([lx, ly, lz, rotZ]) => {
        const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 1.1, 6), barkMat);
        limb.position.set(lx * 0.5, ly, lz * 0.5);
        limb.rotation.z = rotZ;
        limb.castShadow = true;
        tree.add(limb);
      });

      // 6 overlapping irregular Dodecahedron foliage clusters
      [
        [0, 3.3, 0, 1.25],
        [0.85, 2.85, 0.45, 0.95],
        [-0.8, 2.9, -0.4, 1.0],
        [0.35, 3.65, -0.55, 0.9],
        [-0.45, 3.5, 0.6, 0.88],
        [0.1, 2.7, 0.75, 0.82],
      ].forEach(([fx, fy, fz, fr], cIdx) => {
        const cluster = new THREE.Mesh(
          new THREE.DodecahedronGeometry(fr, 1),
          foliageMats[(idx + cIdx) % foliageMats.length]
        );
        cluster.position.set(fx, fy, fz);
        cluster.rotation.set(cIdx * 0.7, idx * 0.9, cIdx * 0.4);
        cluster.scale.set(1.08, 0.82, 1.04);
        cluster.castShadow = true;
        cluster.receiveShadow = true;
        tree.add(cluster);
      });

      tree.position.set(tx, 0, tz);
      tree.scale.setScalar(sc);
      towerGroup.add(tree);
    });

    // Low Shrub Planters & Minimal Bollard Lights along Plaza Edge
    const planterMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 });
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x364d32, roughness: 0.9 });
    const bollardMat = new THREE.MeshStandardMaterial({ color: 0x0f2442, roughness: 0.4, metalness: 0.6 });
    const bollardLensMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 0.8,
    });

    [
      [-15, 11.5],
      [15, 11.5],
      [-15, -14],
      [15, -14],
    ].forEach(([px, pz]) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.45, 1.6), planterMat);
      box.position.set(px, 0.22, pz);
      box.castShadow = true;
      box.receiveShadow = true;
      towerGroup.add(box);

      const hedge = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.55, 1.2), hedgeMat);
      hedge.position.set(px, 0.62, pz);
      hedge.castShadow = true;
      towerGroup.add(hedge);
    });

    [
      [-10.5, 16.2],
      [10.5, 16.2],
      [-10.5, 6.8],
      [10.5, 6.8],
      [-18, 22.5],
      [18, 22.5],
    ].forEach(([bx, bz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.9, 8), bollardMat);
      post.position.set(bx, 0.45, bz);
      post.castShadow = true;
      towerGroup.add(post);

      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 8), bollardLensMat);
      lens.position.set(bx, 0.86, bz);
      towerGroup.add(lens);
    });

    // Distant Cool Blue-Grey Context Towers (atmospheric focal separation)
    const skyMatSlate = new THREE.MeshStandardMaterial({
      map: facadeSlateTex,
      roughness: 0.62,
      metalness: 0.18,
      envMapIntensity: 0.65,
    });
    const skyMatMuted = new THREE.MeshStandardMaterial({
      map: facadeMutedTex,
      roughness: 0.68,
      metalness: 0.12,
      envMapIntensity: 0.5,
    });
    const parapetMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.78 });
    const finMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.58, metalness: 0.25 });
    [
      [-38, -32, 11, 22, 10, 0],
      [-20, -42, 12, 30, 10, 1],
      [26, -38, 12, 26, 11, 0],
      [48, -20, 11, 20, 12, 1],
      [-48, 8, 10, 17, 12, 0],
      [50, 16, 10, 21, 11, 1],
      [-50, -14, 9, 14, 10, 1],
      [4, -48, 14, 24, 10, 0],
    ].forEach(([x, z, w, h, d, variant]) => {
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        variant === 0 ? skyMatSlate : skyMatMuted
      );
      b.position.set(x, h / 2, z);
      b.castShadow = true;
      b.receiveShadow = true;
      towerGroup.add(b);

      // Parapet rim
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.55, d + 0.35), parapetMat);
      parapet.position.set(x, h + 0.25, z);
      towerGroup.add(parapet);

      // Vertical architectural fins on front face
      [-w * 0.3, w * 0.3].forEach((fx) => {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.28, h, 0.35), finMat);
        fin.position.set(x + fx, h / 2, z + d / 2 + 0.12);
        towerGroup.add(fin);
      });

      // Rooftop mechanical penthouse
      const ph = new THREE.Mesh(new THREE.BoxGeometry(w * 0.44, 2.2, d * 0.44), parapetMat);
      ph.position.set(x, h + 1.3, z);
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

      const trim = new THREE.Mesh(trimGeo, matSlabEdge);
      trim.position.y = FLOOR_H - 0.07;
      unit.add(trim);

      colCoords.forEach(([cx, cz]) => {
        const col = new THREE.Mesh(colGeo, matNavySteel);
        col.position.set(cx, FLOOR_H / 2, cz);
        col.castShadow = true;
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
      matNavySteel
    );
    crownRing.position.y = 0.45;
    crown.add(crownRing);

    // Minimal Crimson #C81E2B Rooftop Brand Accent Line
    const crownBeacon = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W + 0.56, 0.08, TOWER_D + 0.56),
      new THREE.MeshStandardMaterial({
        color: 0xc81e2b,
        emissive: 0xc81e2b,
        emissiveIntensity: 0.45,
        roughness: 0.3,
      })
    );
    crownBeacon.position.y = 0.84;
    crown.add(crownBeacon);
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

    // Contact Shadow Helper (soft radial shadow planes grounding every piece)
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const addContactShadow = (x: number, z: number, w: number, d: number) => {
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), contactShadowMat);
      sh.rotation.x = -Math.PI / 2;
      sh.position.set(x, 0.114, z);
      suite.add(sh);
    };

    // Living Salon (Woven Rug, Upgraded Sofa, Glass-Marble Coffee Table, Fluted Walnut TV Wall)
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 0.02, 3.4),
      new THREE.MeshStandardMaterial({ map: wovenRugTex, roughness: 0.94 })
    );
    rug.position.set(-2.9, 0.12, 1.35);
    rug.receiveShadow = true;
    suite.add(rug);

    addContactShadow(-2.9, 1.9, 3.6, 1.9);
    const sofaMat = new THREE.MeshStandardMaterial({
      color: 0x5c5750,
      roughness: 0.88,
    });
    const cushionMat = new THREE.MeshStandardMaterial({
      color: 0xe6dfd4,
      roughness: 0.92,
    });
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.34, 0.95), sofaMat);
    sofa.position.set(-2.9, 0.28, 2.05);
    sofa.castShadow = true;
    suite.add(sofa);
    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 0.44, 0.2),
      sofaMat
    );
    sofaBack.position.set(-2.9, 0.5, 2.42);
    sofaBack.castShadow = true;
    suite.add(sofaBack);
    const sofaChaise = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.34, 1.45),
      sofaMat
    );
    sofaChaise.position.set(-3.92, 0.28, 1.25);
    sofaChaise.castShadow = true;
    suite.add(sofaChaise);
    const armR = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.46, 0.95),
      sofaMat
    );
    armR.position.set(-1.38, 0.34, 2.05);
    suite.add(armR);
    // Folded throw blanket on sofa
    const sofaThrow = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.05, 0.98),
      new THREE.MeshStandardMaterial({ color: 0x0f2442, roughness: 0.9 })
    );
    sofaThrow.position.set(-1.95, 0.47, 2.05);
    suite.add(sofaThrow);
    [
      [-3.6, 2.24],
      [-2.2, 2.24],
      [-3.85, 1.74],
    ].forEach(([cx, cz]) => {
      const cush = new THREE.Mesh(
        new THREE.BoxGeometry(0.44, 0.28, 0.16),
        cushionMat
      );
      cush.position.set(cx, 0.55, cz);
      cush.rotation.x = -0.12;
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

    // Glass-and-Marble Coffee Table with Art Books & Ceramic Vase
    addContactShadow(-2.65, 0.95, 1.6, 0.95);
    const tableBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.14, 0.42),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.25 })
    );
    tableBase.position.set(-2.65, 0.18, 0.95);
    suite.add(tableBase);
    const tableGlassTop = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.03, 0.76),
      new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        roughness: 0.06,
        metalness: 0.1,
        transparent: true,
        opacity: 0.55,
      })
    );
    tableGlassTop.position.set(-2.65, 0.27, 0.95);
    suite.add(tableGlassTop);
    const artBook = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.04, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x0f2442, roughness: 0.6 })
    );
    artBook.position.set(-2.9, 0.31, 0.95);
    suite.add(artBook);
    const vase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.07, 0.16, 10),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35 })
    );
    vase.position.set(-2.35, 0.37, 0.92);
    suite.add(vase);

    // Fluted Walnut TV Accent Wall with Warm LED Cove Backlight
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x3a281c, roughness: 0.62 });
    const tvBacking = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.25, 0.06), walnutMat);
    tvBacking.position.set(-2.9, 0.74, -0.56);
    suite.add(tvBacking);
    for (let sx = -4.35; sx <= -1.45; sx += 0.16) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.24, 0.03), walnutMat);
      slat.position.set(sx, 0.74, -0.52);
      suite.add(slat);
    }
    const tvCoveGlow = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.92, 0.02),
      new THREE.MeshStandardMaterial({
        color: 0xffd7a3,
        emissive: 0xffcf8b,
        emissiveIntensity: 0.55,
      })
    );
    tvCoveGlow.position.set(-2.9, 0.84, -0.49);
    suite.add(tvCoveGlow);

    const tvConsole = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.26, 0.42),
      walnutMat
    );
    tvConsole.position.set(-2.9, 0.24, -0.35);
    suite.add(tvConsole);
    const tvScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.85, 0.05),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.12,
        metalness: 0.75,
        envMapIntensity: 1.4,
      })
    );
    tvScreen.position.set(-2.9, 0.84, -0.45);
    suite.add(tvScreen);

    // Waterfall-Edge Calacatta Marble Island, Matte-Navy Cabinetry & Chrome Sink
    addContactShadow(-2.7, -2.5, 2.9, 1.25);
    const islandCabinet = new THREE.Mesh(
      new THREE.BoxGeometry(2.44, 0.48, 0.88),
      new THREE.MeshStandardMaterial({ color: 0x0f2442, roughness: 0.55, metalness: 0.12 })
    );
    islandCabinet.position.set(-2.7, 0.35, -2.5);
    suite.add(islandCabinet);
    const islandMarbleMat = new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.2,
      metalness: 0.08,
    });
    const islandTop = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.06, 0.98), islandMarbleMat);
    islandTop.position.set(-2.7, 0.62, -2.5);
    islandTop.castShadow = true;
    suite.add(islandTop);
    [-3.99, -1.41].forEach((wx) => {
      const waterfall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.98), islandMarbleMat);
      waterfall.position.set(wx, 0.37, -2.5);
      suite.add(waterfall);
    });
    const sinkBasin = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.02, 0.38),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.25 })
    );
    sinkBasin.position.set(-2.2, 0.655, -2.5);
    suite.add(sinkBasin);
    const faucetNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.18, 8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
    );
    faucetNeck.position.set(-2.2, 0.74, -2.7);
    suite.add(faucetNeck);

    // Slender Dark-Metal Bar Stools
    const stoolSeatMat = new THREE.MeshStandardMaterial({ color: 0x3b3530, roughness: 0.65 });
    const stoolLegMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.35 });
    [-3.45, -2.7, -1.95].forEach((sx) => {
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.06, 12), stoolSeatMat);
      seat.position.set(sx, 0.44, -1.8);
      suite.add(seat);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.34, 8), stoolLegMat);
      leg.position.set(sx, 0.26, -1.8);
      suite.add(leg);
    });

    // Linear Dining Pendant Light + Dining Set
    const linearPendant = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.04, 0.06),
      new THREE.MeshStandardMaterial({
        color: 0xfff0d4,
        emissive: 0xffd7a3,
        emissiveIntensity: 0.85,
      })
    );
    linearPendant.position.set(-0.25, 1.38, -2.35);
    suite.add(linearPendant);

    addContactShadow(-0.25, -2.35, 1.95, 1.2);
    const dining = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.38, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.48 })
    );
    dining.position.set(-0.25, 0.3, -2.35);
    dining.castShadow = true;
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

    // Layered Upholstered Master Bed + LED Under-Bed Glow + Linen Drapes
    addContactShadow(3.2, -1.75, 2.5, 2.55);
    const bedPlinth = new THREE.Mesh(
      new THREE.BoxGeometry(2.14, 0.14, 2.28),
      new THREE.MeshStandardMaterial({ color: 0x3b3530, roughness: 0.7 })
    );
    bedPlinth.position.set(3.2, 0.16, -1.75);
    suite.add(bedPlinth);
    const bedLedGlow = new THREE.Mesh(
      new THREE.BoxGeometry(2.04, 0.03, 2.18),
      new THREE.MeshStandardMaterial({
        color: 0xffd7a3,
        emissive: 0xffcf8b,
        emissiveIntensity: 0.65,
      })
    );
    bedLedGlow.position.set(3.2, 0.11, -1.75);
    suite.add(bedLedGlow);
    const bedDuvet = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.18, 2.22),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
    );
    bedDuvet.position.set(3.2, 0.3, -1.75);
    bedDuvet.castShadow = true;
    suite.add(bedDuvet);

    const headboard = new THREE.Mesh(
      new THREE.BoxGeometry(2.34, 0.72, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x4b443e, roughness: 0.78 })
    );
    headboard.position.set(3.2, 0.48, -2.9);
    suite.add(headboard);

    // 4 Layered Pillows
    [
      [2.68, -2.58, 0.43],
      [3.72, -2.58, 0.43],
      [2.72, -2.38, 0.45],
      [3.68, -2.38, 0.45],
    ].forEach(([px, pz, py]) => {
      const pillow = new THREE.Mesh(
        new THREE.BoxGeometry(0.64, 0.12, 0.34),
        new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.95 })
      );
      pillow.position.set(px, py, pz);
      suite.add(pillow);
    });

    const bedThrow = new THREE.Mesh(
      new THREE.BoxGeometry(2.12, 0.05, 0.76),
      new THREE.MeshStandardMaterial({ color: 0x8d7b66, roughness: 0.92 })
    );
    bedThrow.position.set(3.2, 0.41, -1.02);
    suite.add(bedThrow);

    // Textured Linen Drapes along Perimeter Glass Edge
    const drapeMat = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.92 });
    [-5.35, -0.5, 5.35].forEach((dx) => {
      const drape = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.25, 0.16), drapeMat);
      drape.position.set(dx, 0.72, TOWER_D / 2 - 0.18);
      suite.add(drape);
    });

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

    // Subtle Floating Sunlit Dust Motes inside Suite 18A
    const dustCount = 48;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * (TOWER_W - 1.2);
      dustPositions[i * 3 + 1] = 0.35 + Math.random() * 1.1;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * (TOWER_D - 1.2);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xfff4dc,
      size: 0.06,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
    });
    const dustMotes = new THREE.Points(dustGeo, dustMat);
    suite.add(dustMotes);

    // Cinema CatmullRomCurve3 Spline Camera & LookAt Paths
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(28, 10, 32),
      new THREE.Vector3(32, 18, 30),
      new THREE.Vector3(26, 26, 36),
      new THREE.Vector3(-2.6, HERO_Y + 4.4, 11.2),
      new THREE.Vector3(1.8, HERO_Y + 4.2, 10.6),
      new THREE.Vector3(0.0, HERO_Y + 5.0, 12.2),
      new THREE.Vector3(28, 22, 42),
    ]);
    const camTgtCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2, 0),
      new THREE.Vector3(0, 11, 0),
      new THREE.Vector3(0, 16, 0),
      new THREE.Vector3(-1.2, HERO_Y + 0.45, -0.4),
      new THREE.Vector3(1.2, HERO_Y + 0.45, -0.8),
      new THREE.Vector3(0.0, HERO_Y + 0.35, -0.8),
      new THREE.Vector3(0, 15, 0),
    ]);

    const lookTarget = new THREE.Vector3();
    function sampleCamera(timeSec: number, clockSec: number) {
      const u = clamp01(timeSec / DURATION);
      camPosCurve.getPointAt(u, camera.position);
      camTgtCurve.getPointAt(u, lookTarget);
      // Micro-camera breathing sway so paused frames feel alive
      camera.position.x += Math.sin(clockSec * 0.5) * 0.08;
      camera.position.y += Math.cos(clockSec * 0.4) * 0.05;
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

    const animate = (ts: number) => {
      rafId = requestAnimationFrame(animate);
      const clockSec = ts * 0.001;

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

      // Subtle animated ripples on reflecting pool
      waterBumpTex.offset.x += 0.0008;
      waterBumpTex.offset.y += 0.0005;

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

      const enterCut = easeInOut(seg(t, 19.8, 21.5));
      const exitCut = easeInOut(seg(t, 40.5, 42.2));
      const cutawayAlpha = enterCut * (1 - exitCut);
      const inCutaway = cutawayAlpha > 0.02;

      floorItems.forEach((item) => {
        const start = (item.index / FLOORS) * 0.8;
        const fp = easeOut(seg(pFloors, start, start + 0.2));
        const isBuilt = fp > 0.01;

        if (item.index >= HERO_FLOOR_IDX && cutawayAlpha > 0.01) {
          // Smoothly lift & dissolve upper floors instead of popping off
          item.unit.visible = cutawayAlpha < 0.96 && isBuilt;
          item.unit.position.y = item.index * FLOOR_H + cutawayAlpha * 6.5;
          const fadeScale = Math.max(0.001, fp * (1 - cutawayAlpha * 0.25));
          item.unit.scale.set(fadeScale, fadeScale, fadeScale);
          if (item.index === HERO_FLOOR_IDX) {
            item.fGlassMat.opacity = 0.48 * (1 - cutawayAlpha);
          }
        } else {
          item.unit.position.y = item.index * FLOOR_H;
          item.unit.visible = isBuilt;
          item.unit.scale.set(
            Math.max(0.001, fp),
            Math.max(0.001, fp),
            Math.max(0.001, fp)
          );
          if (item.index === HERO_FLOOR_IDX) {
            item.fGlassMat.opacity = 0.48;
          }
        }
      });

      coreMesh.visible = !inCutaway && pCore > 0.01;
      mepGroup.visible = !inCutaway && pCore > 0.1;
      elevatorCab.visible = !inCutaway && pCore > 0.2;
      crown.visible = !inCutaway && pCrown > 0.01;
      crown.position.y = TOTAL_H + 0.1 + (1 - pCrown) * 2.5;

      // Suite 18A lighting & sunlit dust motes
      suite.visible = inCutaway;
      dustMotes.rotation.y = clockSec * 0.04;
      dustMotes.position.y = Math.sin(clockSec * 0.7) * 0.06;
      ptLiving.intensity = easeOut(seg(t, 22.0, 26.0)) * 1.05;
      ptKitchen.intensity = easeOut(seg(t, 25.0, 29.0)) * 0.95;
      ptMaster.intensity = easeOut(seg(t, 29.0, 33.5)) * 1.0;

      sampleCamera(t, clockSec);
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
      dustGeo.dispose();
      dustMat.dispose();
      waterBumpTex.dispose();
      contactShadowTex.dispose();
      wovenRugTex.dispose();
      facadeSlateTex.dispose();
      facadeMutedTex.dispose();
      envRT.dispose();
      pmremGenerator.dispose();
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

      {/* 1. Opening Full-Bleed Architectural Hero (Buttonless Scroll Transition) */}
      <div
        aria-hidden={introDismissed}
        className={`fixed inset-0 z-30 flex flex-col justify-end pt-16 ${
          introDismissed ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
        style={{
          opacity: Math.max(0, 1 - introProgress * 1.15),
        }}
      >
        {/* Full-Bleed Architectural Tower Photograph (gently scales 1 -> 1.06 on scroll) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A1628]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/flagship-tower.jpg"
            alt="BTS Developer's LTD Flagship Architectural Tower"
            className="h-full w-full object-cover"
            style={{
              transform: `scale(${1 + introProgress * 0.06})`,
              transformOrigin: 'center center',
            }}
          />
          {/* Rich Deep-Navy Scrim Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/90 via-[#0F2442]/55 to-[#0A1628]/40" />
        </div>

        {/* Minimal Typography Anchored Bottom-Left + Bottom Hairline Scroll Cue */}
        <div
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-8 sm:px-10 md:pb-12"
          style={{
            transform: `translate3d(0, -${introProgress * 28}px, 0)`,
          }}
        >
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-slate-200">
                BTS Developer&apos;s LTD &middot; Zenki Developer Group
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl font-light leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              Real Estate &amp; Landmark Architecture.
            </h1>

            {/* Thin Brand Hairline */}
            <div className="my-5 flex items-center gap-1.5">
              <span className="h-[2px] w-14 bg-[#2563EB]" />
              <span className="h-[2px] w-4 bg-[#DC2626]" />
            </div>

            {/* One-Line Subtitle */}
            <p className="text-base font-normal text-slate-200/90 sm:text-lg">
              Residential estates and commercial towers built for generations.
            </p>
          </div>

          {/* Minimal Bottom Hairline Divider & Scroll Cue */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-300">
              Dhaka &middot; Commercial &amp; Residential
            </span>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F8FAFC]">
                Scroll to Explore
              </span>
              <div className="relative h-[2px] w-28 overflow-hidden rounded-full bg-white/20 sm:w-36">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#DC2626]"
                  style={{ width: `${Math.max(18, Math.round(introProgress * 100))}%` }}
                />
              </div>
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