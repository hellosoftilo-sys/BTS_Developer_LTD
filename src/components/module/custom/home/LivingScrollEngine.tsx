"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";

interface RailItem {
  id: string;
  selector: string;
  num: string;
  labelEn: string;
  labelBn: string;
}

const RAIL_ITEMS: RailItem[] = [
  {
    id: "legacy",
    selector: '[data-living-section="legacy"]',
    num: "01",
    labelEn: "Legacy",
    labelBn: "ঐতিহ্য",
  },
  {
    id: "residences",
    selector: "#residences",
    num: "02",
    labelEn: "Residences",
    labelBn: "প্রপার্টি",
  },
  {
    id: "statement",
    selector: '[data-living-section="statement"]',
    num: "03",
    labelEn: "Philosophy",
    labelBn: "দর্শন",
  },
  {
    id: "inspirations",
    selector: "#inspirations",
    num: "04",
    labelEn: "Global",
    labelBn: "অনুপ্রেরণা",
  },
  {
    id: "landowner",
    selector: "#landowner-jv",
    num: "05",
    labelEn: "Landowner",
    labelBn: "যৌথ উন্নয়ন",
  },
  {
    id: "clarity",
    selector: "#clarity-guide",
    num: "06",
    labelEn: "Process",
    labelBn: "প্রক্রিয়া",
  },
  {
    id: "contact",
    selector: "#contact",
    num: "07",
    labelEn: "Contact",
    labelBn: "যোগাযোগ",
  },
];

interface SectionTrackState {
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
 * Lightweight 60fps scroll-scrubbed living motion controller.
 * Drives damped CSS custom properties (--lp, --le, --ls) on every
 * [data-living-section] element and a continuous pixel-smooth progress rail
 * with zero React re-renders during scroll.
 */
export default function LivingScrollEngine() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const [activeIndex, setActiveIndex] = useState(0);
  const [railVisible, setRailVisible] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);
  const railFillRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const states = new Map<HTMLElement, SectionTrackState>();
    let rafId = 0;
    let isRunning = false;
    let lastActiveIdx = -1;
    let lastRailVisible = false;
    let lastOverDark = false;
    let currentRailProgress = 0;
    let targetRailProgress = 0;

    const collectSections = () => {
      const nodes = document.querySelectorAll<HTMLElement>("[data-living-section]");
      nodes.forEach((el) => {
        if (!states.has(el)) {
          const initVal = prefersReduced ? 1 : 0;
          el.style.setProperty("--lp", String(initVal));
          el.style.setProperty("--le", String(initVal));
          el.style.setProperty("--ls", "0");
          states.set(el, {
            el,
            p: initVal,
            e: initVal,
            s: 0,
            tp: initVal,
            te: initVal,
            ts: 0,
          });
        }
      });
    };

    const computeTargets = () => {
      collectSections();
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const midY = vh * 0.5;

      states.forEach((st) => {
        if (!document.body.contains(st.el)) {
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

      const showcaseEl = document.getElementById("showcase");
      const footerEl = document.querySelector("footer");
      let showRail = true;
      if (showcaseEl) {
        const sRect = showcaseEl.getBoundingClientRect();
        if (sRect.bottom > vh * 0.65) showRail = false;
      }
      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        if (fRect.top < vh * 0.45) showRail = false;
      }
      if (showRail !== lastRailVisible) {
        lastRailVisible = showRail;
        setRailVisible(showRail);
      }

      // Active rail section + continuous rail fill calculation
      let closestIdx = 0;
      let closestDist = Infinity;
      let darkHit = false;
      const centers: number[] = [];

      for (let i = 0; i < RAIL_ITEMS.length; i++) {
        const el = document.querySelector<HTMLElement>(RAIL_ITEMS[i].selector);
        if (!el) {
          centers.push(centers.length > 0 ? centers[centers.length - 1] + vh : vh);
          continue;
        }
        const r = el.getBoundingClientRect();
        const c = r.top + r.height * 0.5;
        centers.push(scrollY + c);
        const dist = Math.abs(c - midY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
        if (RAIL_ITEMS[i].id === "statement" && r.top <= midY && r.bottom >= midY) {
          darkHit = true;
        }
      }

      const focusY = scrollY + midY;
      const maxSteps = Math.max(1, RAIL_ITEMS.length - 1);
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
          st.el.style.setProperty("--lp", "1");
          st.el.style.setProperty("--le", "1");
          st.el.style.setProperty("--ls", "0");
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

        st.el.style.setProperty("--lp", st.p.toFixed(4));
        st.el.style.setProperty("--le", st.e.toFixed(4));
        st.el.style.setProperty("--ls", st.s.toFixed(4));
      });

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

    kick();
    const mutationObserver = new MutationObserver(() => {
      kick();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      mutationObserver.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  const handleJump = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label={isBn ? "সেকশন নেভিগেশন" : "Section navigation"}
      className={`fixed right-4 top-1/2 z-35 hidden -translate-y-1/2 flex-col items-end transition-all duration-500 xl:flex ${
        railVisible
          ? "translate-x-0 opacity-100"
          : "pointer-events-none translate-x-4 opacity-0"
      }`}
    >
      <div className="relative flex flex-col items-end gap-3.5 py-2">
        {/* Continuous vertical connector track */}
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

        {RAIL_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isPassed = idx < activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.selector)}
              className="group relative flex items-center gap-2.5 text-right focus:outline-none"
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
                className={`relative z-10 flex h-[11px] w-[11px] items-center justify-center rounded-full border transition-all duration-300 ${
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
  );
}
