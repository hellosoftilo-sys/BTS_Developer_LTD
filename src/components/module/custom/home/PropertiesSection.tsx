"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import type {
  PropertyCategory,
  PropertyStatusKey,
} from "@/src/data/translations";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";

type FilterTab = "all" | PropertyCategory;

const STATUS_DOT_STYLES: Record<PropertyStatusKey, string> = {
  ongoing: "bg-[#C81E2B]",
  ready: "bg-emerald-400",
  upcoming: "bg-[#C81E2B]",
};

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export default function PropertiesSection() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const isBn = lang === "bn";

  const items = t.properties.items;
  const filteredItems =
    activeFilter === "all"
      ? items
      : items.filter((item) => item.category === activeFilter);

  const safeActiveIndex =
    activeIndex < filteredItems.length ? activeIndex : 0;
  const activeItem = filteredItems[safeActiveIndex] ?? filteredItems[0];
  const totalCountFormatted = String(filteredItems.length).padStart(2, "0");

  const filterTabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: t.properties.filters.all },
    { key: "residential", label: t.properties.filters.residential },
    { key: "commercial", label: t.properties.filters.commercial },
    { key: "land", label: t.properties.filters.land },
  ];

  const handleFilterChange = (key: FilterTab) => {
    setActiveFilter(key);
    setActiveIndex(0);
  };

  return (
    <section
      id="residences"
      className="relative z-25 w-full scroll-mt-[64px] border-t border-white/15 bg-[#060F1E] text-white"
    >
      {/* ===================================================================
          DESKTOP: Spatial Split-Viewport Stage (hidden lg:grid)
         =================================================================== */}
      <div className="relative hidden w-full bg-[#060F1E] text-white lg:grid lg:h-[76dvh] lg:min-h-[520px] lg:max-h-[600px] lg:grid-cols-12 lg:overflow-hidden">
        {/* Left Column: The Interactive Architectural Ledger */}
        <div className="col-span-5 flex h-full flex-col justify-between overflow-hidden border-r border-white/15 bg-[#060F1E] px-6 py-4 xl:px-10 xl:py-5">
          {/* Top Header & Hairline Filter */}
          <div className="shrink-0">
            {/* Ledger Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 bg-[#C81E2B]" />
                <span
                  className={`font-mono text-[11px] font-semibold uppercase text-white/75 ${
                    isBn ? "tracking-normal" : "tracking-[0.24em]"
                  }`}
                >
                  01—{totalCountFormatted} •{" "}
                  {isBn ? "নির্বাচিত প্রকল্পসমূহ" : "FEATURED DEVELOPMENTS"}
                </span>
              </div>
            </div>

            {/* Minimalist Hairline Category Filter */}
            <div
              role="tablist"
              aria-label="Property categories"
              className="flex flex-wrap items-center gap-x-6 gap-y-1.5 border-b border-white/10 py-2.5"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(tab.key)}
                    className={`relative py-1 text-xs font-medium uppercase transition-colors duration-200 ${
                      isBn ? "tracking-normal" : "tracking-[0.16em]"
                    } ${
                      isActive
                        ? "text-white"
                        : "text-white/40 hover:text-white/80"
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#C81E2B]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vertical Scalable Property Ledger */}
          <nav
            aria-label="Featured developments index"
            className="my-2 flex min-h-0 flex-1 flex-col justify-center overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredItems.map((item, idx) => {
              const isActive = idx === safeActiveIndex;
              return (
                <Link
                  key={item.id}
                  href={`/properties/${item.id}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`group relative flex items-center justify-between gap-4 border-b border-white/10 py-2 pr-2 pl-4 transition-all duration-300 xl:py-2.5 ${
                    isActive
                      ? "translate-x-2 text-white"
                      : "text-white/40 hover:text-white"
                  }`}
                >
                  {/* 3px Crimson Laser Bar on Active Row */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 bottom-2 left-0 w-[3px] bg-[#C81E2B] transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`font-mono text-xs font-semibold transition-colors duration-300 ${
                          isActive ? "text-[#C81E2B]" : "text-white/35"
                        }`}
                      >
                        {formatIndex(idx)}
                      </span>
                      <h3
                        className={`text-lg leading-snug font-medium xl:text-xl 2xl:text-2xl ${
                          isBn ? "tracking-normal" : "tracking-tight"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-0.5 pl-7 text-xs transition-colors duration-300 ${
                        isActive ? "text-white/75" : "text-white/45"
                      }`}
                    >
                      {item.location}
                    </p>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 transition-all duration-300 xl:h-5 xl:w-5 ${
                      isActive
                        ? "translate-x-0 translate-y-0 text-[#C81E2B] opacity-100"
                        : "-translate-x-1 translate-y-1 text-white/30 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-60"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Bottom Minimalist View All Link */}
          <div className="shrink-0 pt-2">
            <Link
              href="/properties"
              className={`group inline-flex items-center gap-3 text-xs font-semibold uppercase text-white/80 transition-colors hover:text-white ${
                isBn ? "text-sm tracking-normal" : "tracking-[0.2em]"
              }`}
            >
              <span>
                {isBn ? "সকল প্রপার্টি দেখুন" : "View All Properties"}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 text-[#C81E2B] transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </div>
        </div>

        {/* Right Column: Live Spatial Canvas & HUD */}
        <div className="relative col-span-7 h-full w-full overflow-hidden bg-[#060F1E]">
          {filteredItems.map((item, idx) => {
            const isActive = idx === safeActiveIndex;
            return (
              <div
                key={item.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  isActive
                    ? "z-10 scale-100 opacity-100"
                    : "pointer-events-none z-0 scale-105 opacity-0"
                }`}
              >
                <FallbackImage
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="58vw"
                  priority={idx === 0}
                  className="object-cover object-[50%_25%]"
                />
              </div>
            );
          })}

          {/* Refined Bottom Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#060F1E] via-[#060F1E]/30 to-transparent"
          />

          {/* Top-Right Subtle Coordinates / Index Tag */}
          {activeItem && (
            <div className="pointer-events-none absolute top-8 right-8 z-30 flex items-center gap-3 border border-white/15 bg-[#060F1E]/50 px-4 py-2 backdrop-blur-md">
              <span className="font-mono text-xs font-semibold text-[#C81E2B]">
                {formatIndex(safeActiveIndex)} / {totalCountFormatted}
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="text-xs font-medium text-white/85">
                {activeItem.location}
              </span>
            </div>
          )}

          {/* Bottom Minimal Spatial HUD Bar */}
          {activeItem && (
            <div className="absolute inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#060F1E]/60 backdrop-blur-md">
              <div className="grid grid-cols-12 items-stretch divide-x divide-white/15">
                {/* STATUS */}
                <div className="col-span-3 px-6 py-4">
                  <p
                    className={`font-mono text-[10px] uppercase text-white/50 ${
                      isBn ? "tracking-normal" : "tracking-[0.2em]"
                    }`}
                  >
                    {isBn ? "অবস্থা" : "STATUS"}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2 text-xs font-semibold text-white xl:text-sm">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span
                        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                          STATUS_DOT_STYLES[activeItem.status]
                        }`}
                      />
                      <span
                        className={`relative inline-flex h-2 w-2 rounded-full ${
                          STATUS_DOT_STYLES[activeItem.status]
                        }`}
                      />
                    </span>
                    <span className="truncate">
                      {t.properties.status[activeItem.status]}
                    </span>
                  </div>
                </div>

                {/* STORIES */}
                <div className="col-span-3 px-6 py-4">
                  <p
                    className={`font-mono text-[10px] uppercase text-white/50 ${
                      isBn ? "tracking-normal" : "tracking-[0.2em]"
                    }`}
                  >
                    {t.properties.labels.stories}
                  </p>
                  <p className="mt-1.5 truncate text-xs font-semibold text-white xl:text-sm">
                    {activeItem.stories}
                  </p>
                </div>

                {/* UNIT SIZE */}
                <div className="col-span-3 px-6 py-4">
                  <p
                    className={`font-mono text-[10px] uppercase text-white/50 ${
                      isBn ? "tracking-normal" : "tracking-[0.2em]"
                    }`}
                  >
                    {t.properties.labels.unitSize}
                  </p>
                  <p className="mt-1.5 truncate text-xs font-semibold text-white xl:text-sm">
                    {activeItem.unitSize}
                  </p>
                </div>

                {/* EXPLORE PROJECT CTA */}
                <Link
                  href={`/properties/${activeItem.id}`}
                  className={`group col-span-3 flex items-center justify-between bg-[#0F2442]/40 px-6 py-4 text-xs font-semibold uppercase text-white transition-colors duration-300 hover:bg-[#C81E2B] ${
                    isBn ? "tracking-normal text-sm" : "tracking-[0.16em]"
                  }`}
                >
                  <span>{isBn ? "প্রকল্প দেখুন" : "EXPLORE PROJECT"}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[#C81E2B] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================
          MOBILE: Full-Bleed Sticky Curtain Stack (block lg:hidden)
         =================================================================== */}
      <div className="block bg-[#060F1E] text-white lg:hidden">
        {/* Mobile Section Top Strip */}
        <div className="border-b border-white/15 px-5 py-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#C81E2B]" />
            <span
              className={`font-mono text-[11px] font-semibold uppercase text-white/80 ${
                isBn ? "tracking-normal" : "tracking-[0.22em]"
              }`}
            >
              01—{totalCountFormatted} •{" "}
              {isBn ? "নির্বাচিত প্রকল্পসমূহ" : "FEATURED DEVELOPMENTS"}
            </span>
          </div>

          {/* Mobile Hairline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Property categories"
            className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.key)}
                  className={`relative py-1 text-xs font-medium uppercase transition-colors ${
                    isBn ? "tracking-normal" : "tracking-[0.14em]"
                  } ${isActive ? "text-white" : "text-white/45"}`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#C81E2B]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Curtain Layers */}
        <div className="relative">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              style={{ zIndex: idx + 1 }}
              className="sticky top-0 h-[82svh] w-full overflow-hidden border-t border-white/15 bg-[#060F1E]"
            >
              <FallbackImage
                src={item.image}
                alt={item.title}
                fill
                sizes="100vw"
                priority={idx === 0}
                className="object-cover"
              />

              {/* Bottom Gradient Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060F1E] via-[#060F1E]/55 to-transparent"
              />

              {/* Top-Left Index Counter & Status Indicator */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-3 border border-white/15 bg-[#060F1E]/65 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="font-mono text-xs font-semibold text-[#C81E2B]">
                    {formatIndex(idx)} / {totalCountFormatted}
                  </span>
                  <span className="h-3 w-px bg-white/15" />
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-white">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        STATUS_DOT_STYLES[item.status]
                      }`}
                    />
                    {t.properties.status[item.status]}
                  </span>
                </div>
              </div>

              {/* Bottom Typographic Stack */}
              <div className="absolute inset-x-0 bottom-0 px-5 pb-6">
                <p
                  className={`text-xs font-medium text-white/75 ${
                    isBn ? "tracking-normal" : "tracking-wide"
                  }`}
                >
                  {item.location}
                </p>

                <h3
                  className={`mt-1.5 text-2xl font-semibold text-white sm:text-3xl ${
                    isBn ? "tracking-normal leading-snug" : "tracking-tight"
                  }`}
                >
                  {item.title}
                </h3>

                <p className="mt-2 truncate text-xs font-medium text-white/70">
                  {item.stories}
                  <span aria-hidden="true" className="mx-2 text-[#C81E2B]">
                    •
                  </span>
                  {item.unitSize}
                </p>

                <Link
                  href={`/properties/${item.id}`}
                  className={`mt-5 flex w-full items-center justify-between border-t border-white/20 pt-4 text-xs font-semibold uppercase text-white transition-colors active:text-[#C81E2B] ${
                    isBn ? "tracking-normal text-sm" : "tracking-[0.18em]"
                  }`}
                >
                  <span>{isBn ? "প্রকল্প দেখুন" : "Explore Project"}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[#C81E2B]"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Bottom Full-Width View All Properties Bar */}
        <div
          style={{ zIndex: filteredItems.length + 2 }}
          className="relative border-t border-white/15 bg-[#060F1E] px-5 py-7"
        >
          <Link
            href="/properties"
            className={`flex w-full items-center justify-between border border-white/20 px-5 py-4 text-xs font-semibold uppercase text-white transition-colors hover:border-[#C81E2B] hover:bg-[#C81E2B] ${
              isBn ? "tracking-normal text-sm" : "tracking-[0.18em]"
            }`}
          >
            <span>{isBn ? "সকল প্রপার্টি দেখুন" : "View All Properties"}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#C81E2B]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
