'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import ArchitecturalGridLines from '@/src/components/module/custom/common/ArchitecturalGridLines';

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

  // Zero-Lag 60fps ImageBitmap Scroll-Scrubber (Desktop + Mobile Optimized)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    let isCancelled = false;
    const isMobileViewport = () => window.innerWidth < 768;
    // On mobile, step by 2 frames (120 frames total) to halve RAM/bandwidth and eliminate GC stutter
    const frameStep = isMobileViewport() ? 2 : 1;
    const snapToActiveFrame = (f: number) => {
      const clamped = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(f)));
      if (frameStep === 1) return clamped;
      return Math.min(TOTAL_FRAMES, Math.max(1, Math.floor((clamped - 1) / frameStep) * frameStep + 1));
    };

    type DecodedFrame = ImageBitmap | HTMLImageElement;
    const frames: (DecodedFrame | null)[] = new Array(TOTAL_FRAMES + 1).fill(null);
    const loadingFlags: boolean[] = new Array(TOTAL_FRAMES + 1).fill(false);
    const loadedFlags: boolean[] = new Array(TOTAL_FRAMES + 1).fill(false);
    const supportsImageBitmap = typeof window.createImageBitmap === 'function';

    let desiredFrame = 1;
    let lastDrawnFrame = -1;
    let lastDrawnHighQuality = false;
    let cachedCoverRect: CoverRect | null = null;
    let bgPreloadTimer: number | null = null;
    let cachedMaxScroll = 1;
    let rafId = 0;
    let isInView = true;
    let isLoopRunning = false;
    let lastTs = performance.now();

    const resizeCanvas = () => {
      const mobile = isMobileViewport();
      // Keep crisp native sharpness (up to 1.5x mobile, 2.0x desktop) so resting frames are razor-sharp
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2.0);
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      cachedCoverRect = null;
      lastDrawnFrame = -1;
      lastDrawnHighQuality = false;

      const track = scrollTrackRef.current;
      if (track) {
        cachedMaxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      }
    };

    const getFrameDimensions = (frame: DecodedFrame): [number, number] => {
      if (frame instanceof HTMLImageElement) {
        return [frame.naturalWidth, frame.naturalHeight];
      }
      return [frame.width, frame.height];
    };

    const getCoverRectForFrame = (frame: DecodedFrame): CoverRect | null => {
      const [imgW, imgH] = getFrameDimensions(frame);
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

    const drawFrameIfNeeded = (
      targetFrame: number,
      force = false,
      highQuality = false
    ) => {
      const snapped = snapToActiveFrame(targetFrame);
      const candidate = loadedFlags[snapped]
        ? snapped
        : findNearestLoadedFrame(snapped);

      if (candidate === null) return;
      if (
        !force &&
        lastDrawnFrame === candidate &&
        (!highQuality || lastDrawnHighQuality)
      ) {
        return;
      }

      const frame = frames[candidate];
      if (!frame) return;

      const rect = getCoverRectForFrame(frame);
      if (!rect) return;

      ctx.imageSmoothingQuality = highQuality ? 'high' : 'medium';
      // Single-pass opaque draw — zero ghosted crossfade, razor-sharp at rest
      ctx.drawImage(
        frame,
        rect.offsetX,
        rect.offsetY,
        rect.drawWidth,
        rect.drawHeight
      );
      lastDrawnFrame = candidate;
      lastDrawnHighQuality = highQuality;
    };

    const markFrameReady = (frameNumber: number, decoded: DecodedFrame, onReady?: () => void) => {
      if (isCancelled) {
        if ('close' in decoded && typeof decoded.close === 'function') {
          decoded.close();
        }
        return;
      }
      frames[frameNumber] = decoded;
      loadedFlags[frameNumber] = true;
      const snappedDesired = snapToActiveFrame(desiredFrame);
      if (frameNumber === snappedDesired || lastDrawnFrame === -1) {
        drawFrameIfNeeded(desiredFrame, true, !isLoopRunning);
      }
      onReady?.();
    };

    const preloadFrame = (frameNumber: number, onReady?: () => void) => {
      if (isCancelled || loadedFlags[frameNumber] || loadingFlags[frameNumber]) {
        onReady?.();
        return;
      }
      loadingFlags[frameNumber] = true;
      const src = getFrameSrc(frameNumber);

      if (supportsImageBitmap) {
        fetch(src, { cache: 'force-cache' })
          .then((res) => (res.ok ? res.blob() : Promise.reject(new Error('HTTP'))))
          .then((blob) => createImageBitmap(blob))
          .then((bitmap) => markFrameReady(frameNumber, bitmap, onReady))
          .catch(() => {
            if (isCancelled) return;
            loadingFlags[frameNumber] = false;
            onReady?.();
          });
        return;
      }

      const img = new window.Image();
      img.decoding = 'async';
      img.onload = () => {
        if (isCancelled) return;
        const finish = () => markFrameReady(frameNumber, img, onReady);
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(finish);
        } else {
          finish();
        }
      };
      img.onerror = () => {
        if (isCancelled) return;
        loadingFlags[frameNumber] = false;
        onReady?.();
      };
      img.src = src;
    };

    resizeCanvas();

    // Priority preload: starting frames forward and draw frame_0001 immediately
    const priorityList: number[] = [];
    for (let f = 1; f <= Math.min(TOTAL_FRAMES, PRIORITY_FRAME_COUNT * frameStep); f += frameStep) {
      priorityList.push(f);
    }
    let priorityRemaining = priorityList.length;
    let backgroundStarted = false;

    const startBackgroundPreload = () => {
      if (isCancelled || backgroundStarted) return;
      backgroundStarted = true;

      // Stride-first queue so fast scrollers immediately hit loaded keyframes
      const queue: number[] = [];
      const enqueued = new Set<number>(priorityList);
      const coarseStride = frameStep * 4;

      for (let f = 1; f <= TOTAL_FRAMES; f += coarseStride) {
        if (!enqueued.has(f)) {
          queue.push(f);
          enqueued.add(f);
        }
      }
      for (let f = 1; f <= TOTAL_FRAMES; f += frameStep) {
        if (!enqueued.has(f)) {
          queue.push(f);
          enqueued.add(f);
        }
      }

      const MAX_CONCURRENT_PRELOADS = isMobileViewport() ? 4 : 6;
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

    for (const f of priorityList) {
      preloadFrame(f, () => {
        priorityRemaining -= 1;
        if (priorityRemaining <= 0) {
          startBackgroundPreload();
        }
      });
    }

    // Fallback: start background preload even if a priority frame stalls
    bgPreloadTimer = window.setTimeout(startBackgroundPreload, 300);

    let lastIntroDismissed = false;
    let lastHudInteractive = false;
    let lastProgressPct = -1;

    const animate = (ts: number) => {
      if (!isInView || isCancelled) {
        rafId = 0;
        isLoopRunning = false;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      // Crisp, responsive frame-rate-independent LERP (snappy, zero sluggishness)
      const introSmoothFactor = 1 - Math.exp(-11.5 * dt);
      const timelineSmoothFactor = 1 - Math.exp(-10.5 * dt);
      const introDelta = introTargetRef.current - introCurrentRef.current;
      const timeDelta = targetTRef.current - currentTRef.current;

      introCurrentRef.current += introDelta * introSmoothFactor;
      currentTRef.current += timeDelta * timelineSmoothFactor;

      const easedIntro = clamp01(introCurrentRef.current);
      const progress = clamp01(currentTRef.current / DURATION);
      const t = progress * DURATION;

      // Update GPU-composited intro & HUD styles directly (zero React re-renders)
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

      // Skip canvas drawing while opaque Hero overlay still covers 100% of screen
      const exactFrame = clampExactFrame(1 + progress * (TOTAL_FRAMES - 1));
      desiredFrame = exactFrame;
      if (easedIntro > 0.02 || lastDrawnFrame === -1) {
        drawFrameIfNeeded(exactFrame);
      }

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

      // Auto-sleep loop when settled and perform one final high-quality crisp frame pass
      const isSettled =
        Math.abs(introDelta) < 0.0005 && Math.abs(timeDelta) < 0.005;
      if (isSettled) {
        if (easedIntro > 0.02 || lastDrawnFrame === -1) {
          drawFrameIfNeeded(exactFrame, false, true);
        }
        rafId = 0;
        isLoopRunning = false;
      } else {
        rafId = requestAnimationFrame(animate);
      }
    };

    const wakeLoop = () => {
      if (!isInView || isCancelled || isLoopRunning) return;
      isLoopRunning = true;
      lastTs = performance.now();
      rafId = requestAnimationFrame(animate);
    };

    let settleSnapTimer: number | null = null;

    // Scroll & Resize listeners
    const onScroll = () => {
      const track = scrollTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const rawProgress = clamp01(-rect.top / cachedMaxScroll);
      const animProgress = clamp01(rawProgress / 0.88);

      // Snap intro cleanly past half-faded ghosting: crisp transition window
      const rawIntro = clamp01(animProgress / 0.14);
      introTargetRef.current = rawIntro < 0.12 ? 0 : rawIntro > 0.72 ? 1 : rawIntro;
      targetTRef.current = clamp01((animProgress - 0.1) / 0.9) * DURATION;
      hudVisibleRef.current = -rect.top <= cachedMaxScroll + 80;

      // On fast scroll jumps, immediately prioritize loading the target frame
      const targetF = snapToActiveFrame(1 + (targetTRef.current / DURATION) * (TOTAL_FRAMES - 1));
      if (!loadedFlags[targetF] && !loadingFlags[targetF]) {
        preloadFrame(targetF);
      }

      // If user stops scrolling mid-fade, cleanly settle intro to 0 or 1 (never stuck half-transparent)
      if (settleSnapTimer !== null) window.clearTimeout(settleSnapTimer);
      settleSnapTimer = window.setTimeout(() => {
        if (introTargetRef.current > 0 && introTargetRef.current < 1) {
          introTargetRef.current = introTargetRef.current >= 0.4 ? 1 : 0;
          wakeLoop();
        }
      }, 140);

      wakeLoop();
    };

    onScroll();

    const onResize = () => {
      resizeCanvas();
      drawFrameIfNeeded(desiredFrame, true);
      wakeLoop();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) {
          wakeLoop();
        } else if (rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
          isLoopRunning = false;
        }
      },
      { threshold: 0 }
    );
    if (showcaseRef.current) {
      observer.observe(showcaseRef.current);
    }

    wakeLoop();

    return () => {
      isCancelled = true;
      if (bgPreloadTimer !== null) window.clearTimeout(bgPreloadTimer);
      if (settleSnapTimer !== null) window.clearTimeout(settleSnapTimer);
      observer.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const frame = frames[i];
        if (!frame) continue;
        if (frame instanceof HTMLImageElement) {
          frame.onload = null;
          frame.onerror = null;
        } else if (typeof frame.close === 'function') {
          frame.close();
        }
        frames[i] = null;
      }
    };
  }, []);

  const initialBeat = (t.hero.beats ?? BEATS)[0] ?? BEATS[0];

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

      {/* 1. Opening Bright Editorial Split Architectural Hero */}
      <div
        ref={introOverlayRef}
        aria-hidden={false}
        className="pointer-events-auto fixed inset-0 z-30 flex h-[100dvh] flex-col justify-between overflow-hidden bg-white pt-16 will-change-[opacity]"
        style={{ opacity: 1 }}
      >
        <ArchitecturalGridLines />

        {/* Main Split Editorial Grid */}
        <div
          ref={introTextRef}
          className="relative z-10 mx-auto flex min-h-0 w-full max-w-7xl flex-1 items-start px-4 pt-5 pb-3 will-change-transform sm:px-6 sm:pt-6 lg:items-center lg:px-10 lg:py-4"
          style={{
            transform: 'translate3d(0, 0, 0)',
          }}
        >
          <div className="flex h-full w-full flex-col justify-between gap-4 sm:gap-5 lg:grid lg:h-auto lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-12">
            {/* Left Column: Editorial Typography & Signature CTAs */}
            <div className="lg:col-span-6 xl:col-span-7">
              {/* Identity Tag */}
              <div className="mb-2 inline-flex items-center gap-2 sm:mb-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#C81E2B]" />
                <span
                  className={`text-[10px] font-semibold uppercase text-slate-500 sm:text-xs ${
                    isBn ? 'tracking-normal' : 'font-mono tracking-[0.2em]'
                  }`}
                >
                  {isBn
                    ? 'বিটিএস ডেভেলপারস লিমিটেড — রিয়েল এস্টেট ও কনস্ট্রাকশন'
                    : "BTS DEVELOPER'S LTD — REAL ESTATE & CONSTRUCTION"}
                </span>
              </div>

              {/* Main Headline */}
              <h1
                className={`font-bold text-[#0F2442] ${
                  isBn
                    ? 'text-[23px] leading-[1.28] tracking-normal sm:text-3xl lg:text-[36px] xl:text-[42px]'
                    : 'text-[26px] leading-[1.08] tracking-tight sm:text-4xl lg:text-[44px] xl:text-[52px]'
                }`}
              >
                {isBn
                  ? 'আমরা গড়ি আপনার নিরাপদ ঠিকানা ও আগামী প্রজন্মের স্থাপত্য।'
                  : 'We Build Your Future Landmarks & Safe Living Spaces.'}
              </h1>

              {/* Short Company Introduction */}
              <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-slate-600 sm:mt-3.5 sm:text-sm lg:mt-4 lg:text-base">
                {isBn
                  ? '২০০৭ সালে ফেনী থেকে যাত্রা শুরু করে দীর্ঘ ১৯ বছরের অভিজ্ঞতায় নিরাপদ, আরামদায়ক ও মানসম্মত আবাসন নির্মাণে আপনার বিশ্বস্ত পার্টনার।'
                  : 'Starting from Feni in 2007, your trusted partner with 19 years of experience in building safe, comfortable, and quality housing.'}
              </p>

              {/* 2 Signature Architectural CTAs (side-by-side on mobile to preserve viewport space) */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5 lg:mt-6">
                <Link
                  href="/properties"
                  className="arch-btn group inline-flex items-center justify-center gap-2 rounded-full bg-[#C81E2B] px-4 py-2.5 text-xs font-semibold text-white sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  <span>{isBn ? 'প্রজেক্ট দেখুন' : 'Explore Properties'}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4"
                  />
                </Link>

                <Link
                  href="/about"
                  className="arch-btn arch-btn-crimson inline-flex items-center justify-center rounded-full border border-[#0F2442]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2442] sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  {isBn ? 'আমাদের সম্পর্কে' : 'About Us'}
                </Link>
              </div>
            </div>

            {/* Right Column: Clean, Un-darkened Framed Architectural Showcase */}
            <div className="group flex min-h-0 flex-1 flex-col lg:col-span-6 lg:block lg:flex-none xl:col-span-5">
              <div className="arch-card-frame relative min-h-[210px] w-full flex-1 overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100 shadow-[0_20px_50px_-24px_rgba(15,36,66,0.28)] sm:rounded-2xl lg:aspect-[4/3.3] lg:max-h-[48dvh] lg:min-h-0 lg:flex-none">
                <Image
                  ref={introImageRef}
                  src="/flagship-tower.jpg"
                  alt="BTS Developer's LTD Flagship Architectural Tower"
                  fill
                  preload
                  quality={95}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-[50%_22%] will-change-transform"
                  style={{
                    transform: 'translate3d(0, 0, 0) scale(1)',
                    transformOrigin: 'center center',
                  }}
                />

                {/* Minimal Frosted Architectural Credential Pill */}
                <div className="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 z-10 flex items-center justify-between gap-2 rounded-lg border border-white/60 bg-white/90 px-3 py-1.5 backdrop-blur-md sm:right-3.5 sm:bottom-3.5 sm:left-3.5 sm:rounded-xl sm:px-4 sm:py-2">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2B] sm:h-2 sm:w-2" />
                    <span
                      className={`text-[10px] font-semibold uppercase text-[#0F2442] sm:text-[11px] ${
                        isBn ? 'tracking-normal' : 'font-mono tracking-[0.14em]'
                      }`}
                    >
                      {isBn ? 'প্রতিষ্ঠিত ২০০৭ • ফেনী' : 'EST. 2007 • FENI'}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-medium text-slate-600 sm:text-[11px] ${
                      isBn ? 'tracking-normal' : 'font-mono'
                    }`}
                  >
                    {isBn ? 'স্ক্রল করে ৩ডি দেখুন ↓' : 'SCROLL TO EXPLORE ↓'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Light Editorial Service Strip (visible on both mobile & desktop) */}
        <div className="relative z-20 w-full shrink-0 border-t border-slate-200 bg-[#F8FAFC]/95">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
            <div className="grid grid-cols-3 divide-x divide-slate-200">
              {HERO_SERVICES.map((service) => (
                <div
                  key={service.num}
                  className="arch-step px-2.5 py-2.5 first:pl-0 last:pr-0 sm:px-4 sm:py-3 md:px-6 md:py-3.5"
                >
                  <div className="flex items-baseline gap-1.5 sm:gap-2.5">
                    <span className="font-mono text-[10px] font-bold text-[#C81E2B] sm:text-xs">
                      {service.num}
                    </span>
                    <h2 className="truncate text-[11px] font-semibold text-[#0F2442] sm:text-sm lg:text-base">
                      {isBn ? service.titleBn : service.titleEn}
                    </h2>
                  </div>
                  <p className="mt-0.5 hidden text-xs leading-snug text-slate-500 md:block lg:text-[13px]">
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
