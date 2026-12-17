"use client";

import React, { useState } from "react";
import { Compass, Globe2, Sparkles } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";

export default function GlobalInspirationSection() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>("burj-khalifa");

  const items = t.inspirations.items;
  const activeItem = items.find((item) => item.id === selectedId) ?? items[0];

  return (
    <section
      id="inspirations"
      className="relative z-25 w-full overflow-hidden bg-[#0A1628] px-5 py-28 text-white sm:px-8 lg:px-12"
    >
      {/* Subtle Architectural Grid & Brand Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#1D4ED8]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#C81E2B]/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-blue-300">
                  {t.inspirations.eyebrow}
                </span>
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.inspirations.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.inspirations.sub}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-md lg:self-auto">
              <Globe2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>{t.inspirations.selectHint}</span>
            </div>
          </div>
        </Reveal>

        {/* Interactive Editorial Spotlight + 5-Icon Bento Selector */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Featured Landmark Spotlight & Architectural Takeaway */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0F2442]/75 shadow-2xl backdrop-blur-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1628]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={`${activeItem.name} — ${activeItem.city}`}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = "1";
                      img.src = "/finale-cityscape.jpg";
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/35 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/20 bg-[#0A1628]/75 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {activeItem.city}
                  </span>
                  <span className="rounded-full bg-[#1D4ED8] px-3.5 py-1 font-mono text-[11px] font-semibold text-white">
                    {activeItem.heightOrTag}
                  </span>
                </div>

                {/* Bottom Title Overlay */}
                <div className="absolute right-6 bottom-5 left-6">
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {activeItem.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {activeItem.inspiration}
                  </p>
                </div>
              </div>

              {/* Architectural Takeaway Panel */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#C81E2B] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{t.inspirations.takeawayLabel}</span>
                    </span>
                    <span className="rounded-md border border-blue-400/25 bg-[#1D4ED8]/20 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                      {activeItem.engineeringTag}
                    </span>
                  </div>

                  <h4 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                    {activeItem.takeawayTitle}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {activeItem.takeawayDesc}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-medium text-slate-400">
                  <Compass className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>BTS Developer&apos;s LTD &middot; Zenki Developer Limited Group</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: 5 Interactive Global Icons Stack */}
          <div className="flex flex-col gap-3.5 lg:col-span-5">
            {items.map((item, index) => {
              const isSelected = item.id === activeItem.id;
              return (
                <Reveal key={item.id} delayMs={index * 50}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={isSelected}
                    className={`group flex w-full items-center gap-4 rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                      isSelected
                        ? "border-[#C81E2B] bg-[#0F2442] shadow-lg ring-1 ring-[#C81E2B]/50"
                        : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]"
                    }`}
                  >
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#0A1628]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (!img.dataset.fallbackApplied) {
                            img.dataset.fallbackApplied = "1";
                            img.src = "/finale-cityscape.jpg";
                          }
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-300">
                          {item.city}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isSelected ? "bg-[#C81E2B]" : "bg-white/20"
                          }`}
                        />
                      </div>
                      <h3 className="mt-1 truncate text-base font-semibold text-white">
                        {item.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
                        {item.inspiration}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
