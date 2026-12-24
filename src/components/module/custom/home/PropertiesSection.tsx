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
import type { IProperty } from "@/src/types/property.types";
import { resolvePublicationStatus } from "@/src/components/module/custom/properties/propertyFormUtils";

type FilterTab = "all" | PropertyCategory;

const STATUS_DOT_STYLES: Record<PropertyStatusKey, string> = {
  ongoing: "bg-[#C81E2B]",
  ready: "bg-emerald-500",
  upcoming: "bg-amber-500",
};

interface PropertiesSectionProps {
  properties: IProperty[];
}

export default function PropertiesSection({
  properties,
}: PropertiesSectionProps) {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const isBn = lang === "bn";

  const publishedItems = properties.filter(
    (item) => resolvePublicationStatus(item) === "PUBLISHED"
  );
  const filteredItems =
    activeFilter === "all"
      ? publishedItems
      : publishedItems.filter((item) => item.category === activeFilter);

  const filterTabs: { key: FilterTab; label: string }[] = [
    { key: "all", label: t.properties.filters.all },
    { key: "residential", label: t.properties.filters.residential },
    { key: "commercial", label: t.properties.filters.commercial },
    { key: "land", label: t.properties.filters.land },
  ];

  return (
    <section
      id="residences"
      data-living-section="residences"
      data-living-label-en="Residences"
      data-living-label-bn="প্রপার্টি"
      className={`relative z-25 w-full scroll-mt-[64px] overflow-hidden bg-white py-16 text-[#0F2442] md:py-24 ${
        isBn ? "font-[var(--font-bn)] tracking-normal" : ""
      }`}
      style={
        isBn
          ? { fontFamily: "var(--font-bn), sans-serif", letterSpacing: 0 }
          : undefined
      }
    >
      {/* Living top architectural connector hairline */}
      <span
        aria-hidden="true"
        className="living-rule-x pointer-events-none absolute top-0 left-0 h-[1.5px] w-full bg-gradient-to-r from-[#C81E2B]/65 via-[#0F2442]/15 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        {/* Top Flex Header & Clean Category Filters */}
        <div className="living-heading-reveal mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          {/* Left: Eyebrow + Bold Heading */}
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
              <span
                className={`text-xs font-semibold uppercase text-[#0F2442]/75 ${
                  isBn ? "tracking-normal" : "tracking-[0.2em]"
                }`}
              >
                {isBn ? "নির্বাচিত প্রকল্পসমূহ" : "FEATURED DEVELOPMENTS"}
              </span>
            </div>
            <h2
              className={`text-3xl font-bold text-[#0F2442] sm:text-4xl lg:text-[42px] lg:leading-[1.15] ${
                isBn ? "tracking-normal" : "tracking-tight"
              }`}
            >
              {isBn ? "আমাদের উল্লেখযোগ্য প্রপার্টি" : "Signature Properties"}
            </h2>
          </div>

          {/* Right: Clean Horizontal Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Property categories"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-slate-200 pb-1"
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
                  className={`relative pb-2.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[#0F2442] font-semibold"
                      : "text-slate-500 hover:text-[#0F2442]"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#C81E2B]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious 2-Column Editorial Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
            {filteredItems.map((item, idx) => {
              const title = isBn
                ? item.titleBn || item.titleEn
                : item.titleEn || item.titleBn;
              const location = isBn
                ? item.locationBn || item.locationEn
                : item.locationEn || item.locationBn;
              const stories = isBn
                ? item.storiesBn || item.storiesEn
                : item.storiesEn || item.storiesBn;
              const unitSize = isBn
                ? item.unitSizeBn || item.unitSizeEn
                : item.unitSizeEn || item.unitSizeBn;
              const statusKey: PropertyStatusKey =
                item.status === "ongoing" ||
                item.status === "ready" ||
                item.status === "upcoming"
                  ? item.status
                  : "ongoing";
              const href = `/properties/${encodeURIComponent(
                item.slug || item.id
              )}`;

              return (
                <Link
                  key={item.id}
                  href={href}
                  className={`group block ${
                    idx % 2 === 0 ? "living-parallax-left" : "living-parallax-right"
                  }`}
                >
                  {/* Image Frame with living scroll-scrubbed depth + architectural corner brackets */}
                  <div className="arch-card-frame relative aspect-[5/4] w-full overflow-hidden rounded-xl bg-slate-100">
                    <div className="living-img-breathe absolute inset-0">
                      <FallbackImage
                        src={item.image}
                        alt={title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        priority={idx < 2}
                        className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Single Minimal Floating Status Pill */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#0F2442] backdrop-blur-md">
                      <span
                        className={`h-2 w-2 rounded-full ${STATUS_DOT_STYLES[statusKey]}`}
                      />
                      <span>{t.properties.status[statusKey]}</span>
                    </div>
                  </div>

                  {/* Borderless Editorial Info Below Image */}
                  <div className="arch-card-trace border-b border-slate-200 pt-5 pb-6">
                    {/* Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs uppercase text-slate-500 ${
                          isBn ? "tracking-normal" : "tracking-wider"
                        }`}
                      >
                        {location}
                      </span>
                      <span className="text-xs font-medium text-[#0F2442]/75">
                        {[stories, unitSize].filter(Boolean).join(" • ")}
                      </span>
                    </div>

                    {/* Title & Action Row */}
                    <div className="mt-2.5 flex items-center justify-between gap-4">
                      <h3 className="text-xl font-semibold text-[#0F2442] transition-colors duration-300 group-hover:text-[#C81E2B] sm:text-2xl lg:text-[26px]">
                        {title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="arch-arrow-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 text-[#0F2442] group-hover:border-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-14 text-center">
            <p className="text-sm font-medium text-slate-600">
              {isBn
                ? "এই ক্যাটাগরিতে বর্তমানে কোনো প্রকাশিত প্রপার্টি নেই।"
                : "No published properties available in this category right now."}
            </p>
          </div>
        )}

        {/* Section Footer CTA */}
        <div className="mt-14 flex justify-center md:mt-16">
          <Link
            href="/properties"
            className="arch-btn arch-btn-crimson group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#0F2442] px-7 py-3.5 text-sm font-semibold text-white sm:w-auto"
          >
            <span>
              {isBn ? "সকল প্রপার্টি দেখুন" : "View All Properties"}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
