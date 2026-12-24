'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
const TOTAL_FRAMES = 240;
const PRIORITY_FRAME_COUNT = 15;

const BEATS: FilmBeat[] = [
  {
    min: 0,
    max: 6,
    num: '01 / 07',
    tag: '00:00 – 00:06',
    title: 'Deep Piling & Site Prep',
    desc: 'Precision geotechnical engineering and deep bored piling lay the groundwork for a lasting landmark.',
  },
  {
    min: 6,
    max: 12,
    num: '02 / 07',
    tag: '00:06 – 00:12',
    title: 'Foundation & Structural Core',
    desc: 'High-strength reinforced concrete mat foundations and the central core engineered for seismic resilience.',
  },
  {
    min: 12,
    max: 18,
    num: '03 / 07',
    tag: '00:12 – 00:18',
    title: 'Grand Double-Height Podium',
    desc: "An expansive arrival plaza, sculptural glass lobby, and cantilevered canopy anchor the tower's base.",
  },
  {
    min: 18,
    max: 24,
    num: '04 / 07',
    tag: '00:18 – 00:24',
    title: 'Vertical Floor-by-Floor Rise',
    desc: 'Precision-engineered concrete slabs and columns ascend steadily story by story into the skyline.',
  },
  {
    min: 24,
    max: 32,
    num: '05 / 07',
    tag: '00:24 – 00:32',
    title: 'Glass Facade & Bronze Fins',
    desc: 'Floor-to-ceiling reflective sapphire glass and charcoal-bronze vertical fins frame panoramic daylight.',
  },
  {
    min: 32,
    max: 41,
    num: '06 / 07',
    tag: '00:32 – 00:41',
    title: 'Sky-Gardens & Green Terraces',
    desc: 'Layered landscaped terraces and a rooftop sky-garden bring serene greenery into the heart of the city.',
  },
  {
    min: 41,
    max: 46,
    num: '07 / 07',
    tag: '00:41 – 00:45',
    title: 'Completed Iconic Tower',
    desc: 'Crowned with warm architectural lighting and a finished glass-and-bronze facade, the landmark stands complete.',
  },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const clampExactFrame = (frameNumber: number) =>
  Math.max(1, Math.min(TOTAL_FRAMES, frameNumber));

interface CoverRect {
  imgW: number;
  imgH: number;
  canvasW: number;
  canvasH: number;
  offsetX: number;
  offsetY: number;
  drawWidth: number;
  drawHeight: number;
}

function getFrameSrc(frameNumber: number): string {
  return `/frames/frame_${String(frameNumber).padStart(4, '0')}.webp?v=4`;
}

/**
 * Compute CSS `object-fit: cover` center-crop destination rectangle.
 */
function computeCoverRect(
  imgW: number,
  imgH: number,
  canvasWidth: number,
  canvasHeight: number
): CoverRect {
  const imgRatio = imgW / imgH;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawHeight) / 2;
  } else {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
  }

  return {
    imgW,
    imgH,
    canvasW: canvasWidth,
    canvasH: canvasHeight,
    offsetX,
    offsetY,
    drawWidth,
    drawHeight,
  };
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

  // 60fps WebP Image Sequence Scroll-Scrubber
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let isCancelled = false;
    const frames: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES + 1).fill(null);
    const loadedFlags: boolean[] = new Array(TOTAL_FRAMES + 1).fill(false);

    let desiredExactFrame = 1;
    let lastDrawnExactFrame = -1;
    let lastDrawnBaseCandidate = -1;
    let lastDrawnNextCandidate = -1;
    let cachedCoverRect: CoverRect | null = null;
    let bgPreloadTimer: number | null = null;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      cachedCoverRect = null;
      lastDrawnExactFrame = -1;
      lastDrawnBaseCandidate = -1;
      lastDrawnNextCandidate = -1;
    };

    const getCoverRectForImage = (img: HTMLImageElement): CoverRect | null => {
      const imgW = img.naturalWidth;
      const imgH = img.naturalHeight;
      if (!imgW || !imgH || !canvas.width || !canvas.height) return null;
      if (
        cachedCoverRect &&
        cachedCoverRect.imgW === imgW &&
        cachedCoverRect.imgH === imgH &&
        cachedCoverRect.canvasW === canvas.width &&
        cachedCoverRect.canvasH === canvas.height
      ) {
        return cachedCoverRect;
      }
      cachedCoverRect = computeCoverRect(imgW, imgH, canvas.width, canvas.height);
      return cachedCoverRect;
    };

    const findNearestLoadedFrame = (target: number): number | null => {
      if (loadedFlags[target]) return target;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const up = target + offset;
        if (up <= TOTAL_FRAMES && loadedFlags[up]) return up;
        const down = target - offset;
        if (down >= 1 && loadedFlags[down]) return down;
      }
      return null;
    };

    const drawExactFrameIfNeeded = (exactFrame: number, force = false) => {
      if (!force && Math.abs(exactFrame - lastDrawnExactFrame) <= 0.005) return;

      const baseFrame = Math.floor(exactFrame);
      const nextFrame = Math.min(TOTAL_FRAMES, Math.ceil(exactFrame));
      const frac = exactFrame - baseFrame;

      const baseCandidate = loadedFlags[baseFrame]
        ? baseFrame
        : findNearestLoadedFrame(baseFrame);

      if (baseCandidate === null) return;

      const canCrossfade =
        baseFrame !== nextFrame &&
        loadedFlags[baseFrame] &&
        loadedFlags[nextFrame] &&
        frac > 0.02 &&
        frac < 0.98;

      if (
        !force &&
        lastDrawnBaseCandidate === baseCandidate &&
        lastDrawnNextCandidate === (canCrossfade ? nextFrame : -1) &&
        !canCrossfade
      ) {
        return;
      }

      const baseImg = frames[baseCandidate];
      if (!baseImg || !baseImg.complete || baseImg.naturalWidth === 0) return;

      const baseRect = getCoverRectForImage(baseImg);
      if (!baseRect) return;

      ctx.globalAlpha = 1;
      ctx.drawImage(
        baseImg,
        baseRect.offsetX,
        baseRect.offsetY,
        baseRect.drawWidth,
        baseRect.drawHeight
      );

      if (canCrossfade) {
        const nextImg = frames[nextFrame];
        if (nextImg && nextImg.complete && nextImg.naturalWidth > 0) {
          const nextRect = getCoverRectForImage(nextImg);
          if (nextRect) {
            ctx.globalAlpha = frac;
            ctx.drawImage(
              nextImg,
              nextRect.offsetX,
              nextRect.offsetY,
              nextRect.drawWidth,
              nextRect.drawHeight
            );
            ctx.globalAlpha = 1;
          }
        }
      }

      lastDrawnExactFrame = exactFrame;
      lastDrawnBaseCandidate = baseCandidate;
      lastDrawnNextCandidate = canCrossfade ? nextFrame : -1;
    };

    const preloadFrame = (frameNumber: number, onReady?: () => void) => {
      if (isCancelled || frames[frameNumber]) {
        onReady?.();
        return;
      }
      const img = new window.Image();
      img.decoding = 'async';
      img.onload = () => {
        if (isCancelled) return;
        const finishReady = () => {
          if (isCancelled) return;
          loadedFlags[frameNumber] = true;
          const base = Math.floor(desiredExactFrame);
          const next = Math.min(TOTAL_FRAMES, Math.ceil(desiredExactFrame));
          if (
            frameNumber === base ||
            frameNumber === next ||
            lastDrawnExactFrame === -1
          ) {
            drawExactFrameIfNeeded(desiredExactFrame, true);
          }
          onReady?.();
        };
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(finishReady);
        } else {
          finishReady();
        }
      };
      img.onerror = () => {
        if (isCancelled) return;
        onReady?.();
      };
      frames[frameNumber] = img;
      img.src = getFrameSrc(frameNumber);
    };

    resizeCanvas();

    // Priority preload: starting 15 frames forward (frame_0001 through frame_0015)
    // and draw frame_0001 immediately on load.
    const priorityMax = Math.min(TOTAL_FRAMES, PRIORITY_FRAME_COUNT);
    let priorityRemaining = priorityMax;
    let backgroundStarted = false;

    const startBackgroundPreload = () => {
      if (isCancelled || backgroundStarted) return;
      backgroundStarted = true;

      // Stride-first queue: every 4th frame (16, 20, 24, ...) for fast scrollers,
      // followed by the remaining in-between frames, processed with concurrency 6.
      const queue: number[] = [];
      const enqueued = new Set<number>();

      for (let f = priorityMax + 1; f <= TOTAL_FRAMES; f += 4) {
        queue.push(f);
        enqueued.add(f);
      }
      for (let f = priorityMax + 1; f <= TOTAL_FRAMES; f++) {
        if (!enqueued.has(f)) {
          queue.push(f);
        }
      }

      const MAX_CONCURRENT_PRELOADS = 6;
      let cursor = 0;

      const pumpNext = () => {
        if (isCancelled || cursor >= queue.length) return;
        const nextFrameNumber = queue[cursor++];
        preloadFrame(nextFrameNumber, pumpNext);
      };

      const workers = Math.min(MAX_CONCURRENT_PRELOADS, queue.length);
      for (let w = 0; w < workers; w++) {
        pumpNext();
      }
    };

    for (let f = 1; f <= priorityMax; f++) {
      preloadFrame(f, () => {
        priorityRemaining -= 1;
        if (priorityRemaining <= 0) {
          startBackgroundPreload();
        }
      });
    }

    // Fallback: start background preload asynchronously even if a priority frame stalls
    bgPreloadTimer = window.setTimeout(startBackgroundPreload, 350);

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
      resizeCanvas();
      drawExactFrameIfNeeded(desiredExactFrame, true);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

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

      // Frame-rate-independent LERP: responsive intro (8.5) + weighty cinematic timeline glide (6.5)
      const introSmoothFactor = 1 - Math.exp(-8.5 * dt);
      const timelineSmoothFactor = 1 - Math.exp(-6.5 * dt);
      introCurrentRef.current +=
        (introTargetRef.current - introCurrentRef.current) * introSmoothFactor;
      currentTRef.current +=
        (targetTRef.current - currentTRef.current) * timelineSmoothFactor;

      const easedIntro = clamp01(introCurrentRef.current);
      const progress = clamp01(currentTRef.current / DURATION);
      const t = progress * DURATION;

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

      // Forward sub-frame playback mapping: progress 0 -> frame_0001, progress 1 -> frame_0240
      const exactFrame = clampExactFrame(1 + progress * (TOTAL_FRAMES - 1));
      desiredExactFrame = exactFrame;
      drawExactFrameIfNeeded(exactFrame);

      const pct = Math.round(progress * 100);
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
      isCancelled = true;
      if (bgPreloadTimer !== null) window.clearTimeout(bgPreloadTimer);
      observer.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = frames[i];
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      }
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
      {/* Fixed Canvas Stage (stays locked even after the 45s film ends) */}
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
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/properties"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#C81E2B] px-7 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#A61722] sm:w-auto"
            >
              <span>{isBn ? 'প্রজেক্ট দেখুন' : 'Explore Properties'}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>

            <Link
              href="/about"
              className="inline-flex w-full items-center justify-center rounded-lg border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/20 sm:w-auto"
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

      {/* Responsive Scroll Track (deepened runway for smoother per-pixel 240-frame resolution) */}
      <section ref={scrollTrackRef} className="pointer-events-none relative z-[1] h-[300vh] w-full md:h-[440vh]" />
    </div>
  );
}
