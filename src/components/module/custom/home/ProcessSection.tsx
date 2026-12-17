"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";

export default function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section className="relative z-25 w-full border-t border-slate-200 bg-white px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#0F2442]">
                {t.process.eyebrow}
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0F2442] sm:text-4xl">
              {t.process.heading}
            </h2>
          </div>
        </Reveal>

        {/* Horizontal Numbered Architectural Timeline (01 -> 04) */}
        <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-10 left-10 hidden h-[2px] bg-gradient-to-r from-[#1D4ED8]/30 via-[#0F2442]/20 to-[#C81E2B]/30 lg:block"
          />

          {t.process.steps.map((step, idx) => (
            <Reveal key={step.num} delayMs={idx * 70}>
              <div className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-[#1D4ED8]/40 hover:bg-white hover:shadow-lg">
                <div className="mb-5 flex items-center justify-between">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F2442] font-mono text-base font-bold text-white shadow-sm">
                    {step.num}
                  </span>
                  {idx < t.process.steps.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#1D4ED8] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3 className="text-lg font-semibold text-[#0F2442]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.desc}
                </p>

                <div className="mt-auto pt-5">
                  <div className="h-[2px] w-10 rounded-full bg-[#C81E2B]/70" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
