"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/src/context/LanguageContext";

interface DynamicRailItem {
  key: string;
  num: string;
  labelEn: string;
  labelBn: string;
  isDark: boolean;
}

interface SectionTrackState {
  key: string;
  el: HTMLElement;
  p: number;
  e: number;
  s: number;
  tp: number;
  te: number;
  ts: number;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const clamp11 = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * Returns true only for elements that are actually rendered and visible in the
 * active route (filters out Next.js hidden cached/Activity route trees).
 */
function isElementVisibleInLayout(el: HTMLElement): boolean {
  if (!el.isConnected) return false;
  if (el.offsetParent === null) return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height >= 16;
}

/**
 * Route-aware 60fps scroll-scrubbed living motion controller for all public pages.
 * Automatically discovers visible [data-living-section] elements inside <main>
 * on the active route, drives damped CSS custom properties (--lp, --le, --ls)
 * with zero React re-renders during scroll, and renders a continuous
 * pixel-smooth section connector rail.
 */
export default function LivingScrollEngine() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const [railItems, setRailItems] = useState<DynamicRailItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [railVisible, setRailVisible] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);

  const railFillRef = useRef<HTMLSpanElement | null>(null);
  const mobileBarFillRef = useRef<HTMLSpanElement | null>(null);
  const sectionElementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const states = new Map<HTMLElement, SectionTrackState>();
    let rafId = 0;
    let settleTimer = 0;
    let isRunning = false;
    let lastActiveIdx = -1;
    let lastRailVisible = false;
    let lastOverDark = false;
    let lastRailSignature = "";
    let currentRailProgress = 0;
    let targetRailProgress = 0;

    // Dedicated stylesheet in <head> so we never mutate inline `style` on
    // React-managed <section> elements (eliminates streaming Suspense hydration mismatches).
    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-living-scroll-vars", "true");
    document.head.appendChild(styleEl);

    const flushCssVars = () => {
      let css = "";
      states.forEach((st) => {
        if (!st.key) return;
        const safeKey = st.key.replace(/"/g, "");
        css += `[data-living-section="${safeKey}"]{--lp:${st.p.toFixed(4)};--le:${st.e.toFixed(4)};--ls:${st.s.toFixed(4)};}`;
      });
      if (styleEl.textContent !== css) {
        styleEl.textContent = css;
      }
    };

    const collectSections = () => {
      const mainEl = document.querySelector("main") ?? document.body;
      const allNodes = Array.from(
        mainEl.querySelectorAll<HTMLElement>("[data-living-section]")
      );
      const visibleNodes = allNodes.filter(isElementVisibleInLayout);
      const visibleSet = new Set(visibleNodes);

      // Remove detached or hidden elements from state map
      states.forEach((_, el) => {
        if (!visibleSet.has(el)) {
          states.delete(el);
        }
      });

      const labeledElements: HTMLElement[] = [];
      const nextRail: DynamicRailItem[] = [];
      const seenKeys = new Set<string>();

      visibleNodes.forEach((el) => {
        const key = el.dataset.livingSection || "";
        if (!states.has(el)) {
          const rect = el.getBoundingClientRect();
          const vh = window.innerHeight || 1;
          const alreadyVisible = prefersReduced || rect.top < vh * 0.85;
          const initVal = alreadyVisible ? 1 : 0;
          states.set(el, {
            key,
            el,
            p: initVal,
            e: initVal,
            s: 0,
            tp: initVal,
            te: initVal,
            ts: 0,
          });
        }

        const labelEn = el.dataset.livingLabelEn;
        if (labelEn && !seenKeys.has(key)) {
          seenKeys.add(key);
          const idx = nextRail.length;
          labeledElements.push(el);
          nextRail.push({
            key: key || `section-${idx}`,
            num: String(idx + 1).padStart(2, "0"),
            labelEn,
            labelBn: el.dataset.livingLabelBn || labelEn,
            isDark: el.dataset.livingDark === "true",
          });
        }
      });

      sectionElementsRef.current = labeledElements;

      const sig = `${pathname}|${nextRail.map((r) => `${r.key}:${r.labelEn}`).join("|")}`;
      if (sig !== lastRailSignature) {
        lastRailSignature = sig;
        setRailItems(nextRail);
      }
    };

    const computeTargets = () => {
      collectSections();
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const midY = vh * 0.5;

      states.forEach((st) => {
        if (!isElementVisibleInLayout(st.el)) {
          states.delete(st.el);
          return;
        }
        const rect = st.el.getBoundingClientRect();
        if (prefersReduced) {
          st.tp = 1;
          st.te = 1;
          st.ts = 0;
          return;
        }
        const totalTravel = Math.max(1, vh + rect.height);
        st.tp = clamp01((vh - rect.top) / totalTravel);

        const enterSpan = Math.max(1, vh * 0.68);
        st.te = clamp01((vh - rect.top) / enterSpan);

        const centerY = rect.top + rect.height * 0.5;
        st.ts = clamp11((midY - centerY) / (vh * 0.85));
      });

      const labeledEls = sectionElementsRef.current;
      const showcaseCandidate = document.getElementById("showcase");
      const showcaseEl =
        showcaseCandidate && isElementVisibleInLayout(showcaseCandidate)
          ? showcaseCandidate
          : null;
      const footerEl = document.querySelector("footer");

      let showRail = labeledEls.length >= 2;
      if (showcaseEl) {
        const sRect = showcaseEl.getBoundingClientRect();
        if (sRect.bottom > vh * 0.65) showRail = false;
      } else if (scrollY < 48) {
        showRail = false;
      }

      if (footerEl && isElementVisibleInLayout(footerEl)) {
        const fRect = footerEl.getBoundingClientRect();
        if (fRect.top < vh * 0.45) showRail = false;
      }

      if (showRail !== lastRailVisible) {
        lastRailVisible = showRail;
        setRailVisible(showRail);
      }

      if (labeledEls.length === 0) return;

      let closestIdx = 0;
      let closestDist = Infinity;
      let darkHit = false;
      const centers: number[] = [];

      for (let i = 0; i < labeledEls.length; i++) {
        const el = labeledEls[i];
        const r = el.getBoundingClientRect();
        const c = r.top + r.height * 0.5;
        centers.push(scrollY + c);
        const dist = Math.abs(c - midY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
        if (el.dataset.livingDark === "true" && r.top <= midY && r.bottom >= midY) {
          darkHit = true;
        }
      }

      const focusY = scrollY + midY;
      const maxSteps = Math.max(1, labeledEls.length - 1);
      if (focusY <= centers[0]) {
        targetRailProgress = 0;
      } else if (focusY >= centers[centers.length - 1]) {
        targetRailProgress = 1;
      } else {
        for (let i = 0; i < centers.length - 1; i++) {
          if (focusY >= centers[i] && focusY <= centers[i + 1]) {
            const span = Math.max(1, centers[i + 1] - centers[i]);
            targetRailProgress = clamp01((i + (focusY - centers[i]) / span) / maxSteps);
            break;
          }
        }
      }

      if (closestIdx !== lastActiveIdx) {
        lastActiveIdx = closestIdx;
        setActiveIndex(closestIdx);
      }
      if (darkHit !== lastOverDark) {
        lastOverDark = darkHit;
        setIsOverDark(darkHit);
      }
    };

    const tick = () => {
      let needsAnotherFrame = false;

      states.forEach((st) => {
        if (prefersReduced) {
          st.p = 1;
          st.e = 1;
          st.s = 0;
          return;
        }
        const dp = st.tp - st.p;
        const de = st.te - st.e;
        const ds = st.ts - st.s;

        if (Math.abs(dp) > 0.0008 || Math.abs(de) > 0.0008 || Math.abs(ds) > 0.0008) {
          st.p += dp * 0.14;
          st.e += de * 0.14;
          st.s += ds * 0.12;
          needsAnotherFrame = true;
        } else {
          st.p = st.tp;
          st.e = st.te;
          st.s = st.ts;
        }
      });

      flushCssVars();

      const dr = targetRailProgress - currentRailProgress;
      if (Math.abs(dr) > 0.0008 && !prefersReduced) {
        currentRailProgress += dr * 0.16;
        needsAnotherFrame = true;
      } else {
        currentRailProgress = targetRailProgress;
      }

      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${currentRailProgress.toFixed(4)})`;
      }
      if (mobileBarFillRef.current) {
        mobileBarFillRef.current.style.transform = `scaleX(${currentRailProgress.toFixed(4)})`;
      }

      if (needsAnotherFrame) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
      }
    };

    const kick = () => {
      computeTargets();
      if (!isRunning) {
        isRunning = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Sync immediately and once more after route transition paints
    kick();
    settleTimer = window.setTimeout(kick, 120);

    const mainEl = document.querySelector("main") ?? document.body;
    const mutationObserver = new MutationObserver(() => {
      kick();
    });
    mutationObserver.observe(mainEl, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "hidden", "class"],
    });

    // Delegated magnetic spotlight tracking for all .arch-btn elements (fine pointers only)
    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      !prefersReduced;

    let activeBtn: HTMLElement | null = null;

    const resetMagneticBtn = (btn: HTMLElement | null) => {
      if (!btn) return;
      btn.style.setProperty("--tx", "0px");
      btn.style.setProperty("--ty", "0px");
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isFinePointer) return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".arch-btn") ?? null;
      if (activeBtn && activeBtn !== target) {
        resetMagneticBtn(activeBtn);
      }
      activeBtn = target;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const dx = (x / Math.max(1, rect.width) - 0.5) * 8;
      const dy = (y / Math.max(1, rect.height) - 0.5) * 5;

      target.style.setProperty("--mx", `${x.toFixed(1)}px`);
      target.style.setProperty("--my", `${y.toFixed(1)}px`);
      target.style.setProperty("--tx", `${dx.toFixed(2)}px`);
      target.style.setProperty("--ty", `${dy.toFixed(2)}px`);
    };

    const onPointerLeaveWindow = () => {
      resetMagneticBtn(activeBtn);
      activeBtn = null;
    };

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("touchmove", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });
    if (isFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeaveWindow);
    }

    return () => {
      window.clearTimeout(settleTimer);
      window.cancelAnimationFrame(rafId);
      mutationObserver.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("touchmove", kick);
      window.removeEventListener("resize", kick);
      if (isFinePointer) {
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerleave", onPointerLeaveWindow);
        resetMagneticBtn(activeBtn);
      }
      styleEl.remove();
    };
  }, [pathname]);

  const handleJump = (index: number) => {
    const el = sectionElementsRef.current[index];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (railItems.length < 2) {
    return null;
  }

  const activeItem = railItems[activeIndex] ?? railItems[0];

  return (
    <>
      {/* Mobile / Tablet Live Section Connector Pill */}
      <div
        aria-hidden={!railVisible}
        className={`pointer-events-none fixed top-[72px] right-3 z-35 transition-all duration-300 xl:hidden ${
          railVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-2 opacity-0"
        }`}
      >
        <div
          className={`relative overflow-hidden rounded-full px-3 py-1 text-[10px] font-semibold uppercase shadow-sm backdrop-blur-md transition-colors duration-300 ${
            isBn ? "tracking-normal" : "font-mono tracking-[0.14em]"
          } ${
            isOverDark
              ? "bg-[#081426]/85 text-white ring-1 ring-white/20"
              : "bg-white/95 text-[#0F2442] ring-1 ring-slate-200/90"
          }`}
        >
          <span className="mr-1.5 text-[#C81E2B]">{activeItem.num}</span>
          <span>{isBn ? activeItem.labelBn : activeItem.labelEn}</span>
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#0F2442]/10"
          />
          <span
            ref={mobileBarFillRef}
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#C81E2B] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Desktop Right-Side Continuous Architectural Rail */}
      <aside
        aria-label={isBn ? "সেকশন নেভিগেশন" : "Section navigation"}
        className={`fixed right-4 top-1/2 z-35 hidden -translate-y-1/2 flex-col items-end transition-all duration-500 xl:flex ${
          railVisible
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-4 opacity-0"
        }`}
      >
      <div className="relative flex flex-col items-end gap-2.5">
        {/* Continuous vertical connector track — starts at center of first dot, ends at center of last dot */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-[5px] top-3 bottom-3 w-[1px] transition-colors duration-300 ${
            isOverDark ? "bg-white/20" : "bg-[#0F2442]/12"
          }`}
        />
        {/* Live continuous crimson progress line connecting sections */}
        <span
          ref={railFillRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-[5px] top-3 bottom-3 w-[1.5px] origin-top bg-[#C81E2B] will-change-transform"
          style={{ transform: "scaleY(0)" }}
        />

        {railItems.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isPassed = idx < activeIndex;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleJump(idx)}
              className="group relative flex h-6 items-center gap-2.5 text-right focus:outline-none"
              aria-current={isActive ? "step" : undefined}
            >
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase backdrop-blur-md transition-all duration-300 ${
                  isBn ? "tracking-normal" : "font-mono tracking-[0.16em]"
                } ${
                  isActive
                    ? isOverDark
                      ? "translate-x-0 bg-[#081426]/85 text-white opacity-100 ring-1 ring-white/20"
                      : "translate-x-0 bg-white/95 text-[#0F2442] opacity-100 shadow-xs ring-1 ring-slate-200/90"
                    : isOverDark
                      ? "translate-x-1 bg-[#081426]/75 text-white/75 opacity-0 ring-1 ring-white/15 group-hover:translate-x-0 group-hover:opacity-100"
                      : "translate-x-1 bg-white/90 text-slate-600 opacity-0 ring-1 ring-slate-200/80 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                <span className="mr-1.5 text-[#C81E2B]">{item.num}</span>
                {isBn ? item.labelBn : item.labelEn}
              </span>

              <span
                className={`relative z-10 flex h-[11px] w-[11px] shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isActive
                    ? "scale-110 border-[#C81E2B] bg-[#C81E2B] shadow-[0_0_0_4px_rgba(200,30,43,0.16)]"
                    : isPassed
                      ? "border-[#C81E2B] bg-white"
                      : isOverDark
                        ? "border-white/40 bg-[#081426] group-hover:border-white"
                        : "border-slate-300 bg-white group-hover:border-[#0F2442]"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
    </>
  );
}
