"use client";

import React from "react";
import {
  CheckCircle2,
  Compass,
  Flame,
  Hammer,
  Layers,
  ShieldCheck,
  Target,
} from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";

const PILLAR_ICONS = [Layers, Hammer, ShieldCheck, Flame];

export default function AboutGroupSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative z-25 w-full border-t border-slate-200 bg-[#F8FAFC] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Top Corporate Story + Vision / Mission / Core Values */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F2442]">
                {t.about.eyebrow}
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0F2442] sm:text-4xl lg:text-5xl">
              {t.about.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.about.desc}
            </p>

            {/* Core Values */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F2442]">
                {t.about.valuesTitle}
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.about.values.map((val) => (
                  <div key={val} className="flex items-center gap-2.5 text-sm font-medium text-[#0F2442]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Vision & Mission Cards */}
          <div className="grid grid-cols-1 gap-6 lg:col-span-6">
            <Reveal delayMs={80}>
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:border-[#1D4ED8]/40 hover:shadow-md">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[#0F2442]">
                  {t.about.visionTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {t.about.visionText}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:border-[#C81E2B]/40 hover:shadow-md">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#C81E2B]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-[#0F2442]">
                  {t.about.missionTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {t.about.missionText}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 4 Key Metrics Strip */}
        <Reveal>
          <div className="grid grid-cols-2 gap-4 rounded-3xl bg-[#0F2442] p-6 text-white shadow-xl sm:p-8 lg:grid-cols-4 lg:gap-8">
            {t.about.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`flex flex-col justify-center ${
                  idx > 0 ? "lg:border-l lg:border-white/15 lg:pl-8" : ""
                }`}
              >
                <span className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {metric.value}
                </span>
                <span className="mt-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-blue-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2B]" />
                  <span>{metric.label}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Engineering & Quality Pillars */}
        <div>
          <Reveal>
            <div className="mb-10 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C81E2B]" />
              <h3 className="text-2xl font-semibold tracking-tight text-[#0F2442] sm:text-3xl">
                {t.about.pillarsHeading}
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const isRed = idx % 2 === 1;
              return (
                <Reveal key={pillar.title} delayMs={idx * 60}>
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/40 hover:shadow-md">
                    <div
                      className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                        isRed
                          ? "bg-red-50 text-[#C81E2B]"
                          : "bg-blue-50 text-[#1D4ED8]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h4 className="text-base font-semibold text-[#0F2442]">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
