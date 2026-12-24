"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  LayoutGrid,
  Layers,
  MapPin,
  Maximize2,
  RotateCcw,
  Rows3,
  Search,
} from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import type {
  PropertyCategory,
  PropertyStatusKey,
} from "@/src/data/translations";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";
import Reveal from "@/src/components/module/custom/common/Reveal";
import type { IProperty } from "@/src/types/property.types";
import { resolvePublicationStatus } from "@/src/components/module/custom/properties/propertyFormUtils";

type StatusFilter = "all" | PropertyStatusKey;
type CategoryFilter = "all" | PropertyCategory;

interface PropertiesPageViewProps {
  initialProperties: IProperty[];
  initialError?: string | null;
}

const STATUS_BADGE_STYLES: Record<PropertyStatusKey, string> = {
  ongoing: "bg-[#1D4ED8] text-white",
  ready: "bg-emerald-600 text-white",
  upcoming: "bg-[#C81E2B] text-white",
};

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export default function PropertiesPageView({
  initialProperties,
  initialError,
}: PropertiesPageViewProps) {
  const { lang, t } = useLanguage();
  const isBn = lang === "bn";

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"editorial" | "grid">("editorial");

  const publishedProperties = useMemo(
    () =>
      initialProperties.filter(
        (item) => resolvePublicationStatus(item) === "PUBLISHED"
      ),
    [initialProperties]
  );

  const statusTabs: { key: StatusFilter; label: string }[] = [
    { key: "all", label: isBn ? "সবগুলো" : "All" },
    { key: "ongoing", label: isBn ? "চলমান" : "Ongoing" },
    { key: "ready", label: isBn ? "রেডি" : "Ready" },
    { key: "upcoming", label: isBn ? "আসন্ন" : "Upcoming" },
  ];

  const categoryOptions: { key: CategoryFilter; label: string }[] = [
    { key: "all", label: isBn ? "সব ধরন" : "All Types" },
    { key: "residential", label: isBn ? "আবাসিক" : "Residential" },
    { key: "commercial", label: isBn ? "বাণিজ্যিক" : "Commercial" },
    { key: "land", label: isBn ? "জমি ও এস্টেট" : "Land & Estates" },
  ];

  const portfolioStats = useMemo(() => {
    const total = publishedProperties.length;
    const ongoing = publishedProperties.filter(
      (item) => item.status === "ongoing"
    ).length;
    const ready = publishedProperties.filter(
      (item) => item.status === "ready"
    ).length;
    const formatCount = (n: number) => {
      const padded = String(n).padStart(2, "0");
      return isBn ? toBanglaDigits(padded) : padded;
    };

    return {
      total: formatCount(total),
      ongoing: formatCount(ongoing),
      ready: formatCount(ready),
    };
  }, [publishedProperties, isBn]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return publishedProperties.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (!query) return true;

      const searchableText = [
        item.titleEn,
        item.titleBn,
        item.locationEn,
        item.locationBn,
        item.summaryEn,
        item.summaryBn,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [publishedProperties, statusFilter, categoryFilter, searchQuery]);

  const handleReset = () => {
    setStatusFilter("all");
    setCategoryFilter("all");
    setSearchQuery("");
  };

  const hasActiveFilters =
    statusFilter !== "all" ||
    categoryFilter !== "all" ||
    searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F2442]">
      {/* 1. White-Mode Architectural Split-Editorial Header */}
      <section
        data-living-section="properties-hero"
        data-living-label-en="Overview"
        data-living-label-bn="পরিচিতি"
        className="relative overflow-hidden border-b border-slate-200 bg-white"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full bg-gradient-to-r from-[#C81E2B]/70 via-[#0F2442]/15 to-transparent"
        />
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-10 md:pt-14 md:pb-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Editorial Identity */}
            <div className="lg:col-span-7">
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex items-center gap-2 text-xs text-slate-400"
              >
                <Link
                  href="/"
                  className="transition-colors hover:text-[#0F2442] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/20 rounded"
                >
                  {isBn ? "হোম" : "Home"}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-slate-600">
                  {isBn ? "প্রপার্টিজ" : "Properties"}
                </span>
              </nav>

              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#C81E2B]"
                />
                <span
                  className={`text-[11px] font-semibold uppercase text-slate-500 ${
                    isBn ? "" : "font-mono tracking-[0.2em]"
                  }`}
                >
                  {isBn
                    ? "বিটিএস ডেভেলপারস লিমিটেড • পোর্টফোলিও"
                    : "BTS DEVELOPER'S LTD • PORTFOLIO"}
                </span>
              </div>

              <h1
                className={`mt-3 text-4xl font-bold text-[#0F2442] sm:text-5xl lg:text-6xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {isBn ? "আমাদের প্রপার্টিসমূহ" : "Our Properties"}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {isBn
                  ? "ফেনীর প্রাইম লোকেশনে আমাদের আবাসিক ভবন, আধুনিক ফ্ল্যাট এবং পরিকল্পিত আবাসন প্রকল্পসমূহ ঘুরে দেখুন।"
                  : "Explore our residential buildings, modern flats, and planned housing projects across prime locations in Feni."}
              </p>
            </div>

            {/* Right Column: Live Portfolio Telemetry Strip */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-6 border-t border-slate-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div>
                  <p className="text-3xl font-semibold tabular-nums text-[#0F2442] sm:text-4xl">
                    {portfolioStats.total}
                  </p>
                  <p
                    className={`mt-1 text-xs uppercase text-slate-500 ${
                      isBn ? "" : "tracking-wider"
                    }`}
                  >
                    {isBn ? "মোট প্রকল্প" : "Total Projects"}
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-semibold tabular-nums text-[#0F2442] sm:text-4xl">
                    {portfolioStats.ongoing}
                  </p>
                  <p
                    className={`mt-1 flex items-center gap-1.5 text-xs uppercase text-slate-500 ${
                      isBn ? "" : "tracking-wider"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2B]"
                    />
                    <span>{isBn ? "চলমান" : "Ongoing"}</span>
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-semibold tabular-nums text-[#0F2442] sm:text-4xl">
                    {portfolioStats.ready}
                  </p>
                  <p
                    className={`mt-1 flex items-center gap-1.5 text-xs uppercase text-slate-500 ${
                      isBn ? "" : "tracking-wider"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                    />
                    <span>{isBn ? "রেডি" : "Ready"}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter & Search Bar + Grid */}
      <section
        data-living-section="properties-catalog"
        data-living-label-en="Listings"
        data-living-label-bn="প্রকল্পসমূহ"
        className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Status Tabs */}
            <div
              role="tablist"
              aria-label={isBn ? "প্রকল্পের অবস্থা" : "Project status"}
              className="flex flex-wrap items-center gap-2"
            >
              {statusTabs.map((tab) => {
                const isActive = statusFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setStatusFilter(tab.key)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? "bg-[#0F2442] text-white shadow-xs"
                        : "bg-slate-100 text-[#0F2442]/80 hover:bg-slate-200/70 hover:text-[#0F2442]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Category Select + Search Input */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <select
                aria-label={isBn ? "প্রপার্টির ধরন" : "Property category"}
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as CategoryFilter)
                }
                className="h-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-[#0F2442] transition-colors focus:border-[#0F2442] focus:bg-white focus:outline-none"
              >
                {categoryOptions.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <div className="relative flex-1 sm:w-64">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isBn
                      ? "নাম বা এলাকা দিয়ে খুঁজুন..."
                      : "Search by name or location..."
                  }
                  aria-label={
                    isBn
                      ? "নাম বা এলাকা দিয়ে খুঁজুন"
                      : "Search properties by name or location"
                  }
                  className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-3.5 pl-10 text-sm text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#0F2442] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Live Count + View Mode Switcher */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
            <div className="flex items-center gap-4">
              <span>
                {isBn
                  ? `${toBanglaDigits(filteredItems.length)}টি প্রপার্টি দেখাচ্ছে`
                  : `Showing ${filteredItems.length} ${
                      filteredItems.length === 1 ? "Property" : "Properties"
                    }`}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#C81E2B] transition-colors hover:text-[#9F1220]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBn ? "ফিল্টার রিসেট করুন" : "Reset Filters"}</span>
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label={isBn ? "ভিউ মোড" : "View mode"}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  viewMode === "editorial"
                    ? "bg-[#0F2442] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0F2442]"
                }`}
              >
                <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isBn ? "শোকেস" : "Showcase"}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#0F2442] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0F2442]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isBn ? "গ্রিড" : "Grid"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Architectural Showcase or Compact Grid or Empty State */}
        {initialError && publishedProperties.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-red-200 bg-white px-6 py-16 text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#C81E2B]">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-[#0F2442]">
              {isBn
                ? "প্রপার্টি তালিকা লোড করা যায়নি"
                : "Unable to Load Properties"}
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-slate-600">
              {initialError}
            </p>
          </div>
        ) : filteredItems.length > 0 ? (
          viewMode === "editorial" ? (
            <div className="mt-10 space-y-10 md:space-y-14">
              {filteredItems.map((item, idx) => {
                const title = isBn
                  ? item.titleBn || item.titleEn
                  : item.titleEn || item.titleBn;
                const location = isBn
                  ? item.locationBn || item.locationEn
                  : item.locationEn || item.locationBn;
                const summary = isBn
                  ? item.summaryBn || item.summaryEn
                  : item.summaryEn || item.summaryBn;
                const stories = isBn
                  ? item.storiesBn || item.storiesEn
                  : item.storiesEn || item.storiesBn;
                const unitSize = isBn
                  ? item.unitSizeBn || item.unitSizeEn
                  : item.unitSizeEn || item.unitSizeBn;
                const handover = isBn
                  ? item.overview?.handoverDateBn ||
                    item.handoverDateBn ||
                    item.overview?.handoverDateEn ||
                    item.handoverDateEn
                  : item.overview?.handoverDateEn ||
                    item.handoverDateEn ||
                    item.overview?.handoverDateBn ||
                    item.handoverDateBn;
                const facing = isBn
                  ? item.overview?.facingBn ||
                    item.facingBn ||
                    item.overview?.facingEn ||
                    item.facingEn
                  : item.overview?.facingEn ||
                    item.facingEn ||
                    item.overview?.facingBn ||
                    item.facingBn;
                const highlights = (
                  isBn
                    ? item.specsBn?.length
                      ? item.specsBn
                      : item.specsEn
                    : item.specsEn?.length
                      ? item.specsEn
                      : item.specsBn
                )?.slice(0, 3) ?? [];

                const statusKey: PropertyStatusKey =
                  item.status === "ongoing" ||
                  item.status === "ready" ||
                  item.status === "upcoming"
                    ? item.status
                    : "ongoing";
                const categoryKey: PropertyCategory =
                  item.category === "residential" ||
                  item.category === "commercial" ||
                  item.category === "land"
                    ? item.category
                    : "residential";
                const href = `/properties/${encodeURIComponent(
                  item.slug || item.id
                )}`;
                const indexLabel = isBn
                  ? toBanglaDigits(String(idx + 1).padStart(2, "0"))
                  : String(idx + 1).padStart(2, "0");
                const isReversed = idx % 2 === 1;

                return (
                  <Reveal key={item.id} delayMs={idx * 60}>
                    <article className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition-all duration-500 hover:border-[#0F2442]/30 hover:shadow-xl">
                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Architectural Visual Column */}
                        <Link
                          href={href}
                          className={`relative block aspect-[4/3] overflow-hidden bg-[#0F2442] lg:col-span-5 lg:aspect-auto lg:min-h-[440px] ${
                            isReversed ? "lg:order-2" : "lg:order-1"
                          }`}
                        >
                          <FallbackImage
                            src={item.image}
                            alt={title}
                            fill
                            priority={idx === 0}
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081426]/65 via-transparent to-black/15"
                          />

                          {/* Top Status + Category */}
                          <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm ${STATUS_BADGE_STYLES[statusKey]}`}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                              {t.properties.status[statusKey]}
                            </span>
                            <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0F2442] shadow-sm backdrop-blur-xs">
                              {t.properties.filters[categoryKey]}
                            </span>
                          </div>

                          {/* Bottom Floating Index & Location */}
                          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white">
                            <div className="flex items-center gap-2 rounded-full bg-[#0F2442]/80 px-3.5 py-1.5 text-xs font-medium backdrop-blur-md">
                              <MapPin
                                className="h-3.5 w-3.5 text-[#F87171]"
                                aria-hidden="true"
                              />
                              <span>{location}</span>
                            </div>
                            <span
                              className={`text-3xl font-bold text-white/90 sm:text-4xl ${
                                isBn ? "" : "font-mono tracking-tight"
                              }`}
                            >
                              {indexLabel}
                            </span>
                          </div>
                        </Link>

                        {/* Editorial Dossier Column */}
                        <div
                          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                            isReversed ? "lg:order-1" : "lg:order-2"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-4">
                              <span
                                className={`inline-flex items-center gap-2 text-xs font-semibold uppercase text-[#C81E2B] ${
                                  isBn ? "" : "font-mono tracking-[0.2em]"
                                }`}
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2B]" />
                                {idx === 0
                                  ? isBn
                                    ? "ফ্ল্যাগশিপ প্রকল্প"
                                    : "FLAGSHIP DEVELOPMENT"
                                  : isBn
                                    ? `প্রকল্প ${indexLabel}`
                                    : `PROJECT ${indexLabel}`}
                              </span>
                              <span className="hidden text-xs font-medium text-slate-400 sm:inline">
                                {location}
                              </span>
                            </div>

                            <h2
                              className={`mt-3 text-2xl font-bold text-[#0F2442] transition-colors group-hover:text-[#C81E2B] sm:text-3xl lg:text-4xl ${
                                isBn ? "" : "tracking-tight"
                              }`}
                            >
                              <Link href={href}>{title}</Link>
                            </h2>

                            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                              {summary}
                            </p>

                            {/* Architectural Spec Matrix */}
                            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-200 py-5 sm:grid-cols-4">
                              <div>
                                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                  <Layers
                                    className="h-3 w-3 text-[#0F2442]"
                                    aria-hidden="true"
                                  />
                                  <span>{t.properties.labels.stories}</span>
                                </p>
                                <p className="mt-1 text-sm font-bold text-[#0F2442]">
                                  {stories || "—"}
                                </p>
                              </div>

                              <div>
                                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                  <Maximize2
                                    className="h-3 w-3 text-[#C81E2B]"
                                    aria-hidden="true"
                                  />
                                  <span>{t.properties.labels.unitSize}</span>
                                </p>
                                <p className="mt-1 text-sm font-bold text-[#0F2442]">
                                  {unitSize || "—"}
                                </p>
                              </div>

                              <div>
                                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                  <Calendar
                                    className="h-3 w-3 text-[#0F2442]"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {isBn ? "হস্তান্তর" : "Handover"}
                                  </span>
                                </p>
                                <p className="mt-1 text-sm font-bold text-[#0F2442]">
                                  {handover || t.properties.status[statusKey]}
                                </p>
                              </div>

                              <div>
                                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                  <Compass
                                    className="h-3 w-3 text-[#C81E2B]"
                                    aria-hidden="true"
                                  />
                                  <span>{isBn ? "অবস্থান" : "Facing"}</span>
                                </p>
                                <p className="mt-1 truncate text-sm font-bold text-[#0F2442]">
                                  {facing || location}
                                </p>
                              </div>
                            </div>

                            {/* Key Architectural Highlights */}
                            {highlights.length > 0 && (
                              <div className="mt-5 flex flex-wrap gap-2">
                                {highlights.map((spec) => (
                                  <span
                                    key={spec}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#0F2442]"
                                  >
                                    <CheckCircle2
                                      className="h-3.5 w-3.5 shrink-0 text-[#C81E2B]"
                                      aria-hidden="true"
                                    />
                                    <span>{spec}</span>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Footer Action Row */}
                          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-2">
                            <Link
                              href={href}
                              className="inline-flex items-center gap-2.5 rounded-full bg-[#0F2442] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#C81E2B]"
                            >
                              <span>
                                {isBn
                                  ? "প্রকল্পের বিস্তারিত দেখুন"
                                  : "Explore Residence"}
                              </span>
                              <ArrowUpRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </Link>

                            <Link
                              href="/contact"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#C81E2B]"
                            >
                              <span>
                                {isBn
                                  ? "সাইট ভিজিট বুক করুন"
                                  : "Schedule Site Visit"}
                              </span>
                              <ArrowRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, idx) => {
                const title = isBn
                  ? item.titleBn || item.titleEn
                  : item.titleEn || item.titleBn;
                const location = isBn
                  ? item.locationBn || item.locationEn
                  : item.locationEn || item.locationBn;
                const summary = isBn
                  ? item.summaryBn || item.summaryEn
                  : item.summaryEn || item.summaryBn;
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
                const categoryKey: PropertyCategory =
                  item.category === "residential" ||
                  item.category === "commercial" ||
                  item.category === "land"
                    ? item.category
                    : "residential";
                const href = `/properties/${encodeURIComponent(
                  item.slug || item.id
                )}`;

                return (
                  <Reveal key={item.id} delayMs={idx * 50} className="h-full">
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0F2442]/30 hover:shadow-xl">
                      {/* Image Container */}
                      <div className="relative aspect-square w-full overflow-hidden bg-[#0F2442]">
                        <FallbackImage
                          src={item.image}
                          alt={title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081426]/55 via-transparent to-transparent"
                        />

                        {/* Status Badge */}
                        <span
                          className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold shadow-sm ${STATUS_BADGE_STYLES[statusKey]}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          {t.properties.status[statusKey]}
                        </span>

                        {/* Category Tag */}
                        <span className="absolute top-4 right-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0F2442] shadow-sm backdrop-blur-xs">
                          {t.properties.filters[categoryKey]}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col p-6">
                        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                          <MapPin
                            className="h-3.5 w-3.5 shrink-0 text-[#C81E2B]"
                            aria-hidden="true"
                          />
                          <span className="truncate">{location}</span>
                        </div>

                        <h2 className="text-xl font-bold tracking-tight text-[#0F2442] transition-colors group-hover:text-[#C81E2B]">
                          {title}
                        </h2>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                          {summary}
                        </p>

                        {/* Key Specs */}
                        <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
                          <div>
                            <p className="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-500">
                              <Layers
                                className="h-3 w-3 text-[#0F2442]"
                                aria-hidden="true"
                              />
                              <span>{t.properties.labels.stories}</span>
                            </p>
                            <p className="mt-1 truncate text-xs font-semibold text-[#0F2442]">
                              {stories || "—"}
                            </p>
                          </div>
                          <div>
                            <p className="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-500">
                              <Maximize2
                                className="h-3 w-3 text-[#C81E2B]"
                                aria-hidden="true"
                              />
                              <span>{t.properties.labels.unitSize}</span>
                            </p>
                            <p className="mt-1 truncate text-xs font-semibold text-[#0F2442]">
                              {unitSize || "—"}
                            </p>
                          </div>
                        </div>

                        {/* View Details Link */}
                        <div className="mt-auto pt-5">
                          <Link
                            href={href}
                            className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#C81E2B] transition-colors hover:text-[#9F1220]"
                          >
                            <span>
                              {isBn ? "বিস্তারিত দেখুন" : "View Details"}
                            </span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-[#0F2442]">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-[#0F2442]">
              {isBn
                ? "কোনো প্রপার্টি খুঁজে পাওয়া যায়নি"
                : "No Matching Properties Found"}
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-slate-600">
              {isBn
                ? "আপনার নির্বাচিত ফিল্টার বা অনুসন্ধানের সাথে মিলে এমন কোনো প্রকল্প বর্তমানে নেই।"
                : "Try adjusting your status, category filter, or search keywords to explore more developments."}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F2442] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17355f]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{isBn ? "ফিল্টার রিসেট করুন" : "Reset Filters"}</span>
            </button>
          </div>
        )}
      </section>

      {/* 4. Bottom Consultation CTA */}
      <section
        data-living-section="properties-cta"
        data-living-label-en="Consult"
        data-living-label-bn="পরামর্শ"
        data-living-dark="true"
        className="mx-auto max-w-7xl px-5 pb-14 md:px-12 md:pb-20"
      >
        <Reveal>
          <div className="living-aperture relative overflow-hidden rounded-3xl bg-[#0F2442] px-6 py-10 text-white shadow-xl sm:px-10 md:px-14 md:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(200,30,43,0.2),transparent_55%)]"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span
                  className={`inline-block text-xs font-bold uppercase text-red-300 ${
                    isBn ? "" : "tracking-[0.2em]"
                  }`}
                >
                  {isBn ? "ব্যক্তিগত পরামর্শ" : "BESPOKE ADVISORY"}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {isBn
                    ? "আপনার পছন্দের লোকেশন বা সাইজ খুঁজে পাননি?"
                    : "Didn’t Find Your Exact Match?"}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {isBn
                    ? "আসন্ন প্রকল্প এবং আপনার চাহিদা অনুযায়ী বিশেষ আবাসিক বা বাণিজ্যিক অপশন সম্পর্কে জানতে আমাদের উপদেষ্টাদের সাথে কথা বলুন।"
                    : "Speak with our real estate advisors for upcoming launches, off-market floorplates, or tailored residential and commercial options."}
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C81E2B] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9F1220]"
              >
                <span>{isBn ? "যোগাযোগ করুন" : "Contact Us"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
