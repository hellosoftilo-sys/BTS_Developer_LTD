'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '@/src/context/LanguageContext';

const HERO_SERVICES = [
  {
    num: '01',
    titleEn: 'Residential',
    titleBn: 'আবাসিক ভবন',
    descEn: 'Modern & earthquake-safe family apartments',
    descBn: 'আধুনিক ও নিরাপদ ফ্যামিলি অ্যাপার্টমেন্ট',
  },
  {
    num: '02',
    titleEn: 'Commercial',
    titleBn: 'বাণিজ্যিক স্পেস',
    descEn: 'Grade-A corporate & office towers',
    descBn: 'প্রিমিয়াম কর্পোরেট ও অফিস টাওয়ার',
  },
  {
    num: '03',
    titleEn: 'Land Development',
    titleBn: 'ল্যান্ড ডেভেলপমেন্ট',
    descEn: 'Transparent joint-venture construction',
    descBn: 'জমির মালিকদের সাথে স্বচ্ছ যৌথ নির্মাণ',
  },
];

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
  ctx.fillStyle = '#d8d4cc';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6500; i++) {
    const v = 204 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgba(${v},${v - 3},${v - 8},0.22)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1.2, 1.2);
  }
  ctx.strokeStyle = 'rgba(130,124,116,0.16)';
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
  grad.addColorStop(0.0, '#b9cde0');
  grad.addColorStop(0.36, '#d7e2ec');
  grad.addColorStop(0.75, '#eceae4');
  grad.addColorStop(1.0, '#e4e6e8');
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

function makeTravertinePBRTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const cMap = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  const cRough = document.createElement('canvas');
  cMap.width = cBump.width = cRough.width = size;
  cMap.height = cBump.height = cRough.height = size;

  const ctxM = cMap.getContext('2d')!;
  const ctxB = cBump.getContext('2d')!;
  const ctxR = cRough.getContext('2d')!;

  // Grout base
  ctxM.fillStyle = '#9b968e';
  ctxM.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#383838';
  ctxB.fillRect(0, 0, size, size);
  ctxR.fillStyle = '#e5e5e5';
  ctxR.fillRect(0, 0, size, size);

  const tile = 128;
  for (let y = 0; y < size; y += tile) {
    for (let x = 0; x < size; x += tile) {
      const tone = 204 + Math.floor(Math.random() * 20);
      const warmShift = Math.floor((Math.random() - 0.5) * 8);
      ctxM.fillStyle = `rgb(${tone + warmShift},${tone - 3},${tone - 9})`;
      ctxM.fillRect(x + 2, y + 2, tile - 4, tile - 4);

      ctxB.fillStyle = `rgb(${180 + Math.floor(Math.random() * 20)},180,180)`;
      ctxB.fillRect(x + 2, y + 2, tile - 4, tile - 4);

      const rVal = 155 + Math.floor(Math.random() * 55);
      ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      ctxR.fillRect(x + 2, y + 2, tile - 4, tile - 4);
    }
  }

  // Travertine micro-pitting & subtle stone grain
  for (let i = 0; i < 18000; i++) {
    const px = Math.random() * size;
    const py = Math.random() * size;
    const v = 165 + Math.floor(Math.random() * 60);
    ctxM.fillStyle = `rgba(${v},${v - 3},${v - 6},0.16)`;
    ctxM.fillRect(px, py, 2, 1.5);
    ctxB.fillStyle = Math.random() > 0.5 ? 'rgba(90,90,90,0.2)' : 'rgba(220,220,220,0.16)';
    ctxB.fillRect(px, py, 1.5, 1.5);
  }

  const map = new THREE.CanvasTexture(cMap);
  const bumpMap = new THREE.CanvasTexture(cBump);
  const roughnessMap = new THREE.CanvasTexture(cRough);
  [map, bumpMap, roughnessMap].forEach((tex) => {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(7, 7);
  });
  return { map, bumpMap, roughnessMap };
}

function makeBarkTexture(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const c = document.createElement('canvas');
  const cb = document.createElement('canvas');
  c.width = cb.width = 128;
  c.height = cb.height = 256;
  const ctx = c.getContext('2d')!;
  const ctxb = cb.getContext('2d')!;
  ctx.fillStyle = '#3b2e23';
  ctx.fillRect(0, 0, 128, 256);
  ctxb.fillStyle = '#808080';
  ctxb.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 140; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 256;
    const h = 14 + Math.random() * 34;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(30,22,16,0.45)' : 'rgba(84,68,52,0.35)';
    ctx.fillRect(x, y, 2.5, h);
    ctxb.fillStyle = Math.random() > 0.5 ? 'rgba(40,40,40,0.5)' : 'rgba(200,200,200,0.4)';
    ctxb.fillRect(x, y, 2.5, h);
  }
  const map = new THREE.CanvasTexture(c);
  const bumpMap = new THREE.CanvasTexture(cb);
  map.wrapS = map.wrapT = bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

function makeLeafClusterTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  // Fine branching twigs
  ctx.strokeStyle = '#3b2f23';
  ctx.lineWidth = 2.2;
  for (let t = 0; t < 6; t++) {
    ctx.beginPath();
    ctx.moveTo(128, 210);
    ctx.quadraticCurveTo(
      128 + (Math.random() - 0.5) * 90,
      130,
      45 + Math.random() * 166,
      36 + Math.random() * 90
    );
    ctx.stroke();
  }

  // Dense overlapping elliptical botanical leaves (natural olive & deep-green tones)
  const shades = ['#3d5a34', '#4f6d42', '#2f4729', '#45633a', '#35502d'];
  for (let i = 0; i < 115; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.pow(Math.random(), 0.55) * 96;
    const lx = 128 + Math.cos(angle) * radius;
    const ly = 122 + Math.sin(angle) * radius * 0.88;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(Math.random() * Math.PI);
    ctx.fillStyle = shades[i % shades.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, 12 + Math.random() * 7, 5.5 + Math.random() * 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  return new THREE.CanvasTexture(c);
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

function isCityWindowLit(row: number, col: number): boolean {
  // Pseudo-random 2D integer hash (~38% lit) with zero diagonal repeating patterns
  let n = Math.imul(row + 17, 374761393) + Math.imul(col + 31, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) % 100 < 38;
}

function makeGlassAlbedoTexture(baseHex: string, mullionHex: string): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  // Cool sky-reflecting tinted architectural glass base
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const cols = 12;
  const rows = 24;
  const cw = size / cols;
  const rh = size / rows;
  const glassTones = ['#465b6e', '#566b7d', '#3e4f5e'];

  for (let r = 0; r < rows; r++) {
    // Subtle precast concrete / stone horizontal spandrel & slab depth
    ctx.fillStyle = mullionHex;
    ctx.fillRect(0, r * rh, size, 4);
    ctx.fillStyle = 'rgba(28, 34, 42, 0.22)';
    ctx.fillRect(0, r * rh + 4, size, 1.2);

    for (let col = 0; col < cols; col++) {
      const x = col * cw;
      const y = r * rh;

      // Light warm-grey architectural concrete/stone vertical mullion
      ctx.fillStyle = mullionHex;
      ctx.fillRect(x, y, 2.8, rh);

      const wx = x + 2.8;
      const wy = y + 5.2;
      const ww = cw - 3.2;
      const wh = rh - 5.6;

      // Subtle per-pane glass variation + soft vertical sky-reflection gradient (zero orange squares)
      const paneHash = ((r * 13 + col * 7) % 3);
      ctx.fillStyle = glassTones[paneHash];
      ctx.fillRect(wx, wy, ww, wh);

      const refl = ctx.createLinearGradient(wx, wy, wx, wy + wh);
      refl.addColorStop(0, 'rgba(215, 228, 240, 0.24)');
      refl.addColorStop(0.45, 'rgba(180, 200, 218, 0.08)');
      refl.addColorStop(1, 'rgba(24, 34, 46, 0.26)');
      ctx.fillStyle = refl;
      ctx.fillRect(wx, wy, ww, wh);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#343942';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle longitudinal tire-wear bands
  const wearLeft = ctx.createLinearGradient(0, 0, 256, 0);
  wearLeft.addColorStop(0.0, 'rgba(64, 70, 80, 0.0)');
  wearLeft.addColorStop(0.28, 'rgba(72, 78, 88, 0.16)');
  wearLeft.addColorStop(0.5, 'rgba(42, 46, 54, 0.08)');
  wearLeft.addColorStop(0.72, 'rgba(72, 78, 88, 0.16)');
  wearLeft.addColorStop(1.0, 'rgba(64, 70, 80, 0.0)');
  ctx.fillStyle = wearLeft;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 9500; i++) {
    const v = 46 + Math.floor(Math.random() * 26);
    ctx.fillStyle = `rgba(${v},${v + 3},${v + 8},0.35)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(24, 2);
  return tex;
}



function makeLightTrailTexture(hexA: string, hexB: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 16;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 16);
  for (let i = 0; i < 4; i++) {
    const x = i * 128;
    const grad = ctx.createLinearGradient(x, 0, x + 110, 0);
    grad.addColorStop(0.0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.35, hexA);
    grad.addColorStop(0.75, hexB);
    grad.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 2, 110, 12);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function makeEmissiveWindowTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  // Unlit 60-65% glass & mullions remain pure black in emissiveMap
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, size, size);

  const cols = 12;
  const rows = 24;
  const cw = size / cols;
  const rh = size / rows;

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      if (!isCityWindowLit(r, col)) continue;

      const wx = col * cw + 3.5;
      const wy = r * rh + 4.5;
      const ww = cw - 4.5;
      const wh = rh - 5.5;

      // Soft vertical ceiling-to-floor golden-amber gradient (brighter ceiling light at top)
      const grad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
      const brightnessShift = ((r * 3 + col * 5) % 3);
      if (brightnessShift === 0) {
        grad.addColorStop(0.0, '#FFE09E');
        grad.addColorStop(0.45, '#FFC86B');
        grad.addColorStop(1.0, '#FF9E3D');
      } else if (brightnessShift === 1) {
        grad.addColorStop(0.0, '#FFC86B');
        grad.addColorStop(0.6, '#FF9E3D');
        grad.addColorStop(1.0, '#B8621B');
      } else {
        grad.addColorStop(0.0, '#FFE09E');
        grad.addColorStop(0.35, '#FFC86B');
        grad.addColorStop(0.85, '#FF9E3D');
        grad.addColorStop(1.0, '#D97B29');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(wx, wy, ww, wh);

      // Faint interior partition lines (ceiling soffit / room divider)
      ctx.fillStyle = 'rgba(40, 20, 8, 0.28)';
      if ((r + col) % 2 === 0) {
        ctx.fillRect(wx + ww * 0.52, wy, 1.2, wh);
      }
      ctx.fillRect(wx, wy + wh * 0.72, ww, 1.0);

      // Occasional subtle dark human silhouettes for lived-in depth
      const silHash = (r * 17 + col * 23) % 19;
      if (silHash === 0 || silHash === 5 || silHash === 11) {
        ctx.fillStyle = 'rgba(28, 16, 8, 0.65)';
        const baseBottom = wy + wh;
        if (silHash === 0) {
          // Standing figure near glass
          const px = wx + ww * 0.48;
          ctx.beginPath();
          ctx.arc(px, baseBottom - wh * 0.64, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillRect(px - 2.2, baseBottom - wh * 0.52, 4.4, wh * 0.52);
        } else if (silHash === 5) {
          // Seated figure at desk
          const px = wx + ww * 0.36;
          ctx.beginPath();
          ctx.arc(px, baseBottom - wh * 0.5, 1.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillRect(px - 2.1, baseBottom - wh * 0.38, 4.2, wh * 0.38);
          ctx.fillRect(px + 2.6, baseBottom - wh * 0.26, 6.5, wh * 0.26);
        } else {
          // Pair of figures conversing
          const p1 = wx + ww * 0.32;
          const p2 = wx + ww * 0.65;
          ctx.beginPath();
          ctx.arc(p1, baseBottom - wh * 0.62, 1.6, 0, Math.PI * 2);
          ctx.arc(p2, baseBottom - wh * 0.58, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillRect(p1 - 1.9, baseBottom - wh * 0.5, 3.8, wh * 0.5);
          ctx.fillRect(p2 - 1.8, baseBottom - wh * 0.46, 3.6, wh * 0.46);
        }
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHeroInteriorTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#0f1724';
  ctx.fillRect(0, 0, w, h);

  const cols = 6;
  const rows = 4;
  const bw = w / cols;
  const bh = h / rows;

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const bx = col * bw;
      const by = r * bh;

      // 2D hash for 65% warmly lit occupancy, 35% softly dimmed/unlit dark slate
      let n = Math.imul(r + 41, 374761393) + Math.imul(col + 73, 668265263);
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      const roll = ((n ^ (n >>> 16)) >>> 0) % 100;

      // Vertical room column divider
      ctx.fillStyle = '#121822';
      ctx.fillRect(bx, by, 6, bh);
      ctx.fillRect(bx + bw - 4, by, 4, bh);

      const ix = bx + 6;
      const iy = by + 4;
      const iw = bw - 10;
      const ih = bh - 8;

      if (roll >= 65) {
        // Unlit / softly dimmed dark slate suite
        const dimGrad = ctx.createLinearGradient(ix, iy, ix, iy + ih);
        dimGrad.addColorStop(0, '#182232');
        dimGrad.addColorStop(1, '#0c121c');
        ctx.fillStyle = dimGrad;
        ctx.fillRect(ix, iy, iw, ih);
        continue;
      }

      // Warmly lit interior bay (#FFE0A8, #FFCC80, #FFA94D)
      const tone = roll % 3;
      const wallGrad = ctx.createLinearGradient(ix, iy, ix, iy + ih);
      if (tone === 0) {
        wallGrad.addColorStop(0.0, '#FFE0A8');
        wallGrad.addColorStop(0.45, '#FFCC80');
        wallGrad.addColorStop(0.85, '#FFA94D');
        wallGrad.addColorStop(1.0, '#D97B29');
      } else if (tone === 1) {
        wallGrad.addColorStop(0.0, '#FFCC80');
        wallGrad.addColorStop(0.55, '#FFA94D');
        wallGrad.addColorStop(1.0, '#B85D19');
      } else {
        wallGrad.addColorStop(0.0, '#FFE0A8');
        wallGrad.addColorStop(0.35, '#FFCC80');
        wallGrad.addColorStop(0.8, '#E08A38');
        wallGrad.addColorStop(1.0, '#9E4D14');
      }
      ctx.fillStyle = wallGrad;
      ctx.fillRect(ix, iy, iw, ih);

      // Crisp interior ceiling glow strip
      ctx.fillStyle = '#FFF2D6';
      ctx.fillRect(ix + 6, iy + 3, iw - 12, 4);
      ctx.fillStyle = 'rgba(255, 240, 205, 0.45)';
      ctx.fillRect(ix + 4, iy + 7, iw - 8, 6);

      // Warm floor reflection band at bottom
      ctx.fillStyle = 'rgba(255, 212, 140, 0.35)';
      ctx.fillRect(ix, iy + ih - 14, iw, 14);

      // Interior architectural furniture (desks / lounge seating)
      ctx.fillStyle = 'rgba(38, 26, 18, 0.45)';
      if ((r + col) % 2 === 0) {
        // Office desk + monitor silhouette
        ctx.fillRect(ix + iw * 0.18, iy + ih - 24, iw * 0.36, 4);
        ctx.fillRect(ix + iw * 0.22, iy + ih - 20, 4, 20);
        ctx.fillRect(ix + iw * 0.48, iy + ih - 20, 4, 20);
        ctx.fillRect(ix + iw * 0.28, iy + ih - 33, 14, 9);
      } else {
        // Lounge sofa + low table
        ctx.fillRect(ix + iw * 0.52, iy + ih - 22, iw * 0.34, 10);
        ctx.fillRect(ix + iw * 0.52, iy + ih - 30, iw * 0.34, 8);
        ctx.fillRect(ix + iw * 0.32, iy + ih - 14, iw * 0.16, 4);
      }

      // Subtle dark human silhouettes (#1A1410, opacity 0.75)
      ctx.fillStyle = 'rgba(26, 20, 16, 0.75)';
      const floorY = iy + ih - 2;
      const silType = (r * 5 + col * 3) % 4;
      if (silType === 0) {
        // Person standing near floor-to-ceiling glass looking out
        const px = ix + iw * 0.68;
        ctx.beginPath();
        ctx.arc(px, floorY - 62, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(px - 6.5, floorY - 54, 13, 30);
        ctx.fillRect(px - 5.5, floorY - 24, 4.5, 24);
        ctx.fillRect(px + 1, floorY - 24, 4.5, 24);
      } else if (silType === 1) {
        // Pair conversing in lounge
        const p1 = ix + iw * 0.24;
        const p2 = ix + iw * 0.42;
        ctx.beginPath();
        ctx.arc(p1, floorY - 60, 5.2, 0, Math.PI * 2);
        ctx.arc(p2, floorY - 57, 5.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(p1 - 6, floorY - 52, 12, 28);
        ctx.fillRect(p1 - 5, floorY - 24, 4, 24);
        ctx.fillRect(p1 + 1, floorY - 24, 4, 24);
        ctx.fillRect(p2 - 5.5, floorY - 49, 11, 26);
        ctx.fillRect(p2 - 4.5, floorY - 23, 4, 23);
        ctx.fillRect(p2 + 0.5, floorY - 23, 4, 23);
      } else if (silType === 2) {
        // Seated figure at workspace
        const px = ix + iw * 0.36;
        ctx.beginPath();
        ctx.arc(px, floorY - 44, 5.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(px - 6, floorY - 37, 12, 22);
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Hero() {
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollTrackRef = useRef<HTMLElement | null>(null);
  const introOverlayRef = useRef<HTMLDivElement | null>(null);
  const introImageRef = useRef<HTMLImageElement | null>(null);
  const introTextRef = useRef<HTMLDivElement | null>(null);
  const introBarRef = useRef<HTMLDivElement | null>(null);
  const hudLayerRef = useRef<HTMLDivElement | null>(null);
  const mobilePillRef = useRef<HTMLDivElement | null>(null);
  const filmProgressRef = useRef<HTMLSpanElement | null>(null);
  const beatDotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const beatNumRef = useRef<HTMLSpanElement | null>(null);
  const beatTagRef = useRef<HTMLSpanElement | null>(null);
  const beatTitleRef = useRef<HTMLHeadingElement | null>(null);
  const beatDescRef = useRef<HTMLParagraphElement | null>(null);

  // Mutable animation refs (zero React re-renders during scroll / 60fps loop)
  const targetTRef = useRef(0);
  const currentTRef = useRef(0);
  const activeBeatRef = useRef(0);
  const introTargetRef = useRef(0);
  const introCurrentRef = useRef(0);
  const hudVisibleRef = useRef(true);
  const localizedBeatsRef = useRef<readonly Pick<FilmBeat, 'num' | 'tag' | 'title' | 'desc'>[]>(
    t.hero.beats ?? BEATS
  );

  // Keep localized beat copy synced when language changes without touching scroll state
  useEffect(() => {
    const beats = t.hero.beats ?? BEATS;
    localizedBeatsRef.current = beats;
    const currentBeat = beats[activeBeatRef.current] ?? BEATS[activeBeatRef.current] ?? BEATS[0];
    if (beatNumRef.current) beatNumRef.current.textContent = currentBeat.num;
    if (beatTagRef.current) beatTagRef.current.textContent = currentBeat.tag;
    if (beatTitleRef.current) beatTitleRef.current.textContent = currentBeat.title;
    if (beatDescRef.current) beatDescRef.current.textContent = currentBeat.desc;
  }, [t.hero.beats]);

  const handleSkipShowcase = () => {
    const track = scrollTrackRef.current;
    if (!track) return;
    window.scrollTo({
      top: track.offsetTop + track.offsetHeight,
      behavior: 'smooth',
    });
  };

  // Three.js Scene & Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe4e6e8);
    scene.fog = new THREE.FogExp2(0xe4e6e8, 0.0085);

    const initAspect = window.innerWidth / Math.max(1, window.innerHeight);
    const getResponsiveFov = (aspect: number) =>
      aspect < 1 ? Math.min(72, 44 / Math.pow(aspect, 0.55)) : 44;

    const camera = new THREE.PerspectiveCamera(
      getResponsiveFov(initAspect),
      initAspect,
      0.15,
      600
    );

    // Inverted SphereGeometry Sky Dome with Custom Vertical Gradient Shader (Day -> Dusk/Sunset)
    const skyTex = makeSkyTexture();
    const skyUniforms = {
      uFinale: { value: 0 },
    };
    const skyDomeMat = new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uFinale;
        varying vec3 vWorldPos;

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y, -0.2, 1.0);

          vec3 dayZenith = vec3(0.725, 0.804, 0.878);
          vec3 dayMid = vec3(0.843, 0.886, 0.925);
          vec3 dayHorizon = vec3(0.925, 0.918, 0.894);
          vec3 dayLow = vec3(0.894, 0.902, 0.910);
          vec3 dayCol = mix(dayLow, dayHorizon, smoothstep(-0.08, 0.06, h));
          dayCol = mix(dayCol, dayMid, smoothstep(0.06, 0.35, h));
          dayCol = mix(dayCol, dayZenith, smoothstep(0.35, 0.85, h));

          vec3 duskZenith = vec3(0.043, 0.086, 0.157);  // #0B1628
          vec3 duskMid = vec3(0.114, 0.176, 0.290);     // #1D2D4A
          vec3 duskAmber = vec3(0.902, 0.541, 0.286);   // #E68A49
          vec3 duskGold = vec3(0.961, 0.725, 0.443);    // #F5B971
          vec3 duskGround = vec3(0.140, 0.105, 0.115);

          vec3 duskCol = mix(duskGround, duskGold, smoothstep(-0.12, 0.015, h));
          duskCol = mix(duskCol, duskAmber, smoothstep(0.015, 0.12, h));
          duskCol = mix(duskCol, duskMid, smoothstep(0.12, 0.34, h));
          duskCol = mix(duskCol, duskZenith, smoothstep(0.34, 0.78, h));

          vec3 finalCol = mix(dayCol, duskCol, clamp(uFinale, 0.0, 1.0));
          gl_FragColor = vec4(finalCol, 1.0);
        }
      `,
    });
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(320, 48, 32), skyDomeMat);
    scene.add(skyDome);

    // Procedural PMREM Environment Maps (Day + Dusk/Sunset) for Realistic Glass & Water Reflections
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
    envScene.remove(envSky);

    const duskEnvMat = skyDomeMat.clone();
    duskEnvMat.uniforms = { uFinale: { value: 1.0 } };
    const duskEnvSky = new THREE.Mesh(new THREE.SphereGeometry(40, 16, 12), duskEnvMat);
    envScene.add(duskEnvSky);
    const duskEnvRT = pmremGenerator.fromScene(envScene, 0.04);
    duskEnvSky.geometry.dispose();
    duskEnvMat.dispose();
    envScene.remove(duskEnvSky);

    // Realistic Architectural Daylight Rig (warm afternoon sun + cool sky bounce)
    const hemiLight = new THREE.HemisphereLight(0xe8f0f8, 0x5c5852, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e2, 2.8);
    keyLight.position.set(52, 64, 42);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -52;
    keyLight.shadow.camera.right = 52;
    keyLight.shadow.camera.top = 52;
    keyLight.shadow.camera.bottom = -52;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 175;
    keyLight.shadow.bias = -0.0003;
    keyLight.shadow.normalBias = 0.04;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbfd6ee, 0.75);
    rimLight.position.set(-40, 28, -32);
    scene.add(rimLight);

    // Procedural Textures & Materials
    const concreteTex = makeConcreteTexture();
    const oakTex = makeOakTexture();
    const marbleTex = makeMarbleTexture();
    const travertinePBR = makeTravertinePBRTextures();
    const barkPBR = makeBarkTexture();
    const leafClusterTex = makeLeafClusterTexture();
    const grassTex = makeGrassTexture();
    const heroInteriorTex = makeHeroInteriorTexture();
    const contactShadowTex = makeContactShadowTexture();
    const wovenRugTex = makeWovenRugTexture();
    const glassObsidianTex = makeGlassAlbedoTexture('#465b6e', '#c8c5be');
    const glassBronzeTex = makeGlassAlbedoTexture('#566b7d', '#b4b8bc');
    const glassSapphireTex = makeGlassAlbedoTexture('#3e4f5e', '#8d949c');
    const glassTealTex = makeGlassAlbedoTexture('#4a5f6d', '#c8c5be');
    const asphaltTex = makeAsphaltTexture();
    const emissiveWindowTex = makeEmissiveWindowTexture();
    const goldTrailTex = makeLightTrailTexture('#FFF1D0', '#FFB84D');
    const redTrailTex = makeLightTrailTexture('#FF8A80', '#E53935');

    const matConcrete = new THREE.MeshStandardMaterial({
      color: 0xf8f6f2,
      map: concreteTex,
      roughness: 0.78,
      metalness: 0.05,
    });
    const matSlabEdge = new THREE.MeshStandardMaterial({
      color: 0x282c32,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.38,
      metalness: 0.55,
    });
    const matGunmetal = new THREE.MeshStandardMaterial({
      color: 0x282c32,
      roughness: 0.38,
      metalness: 0.55,
    });
    const matChampagneTrim = new THREE.MeshStandardMaterial({
      color: 0xc9a96e,
      emissive: 0xc9a96e,
      emissiveIntensity: 0.15,
      roughness: 0.28,
      metalness: 0.78,
    });
    const matHeroInterior = new THREE.MeshStandardMaterial({
      map: heroInteriorTex,
      emissive: new THREE.Color('#ffe8c8'),
      emissiveMap: heroInteriorTex,
      emissiveIntensity: 0.32,
      roughness: 0.75,
      metalness: 0.05,
    });
    const matGoldLed = new THREE.MeshStandardMaterial({
      color: 0xf5c76b,
      emissive: 0xe5a93c,
      emissiveIntensity: 0.0,
      roughness: 0.3,
      metalness: 0.4,
    });
    const matCore = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      map: concreteTex,
      roughness: 0.82,
      metalness: 0.12,
    });
    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0x2c4257,
      roughness: 0.08,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 0.95,
      envMapIntensity: 2.0,
      transparent: true,
      opacity: 0.36,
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

    // 1. REAL MODERN URBAN ROAD NETWORK, SIDEWALKS, CROSSWALKS & TRAFFIC
    const roadMat = new THREE.MeshStandardMaterial({
      map: asphaltTex,
      color: 0xffffff,
      roughness: 0.62,
      metalness: 0.08,
    });
    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.72 });

    // 4-sided avenue grid around BTS plaza + outer avenues
    [
      [0, -0.03, 31, 260, 10],
      [0, -0.03, -31, 260, 10],
      [31, -0.025, 0, 10, 260],
      [-31, -0.025, 0, 10, 260],
      [0, -0.035, -66, 260, 9],
      [66, -0.03, 0, 9, 260],
      [-66, -0.03, 0, 9, 260],
    ].forEach(([rx, ry, rz, rw, rd]) => {
      const road = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(rx, ry, rz);
      road.receiveShadow = true;
      towerGroup.add(road);
    });

    // Elevated Granite Sidewalks flanking the Plaza
    [
      [0, -0.01, 26.2, 54, 1.4],
      [0, -0.01, -26.2, 54, 1.4],
      [26.2, -0.01, 0, 1.4, 54],
      [-26.2, -0.01, 0, 1.4, 54],
    ].forEach(([sx, sy, sz, sw, sd]) => {
      const swMesh = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.1, sd), sidewalkMat);
      swMesh.position.set(sx, sy, sz);
      swMesh.receiveShadow = true;
      towerGroup.add(swMesh);
    });

    // Solid Amber Center Dividers & Dashed White Lane Lines
    const amberLineMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const whiteLineMat = new THREE.MeshBasicMaterial({ color: 0xd4d8de });
    [-31, 31].forEach((rz) => {
      const center = new THREE.Mesh(new THREE.PlaneGeometry(240, 0.18), amberLineMat);
      center.rotation.x = -Math.PI / 2;
      center.position.set(0, -0.012, rz);
      towerGroup.add(center);
      for (let x = -100; x <= 100; x += 9) {
        if (Math.abs(Math.abs(x) - 31) < 6) continue;
        const d1 = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.14), whiteLineMat);
        d1.rotation.x = -Math.PI / 2;
        d1.position.set(x, -0.012, rz - 2.4);
        const d2 = d1.clone();
        d2.position.set(x, -0.012, rz + 2.4);
        towerGroup.add(d1, d2);
      }
    });
    [-31, 31].forEach((rx) => {
      const center = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 240), amberLineMat);
      center.rotation.x = -Math.PI / 2;
      center.position.set(rx, -0.01, 0);
      towerGroup.add(center);
      for (let z = -100; z <= 100; z += 9) {
        if (Math.abs(Math.abs(z) - 31) < 6) continue;
        const d1 = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 3.8), whiteLineMat);
        d1.rotation.x = -Math.PI / 2;
        d1.position.set(rx - 2.4, -0.01, z);
        const d2 = d1.clone();
        d2.position.set(rx + 2.4, -0.01, z);
        towerGroup.add(d1, d2);
      }
    });

    // Painted Zebra Crosswalks at Main Intersections
    [
      [25, 31, true],
      [-25, 31, true],
      [25, -31, true],
      [-25, -31, true],
      [31, 25, false],
      [31, -25, false],
      [-31, 25, false],
      [-31, -25, false],
    ].forEach(([cx, cz, vertical]) => {
      for (let s = -3.4; s <= 3.4; s += 1.1) {
        const bar = new THREE.Mesh(
          new THREE.PlaneGeometry(vertical ? 2.4 : 0.55, vertical ? 0.55 : 2.4),
          whiteLineMat
        );
        bar.rotation.x = -Math.PI / 2;
        bar.position.set(Number(cx) + (vertical ? 0 : s), -0.008, Number(cz) + (vertical ? s : 0));
        towerGroup.add(bar);
      }
    });

    // Animated Traffic Light Trails (Headlights + Taillights gliding along avenues)
    interface TrafficCar {
      group: THREE.Group;
      axis: 'x' | 'z';
      dir: 1 | -1;
      speed: number;
      pos: number;
    }
    const trafficCars: TrafficCar[] = [];
    const carBodyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.7 });
    const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
    const taillightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const carGeo = new THREE.BoxGeometry(2.2, 0.55, 1.05);
    const lightBarGeo = new THREE.BoxGeometry(0.14, 0.16, 0.85);

    const spawnCar = (axis: 'x' | 'z', laneCoord: number, startPos: number, dir: 1 | -1, speed: number) => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(carGeo, carBodyMat);
      body.position.y = 0.32;
      g.add(body);
      const head = new THREE.Mesh(lightBarGeo, headlightMat);
      head.position.set(1.12, 0.3, 0);
      const tail = new THREE.Mesh(lightBarGeo, taillightMat);
      tail.position.set(-1.12, 0.3, 0);
      g.add(head, tail);
      if (axis === 'x') {
        g.position.set(startPos, 0, laneCoord);
        g.rotation.y = dir === 1 ? 0 : Math.PI;
      } else {
        g.position.set(laneCoord, 0, startPos);
        g.rotation.y = dir === 1 ? -Math.PI / 2 : Math.PI / 2;
      }
      towerGroup.add(g);
      trafficCars.push({ group: g, axis, dir, speed, pos: startPos });
    };

    [-80, -35, 10, 55].forEach((p, i) => {
      spawnCar('x', 33.2, p, 1, 11 + i * 0.8);
      spawnCar('x', 28.8, -p, -1, 12 + i * 0.6);
      spawnCar('x', -28.8, p - 15, 1, 10 + i * 0.7);
      spawnCar('z', 33.2, p, 1, 11.5 + i * 0.5);
      spawnCar('z', 28.8, -p, -1, 10.5 + i * 0.7);
      spawnCar('z', -28.8, p + 12, 1, 12 + i * 0.5);
    });

    // Micro-Detailed 2050 Travertine PBR Plaza, Drainage Channels & Stepping Pads
    const plaza = new THREE.Mesh(
      new THREE.BoxGeometry(52, 0.5, 52),
      new THREE.MeshStandardMaterial({
        map: travertinePBR.map,
        bumpMap: travertinePBR.bumpMap,
        bumpScale: 0.018,
        roughnessMap: travertinePBR.roughnessMap,
        roughness: 0.82,
        metalness: 0.04,
      })
    );
    plaza.position.y = -0.25;
    plaza.receiveShadow = true;
    towerGroup.add(plaza);

    // Dark Basalt Drainage Channels & Expansion Joints
    const basaltMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
    [
      [0, 0.006, 24.2, 48, 0.32],
      [0, 0.006, -24.2, 48, 0.32],
    ].forEach(([dx, dy, dz, dw, dd]) => {
      const drain = new THREE.Mesh(new THREE.BoxGeometry(dw, 0.02, dd), basaltMat);
      drain.position.set(dx, dy, dz);
      drain.receiveShadow = true;
      towerGroup.add(drain);
    });

    // Recessed Plaza Stepping Pads Leading Toward Tower Lobby
    const stepPadMat = new THREE.MeshStandardMaterial({ color: 0xd6d1c7, roughness: 0.68 });
    [16.2, 18.0, 19.8, 21.6].forEach((sz) => {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.04, 1.1), stepPadMat);
      pad.position.set(0, 0.02, sz);
      pad.receiveShadow = true;
      towerGroup.add(pad);
    });

    // Crisp Raised Dark-Slate Curb around Plaza Perimeter
    const curb = new THREE.Mesh(
      new THREE.BoxGeometry(53.2, 0.18, 53.2),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.62 })
    );
    curb.position.y = -0.07;
    curb.receiveShadow = true;
    towerGroup.add(curb);

    // 1. REALISTIC WATER — Sleek Reflective Dark-Teal Architectural Reflecting Pool
    const poolCoping = new THREE.Mesh(
      new THREE.BoxGeometry(19.4, 0.3, 7.4),
      new THREE.MeshStandardMaterial({ color: 0x18202c, roughness: 0.42, metalness: 0.15 })
    );
    poolCoping.position.set(0, 0.06, 11.5);
    poolCoping.castShadow = true;
    poolCoping.receiveShadow = true;
    towerGroup.add(poolCoping);

    // Recessed Warm-White Underwater LED Perimeter Glow Strip
    const poolLedMat = new THREE.MeshStandardMaterial({
      color: 0xfff3db,
      emissive: 0xffe4b5,
      emissiveIntensity: 0.9,
    });
    [
      [0, 0.18, 14.55, 18.2, 0.05],
      [0, 0.18, 8.45, 18.2, 0.05],
    ].forEach(([lx, ly, lz, lw, ld]) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(lw, 0.04, ld), poolLedMat);
      strip.position.set(lx, ly, lz);
      towerGroup.add(strip);
    });

    const poolWaterMat = new THREE.MeshStandardMaterial({
      color: 0x0f2a3a,
      roughness: 0.08,
      metalness: 0.85,
      envMapIntensity: 1.55,
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(18.2, 6.2), poolWaterMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.22, 11.5);
    pool.receiveShadow = true;
    towerGroup.add(pool);

    // 2. REALISTIC BOTANICAL TREES (Curved Trunks + Alpha-Masked Leaf-Card Canopies)
    const barkMat = new THREE.MeshStandardMaterial({
      map: barkPBR.map,
      bumpMap: barkPBR.bumpMap,
      bumpScale: 0.03,
      roughness: 0.92,
    });
    const leafCardGeo = new THREE.PlaneGeometry(1.55, 1.55);
    const leafCardMats = [0x3d5a34, 0x4f6d42, 0x2f4729].map(
      (col) =>
        new THREE.MeshStandardMaterial({
          map: leafClusterTex,
          color: col,
          alphaTest: 0.45,
          side: THREE.DoubleSide,
          roughness: 0.86,
        })
    );
    const treeCanopies: THREE.Group[] = [];

    const addBotanicalTree = (tx: number, tz: number, sc: number, idx: number) => {
      const tree = new THREE.Group();
      const trunkCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.08 * (idx % 2 === 0 ? 1 : -1), 1.3, 0.05),
        new THREE.Vector3(0, 2.7, -0.04),
      ]);
      const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 8, 0.16, 7, false), barkMat);
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      tree.add(trunk);

      const canopyGroup = new THREE.Group();
      [
        [0.65, 2.9, 0.35, 0.55, 0.4],
        [-0.65, 3.0, -0.3, -0.55, -0.3],
        [0.25, 3.2, -0.55, 0.3, -0.5],
        [-0.3, 2.8, 0.55, -0.35, 0.45],
      ].forEach(([bx, by, bz, rz, rx], bIdx) => {
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.09, 1.35, 6), barkMat);
        branch.position.set(bx * 0.45, by - 0.5, bz * 0.45);
        branch.rotation.set(rx, 0, rz);
        branch.castShadow = true;
        tree.add(branch);

        // Crossed botanical leaf cards at the end of each branch
        const mat = leafCardMats[(idx + bIdx) % leafCardMats.length];
        [0, Math.PI / 3, (2 * Math.PI) / 3].forEach((rotY) => {
          const card = new THREE.Mesh(leafCardGeo, mat);
          card.position.set(bx, by + 0.15, bz);
          card.rotation.set((bIdx - 1.5) * 0.22, rotY + idx * 0.5, 0);
          card.castShadow = true;
          card.receiveShadow = true;
          canopyGroup.add(card);
        });
      });

      // Crown apex leaf cards
      [0, Math.PI / 2].forEach((rotY) => {
        const topCard = new THREE.Mesh(leafCardGeo, leafCardMats[idx % leafCardMats.length]);
        topCard.position.set(0, 3.65, 0);
        topCard.rotation.set(0.18, rotY, 0);
        topCard.castShadow = true;
        canopyGroup.add(topCard);
      });

      tree.add(canopyGroup);
      treeCanopies.push(canopyGroup);
      tree.position.set(tx, 0, tz);
      tree.scale.setScalar(sc);
      towerGroup.add(tree);
    };

    const plazaTreeSpecs: Array<[number, number, number]> = [
      [-21, 18, 1.05],
      [-21, 6, 0.95],
      [-21, -8, 1.08],
      [-21, -19, 0.96],
      [21, 18, 1.0],
      [21, 6, 1.06],
      [21, -8, 0.92],
      [21, -19, 1.02],
      [-13, 21, 0.95],
      [13, 21, 0.98],
    ];

    // Dense roadside tree boulevards along main avenues (x = ±25, z = ±25, and outer sidewalks)
    const boulevardTreeSpecs: Array<[number, number, number]> = [];
    const boulevardOffsets = [-21, -13, -5, 5, 13, 21];
    boulevardOffsets.forEach((p, i) => {
      const s1 = 0.85 + ((i * 7) % 6) * 0.1;
      const s2 = 0.9 + ((i * 5) % 6) * 0.09;
      boulevardTreeSpecs.push([p, 25, s1], [p, -25, s2], [25, p, s2], [-25, p, s1]);
    });
    const outerOffsets = [-56, -45, -18, -7, 7, 18, 45, 56];
    outerOffsets.forEach((p, i) => {
      const s1 = 0.95 + ((i * 3) % 5) * 0.1;
      const s2 = 0.92 + ((i * 4) % 5) * 0.11;
      boulevardTreeSpecs.push([p, 37.5, s1], [p, -37.5, s2], [37.5, p, s2], [-37.5, p, s1]);
    });

    [...plazaTreeSpecs, ...boulevardTreeSpecs].forEach(([tx, tz, sc], idx) => {
      addBotanicalTree(tx, tz, sc, idx);
    });

    // Manicured Ornamental Shrub Beds, Dark Soil Mulch & Slatted Teak Cantilever Benches
    const planterMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
    const mulchMat = new THREE.MeshStandardMaterial({ color: 0x261c15, roughness: 0.98 });
    const grassCardMat = leafCardMats[1];
    const teakMat = new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.58 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 });

    [
      [-15, 11.5],
      [15, 11.5],
      [-15, -14],
      [15, -14],
    ].forEach(([px, pz]) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.42, 1.7), planterMat);
      box.position.set(px, 0.21, pz);
      box.castShadow = true;
      box.receiveShadow = true;
      towerGroup.add(box);

      const mulch = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.04, 1.35), mulchMat);
      mulch.position.set(px, 0.42, pz);
      towerGroup.add(mulch);

      // Ornamental architectural grasses inside planter
      for (let gx = -2.1; gx <= 2.1; gx += 0.7) {
        const tuft = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.65), grassCardMat);
        tuft.position.set(px + gx, 0.7, pz);
        tuft.rotation.y = gx * 0.8;
        tuft.castShadow = true;
        towerGroup.add(tuft);
      }
    });

    // Slatted Teak-Wood + Brushed-Steel Cantilever Benches with Warm LED Under-Glow
    [
      [-11.8, 11.5, Math.PI / 2],
      [11.8, 11.5, -Math.PI / 2],
    ].forEach(([bx, bz, rotY]) => {
      const bench = new THREE.Group();
      for (let s = -0.22; s <= 0.22; s += 0.11) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.04, 0.08), teakMat);
        slat.position.set(0, 0.44, s);
        slat.castShadow = true;
        bench.add(slat);
      }
      [-0.75, 0.75].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.48), steelMat);
        leg.position.set(lx, 0.21, 0);
        leg.castShadow = true;
        bench.add(leg);
      });
      const underGlow = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.02, 0.08), poolLedMat);
      underGlow.position.set(0, 0.4, 0);
      bench.add(underGlow);

      bench.position.set(bx, 0, bz);
      bench.rotation.y = rotY;
      towerGroup.add(bench);
    });

    // Upgraded Bollard Path Lights with Frosted Lens & Radial Ground Glow Pools
    const bollardMat = new THREE.MeshStandardMaterial({ color: 0x0f2442, roughness: 0.35, metalness: 0.65 });
    const bollardLensMat = new THREE.MeshStandardMaterial({
      color: 0xfff3d6,
      emissive: 0xffe4b5,
      emissiveIntensity: 0.95,
    });
    const groundGlowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      color: 0xffe4b5,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });

    [
      [-10.5, 16.2],
      [10.5, 16.2],
      [-10.5, 6.8],
      [10.5, 6.8],
      [-18, 22.5],
      [18, 22.5],
    ].forEach(([bx, bz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.85, 8), bollardMat);
      post.position.set(bx, 0.42, bz);
      post.castShadow = true;
      towerGroup.add(post);

      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.14, 8), bollardLensMat);
      lens.position.set(bx, 0.78, bz);
      towerGroup.add(lens);

      const glowPool = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), groundGlowMat);
      glowPool.rotation.x = -Math.PI / 2;
      glowPool.position.set(bx, 0.015, bz);
      towerGroup.add(glowPool);
    });

    // 2. GOLDEN STREETLAMPS & WARM RADIAL POOLS ALONG SIDEWALKS
    const lampPoleMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.7 });
    const streetLampGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffbe55,
      emissive: 0xffbe55,
      emissiveIntensity: 0.6,
    });
    const streetPoolGlowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      color: 0xffb84d,
      transparent: true,
      opacity: 0.1,
      depthWrite: false,
    });

    const addStreetLamp = (x: number, z: number, armRotY: number) => {
      const g = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 5.2, 8), lampPoleMat);
      pole.position.y = 2.6;
      pole.castShadow = true;
      g.add(pole);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.1), lampPoleMat);
      arm.position.set(0.65, 5.15, 0);
      g.add(arm);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.22), streetLampGlowMat);
      head.position.set(1.2, 5.08, 0);
      g.add(head);

      const poolLight = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5), streetPoolGlowMat);
      poolLight.rotation.x = -Math.PI / 2;
      poolLight.position.set(1.2, 0.012, 0);
      g.add(poolLight);

      g.position.set(x, 0, z);
      g.rotation.y = armRotY;
      towerGroup.add(g);
    };

    [-18, -6, 6, 18].forEach((p) => {
      addStreetLamp(p, 26.2, -Math.PI / 2);
      addStreetLamp(p, -26.2, Math.PI / 2);
      addStreetLamp(26.2, p, 0);
      addStreetLamp(-26.2, p, Math.PI);
    });

    // Curved Elevated Highways & Long-Exposure Light Trails (La Defense Vibe)
    const highwayDeckMat = new THREE.MeshStandardMaterial({
      map: asphaltTex,
      color: 0xf0f2f5,
      roughness: 0.58,
      metalness: 0.1,
    });
    const parapetRailMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65 });
    const goldTrailMat = new THREE.MeshBasicMaterial({
      map: goldTrailTex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const redTrailMat = new THREE.MeshBasicMaterial({
      map: redTrailTex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const addCurvedHighway = (pts: THREE.Vector3[], width: number) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const segs = 48;
      const frames = curve.computeFrenetFrames(segs, false);
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];
      const halfW = width / 2;

      for (let i = 0; i <= segs; i++) {
        const p = curve.getPointAt(i / segs);
        const binorm = new THREE.Vector3().crossVectors(frames.tangents[i], new THREE.Vector3(0, 1, 0)).normalize();
        const left = p.clone().addScaledVector(binorm, -halfW);
        const right = p.clone().addScaledVector(binorm, halfW);
        positions.push(left.x, left.y, left.z, right.x, right.y, right.z);
        uvs.push(0, i / 4, 1, i / 4);
        if (i < segs) {
          const a = i * 2;
          const b = a + 1;
          const c = a + 2;
          const d = a + 3;
          indices.push(a, b, c, b, d, c);
        }
      }
      const deckGeo = new THREE.BufferGeometry();
      deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      deckGeo.setIndex(indices);
      deckGeo.computeVertexNormals();
      const deck = new THREE.Mesh(deckGeo, highwayDeckMat);
      deck.receiveShadow = true;
      towerGroup.add(deck);

      // Subtle concrete parapet curb & long-exposure light-trail ribbons
      const baseTube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 48, 0.16, 6, false),
        parapetRailMat
      );
      baseTube.position.y = -0.15;
      towerGroup.add(baseTube);

      [-1.4, -0.5].forEach((offset) => {
        const trailPts = pts.map((v) => new THREE.Vector3(v.x, v.y + 0.18, v.z + offset));
        const trail = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trailPts), 56, 0.11, 5, false),
          goldTrailMat
        );
        towerGroup.add(trail);
      });
      [0.6, 1.5].forEach((offset) => {
        const trailPts = pts.map((v) => new THREE.Vector3(v.x, v.y + 0.18, v.z + offset));
        const trail = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trailPts), 56, 0.11, 5, false),
          redTrailMat
        );
        towerGroup.add(trail);
      });
    };

    addCurvedHighway(
      [
        new THREE.Vector3(-85, 0.15, 42),
        new THREE.Vector3(-32, 1.4, 34),
        new THREE.Vector3(0, 2.2, 31),
        new THREE.Vector3(36, 1.6, 35),
        new THREE.Vector3(88, 0.2, 46),
      ],
      8.5
    );
    addCurvedHighway(
      [
        new THREE.Vector3(-80, 2.8, 22),
        new THREE.Vector3(-38, 3.6, 28),
        new THREE.Vector3(8, 3.2, 39),
        new THREE.Vector3(52, 2.0, 48),
        new THREE.Vector3(92, 0.4, 58),
      ],
      6.5
    );

    // 3. LUXURY ARCHITECTURAL GLASS SKYLINE (4 Distinct Silhouettes & Realistic Curtain-Wall Tones)
    const cityGlassMats = [
      glassObsidianTex,
      glassBronzeTex,
      glassSapphireTex,
      glassTealTex,
    ].map(
      (albedoTex) =>
        new THREE.MeshPhysicalMaterial({
          map: albedoTex,
          color: 0xffffff,
          emissive: new THREE.Color('#FFB84D'),
          emissiveMap: emissiveWindowTex,
          emissiveIntensity: 0.0,
          metalness: 0.45,
          roughness: 0.14,
          envMapIntensity: 1.8,
          clearcoat: 0.6,
          clearcoatRoughness: 0.12,
        })
    );

    const parapetMat = new THREE.MeshStandardMaterial({
      color: 0x6b727c,
      roughness: 0.65,
      metalness: 0.25,
    });
    const atriumCoreMat = new THREE.MeshStandardMaterial({
      color: 0x525a64,
      roughness: 0.55,
      metalness: 0.35,
    });
    const rooftopGreenMat = new THREE.MeshStandardMaterial({
      color: 0x3d5a34,
      roughness: 0.9,
      metalness: 0.0,
    });
    const cityCrownLedMat = new THREE.MeshStandardMaterial({
      color: 0xffd27d,
      emissive: 0xffb84d,
      emissiveIntensity: 0.0,
    });

    const createGlassBoxGeo = (w: number, h: number, d: number) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const uv = geo.attributes.uv;
      // BoxGeometry vertex order: +X (0..3), -X (4..7), +Y (8..11), -Y (12..15), +Z (16..19), -Z (20..23)
      for (let i = 0; i < uv.count; i++) {
        const u = uv.getX(i);
        const v = uv.getY(i);
        if (i < 8) {
          uv.setXY(i, u * (d / 12), v * (h / 26));
        } else if (i < 16) {
          uv.setXY(i, u * 0.05, v * 0.05);
        } else {
          uv.setXY(i, u * (w / 12), v * (h / 26));
        }
      }
      uv.needsUpdate = true;
      return geo;
    };

    const addGlassMesh = (
      parent: THREE.Group,
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number
    ) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    type TowerArchetype = 'setback' | 'monolith' | 'twin' | 'curved';
    interface SkylineSpec {
      x: number;
      z: number;
      w: number;
      d: number;
      h: number;
      rotY: number;
      type: TowerArchetype;
      tone: number; // 0: Obsidian, 1: Bronze, 2: Sapphire, 3: Teal
    }

    const skylineSpecs: SkylineSpec[] = [
      // Midground North & Framing Towers
      { x: -16, z: -48, w: 12.5, d: 10.5, h: 44, rotY: 0.08, type: 'setback', tone: 2 },
      { x: 14, z: -49, w: 11.5, d: 10.0, h: 38, rotY: -0.06, type: 'twin', tone: 1 },
      { x: -48, z: -47, w: 12.0, d: 10.5, h: 35, rotY: 0.14, type: 'monolith', tone: 0 },
      { x: 48, z: -47, w: 12.5, d: 10.0, h: 36, rotY: -0.12, type: 'setback', tone: 3 },
      // Midground West & East Avenues
      { x: -49, z: -11, w: 11.0, d: 12.5, h: 30, rotY: 0.05, type: 'twin', tone: 1 },
      { x: 49, z: -12, w: 11.5, d: 11.5, h: 32, rotY: -0.05, type: 'monolith', tone: 2 },
      { x: -48, z: 14, w: 10.5, d: 10.5, h: 26, rotY: 0.1, type: 'setback', tone: 3 },
      { x: 48, z: 14, w: 10.5, d: 10.0, h: 25, rotY: -0.09, type: 'monolith', tone: 0 },
      // Far-North Background Skyline (including 2 wide elliptical curved glass towers)
      { x: -48, z: -82, w: 14.0, d: 12.0, h: 48, rotY: 0.06, type: 'twin', tone: 2 },
      { x: -16, z: -84, w: 10.5, d: 10.5, h: 52, rotY: 0.18, type: 'curved', tone: 0 },
      { x: 18, z: -85, w: 14.5, d: 12.5, h: 55, rotY: -0.04, type: 'setback', tone: 1 },
      { x: 50, z: -81, w: 10.0, d: 10.0, h: 45, rotY: -0.22, type: 'curved', tone: 3 },
      // Outer Flanks
      { x: -81, z: -44, w: 12.5, d: 11.5, h: 39, rotY: 0.12, type: 'monolith', tone: 1 },
      { x: 81, z: -44, w: 12.5, d: 11.0, h: 37, rotY: -0.1, type: 'twin', tone: 0 },
      { x: 80, z: 6, w: 11.0, d: 10.5, h: 29, rotY: 0.07, type: 'monolith', tone: 2 },
    ];

    const addRooftopDetails = (
      parent: THREE.Group,
      rw: number,
      rd: number,
      topY: number,
      idx: number
    ) => {
      // Subtle architectural mechanical penthouse enclosure
      const mech = new THREE.Mesh(
        new THREE.BoxGeometry(rw * 0.36, 1.35, rd * 0.34),
        parapetMat
      );
      mech.position.set(-rw * 0.16, topY + 0.68, -rd * 0.14);
      mech.castShadow = true;
      mech.receiveShadow = true;
      parent.add(mech);

      // Rooftop greenery terrace patch
      const greenPatch = new THREE.Mesh(
        new THREE.BoxGeometry(rw * 0.32, 0.22, rd * 0.28),
        rooftopGreenMat
      );
      greenPatch.position.set(rw * 0.18, topY + 0.12, rd * 0.16);
      greenPatch.receiveShadow = true;
      parent.add(greenPatch);

      const shrub = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(rw, rd) * 0.22, 0.85),
        leafCardMats[idx % leafCardMats.length]
      );
      shrub.position.set(rw * 0.18, topY + 0.55, rd * 0.16);
      shrub.rotation.y = idx * 0.7;
      parent.add(shrub);
    };

    skylineSpecs.forEach(({ x, z, w, d, h, rotY, type, tone }, sIdx) => {
      const bGroup = new THREE.Group();
      bGroup.position.set(x, 0, z);
      bGroup.rotation.y = rotY;
      const glassMat = cityGlassMats[tone % cityGlassMats.length];

      if (type === 'setback') {
        // Wider podium base -> mid shaft -> sleek upper shaft -> recessed crown
        const h1 = h * 0.24;
        const h2 = h * 0.44;
        const h3 = h * 0.32;
        addGlassMesh(bGroup, createGlassBoxGeo(w * 1.24, h1, d * 1.24), glassMat, 0, h1 / 2, 0);
        addGlassMesh(bGroup, createGlassBoxGeo(w, h2, d), glassMat, 0, h1 + h2 / 2, 0);
        addGlassMesh(
          bGroup,
          createGlassBoxGeo(w * 0.74, h3, d * 0.74),
          glassMat,
          0,
          h1 + h2 + h3 / 2,
          0
        );
        const crown = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.62, 1.1, d * 0.62),
          parapetMat
        );
        crown.position.y = h + 0.55;
        bGroup.add(crown);
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.64, 0.16, d * 0.64),
          cityCrownLedMat
        );
        led.position.y = h + 1.12;
        bGroup.add(led);
        addRooftopDetails(bGroup, w * 0.74, d * 0.74, h, sIdx);
      } else if (type === 'monolith') {
        // Crisp rectangular high-rise with recessed mechanical floor & rooftop parapet rim
        const lowerH = h * 0.66;
        const mechH = 1.4;
        const upperH = h - lowerH - mechH;
        addGlassMesh(bGroup, createGlassBoxGeo(w, lowerH, d), glassMat, 0, lowerH / 2, 0);
        const mechBand = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.94, mechH, d * 0.94),
          parapetMat
        );
        mechBand.position.y = lowerH + mechH / 2;
        bGroup.add(mechBand);
        addGlassMesh(
          bGroup,
          createGlassBoxGeo(w, upperH, d),
          glassMat,
          0,
          lowerH + mechH + upperH / 2,
          0
        );
        const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.7, d + 0.3), parapetMat);
        parapet.position.y = h + 0.35;
        bGroup.add(parapet);
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.1, 0.14, d + 0.1),
          cityCrownLedMat
        );
        led.position.y = h + 0.74;
        bGroup.add(led);
        addRooftopDetails(bGroup, w, d, h, sIdx);
      } else if (type === 'twin') {
        // Two offset rectangular glass volumes joined by a recessed vertical atrium core
        const wingW = w * 0.44;
        const wingD = d * 0.86;
        const hLeft = h;
        const hRight = h * 0.84;
        addGlassMesh(
          bGroup,
          createGlassBoxGeo(wingW, hLeft, wingD),
          glassMat,
          -w * 0.28,
          hLeft / 2,
          -d * 0.08
        );
        addGlassMesh(
          bGroup,
          createGlassBoxGeo(wingW, hRight, wingD),
          glassMat,
          w * 0.28,
          hRight / 2,
          d * 0.08
        );
        const core = new THREE.Mesh(
          new THREE.BoxGeometry(w * 0.28, h * 0.8, d * 0.62),
          atriumCoreMat
        );
        core.position.y = (h * 0.8) / 2;
        core.castShadow = true;
        core.receiveShadow = true;
        bGroup.add(core);

        const capL = new THREE.Mesh(
          new THREE.BoxGeometry(wingW + 0.2, 0.55, wingD + 0.2),
          parapetMat
        );
        capL.position.set(-w * 0.28, hLeft + 0.27, -d * 0.08);
        bGroup.add(capL);
        const capR = new THREE.Mesh(
          new THREE.BoxGeometry(wingW + 0.2, 0.55, wingD + 0.2),
          parapetMat
        );
        capR.position.set(w * 0.28, hRight + 0.27, d * 0.08);
        bGroup.add(capR);
        addRooftopDetails(bGroup, wingW, wingD, hLeft, sIdx);
      } else {
        // Sleek wide elliptical curved glass tower (subtle background accent)
        const cylGeo = new THREE.CylinderGeometry(w, w * 1.02, h, 36);
        const uv = cylGeo.attributes.uv;
        for (let i = 0; i < uv.count; i++) {
          uv.setXY(i, uv.getX(i) * 2.4, uv.getY(i) * (h / 26));
        }
        uv.needsUpdate = true;
        const cyl = addGlassMesh(bGroup, cylGeo, glassMat, 0, h / 2, 0);
        cyl.scale.set(1.55, 1, 0.78);

        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(w * 0.94, w * 0.98, 0.6, 36),
          parapetMat
        );
        cap.position.y = h + 0.3;
        cap.scale.set(1.55, 1, 0.78);
        bGroup.add(cap);

        const crownLed = new THREE.Mesh(
          new THREE.CylinderGeometry(w * 0.96, w * 0.96, 0.16, 36),
          cityCrownLedMat
        );
        crownLed.position.y = h + 0.64;
        crownLed.scale.set(1.55, 1, 0.78);
        bGroup.add(crownLed);
        addRooftopDetails(bGroup, w * 1.1, d * 0.85, h + 0.55, sIdx);
      }

      towerGroup.add(bGroup);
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

    // 24 Floor Slabs, Gunmetal Mullions, Recessed Interiors & Sapphire Curtain Wall
    const getFloorScaleXZ = (f: number): [number, number] => {
      if (f <= 4) return [1.16, 1.14]; // Wider monumental podium (Floors 1-5)
      if (f <= 10) return [1.04, 1.02]; // Lower-mid shaft (Floors 6-11)
      if (f === 11) return [0.9, 0.9]; // Recessed mid-tower Sky-Lounge (Floor 12)
      if (f <= 18) return [1.0, 1.0]; // Full-width upper shaft (Floors 13-19, Suite 18A at f=17)
      // Sculpted tapering crown setback tiers (Floors 20-24)
      const step = f - 18; // 1..5
      const s = 1.0 - step * 0.065; // 0.935 .. 0.675
      return [s, s];
    };

    const floorItems: Array<{
      unit: THREE.Group;
      facadeGroup: THREE.Group;
      fGlassMat: THREE.MeshPhysicalMaterial;
      interiorShell: THREE.Mesh | null;
      scaleX: number;
      scaleZ: number;
      index: number;
    }> = [];

    const colCoords = [
      [-5.5, -4.3],
      [0, -4.3],
      [5.5, -4.3],
      [-5.5, 0],
      [5.5, 0],
      [-5.5, 4.3],
      [0, 4.3],
      [5.5, 4.3],
    ];
    const slabGeo = new THREE.BoxGeometry(TOWER_W - 0.12, 0.08, TOWER_D - 0.12);
    const trimGeo = new THREE.BoxGeometry(TOWER_W + 0.06, 0.045, TOWER_D + 0.06);
    const colGeo = new THREE.BoxGeometry(0.22, FLOOR_H, 0.22);
    const cornerFinGeo = new THREE.BoxGeometry(0.32, FLOOR_H, 0.32);
    const mullionFBGeo = new THREE.BoxGeometry(0.07, FLOOR_H, 0.09);
    const mullionLRGeo = new THREE.BoxGeometry(0.09, FLOOR_H, 0.07);
    const glassFrontGeo = new THREE.PlaneGeometry(TOWER_W, FLOOR_H - 0.05);
    const glassSideGeo = new THREE.PlaneGeometry(TOWER_D, FLOOR_H - 0.05);
    const lobbyGlassMat = matGlass.clone();
    lobbyGlassMat.opacity = 0.26;

    // 4-row UV geometries for recessed interior shells (so each floor shows 1 distinct 6-bay row)
    const interiorRowGeos = [0, 1, 2, 3].map((rowIdx) => {
      const geo = new THREE.BoxGeometry(TOWER_W - 0.8, FLOOR_H - 0.14, TOWER_D - 0.8);
      const uv = geo.attributes.uv;
      const vMin = rowIdx * 0.25;
      const vMax = (rowIdx + 1) * 0.25;
      for (let i = 0; i < uv.count; i++) {
        const u = uv.getX(i);
        const v = uv.getY(i);
        if (i >= 8 && i < 16) {
          // Top/bottom caps: sample dark slate corner
          uv.setXY(i, 0.01, 0.01);
        } else {
          uv.setXY(i, u, vMin + v * (vMax - vMin));
        }
      }
      uv.needsUpdate = true;
      return geo;
    });

    const SKY_LOUNGE_FLOOR = 11; // Floor 12 (0-indexed)

    for (let f = 0; f < FLOORS; f++) {
      const unit = new THREE.Group();
      unit.position.y = f * FLOOR_H;

      const isLobbyLower = f === 0;
      const isLobbyUpper = f === 1;
      const isPodiumTop = f === 4;
      const isSkyLounge = f === SKY_LOUNGE_FLOOR;
      const [scaleX, scaleZ] = getFloorScaleXZ(f);
      unit.scale.set(scaleX, 1, scaleZ);

      // Omit intermediate slab on f=0 so Floors 1-2 form a grand double-height glass lobby
      if (!isLobbyLower) {
        const slab = new THREE.Mesh(slabGeo, matConcrete);
        slab.position.y = FLOOR_H;
        slab.castShadow = true;
        slab.receiveShadow = true;
        unit.add(slab);

        const trimMat =
          isLobbyUpper || isPodiumTop || isSkyLounge || f >= 19
            ? matChampagneTrim
            : matSlabEdge;
        const trim = new THREE.Mesh(trimGeo, trimMat);
        trim.position.y = FLOOR_H - 0.025;
        unit.add(trim);
      }

      // Interior structural columns
      colCoords.forEach(([cx, cz]) => {
        const col = new THREE.Mesh(colGeo, matGunmetal);
        col.position.set(cx, FLOOR_H / 2, cz);
        col.castShadow = true;
        unit.add(col);
      });

      const facadeGroup = new THREE.Group();

      // 4 Bold Vertical Corner Accent Fins
      [
        [-TOWER_W / 2, -TOWER_D / 2],
        [TOWER_W / 2, -TOWER_D / 2],
        [-TOWER_W / 2, TOWER_D / 2],
        [TOWER_W / 2, TOWER_D / 2],
      ].forEach(([fx, fz]) => {
        const fin = new THREE.Mesh(cornerFinGeo, matGunmetal);
        fin.position.set(fx, FLOOR_H / 2, fz);
        fin.castShadow = true;
        facadeGroup.add(fin);
      });

      // Vertical Structural Mullions dividing each face into 6 clean glass bays
      for (let b = 1; b < 6; b++) {
        const mx = -TOWER_W / 2 + (TOWER_W / 6) * b;
        const mFront = new THREE.Mesh(mullionFBGeo, matGunmetal);
        mFront.position.set(mx, FLOOR_H / 2, TOWER_D / 2 + 0.02);
        facadeGroup.add(mFront);

        const mBack = new THREE.Mesh(mullionFBGeo, matGunmetal);
        mBack.position.set(mx, FLOOR_H / 2, -TOWER_D / 2 - 0.02);
        facadeGroup.add(mBack);

        const mz = -TOWER_D / 2 + (TOWER_D / 6) * b;
        const mRight = new THREE.Mesh(mullionLRGeo, matGunmetal);
        mRight.position.set(TOWER_W / 2 + 0.02, FLOOR_H / 2, mz);
        facadeGroup.add(mRight);

        const mLeft = new THREE.Mesh(mullionLRGeo, matGunmetal);
        mLeft.position.set(-TOWER_W / 2 - 0.02, FLOOR_H / 2, mz);
        facadeGroup.add(mLeft);
      }

      // Recessed Interior Room Backdrop Shell (0.4 units behind glass)
      let interiorShell: THREE.Mesh | null = null;
      if (isLobbyLower || isLobbyUpper) {
        // Grand lobby warm golden ceiling glow at top of double-height space
        if (isLobbyUpper) {
          const lobbyCeiling = new THREE.Mesh(
            new THREE.PlaneGeometry(TOWER_W - 1.0, TOWER_D - 1.0),
            matGoldLed
          );
          lobbyCeiling.rotation.x = Math.PI / 2;
          lobbyCeiling.position.y = FLOOR_H - 0.06;
          unit.add(lobbyCeiling);
        }
      } else {
        interiorShell = new THREE.Mesh(interiorRowGeos[f % 4], matHeroInterior);
        interiorShell.position.y = FLOOR_H / 2;
        unit.add(interiorShell);
      }

      // Sky-Lounge terrace greenery & warm ceiling glow (Floor 12)
      if (isSkyLounge) {
        const loungeCeiling = new THREE.Mesh(
          new THREE.PlaneGeometry(TOWER_W - 1.2, TOWER_D - 1.2),
          matGoldLed
        );
        loungeCeiling.rotation.x = Math.PI / 2;
        loungeCeiling.position.y = FLOOR_H - 0.06;
        unit.add(loungeCeiling);

        [
          [-4.2, 4.95],
          [4.2, 4.95],
          [-4.2, -4.95],
          [4.2, -4.95],
        ].forEach(([gx, gz], idx) => {
          const shrub = new THREE.Mesh(
            new THREE.PlaneGeometry(0.95, 0.75),
            leafCardMats[idx % leafCardMats.length]
          );
          shrub.position.set(gx, 0.38, gz);
          unit.add(shrub);
        });
      }

      // Outer Sapphire-Blue Glass Curtain Wall
      const baseGlass = isLobbyLower || isLobbyUpper ? lobbyGlassMat : matGlass;
      const fGlassMat = f === HERO_FLOOR_IDX ? baseGlass.clone() : baseGlass;

      const gFront = new THREE.Mesh(glassFrontGeo, fGlassMat);
      gFront.position.set(0, FLOOR_H / 2, TOWER_D / 2 + 0.04);
      facadeGroup.add(gFront);

      const gBack = new THREE.Mesh(glassFrontGeo, baseGlass);
      gBack.position.set(0, FLOOR_H / 2, -TOWER_D / 2 - 0.04);
      gBack.rotation.y = Math.PI;
      facadeGroup.add(gBack);

      const gRight = new THREE.Mesh(glassSideGeo, baseGlass);
      gRight.position.set(TOWER_W / 2 + 0.04, FLOOR_H / 2, 0);
      gRight.rotation.y = Math.PI / 2;
      facadeGroup.add(gRight);

      const gLeft = new THREE.Mesh(glassSideGeo, baseGlass);
      gLeft.position.set(-TOWER_W / 2 - 0.04, FLOOR_H / 2, 0);
      gLeft.rotation.y = -Math.PI / 2;
      facadeGroup.add(gLeft);

      unit.add(facadeGroup);
      towerGroup.add(unit);
      floorItems.push({ unit, facadeGroup, fGlassMat, interiorShell, scaleX, scaleZ, index: f });
    }

    // Tower Construction Crane (visible during under-construction phase 0s - 17.5s)
    const craneGroup = new THREE.Group();
    const craneMat = new THREE.MeshStandardMaterial({
      color: 0xe5a93c,
      roughness: 0.45,
      metalness: 0.4,
    });
    const craneMast = new THREE.Mesh(new THREE.BoxGeometry(0.75, TOTAL_H + 5.5, 0.75), craneMat);
    craneMast.position.set(2.4, (TOTAL_H + 5.5) / 2, -1.8);
    craneMast.castShadow = true;
    craneGroup.add(craneMast);

    const craneJibGroup = new THREE.Group();
    craneJibGroup.position.set(2.4, TOTAL_H + 5.5, -1.8);
    const craneJib = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.55, 0.65), craneMat);
    craneJib.position.set(3.5, 0, 0);
    craneJib.castShadow = true;
    craneJibGroup.add(craneJib);
    const craneCounterweight = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.1, 1.2),
      matGunmetal
    );
    craneCounterweight.position.set(-3.8, -0.1, 0);
    craneJibGroup.add(craneCounterweight);
    const craneCable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 5.0, 6),
      matGunmetal
    );
    craneCable.position.set(7.5, -2.6, 0);
    craneJibGroup.add(craneCable);
    craneGroup.add(craneJibGroup);
    towerGroup.add(craneGroup);

    // Asymmetric Architectural Vertical Spine Fin & Spire Blade (breaks rectangular silhouette)
    const spineGroup = new THREE.Group();
    const spineBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, TOTAL_H + 3.8, 1.85),
      matGunmetal
    );
    spineBlade.position.set(-TOWER_W * 0.42, (TOTAL_H + 3.8) / 2, TOWER_D * 0.48);
    spineBlade.castShadow = true;
    spineGroup.add(spineBlade);

    const spineGoldLine = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, TOTAL_H + 3.85, 0.14),
      matChampagneTrim
    );
    spineGoldLine.position.set(-TOWER_W * 0.42, (TOTAL_H + 3.85) / 2, TOWER_D * 0.48 + 0.94);
    spineGroup.add(spineGoldLine);
    towerGroup.add(spineGroup);

    // Modern Architectural Grand Lobby Interior & Cantilevered Glass-Steel Arrival Canopy
    const lobbyArrivalGroup = new THREE.Group();
    const lobbyZ = (TOWER_D * 1.14) / 2;

    // 1. Sleek Obsidian Gunmetal & Smoked-Glass Cantilevered Canopy
    const canopyFrame = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.11, 2.6),
      matGunmetal
    );
    canopyFrame.position.set(0, 2.42, lobbyZ + 1.32);
    canopyFrame.castShadow = true;
    lobbyArrivalGroup.add(canopyFrame);

    const canopyGlassInlay = new THREE.Mesh(
      new THREE.BoxGeometry(6.3, 0.04, 2.2),
      new THREE.MeshPhysicalMaterial({
        color: 0x16324f,
        roughness: 0.06,
        metalness: 0.4,
        transparent: true,
        opacity: 0.65,
      })
    );
    canopyGlassInlay.position.set(0, 2.48, lobbyZ + 1.32);
    lobbyArrivalGroup.add(canopyGlassInlay);

    // Thin Champagne-Gold Front Hairline Trim (only on leading edge, not covering top)
    const canopyFrontTrim = new THREE.Mesh(
      new THREE.BoxGeometry(6.84, 0.04, 0.06),
      matChampagneTrim
    );
    canopyFrontTrim.position.set(0, 2.42, lobbyZ + 2.62);
    lobbyArrivalGroup.add(canopyFrontTrim);

    // Warm Recessed LED Strip Under Canopy
    const canopyUnderLed = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.03, 0.12),
      matGoldLed
    );
    canopyUnderLed.position.set(0, 2.35, lobbyZ + 2.3);
    lobbyArrivalGroup.add(canopyUnderLed);

    // Twin Angled Champagne-Gold Tension Tie-Rods
    [-2.8, 2.8].forEach((rx) => {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 2.35, 8),
        matChampagneTrim
      );
      rod.position.set(rx, 3.05, lobbyZ + 1.15);
      rod.rotation.x = Math.PI / 3.2;
      lobbyArrivalGroup.add(rod);
    });

    // Monumental Gunmetal & Brass Entrance Portal + Revolving Glass Door
    const portalLeft = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.38, 0.26), matGunmetal);
    portalLeft.position.set(-2.4, 1.19, lobbyZ + 0.06);
    lobbyArrivalGroup.add(portalLeft);
    const portalRight = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.38, 0.26), matGunmetal);
    portalRight.position.set(2.4, 1.19, lobbyZ + 0.06);
    lobbyArrivalGroup.add(portalRight);
    const portalHeader = new THREE.Mesh(new THREE.BoxGeometry(5.08, 0.24, 0.28), matGunmetal);
    portalHeader.position.set(0, 2.32, lobbyZ + 0.06);
    lobbyArrivalGroup.add(portalHeader);

    const revolvingDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 2.15, 20),
      new THREE.MeshPhysicalMaterial({
        color: 0x16324f,
        roughness: 0.05,
        metalness: 0.35,
        transparent: true,
        opacity: 0.45,
      })
    );
    revolvingDrum.position.set(0, 1.08, lobbyZ + 0.05);
    lobbyArrivalGroup.add(revolvingDrum);

    const revolvingBrassRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.97, 0.97, 0.06, 20),
      matChampagneTrim
    );
    revolvingBrassRing.position.set(0, 2.14, lobbyZ + 0.05);
    lobbyArrivalGroup.add(revolvingBrassRing);
    towerGroup.add(lobbyArrivalGroup);

    // 2. Grand Lobby Interior (Polished Marble Floor, Walnut Core Cladding, Concierge Desk)
    const lobbyInteriorGroup = new THREE.Group();
    const lobbyMarbleFloor = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W * 1.14 - 0.35, 0.08, TOWER_D * 1.14 - 0.35),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.16, metalness: 0.12 })
    );
    lobbyMarbleFloor.position.y = 0.09;
    lobbyMarbleFloor.receiveShadow = true;
    lobbyInteriorGroup.add(lobbyMarbleFloor);

    // Walnut & Brass Core Cladding (conceals raw concrete core & MEP risers at ground level)
    const lobbyCoreClad = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 2.38, 4.1),
      new THREE.MeshStandardMaterial({ color: 0x2c1e16, roughness: 0.55 })
    );
    lobbyCoreClad.position.set(0, 1.22, 0);
    lobbyInteriorGroup.add(lobbyCoreClad);
    const lobbyCoreBrassBand = new THREE.Mesh(
      new THREE.BoxGeometry(5.64, 0.08, 4.14),
      matChampagneTrim
    );
    lobbyCoreBrassBand.position.set(0, 2.2, 0);
    lobbyInteriorGroup.add(lobbyCoreBrassBand);

    // Sculpted Marble Concierge Reception Desk + Warm LED Under-Glow
    const conciergeDesk = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.58, 0.85),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.18 })
    );
    conciergeDesk.position.set(0, 0.42, 2.95);
    lobbyInteriorGroup.add(conciergeDesk);
    const conciergeGlow = new THREE.Mesh(
      new THREE.BoxGeometry(3.3, 0.05, 0.78),
      matGoldLed
    );
    conciergeGlow.position.set(0, 0.14, 2.95);
    lobbyInteriorGroup.add(conciergeGlow);
    towerGroup.add(lobbyInteriorGroup);

    // Sculpted Crown & Recessed Mechanical Penthouse (matched to tapered top floor 0.675x)
    const [topSX, topSZ] = getFloorScaleXZ(FLOORS - 1);
    const crown = new THREE.Group();
    crown.position.y = TOTAL_H + 0.06;
    crown.scale.set(topSX, 1, topSZ);

    const crownRing = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W + 0.36, 0.78, TOWER_D + 0.36),
      matGunmetal
    );
    crownRing.position.y = 0.39;
    crownRing.castShadow = true;
    crown.add(crownRing);

    const mechPenthouse = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W * 0.66, 1.85, TOWER_D * 0.6),
      matGunmetal
    );
    mechPenthouse.position.y = 1.1;
    mechPenthouse.castShadow = true;
    crown.add(mechPenthouse);

    const penthouseGoldTrim = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W * 0.67, 0.07, TOWER_D * 0.61),
      matChampagneTrim
    );
    penthouseGoldTrim.position.y = 2.02;
    crown.add(penthouseGoldTrim);

    const crownGoldHalo = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W + 0.4, 0.07, TOWER_D + 0.4),
      matGoldLed
    );
    crownGoldHalo.position.y = 0.74;
    crown.add(crownGoldHalo);

    // Crisp BTS Crimson Red (#C81E2B) Architectural Light Bar on Crown Parapet
    const crownBeaconMat = new THREE.MeshStandardMaterial({
      color: 0xc81e2b,
      emissive: 0xc81e2b,
      emissiveIntensity: 0.65,
      roughness: 0.25,
    });
    const crownBeacon = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W + 0.42, 0.08, TOWER_D + 0.42),
      crownBeaconMat
    );
    crownBeacon.position.y = 0.82;
    crown.add(crownBeacon);
    [
      [-4.2, -2.5],
      [4.2, -2.5],
      [-4.2, 2.5],
      [4.2, 2.5],
    ].forEach(([tx, tz], idx) => {
      const shrub = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 0.85),
        leafCardMats[idx % leafCardMats.length]
      );
      shrub.position.set(tx, 1.05, tz);
      shrub.rotation.y = idx * 0.9;
      crown.add(shrub);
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
        roughness: 0.56,
        metalness: 0.08,
      })
    );
    oakFloor.position.y = 0.08;
    oakFloor.receiveShadow = true;
    suite.add(oakFloor);

    // Zone Floor Inlays: Calacatta Marble Kitchen/Dining Zone & Plush Master Suite Carpet
    const kitchenMarbleFloor = new THREE.Mesh(
      new THREE.BoxGeometry(6.6, 0.015, 3.6),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.18, metalness: 0.08 })
    );
    kitchenMarbleFloor.position.set(-2.45, 0.115, -2.75);
    kitchenMarbleFloor.receiveShadow = true;
    suite.add(kitchenMarbleFloor);

    const masterCarpet = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.018, 4.4),
      new THREE.MeshStandardMaterial({ color: 0xc8c0b4, roughness: 0.96 })
    );
    masterCarpet.position.set(3.35, 0.116, -2.0);
    masterCarpet.receiveShadow = true;
    suite.add(masterCarpet);

    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xded8ce,
      roughness: 0.84,
    });
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x3a281c, roughness: 0.58 });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc9a96e,
      roughness: 0.26,
      metalness: 0.82,
    });

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(TOWER_W - 0.25, 1.38, 0.14),
      wallMat
    );
    backWall.position.set(0, 0.76, -TOWER_D / 2 + 0.18);
    suite.add(backWall);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.38, TOWER_D - 0.25),
      wallMat
    );
    leftWall.position.set(-TOWER_W / 2 + 0.18, 0.76, 0);
    suite.add(leftWall);

    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.38, TOWER_D - 0.25),
      wallMat
    );
    rightWall.position.set(TOWER_W / 2 - 0.18, 0.76, 0);
    suite.add(rightWall);

    // Champagne-gold wall top coping trims
    [
      [0, 1.46, -TOWER_D / 2 + 0.18, TOWER_W - 0.23, 0.04, 0.16],
      [-TOWER_W / 2 + 0.18, 1.46, 0, 0.16, 0.04, TOWER_D - 0.23],
      [TOWER_W / 2 - 0.18, 1.46, 0, 0.16, 0.04, TOWER_D - 0.23],
    ].forEach(([tx, ty, tz, tw, th, td]) => {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(tw, th, td), brassMat);
      cap.position.set(tx, ty, tz);
      suite.add(cap);
    });

    // Architectural Partition Wall + Fluted Smoked-Glass & Brass Screen
    const divWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.08, 4.2),
      wallMat
    );
    divWall.position.set(0.98, 0.62, -2.35);
    suite.add(divWall);

    const divCap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 4.22), brassMat);
    divCap.position.set(0.98, 1.18, -2.35);
    suite.add(divCap);

    const glassScreenFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 1.08, 1.85),
      new THREE.MeshPhysicalMaterial({
        color: 0x3b4859,
        roughness: 0.15,
        metalness: 0.2,
        transparent: true,
        opacity: 0.45,
      })
    );
    glassScreenFrame.position.set(0.98, 0.62, 0.72);
    suite.add(glassScreenFrame);
    for (let sz = -0.1; sz <= 1.55; sz += 0.32) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 0.03), brassMat);
      bar.position.set(0.98, 0.62, sz);
      suite.add(bar);
    }

    // Contact Shadow Helper (soft radial shadow planes grounding every piece)
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const addContactShadow = (x: number, z: number, w: number, d: number) => {
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), contactShadowMat);
      sh.rotation.x = -Math.PI / 2;
      sh.position.set(x, 0.122, z);
      suite.add(sh);
    };

    // 1. GRAND LIVING SALON (Woven Rug, Bouclé Sectional, Accent Chair, Marble Coffee Table, Walnut TV Wall)
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 0.02, 3.6),
      new THREE.MeshStandardMaterial({ map: wovenRugTex, roughness: 0.94 })
    );
    rug.position.set(-2.9, 0.12, 1.45);
    rug.receiveShadow = true;
    suite.add(rug);

    addContactShadow(-2.9, 2.05, 3.8, 2.0);
    const sofaMat = new THREE.MeshStandardMaterial({
      color: 0xeae4da, // Luxury warm bouclé cream
      roughness: 0.9,
    });
    const cushionMat = new THREE.MeshStandardMaterial({
      color: 0x3b4454,
      roughness: 0.88,
    });
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.32, 0.96), sofaMat);
    sofa.position.set(-2.9, 0.27, 2.15);
    sofa.castShadow = true;
    suite.add(sofa);
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.44, 0.22), sofaMat);
    sofaBack.position.set(-2.9, 0.5, 2.52);
    sofaBack.castShadow = true;
    suite.add(sofaBack);
    const sofaChaise = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.32, 1.55), sofaMat);
    sofaChaise.position.set(-3.96, 0.27, 1.35);
    sofaChaise.castShadow = true;
    suite.add(sofaChaise);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.46, 0.96), sofaMat);
    armR.position.set(-1.35, 0.34, 2.15);
    suite.add(armR);

    const sofaThrow = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.05, 0.98),
      new THREE.MeshStandardMaterial({ color: 0x9b6b43, roughness: 0.9 })
    );
    sofaThrow.position.set(-1.95, 0.46, 2.15);
    suite.add(sofaThrow);
    [
      [-3.6, 2.34],
      [-2.2, 2.34],
      [-3.88, 1.82],
    ].forEach(([cx, cz]) => {
      const cush = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.28, 0.16), cushionMat);
      cush.position.set(cx, 0.54, cz);
      cush.rotation.x = -0.12;
      suite.add(cush);
    });

    // Cognac Leather Accent Armchair facing the Living Salon
    addContactShadow(-0.85, 1.05, 0.95, 0.95);
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.52 });
    const accentChairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.22, 0.68), leatherMat);
    accentChairSeat.position.set(-0.85, 0.26, 1.05);
    accentChairSeat.rotation.y = -0.55;
    suite.add(accentChairSeat);
    const accentChairBack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.16), leatherMat);
    accentChairBack.position.set(-0.7, 0.48, 1.24);
    accentChairBack.rotation.y = -0.55;
    suite.add(accentChairBack);

    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.22, 8), brassMat);
    lampPole.position.set(-4.8, 0.72, 2.45);
    suite.add(lampPole);
    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.25, 0.28, 12),
      new THREE.MeshStandardMaterial({
        color: 0xf7ecd7,
        emissive: 0xffd7a3,
        emissiveIntensity: 0.55,
        roughness: 0.7,
      })
    );
    lampShade.position.set(-4.8, 1.35, 2.45);
    suite.add(lampShade);

    // Sculptural Marble & Smoked-Glass Coffee Table
    addContactShadow(-2.65, 1.02, 1.7, 1.0);
    const tableBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.36, 0.22, 16),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.22 })
    );
    tableBase.position.set(-2.65, 0.22, 1.02);
    suite.add(tableBase);
    const tableGlassTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 0.035, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0xdbeafe,
        roughness: 0.06,
        metalness: 0.12,
        transparent: true,
        opacity: 0.58,
      })
    );
    tableGlassTop.position.set(-2.65, 0.34, 1.02);
    suite.add(tableGlassTop);
    const artBook = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.04, 0.25),
      new THREE.MeshStandardMaterial({ color: 0x0f2442, roughness: 0.6 })
    );
    artBook.position.set(-2.85, 0.38, 1.05);
    suite.add(artBook);
    const vase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.07, 0.18, 10),
      brassMat
    );
    vase.position.set(-2.4, 0.44, 0.96);
    suite.add(vase);

    // Fluted Walnut TV Accent Wall with Warm LED Cove Backlight
    const tvBacking = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.28, 0.06), walnutMat);
    tvBacking.position.set(-2.9, 0.76, -0.56);
    suite.add(tvBacking);
    for (let sx = -4.4; sx <= -1.4; sx += 0.16) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.26, 0.03), walnutMat);
      slat.position.set(sx, 0.76, -0.52);
      suite.add(slat);
    }
    const tvCoveGlow = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 0.94, 0.02),
      new THREE.MeshStandardMaterial({
        color: 0xffd7a3,
        emissive: 0xffcf8b,
        emissiveIntensity: 0.65,
      })
    );
    tvCoveGlow.position.set(-2.9, 0.84, -0.49);
    suite.add(tvCoveGlow);

    const tvConsole = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.26, 0.44), walnutMat);
    tvConsole.position.set(-2.9, 0.24, -0.34);
    suite.add(tvConsole);
    const tvConsoleTop = new THREE.Mesh(
      new THREE.BoxGeometry(3.02, 0.03, 0.46),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.2 })
    );
    tvConsoleTop.position.set(-2.9, 0.38, -0.34);
    suite.add(tvConsoleTop);
    const tvScreen = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 0.86, 0.05),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.1,
        metalness: 0.8,
        envMapIntensity: 1.5,
      })
    );
    tvScreen.position.set(-2.9, 0.84, -0.45);
    suite.add(tvScreen);

    // 2. CHEF'S SHOW KITCHEN (Full Rear Cabinetry + Backlit Wine Bar + Waterfall Marble Island)
    const islandMarbleMat = new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.18,
      metalness: 0.08,
    });
    const kitchenCabMat = new THREE.MeshStandardMaterial({
      color: 0x161d28,
      roughness: 0.45,
      metalness: 0.25,
    });

    // Rear wall full-height pantry & backlit wine showcase
    const rearCabinets = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.25, 0.56), kitchenCabMat);
    rearCabinets.position.set(-3.1, 0.74, -4.18);
    suite.add(rearCabinets);
    const rearBacksplash = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.52, 0.04), islandMarbleMat);
    rearBacksplash.position.set(-3.1, 0.82, -3.88);
    suite.add(rearBacksplash);
    const rearCounter = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.05, 0.6), islandMarbleMat);
    rearCounter.position.set(-3.1, 0.56, -4.14);
    suite.add(rearCounter);
    const wineShowcaseGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.05, 0.04),
      new THREE.MeshStandardMaterial({
        color: 0xffe4b5,
        emissive: 0xffc86b,
        emissiveIntensity: 0.75,
      })
    );
    wineShowcaseGlow.position.set(-1.55, 0.76, -3.88);
    suite.add(wineShowcaseGlow);

    // Waterfall-Edge Calacatta Marble Island
    addContactShadow(-2.7, -2.45, 3.0, 1.3);
    const islandCabinet = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.48, 0.9), kitchenCabMat);
    islandCabinet.position.set(-2.7, 0.35, -2.45);
    suite.add(islandCabinet);
    const islandTop = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.06, 1.0), islandMarbleMat);
    islandTop.position.set(-2.7, 0.62, -2.45);
    islandTop.castShadow = true;
    suite.add(islandTop);
    [-4.01, -1.39].forEach((wx) => {
      const waterfall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 1.0), islandMarbleMat);
      waterfall.position.set(wx, 0.37, -2.45);
      suite.add(waterfall);
    });
    const sinkBasin = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.02, 0.38),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.25 })
    );
    sinkBasin.position.set(-2.2, 0.655, -2.45);
    suite.add(sinkBasin);
    const faucetNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.18, 8),
      brassMat
    );
    faucetNeck.position.set(-2.2, 0.74, -2.65);
    suite.add(faucetNeck);

    // Sculpted Brass & Leather Bar Stools
    const stoolSeatMat = new THREE.MeshStandardMaterial({ color: 0x3b3530, roughness: 0.6 });
    [-3.45, -2.7, -1.95].forEach((sx) => {
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.06, 12), stoolSeatMat);
      seat.position.set(sx, 0.45, -1.76);
      suite.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.05), stoolSeatMat);
      back.position.set(sx, 0.53, -1.62);
      suite.add(back);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.34, 8), brassMat);
      leg.position.set(sx, 0.27, -1.76);
      suite.add(leg);
    });

    // 3. SCULPTURAL DINING SALON (Bookmatched Marble Table + Upholstered Chairs + Brass Chandelier)
    const linearPendant = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.04, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0xfff0d4,
        emissive: 0xffd7a3,
        emissiveIntensity: 0.95,
      })
    );
    linearPendant.position.set(-0.15, 1.42, -2.35);
    suite.add(linearPendant);

    addContactShadow(-0.15, -2.35, 2.0, 1.3);
    const diningTop = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.05, 0.96), islandMarbleMat);
    diningTop.position.set(-0.15, 0.48, -2.35);
    diningTop.castShadow = true;
    suite.add(diningTop);
    [-0.65, 0.35].forEach((dx) => {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.34, 12), brassMat);
      ped.position.set(dx, 0.29, -2.35);
      suite.add(ped);
    });
    const chairMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd4, roughness: 0.85 });
    [
      [-0.58, -1.72, 0],
      [0.28, -1.72, 0],
      [-0.58, -2.98, Math.PI],
      [0.28, -2.98, Math.PI],
    ].forEach(([chx, chz, rot]) => {
      const cGroup = new THREE.Group();
      cGroup.position.set(chx, 0.12, chz);
      cGroup.rotation.y = rot;
      const cSeat = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.34), chairMat);
      cSeat.position.y = 0.2;
      cGroup.add(cSeat);
      const cBack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.06), chairMat);
      cBack.position.set(0, 0.34, 0.14);
      cGroup.add(cBack);
      const cLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.28), brassMat);
      cLeg.position.y = 0.08;
      cGroup.add(cLeg);
      suite.add(cGroup);
    });

    // 4. MASTER BEDROOM SUITE (Channel-Tufted Feature Wall + Floating LED Bed + Walk-In Wardrobe)
    const masterHeadboardWall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.24, 0.06), walnutMat);
    masterHeadboardWall.position.set(3.2, 0.74, -4.42);
    suite.add(masterHeadboardWall);

    addContactShadow(3.2, -2.55, 2.6, 2.65);
    const bedPlinth = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.14, 2.34),
      new THREE.MeshStandardMaterial({ color: 0x3b3530, roughness: 0.7 })
    );
    bedPlinth.position.set(3.2, 0.18, -2.55);
    suite.add(bedPlinth);
    const bedLedGlow = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.03, 2.24),
      new THREE.MeshStandardMaterial({
        color: 0xffd7a3,
        emissive: 0xffcf8b,
        emissiveIntensity: 0.75,
      })
    );
    bedLedGlow.position.set(3.2, 0.12, -2.55);
    suite.add(bedLedGlow);
    const bedDuvet = new THREE.Mesh(
      new THREE.BoxGeometry(2.14, 0.19, 2.26),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9 })
    );
    bedDuvet.position.set(3.2, 0.33, -2.55);
    bedDuvet.castShadow = true;
    suite.add(bedDuvet);

    const headboard = new THREE.Mesh(
      new THREE.BoxGeometry(2.44, 0.78, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x4b443e, roughness: 0.78 })
    );
    headboard.position.set(3.2, 0.52, -3.72);
    suite.add(headboard);

    [
      [2.68, -3.4, 0.45],
      [3.72, -3.4, 0.45],
      [2.72, -3.2, 0.47],
      [3.68, -3.2, 0.47],
    ].forEach(([px, pz, py]) => {
      const pillow = new THREE.Mesh(
        new THREE.BoxGeometry(0.64, 0.12, 0.34),
        new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.95 })
      );
      pillow.position.set(px, py, pz);
      suite.add(pillow);
    });

    const bedThrow = new THREE.Mesh(
      new THREE.BoxGeometry(2.16, 0.05, 0.78),
      new THREE.MeshStandardMaterial({ color: 0x8d7b66, roughness: 0.92 })
    );
    bedThrow.position.set(3.2, 0.44, -1.82);
    suite.add(bedThrow);

    // Upholstered Foot-of-Bed Bench
    const bedBench = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.16, 0.44),
      new THREE.MeshStandardMaterial({ color: 0xe6dfd4, roughness: 0.88 })
    );
    bedBench.position.set(3.2, 0.25, -1.08);
    suite.add(bedBench);

    // Textured Linen Drapes along Perimeter Glass Edge
    const drapeMat = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.92 });
    [-5.35, -0.5, 5.35].forEach((dx) => {
      const drape = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.25, 0.16), drapeMat);
      drape.position.set(dx, 0.72, TOWER_D / 2 - 0.18);
      suite.add(drape);
    });

    [1.82, 4.58].forEach((nx) => {
      const ns = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.34, 0.46),
        walnutMat
      );
      ns.position.set(nx, 0.28, -3.44);
      suite.add(ns);
      const lamp = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.14, 0.22, 10),
        new THREE.MeshStandardMaterial({
          color: 0xf7ecd7,
          emissive: 0xffd7a3,
          emissiveIntensity: 0.65,
        })
      );
      lamp.position.set(nx, 0.56, -3.44);
      suite.add(lamp);
    });

    // Illuminated Glass-Front Walk-In Wardrobe
    const wardrobe = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 1.18, 2.8),
      kitchenCabMat
    );
    wardrobe.position.set(5.35, 0.7, -2.1);
    suite.add(wardrobe);
    const wardrobeGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 1.0, 2.5),
      new THREE.MeshStandardMaterial({
        color: 0xffe4b5,
        emissive: 0xffc86b,
        emissiveIntensity: 0.6,
      })
    );
    wardrobeGlow.position.set(5.02, 0.7, -2.1);
    suite.add(wardrobeGlow);

    // 5. PRIVATE SKYLINE LOUNGE & STUDY (Front-Right Wing — eliminates empty dead space)
    const studyRug = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.018, 2.8),
      new THREE.MeshStandardMaterial({ map: wovenRugTex, roughness: 0.95 })
    );
    studyRug.position.set(3.45, 0.12, 2.3);
    studyRug.receiveShadow = true;
    suite.add(studyRug);

    [
      [2.55, 2.25, 0.35],
      [4.25, 2.25, -0.35],
    ].forEach(([lx, lz, rot]) => {
      addContactShadow(lx, lz, 0.9, 0.9);
      const lGroup = new THREE.Group();
      lGroup.position.set(lx, 0.13, lz);
      lGroup.rotation.y = rot;
      const lSeat = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.72), leatherMat);
      lSeat.position.y = 0.16;
      lGroup.add(lSeat);
      const lBack = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.42, 0.16), leatherMat);
      lBack.position.set(0, 0.38, -0.28);
      lGroup.add(lBack);
      suite.add(lGroup);
    });

    // Round Marble Side Table between Lounge Chairs
    const loungeSideTable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.04, 18),
      islandMarbleMat
    );
    loungeSideTable.position.set(3.4, 0.42, 2.15);
    suite.add(loungeSideTable);
    const loungeTablePed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.14, 0.28, 12),
      brassMat
    );
    loungeTablePed.position.set(3.4, 0.26, 2.15);
    suite.add(loungeTablePed);

    // Backlit Walnut Bookcase & Display Credenza on Right Wall
    const bookcase = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.15, 2.2), walnutMat);
    bookcase.position.set(5.42, 0.68, 2.25);
    suite.add(bookcase);
    const bookcaseGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.95, 1.9),
      new THREE.MeshStandardMaterial({
        color: 0xffe4b5,
        emissive: 0xffc86b,
        emissiveIntensity: 0.55,
      })
    );
    bookcaseGlow.position.set(5.18, 0.68, 2.25);
    suite.add(bookcaseGlow);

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
      [5.1, 3.8],
      [1.45, 3.65],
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
    const artFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.76, 0.05), brassMat);
    artFrame.position.set(3.2, 1.02, -4.38);
    suite.add(artFrame);
    const artCanvas = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 0.64, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 })
    );
    artCanvas.position.set(3.2, 1.02, -4.37);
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
      new THREE.Vector3(24, 11, 54),
    ]);
    const camTgtCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2, 0),
      new THREE.Vector3(0, 11, 0),
      new THREE.Vector3(0, 16, 0),
      new THREE.Vector3(-1.2, HERO_Y + 0.45, -0.4),
      new THREE.Vector3(1.2, HERO_Y + 0.45, -0.8),
      new THREE.Vector3(0.0, HERO_Y + 0.35, -0.8),
      new THREE.Vector3(0, 15, -6),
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
      const track = scrollTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      // Map all key transforms to complete within scroll progress [0, 0.88]
      const rawProgress = clamp01(-rect.top / maxScroll);
      const animProgress = clamp01(rawProgress / 0.88);

      introTargetRef.current = clamp01(animProgress / 0.18);
      targetTRef.current = clamp01((animProgress - 0.12) / 0.88) * DURATION;
      hudVisibleRef.current = -rect.top <= maxScroll + 80;
    };

    onScroll();

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = getResponsiveFov(aspect);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    // Day Mood Sky, Fog & Glass Colors
    const dayBgColor = new THREE.Color(0xe4e6e8);
    const dayFogColor = new THREE.Color(0xe4e6e8);
    const dayKeyColor = new THREE.Color(0xfff4e2);
    const dayGlassColor = new THREE.Color(0x2c4257);
    const dayHemiColor = new THREE.Color(0xe8f0f8);

    // 60fps Animation Loop (paused automatically when Hero is scrolled out of view)
    let rafId = 0;
    let isInView = true;
    let lastTs = performance.now();
    let lastIntroDismissed = false;
    let lastHudInteractive = false;
    let lastProgressPct = -1;

    const animate = (ts: number) => {
      if (!isInView) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      const clockSec = ts * 0.001;

      // Animate Traffic Light Trails continuously along avenues
      trafficCars.forEach((car) => {
        car.pos += car.dir * car.speed * dt;
        if (car.pos > 110) car.pos = -110;
        if (car.pos < -110) car.pos = 110;
        if (car.axis === 'x') {
          car.group.position.x = car.pos;
        } else {
          car.group.position.z = car.pos;
        }
      });

      // Frame-rate-independent LERP to smooth discrete mouse-wheel ticks without adding delay
      const smoothFactor = 1 - Math.exp(-10 * dt);
      introCurrentRef.current +=
        (introTargetRef.current - introCurrentRef.current) * smoothFactor;
      currentTRef.current +=
        (targetTRef.current - currentTRef.current) * smoothFactor;

      const easedIntro = clamp01(introCurrentRef.current);
      const t = clamp01(currentTRef.current / DURATION) * DURATION;

      // Update GPU-composited intro & HUD styles directly (zero React re-renders per frame)
      if (introOverlayRef.current) {
        introOverlayRef.current.style.opacity = String(Math.max(0, 1 - easedIntro * 1.15));
      }
      if (introImageRef.current) {
        introImageRef.current.style.transform = `translate3d(0, 0, 0) scale(${1 + easedIntro * 0.06})`;
      }
      if (introTextRef.current) {
        introTextRef.current.style.transform = `translate3d(0, -${easedIntro * 28}px, 0)`;
      }
      if (introBarRef.current) {
        introBarRef.current.style.transform = `scaleX(${Math.max(0.18, easedIntro)})`;
      }

      const nextHudOpacity = hudVisibleRef.current
        ? clamp01((easedIntro - 0.45) / 0.55)
        : 0;
      if (hudLayerRef.current) {
        hudLayerRef.current.style.opacity = String(nextHudOpacity);
      }

      const nextIntroDismissed = easedIntro >= 0.98;
      if (nextIntroDismissed !== lastIntroDismissed) {
        lastIntroDismissed = nextIntroDismissed;
        if (introOverlayRef.current) {
          introOverlayRef.current.setAttribute('aria-hidden', String(nextIntroDismissed));
          introOverlayRef.current.style.pointerEvents = nextIntroDismissed ? 'none' : 'auto';
        }
      }

      const nextHudInteractive = nextHudOpacity > 0.1;
      if (nextHudInteractive !== lastHudInteractive) {
        lastHudInteractive = nextHudInteractive;
        if (mobilePillRef.current) {
          mobilePillRef.current.style.pointerEvents = nextHudInteractive ? 'auto' : 'none';
        }
      }

      // Gentle botanical wind sway
      treeCanopies.forEach((cg, idx) => {
        cg.rotation.z = Math.sin(clockSec * 1.1 + idx * 0.7) * 0.025;
        cg.rotation.x = Math.cos(clockSec * 0.9 + idx * 0.5) * 0.018;
      });

      // Exterior construction progress (Under Construction 0s-12s -> Curtain Wall 11s-17.5s -> Fit-Out 13s-18.2s)
      const pPile = easeOut(seg(t, 0.0, 4.5));
      const pCore = easeOut(seg(t, 2.5, 10.0));
      const pFloors = seg(t, 4.5, 13.5);
      const pFacade = seg(t, 11.0, 17.5);
      const pInterior = seg(t, 13.0, 18.2);
      const pCrown = easeOut(seg(t, 15.5, 18.2));

      pileGroup.scale.set(Math.max(0.001, pPile), 1, Math.max(0.001, pPile));
      const coreScaleY = Math.max(0.001, pCore);
      coreMesh.scale.y = coreScaleY;
      coreMesh.position.y = ((TOTAL_H + 0.6) * coreScaleY) / 2;
      mepGroup.scale.y = coreScaleY;

      // Tower crane active during structural & facade erection, disappears once crown locks in
      craneGroup.visible = pCore > 0.15 && t < 17.8;
      craneGroup.scale.y = coreScaleY;
      craneJibGroup.rotation.y = Math.sin(clockSec * 0.35 + t * 0.25) * 0.75;

      lobbyArrivalGroup.visible = pFacade > 0.08;
      lobbyInteriorGroup.visible = pInterior > 0.08;

      elevatorCab.position.y = lerp(
        1.5,
        Math.max(2, TOTAL_H * pCore - 2),
        (Math.sin(t * 0.6) + 1) * 0.5
      );

      const enterCut = easeInOut(seg(t, 19.8, 21.5));
      const exitCut = easeInOut(seg(t, 40.5, 42.2));
      const cutawayAlpha = enterCut * (1 - exitCut);
      const inCutaway = cutawayAlpha > 0.02;

      // 5. Grand Zoom-Out Finale (40.5s - 45s): Crisp Daytime Architectural Showcase (No Night Mode)
      const skyFinaleAlpha = 0;

      goldTrailMat.opacity = 0;
      redTrailMat.opacity = 0;

      matGlass.color.copy(dayGlassColor);
      matGlass.metalness = 0.25;
      matGlass.roughness = 0.08;
      matGlass.opacity = 0.36;
      matHeroInterior.emissiveIntensity = 0.32;

      matSlabEdge.emissiveIntensity = 0.0;
      matGoldLed.emissiveIntensity = 0.25;
      crownBeaconMat.emissiveIntensity = 0.45;
      cityCrownLedMat.emissiveIntensity = 0.0;
      streetLampGlowMat.emissiveIntensity = 0.15;
      streetPoolGlowMat.opacity = 0.0;
      cityGlassMats.forEach((m) => {
        m.emissiveIntensity = 0.0;
      });

      if (scene.background instanceof THREE.Color) {
        scene.background.copy(dayBgColor);
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(dayFogColor);
        scene.fog.density = 0.0085;
      }
      skyUniforms.uFinale.value = skyFinaleAlpha;
      scene.environment = envRT.texture;
      hemiLight.color.copy(dayHemiColor);
      hemiLight.intensity = 0.85;
      keyLight.color.copy(dayKeyColor);
      keyLight.intensity = 2.8;
      rimLight.intensity = 0.75;
      renderer.toneMappingExposure = 1.08;

      floorItems.forEach((item) => {
        const start = (item.index / FLOORS) * 0.8;
        const fp = easeOut(seg(pFloors, start, start + 0.2));
        const isBuilt = fp > 0.01;

        const facP = easeOut(seg(pFacade, start, start + 0.2));
        item.facadeGroup.visible = facP > 0.01;
        item.facadeGroup.scale.y = Math.max(0.001, facP);

        const intP = easeOut(seg(pInterior, start, start + 0.2));
        if (item.interiorShell) {
          item.interiorShell.visible =
            intP > 0.01 && !(item.index === HERO_FLOOR_IDX && inCutaway);
          item.interiorShell.scale.y = Math.max(0.001, intP);
        }

        if (item.index >= HERO_FLOOR_IDX && cutawayAlpha > 0.01) {
          // Smoothly lift & dissolve upper floors instead of popping off
          item.unit.visible = cutawayAlpha < 0.96 && isBuilt;
          item.unit.position.y = item.index * FLOOR_H + cutawayAlpha * 6.5;
          const fadeScale = Math.max(0.001, fp * (1 - cutawayAlpha * 0.25));
          item.unit.scale.set(
            fadeScale * item.scaleX,
            fadeScale,
            fadeScale * item.scaleZ
          );
          if (item.index === HERO_FLOOR_IDX) {
            item.fGlassMat.opacity = matGlass.opacity * (1 - cutawayAlpha);
          }
        } else {
          item.unit.position.y = item.index * FLOOR_H;
          item.unit.visible = isBuilt;
          item.unit.scale.set(
            Math.max(0.001, fp) * item.scaleX,
            Math.max(0.001, fp),
            Math.max(0.001, fp) * item.scaleZ
          );
          if (item.index === HERO_FLOOR_IDX) {
            item.fGlassMat.color.copy(matGlass.color);
            item.fGlassMat.metalness = matGlass.metalness;
            item.fGlassMat.roughness = matGlass.roughness;
            item.fGlassMat.opacity = matGlass.opacity;
          }
        }
      });

      spineGroup.visible = !inCutaway && pFloors > 0.02;
      spineGroup.scale.y = Math.max(0.001, easeOut(pFloors));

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

      const pct = Math.round(clamp01(t / DURATION) * 100);
      if (pct !== lastProgressPct) {
        lastProgressPct = pct;
        if (filmProgressRef.current) {
          filmProgressRef.current.textContent = `${pct}%`;
        }
      }

      const beatIdx = BEATS.findIndex((b) => t >= b.min && t < b.max);
      if (beatIdx !== -1 && beatIdx !== activeBeatRef.current) {
        activeBeatRef.current = beatIdx;
        const nextBeat =
          localizedBeatsRef.current[beatIdx] ?? BEATS[beatIdx] ?? BEATS[0];
        if (beatNumRef.current) beatNumRef.current.textContent = nextBeat.num;
        if (beatTagRef.current) beatTagRef.current.textContent = nextBeat.tag;
        if (beatTitleRef.current) beatTitleRef.current.textContent = nextBeat.title;
        if (beatDescRef.current) beatDescRef.current.textContent = nextBeat.desc;
        beatDotRefs.current.forEach((dot, idx) => {
          if (!dot) return;
          dot.className = `h-1.5 rounded-full transition-colors duration-300 ${
            idx === beatIdx
              ? 'bg-[#C81E2B] shadow-xs'
              : idx < beatIdx
                ? 'bg-[#0F2442]'
                : 'bg-slate-200'
          }`;
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView && rafId === 0) {
          lastTs = performance.now();
          rafId = requestAnimationFrame(animate);
        } else if (!isInView && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 }
    );
    if (showcaseRef.current) {
      observer.observe(showcaseRef.current);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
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
      goldTrailTex.dispose();
      redTrailTex.dispose();
      travertinePBR.map.dispose();
      travertinePBR.bumpMap.dispose();
      travertinePBR.roughnessMap.dispose();
      barkPBR.map.dispose();
      barkPBR.bumpMap.dispose();
      leafClusterTex.dispose();
      grassTex.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      heroInteriorTex.dispose();
      contactShadowTex.dispose();
      wovenRugTex.dispose();
      glassObsidianTex.dispose();
      glassBronzeTex.dispose();
      glassSapphireTex.dispose();
      glassTealTex.dispose();
      asphaltTex.dispose();
      emissiveWindowTex.dispose();
      envRT.dispose();
      duskEnvRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  const initialBeat = localizedBeatsRef.current[0] ?? BEATS[0];

  return (
    <div
      id="showcase"
      ref={showcaseRef}
      className={`relative w-full overflow-x-clip bg-white text-[#0B1648] ${
        isBn ? 'font-[var(--font-bn)] tracking-normal' : ''
      }`}
      style={
        isBn
          ? { fontFamily: 'var(--font-bn), sans-serif', letterSpacing: 0 }
          : undefined
      }
    >
      {/* Fixed 3D Stage (stays locked even after the 45s film ends) */}
      <div
        className="fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden bg-[#d8e2ec]"
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      </div>

      {/* 1. Opening Full-Bleed Architectural Hero */}
      <div
        ref={introOverlayRef}
        aria-hidden={false}
        className="pointer-events-auto fixed inset-0 z-30 flex flex-col justify-between bg-[#0A1320] pt-16 will-change-[opacity]"
        style={{ opacity: 1 }}
      >
        {/* Full-Bleed Architectural Tower Photograph (gently scales 1 -> 1.06 on scroll) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A1320]">
          <Image
            ref={introImageRef}
            src="/flagship-tower.jpg"
            alt="BTS Developer's LTD Flagship Architectural Tower"
            fill
            preload
            quality={95}
            sizes="100vw"
            className="object-cover object-[50%_25%] will-change-transform md:object-center"
            style={{
              transform: 'translate3d(0, 0, 0) scale(1)',
              transformOrigin: 'center center',
            }}
          />
          {/* Flat Solid Dark Overlay (Strictly NO Gradients) */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-black/55" />
        </div>

        {/* Foreground Content (relative z-20) */}
        <div
          ref={introTextRef}
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-10 will-change-transform md:px-10 md:py-14"
          style={{
            transform: 'translate3d(0, 0, 0)',
          }}
        >
          {/* Identity Tag */}
          <div className="mb-4 flex items-center gap-2.5 sm:mb-5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#C81E2B]" />
            <span
              className={`text-xs font-semibold uppercase text-white/90 ${
                isBn ? 'tracking-normal' : 'tracking-[0.2em]'
              }`}
            >
              {isBn
                ? 'বিটিএস ডেভেলপারস লিমিটেড — রিয়েল এস্টেট ও কনস্ট্রাকশন'
                : "BTS DEVELOPER'S LTD — REAL ESTATE & CONSTRUCTION"}
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className={`max-w-4xl text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl ${
              isBn ? 'tracking-normal' : 'tracking-tight'
            }`}
          >
            {isBn
              ? 'আমরা গড়ি আপনার নিরাপদ ঠিকানা ও আগামী প্রজন্মের স্থাপত্য।'
              : 'We Build Your Future Landmarks & Safe Living Spaces.'}
          </h1>

          {/* Short Company Introduction */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {isBn
              ? '২০০৭ সালে ফেনী থেকে যাত্রা শুরু করে দীর্ঘ ১৯ বছরের অভিজ্ঞতায় নিরাপদ, আরামদায়ক ও মানসম্মত আবাসন নির্মাণে আপনার বিশ্বস্ত পার্টনার।'
              : 'Starting from Feni in 2007, your trusted partner with 19 years of experience in building safe, comfortable, and quality housing.'}
          </p>

          {/* 2 Solid CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/properties"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#C81E2B] px-7 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#A61722]"
            >
              <span>{isBn ? 'প্রজেক্ট দেখুন' : 'Explore Properties'}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center rounded-lg border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/20"
            >
              {isBn ? 'আমাদের সম্পর্কে' : 'About Us'}
            </Link>
          </div>
        </div>

        {/* Bottom 3-Column Service Strip */}
        <div className="relative z-20 w-full border-t border-white/20 bg-black/55">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="grid grid-cols-1 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
              {HERO_SERVICES.map((service) => (
                <div
                  key={service.num}
                  className="py-3.5 md:px-6 md:py-5 first:md:pl-0 last:md:pr-0"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#C81E2B]">
                      {service.num}
                    </span>
                    <h2 className="text-sm font-semibold text-white sm:text-base">
                      {isBn ? service.titleBn : service.titleEn}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {isBn ? service.descBn : service.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Fixed HUD Layer (Mobile Unique Progress + Phase Narrative Card) */}
      <div
        ref={hudLayerRef}
        className="pointer-events-none fixed inset-0 z-20 will-change-[opacity]"
        style={{ opacity: 0 }}
      >
        {/* Mobile-Only Unique 7-Beat Progress Pill + Skip Button */}
        <div
          ref={mobilePillRef}
          className="pointer-events-none absolute inset-x-3 top-[74px] flex items-center justify-between gap-3 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-2 shadow-md md:hidden"
        >
          <div className="flex flex-1 items-center gap-2">
            <span
              ref={filmProgressRef}
              className="font-mono text-[10px] font-bold tabular-nums text-[#0B1648]"
            >
              0%
            </span>
            <div className="grid flex-1 grid-cols-7 gap-1">
              {BEATS.map((b, idx) => (
                <span
                  key={b.num}
                  ref={(el) => {
                    beatDotRefs.current[idx] = el;
                  }}
                  className={`h-1.5 rounded-full transition-colors duration-300 ${
                    idx === 0 ? 'bg-[#C81E2B] shadow-xs' : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={handleSkipShowcase}
            aria-label="Skip 3D Showcase"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0B1648] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition active:scale-95"
          >
            {t.hero.skip} <span aria-hidden="true">&rsaquo;</span>
          </button>
        </div>

        {/* Phase Narrative Card */}
        <div className="pointer-events-none absolute inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:bottom-8 sm:left-8 sm:max-w-md md:bottom-10 md:left-10">
          <div className="rounded-xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-lg sm:rounded-2xl sm:px-5 sm:py-4">
            <div className="mb-1 flex items-center gap-2.5 sm:mb-2 sm:gap-3">
              <span
                ref={beatNumRef}
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B91C1C]"
              >
                {initialBeat.num}
              </span>
              <span className="h-px w-6 bg-[#1D4ED8]/40 sm:w-7" />
              <span
                ref={beatTagRef}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#1D4ED8]"
              >
                {initialBeat.tag}
              </span>
            </div>
            <h2
              ref={beatTitleRef}
              className="mb-1 text-lg font-semibold leading-[1.15] tracking-tight text-[#0B1648] sm:mb-1.5 sm:text-2xl md:text-3xl"
            >
              {initialBeat.title}
            </h2>
            <p
              ref={beatDescRef}
              className="text-[11px] leading-snug text-slate-600 sm:text-sm sm:leading-relaxed"
            >
              {initialBeat.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Responsive Scroll Track (balanced for smooth full-process build without scroll fatigue) */}
      <section ref={scrollTrackRef} className="pointer-events-none relative z-[1] h-[260vh] w-full md:h-[380vh]" />
    </div>
  );
}
