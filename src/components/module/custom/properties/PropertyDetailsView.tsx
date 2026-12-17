"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  CalendarClock,
  CheckCircle2,
  Compass,
  ExternalLink,
  Home,
  Layers,
  MapPin,
  Maximize2,
  Navigation,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
  ZoomIn,
} from "lucide-react";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";
import ImageLightboxModal, {
  type LightboxImageItem,
} from "@/src/components/module/custom/properties/ImageLightboxModal";
import SiteVisitSidebar from "@/src/components/module/custom/properties/SiteVisitSidebar";
import { useLanguage } from "@/src/context/LanguageContext";
import {
  propertiesExtendedDetails,
  type SpecificationCategory,
} from "@/src/data/propertiesDetails";
import type { PropertyStatusKey } from "@/src/data/translations";

const STATUS_BADGE_STYLES: Record<PropertyStatusKey, string> = {
  ongoing: "border-[#1D4ED8]/30 bg-[#1D4ED8] text-white",
  ready: "border-emerald-600/30 bg-emerald-600 text-white",
  upcoming: "border-[#C81E2B]/30 bg-[#C81E2B] text-white",
};

const SPEC_CATEGORY_ICONS: Record<
  SpecificationCategory["key"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  structureSafety: ShieldCheck,
  interiorFinish: Paintbrush,
  elevatorsUtilities: Zap,
  securityLifestyle: Sparkles,
};

interface PropertyDetailsViewProps {
  id: string;
}

