'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Clock, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import ArchitecturalGridLines from '@/src/components/module/custom/common/ArchitecturalGridLines';
import type { IHeroBanner } from '@/src/types/content.types';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatTwoDigits(value: number, isBn: boolean): string {
  const str = String(Math.max(0, value)).padStart(2, '0');
  if (!isBn) return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdownParts(targetIso: string | null | undefined): CountdownParts | null {
  if (!targetIso) return null;
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) return null;
  const diffMs = targetMs - Date.now();
  if (diffMs <= 0) return null;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function normalizeBannerHref(rawUrl: string | null | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  // Convert accidental localhost URLs into relative internal routes
  const localMatch = trimmed.match(/^https?:\/\/localhost(?::\d+)?(\/.*)$/i);
  if (localMatch?.[1]) {
    return localMatch[1];
  }
  return trimmed;
}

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

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const VIDEO_PLAYBACK_RATE = 0.65;

export interface HeroProps {
  heroBanner?: IHeroBanner | null;
}

export default function Hero({ heroBanner = null }: HeroProps) {
  const { lang, t } = useLanguage();
  const isBn = lang === 'bn';
  const [isVideoEnded, setIsVideoEnded] = useState(false);

  const hasPublishedBanner = Boolean(
    heroBanner?.isActive && heroBanner.image && heroBanner.image.trim().length > 0
  );
  const bannerBadge = isBn
    ? heroBanner?.badgeBn || heroBanner?.badgeEn || null
    : heroBanner?.badgeEn || heroBanner?.badgeBn || null;
  const bannerTitle = isBn
    ? heroBanner?.titleBn || heroBanner?.titleEn || null
    : heroBanner?.titleEn || heroBanner?.titleBn || null;
  const bannerLink = normalizeBannerHref(heroBanner?.linkUrl);
  const isExternalBannerLink = Boolean(
    bannerLink && /^https?:\/\//i.test(bannerLink)
  );
  const offerEndsAt = hasPublishedBanner ? heroBanner?.offerEndsAt ?? null : null;
  const [countdown, setCountdown] = useState<CountdownParts | null>(null);

  useEffect(() => {
    if (!offerEndsAt) {
      return;
    }

    const updateTimer = () => {
      setCountdown(getCountdownParts(offerEndsAt));
    };

    const initRaf = window.requestAnimationFrame(updateTimer);
    const intervalId = window.setInterval(updateTimer, 1000);

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.clearInterval(intervalId);
    };
  }, [offerEndsAt]);
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const scrollTrackRef = useRef<HTMLElement | null>(null);
  const introOverlayRef = useRef<HTMLDivElement | null>(null);
  const introImageRef = useRef<HTMLImageElement | null>(null);
  const introTextRef = useRef<HTMLDivElement | null>(null);
  const hudLayerRef = useRef<HTMLDivElement | null>(null);
  const skipButtonRef = useRef<HTMLButtonElement | null>(null);

  // Mutable animation refs (zero React re-renders during scroll)
  const introTargetRef = useRef(0);
  const introCurrentRef = useRef(0);
  const hudVisibleRef = useRef(true);

  const handleSkipShowcase = () => {
    const track = scrollTrackRef.current;
    if (!track) return;
    window.scrollTo({
      top: track.offsetTop + track.offsetHeight,
      behavior: 'smooth',
    });
  };

  const handleReplayVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    setIsVideoEnded(false);
    video.currentTime = 0;
    video.defaultPlaybackRate = VIDEO_PLAYBACK_RATE;
    video.playbackRate = VIDEO_PLAYBACK_RATE;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore playback promise rejections
      });
    }
  };

  // Smooth intro-to-video scroll reveal + auto-play / pause when in/out of view
  useEffect(() => {
    const video = videoRef.current;
    let isCancelled = false;
    let rafId = 0;
    let isInView = true;
    let isLoopRunning = false;
    let lastTs = performance.now();
    let lastIntroDismissed = false;
    let lastHudInteractive = false;
    let settleSnapTimer: number | null = null;

    const applyPlaybackRate = () => {
      if (!video) return;
      video.defaultPlaybackRate = VIDEO_PLAYBACK_RATE;
      video.playbackRate = VIDEO_PLAYBACK_RATE;
    };

    const ensureVideoPlaying = () => {
      if (!video || !isInView || video.ended) return;
      video.muted = true;
      applyPlaybackRate();
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore autoplay promise rejections before interaction
        });
      }
    };

    const handleEnded = () => {
      if (!video) return;
      video.pause();
      setIsVideoEnded(true);
    };

    const handlePlay = () => {
      applyPlaybackRate();
      setIsVideoEnded(false);
    };

    applyPlaybackRate();
    video?.addEventListener('loadedmetadata', applyPlaybackRate);
    video?.addEventListener('play', handlePlay);
    video?.addEventListener('ended', handleEnded);
    ensureVideoPlaying();

    const animate = (ts: number) => {
      if (!isInView || isCancelled) {
        rafId = 0;
        isLoopRunning = false;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      const introSmoothFactor = 1 - Math.exp(-11.5 * dt);
      const introDelta = introTargetRef.current - introCurrentRef.current;
      introCurrentRef.current += introDelta * introSmoothFactor;

      const easedIntro = clamp01(introCurrentRef.current);

      if (introOverlayRef.current) {
        introOverlayRef.current.style.opacity = String(
          Math.max(0, 1 - easedIntro * 1.15)
        );
      }
      if (introImageRef.current) {
        introImageRef.current.style.transform = `translate3d(0, 0, 0) scale(${1 + easedIntro * 0.06})`;
      }
      if (introTextRef.current) {
        introTextRef.current.style.transform = `translate3d(0, -${easedIntro * 28}px, 0)`;
      }

      const nextHudOpacity = hudVisibleRef.current
        ? clamp01((easedIntro - 0.45) / 0.55)
        : 0;
      if (hudLayerRef.current) {
        hudLayerRef.current.style.opacity = String(nextHudOpacity);
        hudLayerRef.current.style.visibility =
          nextHudOpacity > 0.02 ? 'visible' : 'hidden';
      }

      const nextIntroDismissed = easedIntro >= 0.98;
      if (nextIntroDismissed !== lastIntroDismissed) {
        lastIntroDismissed = nextIntroDismissed;
        if (introOverlayRef.current) {
          introOverlayRef.current.setAttribute(
            'aria-hidden',
            String(nextIntroDismissed)
          );
          introOverlayRef.current.style.pointerEvents = nextIntroDismissed
            ? 'none'
            : 'auto';
        }
      }

      const nextHudInteractive = nextHudOpacity > 0.1;
      if (nextHudInteractive !== lastHudInteractive) {
        lastHudInteractive = nextHudInteractive;
        if (skipButtonRef.current) {
          skipButtonRef.current.style.pointerEvents = nextHudInteractive
            ? 'auto'
            : 'none';
        }
      }

      if (Math.abs(introDelta) < 0.0005) {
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

    const onScroll = () => {
      const track = scrollTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const rawProgress = clamp01(-rect.top / maxScroll);

      // Reveal the autoplaying video cleanly over the first ~35% of the track
      const rawIntro = clamp01(rawProgress / 0.35);
      introTargetRef.current =
        rawIntro < 0.1 ? 0 : rawIntro > 0.72 ? 1 : rawIntro;
      hudVisibleRef.current = -rect.top <= maxScroll + 80;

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

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) {
          ensureVideoPlaying();
          wakeLoop();
        } else {
          if (video && !video.paused) {
            video.pause();
          }
          if (rafId !== 0) {
            cancelAnimationFrame(rafId);
            rafId = 0;
            isLoopRunning = false;
          }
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
      if (settleSnapTimer !== null) window.clearTimeout(settleSnapTimer);
      observer.disconnect();
      if (rafId !== 0) cancelAnimationFrame(rafId);
      video?.removeEventListener('loadedmetadata', applyPlaybackRate);
      video?.removeEventListener('play', handlePlay);
      video?.removeEventListener('ended', handleEnded);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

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
      {/* Fixed Autoplaying Hero Video Stage (positioned below the 64px navbar) */}
      <div
        className="fixed inset-x-0 top-16 bottom-0 z-0 h-[calc(100dvh-4rem)] w-full overflow-hidden bg-[#0F2442]"
        aria-hidden="true"
      >
        <video
          ref={videoRef}
          src="/heroVideo.mp4"
          poster="/flagship-tower.jpg"
          autoPlay
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1648]/35 via-transparent to-transparent" />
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
          className="relative z-10 mx-auto flex min-h-0 w-full max-w-7xl flex-1 items-center px-4 py-4 will-change-transform sm:px-6 sm:py-6 lg:px-10 lg:py-8"
          style={{
            transform: 'translate3d(0, 0, 0)',
          }}
        >
          <div className="flex h-full w-full flex-col justify-center gap-5 sm:gap-6 lg:grid lg:h-auto lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
            {/* Left Column: Editorial Typography & Signature CTAs */}
            <div className="flex flex-col justify-center lg:col-span-6">
              {/* Identity Tag */}
              <div className="mb-2.5 inline-flex w-fit items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50/90 px-3 py-1 sm:mb-4">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#C81E2B]" />
                <span
                  className={`text-[10px] font-semibold uppercase text-slate-600 sm:text-[11px] ${
                    isBn ? 'tracking-normal' : 'font-mono tracking-[0.18em]'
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
                    ? 'text-[24px] leading-[1.26] tracking-normal sm:text-3xl lg:text-[36px] xl:text-[42px]'
                    : 'text-[28px] leading-[1.08] tracking-tight sm:text-4xl lg:text-[42px] xl:text-[50px]'
                }`}
              >
                {isBn
                  ? 'আমরা গড়ি আপনার নিরাপদ ঠিকানা ও আগামী প্রজন্মের স্থাপত্য।'
                  : 'We Build Your Future Landmarks & Safe Living Spaces.'}
              </h1>

              {/* Short Company Introduction */}
              <p className="mt-3 max-w-lg text-xs leading-relaxed text-slate-600 sm:mt-4 sm:text-sm lg:text-[15px] lg:leading-relaxed">
                {isBn
                  ? '২০০৭ সালে ফেনী থেকে যাত্রা শুরু করে দীর্ঘ ১৯ বছরের অভিজ্ঞতায় নিরাপদ, আরামদায়ক ও মানসম্মত আবাসন নির্মাণে আপনার বিশ্বস্ত পার্টনার।'
                  : 'Starting from Feni in 2007, your trusted partner with 19 years of experience in building safe, comfortable, and quality housing.'}
              </p>

              {/* 2 Signature Architectural CTAs */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5 lg:mt-7">
                <Link
                  href="/properties"
                  className="arch-btn group inline-flex items-center justify-center gap-2 rounded-full bg-[#C81E2B] px-4 py-2.5 text-xs font-semibold text-white shadow-sm sm:px-7 sm:py-3.5 sm:text-sm"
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

            {/* Right Column: Publishable Offer/Update Banner or Default Architectural Showcase */}
            <div className="group flex min-h-0 flex-1 flex-col justify-center lg:col-span-6 lg:block lg:flex-none">
              {(() => {
                const bannerInner = (
                  <div className="arch-card-frame relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100 shadow-[0_24px_60px_-24px_rgba(15,36,66,0.28)] sm:rounded-2xl lg:max-h-[56dvh]">
                    {hasPublishedBanner ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          ref={introImageRef}
                          src={heroBanner!.image}
                          alt={
                            bannerTitle ||
                            (isBn
                              ? 'বিটিএস ডেভেলপারস লিমিটেড অফার ব্যানার'
                              : "BTS Developer's LTD Offer & Update Banner")
                          }
                          className="h-full w-full object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.02]"
                          style={{
                            transform: 'translate3d(0, 0, 0) scale(1)',
                            transformOrigin: 'center center',
                          }}
                        />

                        {bannerBadge && (
                          <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#C81E2B] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-md sm:top-4 sm:left-4 sm:text-[11px]">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                            <span>{bannerBadge}</span>
                          </div>
                        )}

                        {offerEndsAt && countdown && (
                          <div className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-[#0B1648]/88 px-2.5 py-1.5 text-white shadow-lg backdrop-blur-md sm:top-4 sm:right-4 sm:gap-2 sm:px-3">
                            <Clock className="h-3.5 w-3.5 shrink-0 text-[#F87171]" />
                            <div className="flex items-center gap-1 font-mono text-[11px] font-bold tabular-nums sm:text-xs">
                              {countdown.days > 0 && (
                                <>
                                  <span>
                                    {formatTwoDigits(countdown.days, isBn)}
                                    <span className="ml-0.5 text-[9px] font-medium text-white/75">
                                      {isBn ? 'দি' : 'd'}
                                    </span>
                                  </span>
                                  <span className="text-white/40">:</span>
                                </>
                              )}
                              <span>
                                {formatTwoDigits(countdown.hours, isBn)}
                                <span className="ml-0.5 text-[9px] font-medium text-white/75">
                                  {isBn ? 'ঘ' : 'h'}
                                </span>
                              </span>
                              <span className="text-white/40">:</span>
                              <span>
                                {formatTwoDigits(countdown.minutes, isBn)}
                                <span className="ml-0.5 text-[9px] font-medium text-white/75">
                                  {isBn ? 'মি' : 'm'}
                                </span>
                              </span>
                              <span className="text-white/40">:</span>
                              <span>
                                {formatTwoDigits(countdown.seconds, isBn)}
                                <span className="ml-0.5 text-[9px] font-medium text-white/75">
                                  {isBn ? 'সে' : 's'}
                                </span>
                              </span>
                            </div>
                          </div>
                        )}

                        {(bannerTitle || bannerLink) && (
                          <div className="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 z-10 flex items-center justify-between gap-2 rounded-lg border border-white/60 bg-white/92 px-3 py-2 backdrop-blur-md sm:right-3.5 sm:bottom-3.5 sm:left-3.5 sm:rounded-xl sm:px-4 sm:py-2.5">
                            <span className="truncate text-xs font-semibold text-[#0F2442] sm:text-sm">
                              {bannerTitle ||
                                (isBn ? 'বিস্তারিত দেখুন' : 'View Offer Details')}
                            </span>
                            {bannerLink && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0F2442] px-2.5 py-1 text-[10px] font-semibold text-white">
                                {isBn ? 'দেখুন' : 'Explore'}
                                <ArrowUpRight className="h-3 w-3" />
                              </span>
                            )}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <Image
                          ref={introImageRef}
                          src="/flagship-tower.jpg"
                          alt="BTS Developer's LTD Flagship Architectural Tower"
                          fill
                          preload
                          quality={95}
                          sizes="(min-width: 1024px) 50vw, 100vw"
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
                            {isBn ? 'স্ক্রল করে ভিডিও দেখুন ↓' : 'SCROLL TO EXPLORE ↓'}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                );

                if (hasPublishedBanner && bannerLink) {
                  if (isExternalBannerLink) {
                    return (
                      <a
                        href={bannerLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block focus:outline-none"
                      >
                        {bannerInner}
                      </a>
                    );
                  }
                  return (
                    <Link href={bannerLink} className="block focus:outline-none">
                      {bannerInner}
                    </Link>
                  );
                }

                return bannerInner;
              })()}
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

      {/* 2. Fixed Video Showcase HUD Layer */}
      <div
        ref={hudLayerRef}
        className="pointer-events-none fixed inset-x-0 top-16 bottom-0 z-20 will-change-[opacity]"
        style={{ opacity: 0, visibility: 'hidden' }}
      >
        {/* Skip Showcase Button */}
        <button
          ref={skipButtonRef}
          type="button"
          onClick={handleSkipShowcase}
          aria-label="Skip Hero Video"
          className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#0B1648]/85 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-md backdrop-blur-md transition hover:bg-[#C81E2B] active:scale-95 sm:right-8 md:right-10"
        >
          {t.hero.skip} <span aria-hidden="true">&rsaquo;</span>
        </button>

        {/* Transparent Replay Icon Button (shown when video stops at final frame) */}
        <div className="pointer-events-none flex h-full w-full items-center justify-center">
          <button
            type="button"
            onClick={handleReplayVideo}
            disabled={!isVideoEnded}
            aria-label={isBn ? 'ভিডিও পুনরায় চালান' : 'Replay Hero Video'}
            title={isBn ? 'পুনরায় চালান' : 'Replay'}
            className={`inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-black/45 hover:text-white active:scale-95 sm:h-16 sm:w-16 ${
              isVideoEnded
                ? 'pointer-events-auto scale-100 opacity-100'
                : 'pointer-events-none scale-90 opacity-0'
            }`}
          >
            <RotateCcw className="h-6 w-6 sm:h-7 sm:w-7" />
          </button>
        </div>
      </div>

      {/* Scroll Track for smooth intro-to-video showcase reveal */}
      <section
        ref={scrollTrackRef}
        className="pointer-events-none relative z-[1] h-[190vh] w-full md:h-[220vh]"
      />
    </div>
  );
}
