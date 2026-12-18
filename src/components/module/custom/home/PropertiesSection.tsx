"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import type {
  PropertyCategory,
  PropertyStatusKey,
} from "@/src/data/translations";
import Reveal from "@/src/components/module/custom/common/Reveal";
import ArchitecturalGridLines from "@/src/components/module/custom/common/ArchitecturalGridLines";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";

type FilterTab = "all" | PropertyCategory;

const STATUS_DOT_STYLES: Record<PropertyStatusKey, string> = {
  ongoing: "bg-[#C81E2B]",
  ready: "bg-emerald-600",
  upcoming: "bg-[#1D4ED8]",
};

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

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

  const flagshipItem = filteredItems[0];
  const secondaryItems = filteredItems.slice(1, 3);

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
                <span
                  className={`font-mono text-[11px] font-semibold uppercase text-[#0F2442] ${
                    isBn ? "tracking-normal" : "tracking-[0.26em]"
                  }`}
                >
                  {t.properties.eyebrow}
                </span>
              </div>
              <h2
                className={`text-3xl font-semibold text-[#0F2442] sm:text-4xl lg:text-5xl ${
                  isBn ? "tracking-normal" : "tracking-tight"
                }`}
              >
                {t.properties.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {t.properties.sub}
              </p>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className={`inline-flex items-center gap-2 self-start rounded-none border border-[#0F2442]/20 bg-[#F8FAFC] px-5 py-2.5 text-xs font-semibold uppercase text-[#0F2442] shadow-xs transition-all hover:border-[#C81E2B] hover:text-[#C81E2B] lg:self-auto ${
                isBn ? "tracking-normal" : "tracking-wider"
              }`}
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
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    isActive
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

        {/* Asymmetric Architectural Editorial Showcase */}
        <div className="mt-14 lg:mt-16">
          {/* Project 01: Flagship Horizontal Spread */}
          {flagshipItem && (
            <Reveal delayMs={60}>
              <Link
                href={`/properties/${flagshipItem.id}`}
                className={`group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 ${
                  secondaryItems.length > 0 ? "mb-14 lg:mb-28" : ""
                }`}
              >
                {/* Left: Large Architectural Photography */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0F2442] lg:col-span-7 lg:aspect-[16/10]">
                  <FallbackImage
                    src={flagshipItem.image}
                    alt={flagshipItem.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Minimal Floating Status Pill */}
                  <span
                    className={`absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0F2442] backdrop-blur-md ${
                      isBn ? "tracking-normal" : "tracking-wide"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        STATUS_DOT_STYLES[flagshipItem.status]
                      }`}
                    />
                    {t.properties.status[flagshipItem.status]}
                  </span>
                </div>

                {/* Right: Borderless Architectural Dossier */}
                <div className="flex flex-col lg:col-span-5">
                  <div
                    className={`flex items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm ${
                      isBn ? "tracking-normal" : "tracking-wide"
                    }`}
                  >
                    <span className="font-mono font-semibold text-[#C81E2B]">
                      {formatIndex(0)}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      —
                    </span>
                    <span className="text-[#0F2442]/80">
                      {flagshipItem.location}
                    </span>
                  </div>

                  <h3
                    className={`mt-3 text-2xl font-semibold text-[#0F2442] transition-colors duration-300 group-hover:text-[#C81E2B] sm:text-3xl xl:text-4xl ${
                      isBn ? "tracking-normal leading-snug" : "tracking-tight leading-tight"
                    }`}
                  >
                    {flagshipItem.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {flagshipItem.summary}
                  </p>

                  {/* Clean 2-Column Hairline-Divided Specs */}
                  <div className="my-6 grid grid-cols-2 gap-6 border-y border-slate-200 py-4">
                    <div>
                      <p
                        className={`text-[11px] font-medium uppercase text-slate-500 ${
                          isBn ? "tracking-normal" : "tracking-wider"
                        }`}
                      >
                        {t.properties.labels.stories}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0F2442]">
                        {flagshipItem.stories}
                      </p>
                    </div>
                    <div>
                      <p
                        className={`text-[11px] font-medium uppercase text-slate-500 ${
                          isBn ? "tracking-normal" : "tracking-wider"
                        }`}
                      >
                        {t.properties.labels.unitSize}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0F2442]">
                        {flagshipItem.unitSize}
                      </p>
                    </div>
                  </div>

                  {/* Refined Flagship CTA */}
                  <div className="pt-1">
                    <span className="inline-flex items-center gap-3 rounded-full bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-[#9F1220]">
                      <span>
                        {isBn ? "বিস্তারিত দেখুন" : "Explore Residence"}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Project 02 & 03: Staggered Editorial Pair */}
          {secondaryItems.length > 0 && (
            <div className="grid grid-cols-1 items-start gap-y-14 lg:grid-cols-2 lg:gap-16">
              {secondaryItems.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delayMs={(idx + 1) * 80}
                  className={idx === 1 ? "mt-0 lg:mt-20" : "mt-0"}
                >
                  <Link
                    href={`/properties/${item.id}`}
                    className="group block"
                  >
                    {/* Tall, Cinematic Rounded Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0F2442] lg:aspect-[5/4]">
                      <FallbackImage
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0F2442] backdrop-blur-md ${
                          isBn ? "tracking-normal" : "tracking-wide"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            STATUS_DOT_STYLES[item.status]
                          }`}
                        />
                        {t.properties.status[item.status]}
                      </span>
                    </div>

                    {/* Editorial Content Below Image */}
                    <div className="mt-5">
                      {/* Top Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-3 text-xs sm:text-sm">
                        <div className="flex items-center gap-2 font-medium text-[#0F2442]/80">
                          <span className="font-mono font-semibold text-[#C81E2B]">
                            {formatIndex(idx + 1)}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            —
                          </span>
                          <span>{item.location}</span>
                        </div>
                        <div className="text-xs font-medium text-slate-500">
                          <span>{item.stories}</span>
                          <span aria-hidden="true" className="mx-2 text-slate-300">
                            •
                          </span>
                          <span>{item.unitSize}</span>
                        </div>
                      </div>

                      {/* Title + Circular Arrow Button */}
                      <div className="mt-4 flex items-start justify-between gap-4">
                        <h3
                          className={`text-xl font-semibold text-[#0F2442] transition-colors duration-300 group-hover:text-[#C81E2B] sm:text-2xl ${
                            isBn ? "tracking-normal leading-snug" : "tracking-tight"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 text-[#0F2442] transition-all duration-300 group-hover:border-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white"
                        >
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </div>

                      {/* Concise 2-line Description */}
                      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.summary}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>

        {/* Centered View All Properties CTA */}
        <Reveal delayMs={120}>
          <div className="mt-16 flex justify-center lg:mt-24">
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
