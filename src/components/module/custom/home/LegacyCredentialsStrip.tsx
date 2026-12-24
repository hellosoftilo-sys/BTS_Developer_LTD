"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toLocalizedDigits(num: number, isBn: boolean): string {
  const str = String(num);
  if (!isBn) return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

interface CredentialCounterProps {
  target: number;
  suffix: string;
  isYear: boolean;
  label: string;
  subLabel: string;
  isBn: boolean;
  active: boolean;
  index: number;
}

function CredentialItem({
  target,
  suffix,
  isYear,
  label,
  subLabel,
  isBn,
  active,
  index,
}: CredentialCounterProps) {
  const startValue = isYear ? Math.max(target - 21, 0) : 0;
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!active || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    const durationMs = 800;
    let startTime: number | null = null;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // easeOutCubic for a crisp, fast deceleration without jitter
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (target - startValue) * eased);
      setDisplayValue(current);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [active, startValue, target]);

  // Mobile 2x2 inner hairline borders (no outer box borders, no double borders on md+)
  const mobileBorderClasses =
    index === 0
      ? "border-r border-b border-slate-200 md:border-r-0 md:border-b-0"
      : index === 1
        ? "border-b border-slate-200 md:border-b-0"
        : index === 2
          ? "border-r border-slate-200 md:border-r-0"
          : "";

  return (
    <div
      className={`arch-stat px-4 py-5 transition-all duration-[800ms] ease-out md:px-8 md:py-1 ${mobileBorderClasses} ${
        active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {/* Tiny Crimson Red Top Accent Dash */}
      <span
        aria-hidden="true"
        className="arch-stat-bar mb-3 block h-[2px] w-6 bg-[#C81E2B]"
      />

      {/* Metric Number */}
      <div
        className={`arch-stat-num flex items-baseline text-3xl font-semibold text-[#0F2442] tabular-nums sm:text-4xl lg:text-5xl ${
          isBn ? "tracking-normal" : "tracking-tight"
        }`}
      >
        <span>{toLocalizedDigits(displayValue, isBn)}</span>
        {suffix && (
          <span className="ml-0.5 text-[#C81E2B]" aria-hidden="true">
            {suffix}
          </span>
        )}
      </div>

      {/* Label & Sub-label */}
      <p
        className={`mt-2 text-sm font-semibold text-[#0F2442] sm:text-base ${
          isBn ? "tracking-normal" : "tracking-tight"
        }`}
      >
        {label}
      </p>
      <p
        className={`mt-0.5 text-xs text-slate-500 sm:text-sm ${
          isBn ? "tracking-normal" : ""
        }`}
      >
        {subLabel}
      </p>
    </div>
  );
}

export default function LegacyCredentialsStrip() {
  const { lang, t } = useLanguage();
  const isBn = lang === "bn";
  const stripRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || hasEntered) return;

    if (typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setHasEntered(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  return (
    <section
      ref={stripRef}
      data-living-section="legacy"
      data-living-label-en="Legacy"
      data-living-label-bn="ঐতিহ্য"
      aria-label={isBn ? "কোম্পানির ঐতিহ্য ও অর্জন" : "Company Legacy and Credentials"}
      className="relative z-25 w-full overflow-hidden border-y border-slate-200/80 bg-white"
    >
      {/* Living architectural hairline drawing across the top boundary */}
      <span
        aria-hidden="true"
        className="living-rule-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C81E2B] via-[#0F2442]/30 to-transparent"
      />
      <div className="living-rise mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-slate-200">
          {t.legacyStrip.items.map((item, idx) => (
            <CredentialItem
              key={item.label}
              target={item.target}
              suffix={item.suffix}
              isYear={item.isYear}
              label={item.label}
              subLabel={item.subLabel}
              isBn={isBn}
              active={hasEntered}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
