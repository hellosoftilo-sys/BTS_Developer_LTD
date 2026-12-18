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
 * Full-width cinematic architectural statement band with desktop-only fixed parallax
 * and a crisp responsive Next.js Image on mobile.
 */
export default function ArchitecturalStatementBand() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <section
      aria-label={isBn ? "স্থাপত্যিক দর্শন" : "Architectural Statement"}
      className="relative z-25 w-full bg-white px-4 py-12 md:px-10 md:py-16"
    >
      <div className="relative mx-auto flex h-[42vh] max-w-7xl items-center justify-center overflow-hidden rounded-2xl bg-[#081426] md:h-[50vh]">
        {/* Mobile: Responsive Next.js Image (avoids mobile bg-fixed zoom/pixelation bugs) */}
        <div className="absolute inset-0 block md:hidden">
          <Image
            src="/architectural-statement.jpg"
            alt="Luxury twilight architectural skyline"
            fill
            quality={95}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Desktop: Fixed Parallax Window Effect */}
        <div
          aria-hidden="true"
          className="hidden md:absolute md:inset-0 md:block md:bg-cover md:bg-fixed md:bg-center"
          style={{ backgroundImage: "url('/architectural-statement.jpg')" }}
        />

        {/* Deep Navy Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#081426]/60"
        />

        {/* Centered Minimal Editorial Statement */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-8">
          <Reveal>
            <div className="flex flex-col items-center">
              <span
                aria-hidden="true"
                className="mb-6 h-[2px] w-12 bg-[#C81E2B]"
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