export default function PropertyDetailsView({ id }: PropertyDetailsViewProps) {
  const { lang, t } = useLanguage();
  const isBn = lang === "bn";

  const items = t.properties.items;
  const property = items.find((item) => item.id === id);
  const extended = propertiesExtendedDetails[id];

  const [galleryTab, setGalleryTab] = useState<"exterior" | "interior">(
    "exterior"
  );
  const [activeFloorPlanIdx, setActiveFloorPlanIdx] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    images: LightboxImageItem[];
    index: number;
  } | null>(null);

  const activeGalleryImages = useMemo(() => {
    if (!extended) return [];
    const list =
      galleryTab === "exterior"
        ? extended.gallery.exterior
        : extended.gallery.interior;
    return list.map((img) => ({
      url: img.url,
      caption: isBn ? img.captionBn : img.captionEn,
    }));
  }, [extended, galleryTab, isBn]);

  if (!property) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C81E2B]">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[#0F2442]">
          {isBn ? "প্রকল্পটি পাওয়া যায়নি।" : "Project Not Found"}
        </h1>
        <Link
          href="/#residences"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#9F1220]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.nav.residences}</span>
        </Link>
      </section>
    );
  }

  const otherProjects = items
    .filter((item) => item.id !== property.id)
    .slice(0, 3);

  const floorPlans = extended?.floorPlans ?? [];
  const activeFloorPlan =
    floorPlans[activeFloorPlanIdx] ?? floorPlans[0] ?? null;

  const openGalleryLightbox = (index: number) => {
    setLightboxState({ images: activeGalleryImages, index });
  };

  const openFloorPlanLightbox = () => {
    if (!activeFloorPlan) return;
    setLightboxState({
      images: [
        {
          url: activeFloorPlan.image,
          caption: isBn ? activeFloorPlan.labelBn : activeFloorPlan.labelEn,
        },
      ],
      index: 0,
    });
  };

  const quickSpecs = [
    {
      icon: Maximize2,
      label: isBn ? "জমির আয়তন" : "Land Area",
      value: extended
        ? isBn
          ? extended.overview.landAreaBn
          : extended.overview.landAreaEn
        : property.unitSize,
    },
    {
      icon: Layers,
      label: isBn ? "ভবনের উচ্চতা" : "Stories",
      value: extended
        ? isBn
          ? extended.overview.buildingHeightBn
          : extended.overview.buildingHeightEn
        : property.stories,
    },
    {
      icon: Building2,
      label: isBn ? "মোট ইউনিট" : "Total Units",
      value: extended
        ? isBn
          ? extended.overview.totalUnitsBn
          : extended.overview.totalUnitsEn
        : property.unitSize,
    },
    {
      icon: CalendarClock,
      label: isBn ? "হস্তান্তর" : "Handover",
      value: extended
        ? isBn
          ? extended.overview.handoverDateBn
          : extended.overview.handoverDateEn
        : t.properties.status[property.status],
    },
  ];

  const overviewMeta = extended
    ? [
        {
          icon: Maximize2,
          label: isBn ? "জমির আয়তন" : "Land Area",
          value: isBn
            ? extended.overview.landAreaBn
            : extended.overview.landAreaEn,
        },
        {
          icon: Layers,
          label: isBn ? "ভবনের উচ্চতা" : "Building Height",
          value: isBn
            ? extended.overview.buildingHeightBn
            : extended.overview.buildingHeightEn,
        },
        {
          icon: Building2,
          label: isBn ? "মোট ইউনিট" : "Total Units",
          value: isBn
            ? extended.overview.totalUnitsBn
            : extended.overview.totalUnitsEn,
        },
        {
          icon: Home,
          label: isBn ? "ইউনিটের আয়তন" : "Apartment / Plot Size",
          value: isBn
            ? extended.overview.apartmentSizeBn
            : extended.overview.apartmentSizeEn,
        },
        {
          icon: CalendarClock,
          label: isBn ? "হস্তান্তরের সময়" : "Handover Date",
          value: isBn
            ? extended.overview.handoverDateBn
            : extended.overview.handoverDateEn,
        },
        {
          icon: Compass,
          label: isBn ? "ভবনের মুখ" : "Facing",
          value: isBn
            ? extended.overview.facingBn
            : extended.overview.facingEn,
        },
      ]
    : [];

  return (
    <div className="bg-slate-50/60 text-[#0F2442]">
      {/* 1. Top Hero & Quick Specs Bar */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C81E2B]"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isBn ? "হোম" : "Home"}</span>
          </Link>
          <span className="text-slate-300">/</span>
          <Link
            href="/#residences"
            className="transition-colors hover:text-[#C81E2B]"
          >
            {isBn ? "প্রপার্টিজ" : "Properties"}
          </Link>
          <span className="text-slate-300">/</span>
          <span className="truncate font-semibold text-[#0F2442]">
            {property.title}
          </span>
        </nav>

        {/* Full-Width Rounded Hero Image with Subtle Bottom Navy Gradient */}
        <div className="relative h-[400px] w-full overflow-hidden rounded-2xl bg-[#0F2442] shadow-md sm:h-[480px] lg:h-[540px] lg:rounded-3xl">
          <FallbackImage
            src={property.image}
            alt={property.title}
            fill
            priority
            quality={95}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2442] via-[#0F2442]/45 to-transparent" />

          {/* Hero Content Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8 lg:p-12">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold shadow-sm ${
                  STATUS_BADGE_STYLES[property.status]
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {t.properties.status[property.status]}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0F2442]/60 px-3.5 py-1 text-xs font-medium text-slate-100 backdrop-blur-sm">
                <MapPin
                  className="h-3.5 w-3.5 text-[#C81E2B]"
                  aria-hidden="true"
                />
                <span>{property.location}</span>
              </span>
            </div>

            <h1
              className={`max-w-4xl text-2xl font-bold text-white sm:text-4xl lg:text-5xl ${
                isBn ? "" : "tracking-tight"
              }`}
            >
              {property.title}
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {property.summary}
            </p>
          </div>
        </div>

        {/* Sleek Horizontal Quick Specs Strip */}
        <div className="relative z-10 mx-auto mt-5 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-2 divide-y divide-slate-100 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {quickSpecs.map((spec) => {
              const Icon = spec.icon;
              return (
                <div key={spec.label} className="p-4 sm:p-5 lg:px-6">
                  <p className="flex items-center gap-2 text-[11px] font-bold uppercase text-slate-500">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#C81E2B]"
                      aria-hidden="true"
                    />
                    <span>{spec.label}</span>
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#0F2442] sm:text-base">
                    {spec.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Two-Column Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (8 cols) */}
          <div className="space-y-12 lg:col-span-8">
            {/* A. Architectural Overview */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
                <span className="text-xs font-bold uppercase text-[#C81E2B]">
                  {isBn ? "প্রকল্পের সারসংক্ষেপ" : "Architectural Overview"}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl">
                {isBn
                  ? "স্থাপত্যিক দৃষ্টিভঙ্গি ও বৈশিষ্ট্য"
                  : "Design Philosophy & Project Profile"}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {extended
                  ? isBn
                    ? extended.overview.descriptionBn
                    : extended.overview.descriptionEn
                  : property.summary}
              </p>

              {/* 6-Item Metadata Grid */}
              {overviewMeta.length > 0 && (
                <div className="mt-7 grid grid-cols-1 gap-4 border-t border-slate-100 pt-7 sm:grid-cols-2 md:grid-cols-3">
                  {overviewMeta.map((meta) => {
                    const Icon = meta.icon;
                    return (
                      <div
                        key={meta.label}
                        className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                          <Icon
                            className="h-4 w-4 text-[#C81E2B]"
                            aria-hidden="true"
                          />
                          <span>{meta.label}</span>
                        </div>
                        <p className="mt-1.5 text-sm font-bold text-[#0F2442]">
                          {meta.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* BNBC Seismic Standard Callout */}
              <div className="mt-6 rounded-xl border-l-4 border-[#C81E2B] bg-slate-50 p-5">
                <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#C81E2B]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.properties.labels.seismicStandard}</span>
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F2442] sm:text-base">
                  {property.seismicStandard}
                </p>
              </div>
            </div>

            {/* B. Exterior & Interior Design Gallery */}
            {extended && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
                      <span className="text-xs font-bold uppercase text-[#C81E2B]">
                        {isBn ? "ভিজ্যুয়াল গ্যালারি" : "Visual Showcase"}
                      </span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl">
                      {isBn
                        ? "এক্সটেরিয়র ও ইন্টেরিয়র ডিজাইন"
                        : "Exterior & Interior Design Gallery"}
                    </h2>
                  </div>

                  {/* Interactive Segmented Tabs */}
                  <div
                    role="tablist"
                    aria-label="Gallery categories"
                    className="inline-flex self-start rounded-xl border border-slate-200 bg-slate-100 p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={galleryTab === "exterior"}
                      onClick={() => setGalleryTab("exterior")}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        galleryTab === "exterior"
                          ? "bg-[#0F2442] text-white shadow-xs"
                          : "text-slate-600 hover:text-[#0F2442]"
                      }`}
                    >
                      {isBn ? "এক্সটেরিয়র" : "Exterior"}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={galleryTab === "interior"}
                      onClick={() => setGalleryTab("interior")}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        galleryTab === "interior"
                          ? "bg-[#0F2442] text-white shadow-xs"
                          : "text-slate-600 hover:text-[#0F2442]"
                      }`}
                    >
                      {isBn ? "ইন্টেরিয়র" : "Interior"}
                    </button>
                  </div>
                </div>

                {/* Responsive 2-3 Column Image Grid */}
                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activeGalleryImages.map((img, idx) => (
                    <button
                      key={`${galleryTab}-${img.url}-${idx}`}
                      type="button"
                      onClick={() => openGalleryLightbox(idx)}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0F2442] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]"
                    >
                      <FallbackImage
                        src={img.url}
                        alt={img.caption}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2442]/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />

                      <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0F2442] opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100">
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                      </span>

                      <p className="absolute inset-x-3 bottom-3 line-clamp-2 text-xs font-medium text-white">
                        {img.caption}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* C. Interactive Floor Plan Viewer */}
            {activeFloorPlan && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
                  <span className="text-xs font-bold uppercase text-[#C81E2B]">
                    {isBn ? "ফ্লোর প্ল্যান ও লেআউট" : "Architectural Layouts"}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl">
                  {isBn ? "ইন্টারেক্টিভ ফ্লোর প্ল্যান" : "Interactive Floor Plan Viewer"}
                </h2>

                {/* Floor Plan Unit Type Tabs */}
                <div
                  role="tablist"
                  aria-label="Floor plan options"
                  className="mt-6 flex flex-wrap gap-2.5 border-b border-slate-200 pb-4"
                >
                  {floorPlans.map((plan, idx) => {
                    const isActive = idx === activeFloorPlanIdx;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFloorPlanIdx(idx)}
                        className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          isActive
                            ? "bg-[#C81E2B] text-white shadow-xs"
                            : "border border-slate-200 bg-slate-50 text-[#0F2442] hover:border-[#0F2442]"
                        }`}
                      >
                        {isBn ? plan.labelBn : plan.labelEn}
                      </button>
                    );
                  })}
                </div>

                {/* Active Floor Plan Viewer */}
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                  {/* Click-to-Zoom Image */}
                  <div className="md:col-span-7">
                    <button
                      type="button"
                      onClick={openFloorPlanLightbox}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]"
                    >
                      <FallbackImage
                        src={activeFloorPlan.image}
                        alt={
                          isBn
                            ? activeFloorPlan.labelBn
                            : activeFloorPlan.labelEn
                        }
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F2442]/90 px-3 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-sm transition-colors group-hover:bg-[#C81E2B]">
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isBn ? "বড় করে দেখুন" : "Click to Zoom"}</span>
                      </span>
                    </button>
                  </div>

                  {/* Floor Plan Spec Summary & Highlights */}
                  <div className="flex flex-col justify-between md:col-span-5">
                    <div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                            <Maximize2
                              className="h-3.5 w-3.5 text-[#C81E2B]"
                              aria-hidden="true"
                            />
                            <span>{isBn ? "আয়তন" : "Size"}</span>
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#0F2442]">
                            {isBn
                              ? activeFloorPlan.sizeSqFtBn
                              : activeFloorPlan.sizeSqFt}
                          </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                            <BedDouble
                              className="h-3.5 w-3.5 text-[#C81E2B]"
                              aria-hidden="true"
                            />
                            <span>{isBn ? "রুম / স্পেস" : "Bedrooms / Zones"}</span>
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#0F2442]">
                            {isBn
                              ? activeFloorPlan.bedroomsBn
                              : activeFloorPlan.bedrooms}
                          </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                            <Bath
                              className="h-3.5 w-3.5 text-[#C81E2B]"
                              aria-hidden="true"
                            />
                            <span>{isBn ? "বাথরুম" : "Bathrooms"}</span>
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#0F2442]">
                            {isBn
                              ? activeFloorPlan.bathroomsBn
                              : activeFloorPlan.bathrooms}
                          </p>
                        </div>

                        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                            <Sun
                              className="h-3.5 w-3.5 text-[#C81E2B]"
                              aria-hidden="true"
                            />
                            <span>{isBn ? "বারান্দা" : "Balconies"}</span>
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#0F2442]">
                            {isBn
                              ? activeFloorPlan.balconiesBn
                              : activeFloorPlan.balconies}
                          </p>
                        </div>
                      </div>

                      <h3 className="mt-5 text-xs font-bold uppercase text-slate-500">
                        {isBn ? "মূল বৈশিষ্ট্যসমূহ" : "Key Highlights"}
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {(isBn
                          ? activeFloorPlan.highlightsBn
                          : activeFloorPlan.highlightsEn
                        ).map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E2B]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* D. Specifications & Amenities */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
                <span className="text-xs font-bold uppercase text-[#C81E2B]">
                  {isBn ? "নির্মাণ ও মানদণ্ড" : "Engineering & Lifestyle"}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl">
                {isBn
                  ? "স্পেসিফিকেশন ও সুবিধাসমূহ"
                  : "Specifications & Amenities"}
              </h2>

              {extended && (
                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {extended.specifications.map((category) => {
                    const Icon = SPEC_CATEGORY_ICONS[category.key];
                    return (
                      <div
                        key={category.key}
                        className="rounded-xl border border-slate-200 bg-slate-50/60 p-5"
                      >
                        <div className="flex items-center gap-2.5 border-b border-slate-200/80 pb-3">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F2442] text-white">
                            <Icon className="h-4 w-4" aria-hidden={true} />
                          </span>
                          <h3 className="text-base font-bold text-[#0F2442]">
                            {isBn ? category.titleBn : category.titleEn}
                          </h3>
                        </div>

                        <dl className="mt-4 space-y-3">
                          {category.items.map((spec) => (
                            <div key={spec.labelEn}>
                              <dt className="text-xs font-semibold text-slate-500">
                                {isBn ? spec.labelBn : spec.labelEn}
                              </dt>
                              <dd className="mt-0.5 text-sm font-semibold text-[#0F2442]">
                                {isBn ? spec.detailBn : spec.detailEn}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Signature Amenities Grid */}
              <div className="mt-8 border-t border-slate-100 pt-7">
                <h3 className="text-sm font-bold uppercase text-slate-500">
                  {t.properties.labels.amenities}
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#0F2442]"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#C81E2B]" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* E. Live Location & Google Maps */}
            {extended && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
                      <span className="text-xs font-bold uppercase text-[#C81E2B]">
                        {isBn ? "অবস্থান ও ম্যাপ" : "Location & Connectivity"}
                      </span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl">
                      {isBn
                        ? "লাইভ লোকেশন ও গুগল ম্যাপ"
                        : "Live Location & Google Maps"}
                    </h2>
                  </div>

                  <a
                    href={extended.location.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0F2442] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C81E2B] sm:self-auto"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {isBn ? "লাইভ ডিরেকশন দেখুন" : "Get Live Directions"}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                {/* Live Interactive Google Maps Iframe */}
                <div className="mt-6 h-[360px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 md:h-[420px]">
                  <iframe
                    title={`${property.title} Google Map`}
                    src={extended.location.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>

                {/* Exact Address & Nearby Landmarks */}
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 md:col-span-5">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
                      <MapPin
                        className="h-4 w-4 text-[#C81E2B]"
                        aria-hidden="true"
                      />
                      <span>{isBn ? "প্রকল্পের ঠিকানা" : "Site Address"}</span>
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0F2442]">
                      {isBn
                        ? extended.location.addressBn
                        : extended.location.addressEn}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 md:col-span-7">
                    <p className="text-xs font-bold uppercase text-slate-500">
                      {isBn ? "নিকটবর্তী স্থাপনাসমূহ" : "Nearby Landmarks"}
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {extended.location.nearbyLandmarks.map((landmark) => (
                        <li
                          key={landmark.nameEn}
                          className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs"
                        >
                          <span className="font-semibold text-[#0F2442]">
                            {isBn ? landmark.nameBn : landmark.nameEn}
                          </span>
                          <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                            {isBn ? landmark.distanceBn : landmark.distanceEn}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column (4 cols — Sticky Sidebar on Desktop) */}
          <div className="lg:col-span-4">
            <SiteVisitSidebar
              propertyTitle={property.title}
              lang={lang}
              phoneNumber={t.contact.phones[0] ?? "+880 1711-000000"}
            />
          </div>
        </div>
      </section>

      {/* Other Landmark Projects */}
      <section className="border-t border-slate-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-[#0F2442]">
              {t.properties.heading}
            </h2>
            <Link
              href="/#residences"
              className="rounded-lg border border-[#0F2442]/20 bg-slate-50 px-4 py-2 text-xs font-semibold text-[#0F2442] transition-all hover:border-[#C81E2B] hover:text-[#C81E2B]"
            >
              {t.properties.filters.all}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherProjects.map((item) => (
              <article
                key={item.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F2442]">
                  <FallbackImage
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#C81E2B]"
                      aria-hidden="true"
                    />
                    <span>{item.location}</span>
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0F2442]">
                    {item.title}
                  </h3>
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/properties/${item.id}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#9F1220]"
                    >
                      <span>{t.properties.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      <ImageLightboxModal
        images={lightboxState?.images ?? []}
        activeIndex={lightboxState ? lightboxState.index : null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(nextIndex) =>
          setLightboxState((prev) =>
            prev ? { ...prev, index: nextIndex } : null
          )
        }
      />
    </div>
  );
}
