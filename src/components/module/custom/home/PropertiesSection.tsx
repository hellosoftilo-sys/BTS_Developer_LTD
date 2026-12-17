"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  Layers,
  MapPin,
  Maximize2,
} from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import type {
  PropertyCategory,
  PropertyStatusKey,
} from "@/src/data/translations";
import Reveal from "@/src/components/module/custom/common/Reveal";
import ArchitecturalGridLines from "@/src/components/module/custom/common/ArchitecturalGridLines";
import Image from "next/image";

type FilterTab = "all" | PropertyCategory;

const STATUS_BADGE_STYLES: Record<PropertyStatusKey, string> = {
  ongoing: "border-[#1D4ED8]/30 bg-[#1D4ED8] text-white",
  ready: "border-emerald-600/30 bg-emerald-600 text-white",
  upcoming: "border-[#C81E2B]/30 bg-[#C81E2B] text-white",
};

export default function PropertiesSection() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const isBn = lang === "bn";

  const items = t.properties.items;
  const filteredItems = (
    activeFilter === "all"
      ? items
      : items.filter((item) => item.category === activeFilter)
  ).slice(0, 3);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filterTabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: t.properties.filters.all },
    { key: "residential", label: t.properties.filters.residential },
    { key: "commercial", label: t.properties.filters.commercial },
    { key: "land", label: t.properties.filters.land },
  ];

  return (
    <section
      id="residences"
      className="relative z-25 w-full border-t border-slate-200 bg-white px-5 py-24 sm:px-8 lg:px-12"
    >
      <ArchitecturalGridLines />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#0F2442]">
                  {t.properties.eyebrow}
                </span>
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0F2442] sm:text-4xl lg:text-5xl">
                {t.properties.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {t.properties.sub}
              </p>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 self-start rounded-none border border-[#0F2442]/20 bg-[#F8FAFC] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F2442] shadow-xs transition-all hover:border-[#C81E2B] hover:text-[#C81E2B] lg:self-auto"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.properties.labels.replayFilm}</span>
            </button>
          </div>
        </Reveal>

        {/* Interactive Category Filter Tabs */}
        <Reveal delayMs={80}>
          <div
            role="tablist"
            aria-label="Property categories"
            className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${isActive
                      ? "bg-[#0F2442] text-white shadow-sm"
                      : "border border-[#0F2442]/20 bg-[#F8FAFC] text-[#0F2442] hover:border-[#C81E2B] hover:text-[#C81E2B]"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 6 Flagship Properties Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C81E2B]/40 hover:shadow-xl">
                {/* Architectural Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F2442]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = "1";
                        img.src = "/flagship-tower.jpg";
                      }
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 via-transparent to-transparent" />

                  {/* Status Pill */}
                  <span
                    className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide shadow-sm ${STATUS_BADGE_STYLES[item.status]
                      }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    {t.properties.status[item.status]}
                  </span>

                  {/* Location Tag */}
                  <div className="absolute right-4 bottom-3 left-4 flex items-center gap-1.5 text-xs font-medium text-white/95">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C81E2B]" aria-hidden="true" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold tracking-tight text-[#0F2442] transition-colors group-hover:text-[#C81E2B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>

                  {/* Stories & Unit Size */}
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
                    <div>
                      <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        <Layers className="h-3 w-3 text-[#1D4ED8]" aria-hidden="true" />
                        <span>{t.properties.labels.stories}</span>
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0F2442]">
                        {item.stories}
                      </p>
                    </div>
                    <div>
                      <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        <Maximize2 className="h-3 w-3 text-[#C81E2B]" aria-hidden="true" />
                        <span>{t.properties.labels.unitSize}</span>
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0F2442]">
                        {item.unitSize}
                      </p>
                    </div>
                  </div>

                  {/* Key Specs */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.specs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#0F2442]/80"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Primary Crimson CTA Button (Zero Border Radius, Bottom-Aligned) */}
                  <div className="mt-auto pt-6">
                    <Link
                      href={`/properties/${item.id}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#C81E2B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9F1220] hover:shadow-md hover:shadow-[#C81E2B]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]/40"
                    >
                      <span>{t.properties.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Centered View All Properties CTA */}
        <Reveal delayMs={120}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/properties"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C81E2B] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#9F1220] hover:shadow-md hover:shadow-[#C81E2B]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]/40"
            >
              <span>{isBn ? "সকল প্রপার্টি দেখুন" : "View All Properties"}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
