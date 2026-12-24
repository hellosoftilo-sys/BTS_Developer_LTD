"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";

const STATEMENT_COPY = {
  en: "Architecture is not just concrete — it is the legacy you leave behind.",
  bn: "স্থাপত্য শুধু ইট-কংক্রিট নয় — এটি প্রজন্মের জন্য রেখে যাওয়া আপনার স্থায়ী ঐতিহ্য।",
};

/**
 * Full-width cinematic architectural statement band with a true fixed parallax
 * window effect that works smoothly on both mobile (iOS/Android) and desktop
 * via `clip-path: inset(0)` + viewport-fixed `<Image />`.
 */
export default function ArchitecturalStatementBand() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <section
      data-living-section="statement"
      data-living-label-en="Philosophy"
      data-living-label-bn="দর্শন"
      data-living-dark="true"
      aria-label={isBn ? "স্থাপত্যিক দর্শন" : "Architectural Statement"}
      className="relative z-25 w-full bg-white py-12 md:py-16"
    >
      <div
        className="relative mx-auto flex h-[42vh] max-w-7xl items-center justify-center bg-[#081426] md:h-[50vh]"
        style={{ clipPath: "inset(0)", WebkitClipPath: "inset(0)" }}
      >
        {/* Viewport-fixed image clipped strictly to this band — works on both mobile & desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-0 h-[100lvh] w-full"
        >
          <Image
            src="/architectural-statement.jpg"
            alt="Luxury twilight architectural skyline"
            fill
            quality={95}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Deep Navy Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-[#081426]/60"
        />

        {/* Centered Minimal Editorial Statement */}
        <div className="living-quote-drift relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-8">
          <Reveal>
            <div className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className="living-rule-x-center mb-6 h-[2px] w-16 bg-[#C81E2B]"
              />
              <blockquote
                className={`text-2xl font-semibold leading-snug text-white sm:text-3xl md:text-4xl ${
                  isBn ? "tracking-normal" : "tracking-tight"
                }`}
              >
                &ldquo;{isBn ? STATEMENT_COPY.bn : STATEMENT_COPY.en}&rdquo;
              </blockquote>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
