"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  MapPin,
  Share2,
  ZoomIn,
} from "lucide-react";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";
import ImageLightboxModal, {
  type LightboxImageItem,
} from "@/src/components/module/custom/properties/ImageLightboxModal";
import SiteVisitSidebar from "@/src/components/module/custom/properties/SiteVisitSidebar";
import { useLanguage } from "@/src/context/LanguageContext";
import { propertiesExtendedDetails } from "@/src/data/propertiesDetails";
import type { PropertyStatusKey } from "@/src/data/translations";

const STATUS_DOT_COLORS: Record<PropertyStatusKey, string> = {
  ongoing: "bg-[#1D4ED8]",
  ready: "bg-emerald-500",
  upcoming: "bg-[#C81E2B]",
};

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function formatSectionIndex(index: number, isBn: boolean): string {
  const padded = String(index + 1).padStart(2, "0");
  if (!isBn) return padded;
  return padded.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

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
  const [copiedShare, setCopiedShare] = useState(false);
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
      <section className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center bg-white px-6 py-24 text-center">
        <p
          className={`text-xs font-semibold uppercase text-[#C81E2B] ${
            isBn ? "" : "font-mono tracking-[0.22em]"
          }`}
        >
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[#0F2442]">
          {isBn ? "প্রকল্পটি পাওয়া যায়নি।" : "Project Not Found"}
        </h1>
        <Link
          href="/properties"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A61722]"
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

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: property.title,
          text: property.summary,
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // Ignore cancelled share dialogs or unavailable clipboard
    }
  };

  const quickSpecs = [
    {
      label: isBn ? "জমির আয়তন" : "Land Area",
      value: extended
        ? isBn
          ? extended.overview.landAreaBn
          : extended.overview.landAreaEn
        : property.unitSize,
    },
    {
      label: isBn ? "ভবনের উচ্চতা" : "Stories",
      value: extended
        ? isBn
          ? extended.overview.buildingHeightBn
          : extended.overview.buildingHeightEn
        : property.stories,
    },
    {
      label: isBn ? "ইউনিটের আয়তন" : "Unit Size",
      value: extended
        ? isBn
          ? extended.overview.apartmentSizeBn
          : extended.overview.apartmentSizeEn
        : property.unitSize,
    },
    {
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
          label: isBn ? "জমির আয়তন" : "Land Area",
          value: isBn
            ? extended.overview.landAreaBn
            : extended.overview.landAreaEn,
        },
        {
          label: isBn ? "ভবনের উচ্চতা" : "Building Height",
          value: isBn
            ? extended.overview.buildingHeightBn
            : extended.overview.buildingHeightEn,
        },
        {
          label: isBn ? "মোট ইউনিট" : "Total Units",
          value: isBn
            ? extended.overview.totalUnitsBn
            : extended.overview.totalUnitsEn,
        },
        {
          label: isBn ? "ইউনিটের আয়তন" : "Apartment / Plot Size",
          value: isBn
            ? extended.overview.apartmentSizeBn
            : extended.overview.apartmentSizeEn,
        },
        {
          label: isBn ? "হস্তান্তরের সময়" : "Handover Date",
          value: isBn
            ? extended.overview.handoverDateBn
            : extended.overview.handoverDateEn,
        },
        {
          label: isBn ? "ভবনের মুখ" : "Facing",
          value: isBn
            ? extended.overview.facingBn
            : extended.overview.facingEn,
        },
      ]
    : [];

  return (
    <div className="bg-white text-[#0F2442]">
      {/* 1. Editorial Header & Crisp Hero Visual */}
      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-12">
        {/* Minimal Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link href="/" className="transition-colors hover:text-[#0F2442]">
            {isBn ? "হোম" : "Home"}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/properties"
            className="transition-colors hover:text-[#0F2442]"
          >
            {isBn ? "প্রপার্টিজ" : "Properties"}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-slate-600">
            {property.title}
          </span>
        </nav>

        {/* Top Title Block */}
        <div className="mt-4 mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-[#0F2442]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    STATUS_DOT_COLORS[property.status]
                  }`}
                />
                <span>{t.properties.status[property.status]}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin
                  className="h-3.5 w-3.5 text-[#C81E2B]"
                  aria-hidden="true"
                />
                <span>{property.location}</span>
              </span>
            </div>

            <h1
              className={`text-3xl font-bold text-[#0F2442] sm:text-5xl ${
                isBn ? "" : "tracking-tight"
              }`}
            >
              {property.title}
            </h1>
          </div>

          <div className="flex flex-col items-start gap-3 md:max-w-sm md:items-end md:text-right">
            <p className="text-sm leading-relaxed text-slate-500">
              {property.summary}
            </p>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B]"
            >
              {copiedShare ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>{isBn ? "লিংক কপি হয়েছে" : "Link Copied"}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBn ? "প্রকল্প শেয়ার করুন" : "Share Project"}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Crisp Full-Container Hero Image (Zero Text Overlay, Zero Gradients) */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100 md:aspect-[21/9]">
          <FallbackImage
            src={property.image}
            alt={property.title}
            fill
            priority
            quality={95}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>

        {/* Seamless Key Specs Strip */}
        <div className="mt-8 grid grid-cols-2 border-y border-slate-200 py-5 md:grid-cols-4 md:divide-x md:divide-slate-200">
          {quickSpecs.map((spec) => (
            <div
              key={spec.label}
              className="py-2 pr-4 md:px-6 md:py-0 first:md:pl-0 last:md:pr-0"
            >
              <p className="text-xs font-medium text-slate-500">{spec.label}</p>
              <p className="mt-1 text-sm font-bold text-[#0F2442] sm:text-base">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Main 12-Column Split Layout */}
      <section className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 py-12 md:py-16 lg:grid-cols-12 lg:gap-16">
          {/* Left Content Column (8 cols) */}
          <div className="space-y-14 lg:col-span-8">
            {/* A. Design Philosophy & Project Profile */}
            <div>
              <p
                className={`text-xs font-semibold uppercase text-[#C81E2B] ${
                  isBn ? "" : "font-mono tracking-[0.18em]"
                }`}
              >
                {isBn ? "প্রকল্পের সারসংক্ষেপ" : "Architectural Overview"}
              </p>
              <h2
                className={`mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {isBn
                  ? "স্থাপত্যিক দৃষ্টিভঙ্গি ও বৈশিষ্ট্য"
                  : "Design Philosophy & Project Profile"}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {extended
                  ? isBn
                    ? extended.overview.descriptionBn
                    : extended.overview.descriptionEn
                  : property.summary}
              </p>

              {/* 2-Column Hairline Key-Value Table */}
              {overviewMeta.length > 0 && (
                <div className="mt-8 grid grid-cols-1 gap-x-8 border-t border-slate-200 sm:grid-cols-2">
                  {overviewMeta.map((meta) => (
                    <div
                      key={meta.label}
                      className="flex items-center justify-between gap-4 border-b border-slate-200 py-3.5"
                    >
                      <span className="text-xs font-medium text-slate-500 sm:text-sm">
                        {meta.label}
                      </span>
                      <span className="text-right text-xs font-semibold text-[#0F2442] sm:text-sm">
                        {meta.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Clean Left-Accented BNBC Seismic Compliance Callout */}
              <div className="mt-8 border-l-2 border-[#C81E2B] pl-4 text-sm text-[#0F2442]">
                <p className="text-xs font-semibold uppercase text-[#C81E2B]">
                  {t.properties.labels.seismicStandard}
                </p>
                <p className="mt-1 font-medium leading-relaxed text-[#0F2442]">
                  {property.seismicStandard}
                </p>
              </div>
            </div>

            {/* B. Exterior & Interior Gallery */}
            {extended && (
              <div className="border-t border-slate-200 pt-12">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase text-[#C81E2B] ${
                        isBn ? "" : "font-mono tracking-[0.18em]"
                      }`}
                    >
                      {isBn ? "ভিজ্যুয়াল গ্যালারি" : "Visual Showcase"}
                    </p>
                    <h2
                      className={`mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                        isBn ? "" : "tracking-tight"
                      }`}
                    >
                      {isBn
                        ? "এক্সটেরিয়র ও ইন্টেরিয়র গ্যালারি"
                        : "Exterior & Interior Gallery"}
                    </h2>
                  </div>

                  {/* Minimal Underline Tabs */}
                  <div
                    role="tablist"
                    aria-label="Gallery categories"
                    className="flex items-center gap-6 border-b border-slate-200 self-start sm:self-auto"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={galleryTab === "exterior"}
                      onClick={() => setGalleryTab("exterior")}
                      className={`-mb-px border-b-2 pb-2.5 text-sm font-semibold transition-colors ${
                        galleryTab === "exterior"
                          ? "border-[#C81E2B] text-[#0F2442]"
                          : "border-transparent text-slate-500 hover:text-[#0F2442]"
                      }`}
                    >
                      {isBn ? "এক্সটেরিয়র" : "Exterior"}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={galleryTab === "interior"}
                      onClick={() => setGalleryTab("interior")}
                      className={`-mb-px border-b-2 pb-2.5 text-sm font-semibold transition-colors ${
                        galleryTab === "interior"
                          ? "border-[#C81E2B] text-[#0F2442]"
                          : "border-transparent text-slate-500 hover:text-[#0F2442]"
                      }`}
                    >
                      {isBn ? "ইন্টেরিয়র" : "Interior"}
                    </button>
                  </div>
                </div>

                {/* Clean Clickable Photos (First spans 2 cols) */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {activeGalleryImages.map((img, idx) => (
                    <button
                      key={`${galleryTab}-${img.url}-${idx}`}
                      type="button"
                      onClick={() => openGalleryLightbox(idx)}
                      aria-label={img.caption}
                      className={`group relative w-full overflow-hidden rounded-xl bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] ${
                        idx === 0
                          ? "aspect-[16/9] sm:col-span-2"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <FallbackImage
                        src={img.url}
                        alt={img.caption}
                        fill
                        sizes={
                          idx === 0
                            ? "(max-width: 1024px) 100vw, 800px"
                            : "(max-width: 640px) 100vw, 400px"
                        }
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0F2442] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* C. Interactive Floor Plan Viewer */}
            {activeFloorPlan && (
              <div className="border-t border-slate-200 pt-12">
                <p
                  className={`text-xs font-semibold uppercase text-[#C81E2B] ${
                    isBn ? "" : "font-mono tracking-[0.18em]"
                  }`}
                >
                  {isBn ? "ফ্লোর প্ল্যান ও লেআউট" : "Architectural Layouts"}
                </p>
                <h2
                  className={`mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                    isBn ? "" : "tracking-tight"
                  }`}
                >
                  {isBn
                    ? "ইন্টারেক্টিভ ফ্লোর প্ল্যান"
                    : "Interactive Floor Plan Viewer"}
                </h2>

                {/* Clean Underline Unit Selector */}
                <div
                  role="tablist"
                  aria-label="Floor plan options"
                  className="mt-6 flex flex-wrap gap-6 border-b border-slate-200"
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
                        className={`-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors ${
                          isActive
                            ? "border-[#C81E2B] text-[#0F2442]"
                            : "border-transparent text-slate-500 hover:text-[#0F2442]"
                        }`}
                      >
                        {isBn ? plan.labelBn : plan.labelEn}
                      </button>
                    );
                  })}
                </div>

                {/* 2-Column Split */}
                <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-12">
                  {/* Left: Crisp Floor Plan Image with Zoom Button */}
                  <div className="md:col-span-7">
                    <button
                      type="button"
                      onClick={openFloorPlanLightbox}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]"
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
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F2442] px-3 py-1.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#C81E2B]">
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isBn ? "বড় করে দেখুন" : "Click to Zoom"}</span>
                      </span>
                    </button>
                  </div>

                  {/* Right: Borderless Hairline Spec List + Highlights */}
                  <div className="md:col-span-5">
                    <div className="border-t border-slate-200">
                      <div className="flex items-center justify-between border-b border-slate-200 py-3 text-sm">
                        <span className="text-slate-500">
                          {isBn ? "আয়তন" : "Area"}
                        </span>
                        <span className="font-semibold text-[#0F2442]">
                          {isBn
                            ? activeFloorPlan.sizeSqFtBn
                            : activeFloorPlan.sizeSqFt}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-200 py-3 text-sm">
                        <span className="text-slate-500">
                          {isBn ? "বেডরুম / স্পেস" : "Bedrooms"}
                        </span>
                        <span className="font-semibold text-[#0F2442]">
                          {isBn
                            ? activeFloorPlan.bedroomsBn
                            : activeFloorPlan.bedrooms}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-200 py-3 text-sm">
                        <span className="text-slate-500">
                          {isBn ? "বাথরুম" : "Bathrooms"}
                        </span>
                        <span className="font-semibold text-[#0F2442]">
                          {isBn
                            ? activeFloorPlan.bathroomsBn
                            : activeFloorPlan.bathrooms}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-200 py-3 text-sm">
                        <span className="text-slate-500">
                          {isBn ? "বারান্দা" : "Balconies"}
                        </span>
                        <span className="font-semibold text-[#0F2442]">
                          {isBn
                            ? activeFloorPlan.balconiesBn
                            : activeFloorPlan.balconies}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-6 text-xs font-semibold uppercase text-slate-500">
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
            )}

            {/* D. Specifications & Amenities */}
            <div className="border-t border-slate-200 pt-12">
              <p
                className={`text-xs font-semibold uppercase text-[#C81E2B] ${
                  isBn ? "" : "font-mono tracking-[0.18em]"
                }`}
              >
                {isBn ? "নির্মাণ ও মানদণ্ড" : "Engineering & Lifestyle"}
              </p>
              <h2
                className={`mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {isBn
                  ? "স্পেসিফিকেশন ও সুবিধাসমূহ"
                  : "Specifications & Amenities"}
              </h2>

              {extended && (
                <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
                  {extended.specifications.map((category, idx) => (
                    <div
                      key={category.key}
                      className="border-t border-slate-200 pt-4"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`text-xs font-semibold text-[#C81E2B] ${
                            isBn ? "" : "font-mono"
                          }`}
                        >
                          {formatSectionIndex(idx, isBn)}
                        </span>
                        <h3 className="text-base font-bold text-[#0F2442]">
                          {isBn ? category.titleBn : category.titleEn}
                        </h3>
                      </div>

                      <dl className="mt-4 space-y-3">
                        {category.items.map((spec) => (
                          <div key={spec.labelEn}>
                            <dt className="text-xs font-medium text-slate-500">
                              {isBn ? spec.labelBn : spec.labelEn}
                            </dt>
                            <dd className="mt-0.5 text-sm font-semibold text-[#0F2442]">
                              {isBn ? spec.detailBn : spec.detailEn}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              )}

              {/* Signature Amenities */}
              <div className="mt-10 border-t border-slate-200 pt-8">
                <h3 className="text-xs font-semibold uppercase text-slate-500">
                  {t.properties.labels.amenities}
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-3 text-sm font-medium text-[#0F2442]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2B]" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* E. Live Location & Nearby Landmarks */}
            {extended && (
              <div className="border-t border-slate-200 pt-12">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p
                      className={`text-xs font-semibold uppercase text-[#C81E2B] ${
                        isBn ? "" : "font-mono tracking-[0.18em]"
                      }`}
                    >
                      {isBn ? "অবস্থান ও ম্যাপ" : "Location & Connectivity"}
                    </p>
                    <h2
                      className={`mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                        isBn ? "" : "tracking-tight"
                      }`}
                    >
                      {isBn
                        ? "লাইভ লোকেশন ও নিকটবর্তী স্থাপনা"
                        : "Live Location & Nearby Landmarks"}
                    </h2>
                  </div>

                  <a
                    href={extended.location.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B] sm:self-auto"
                  >
                    <span>
                      {isBn ? "গুগল ম্যাপে দেখুন" : "Open in Google Maps"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Clean Framed Google Maps Iframe */}
                <div className="mt-6 h-[340px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <iframe
                    title={`${property.title} Google Map`}
                    src={extended.location.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>

                {/* Site Address & Compact Hairline Landmarks List */}
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      {isBn ? "প্রকল্পের ঠিকানা" : "Site Address"}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#0F2442]">
                      {isBn
                        ? extended.location.addressBn
                        : extended.location.addressEn}
                    </p>
                  </div>

                  <div className="md:col-span-7">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      {isBn ? "নিকটবর্তী স্থাপনাসমূহ" : "Nearby Landmarks"}
                    </p>
                    <ul className="mt-3 border-t border-slate-200">
                      {extended.location.nearbyLandmarks.map((landmark) => (
                        <li
                          key={landmark.nameEn}
                          className="flex items-center justify-between gap-4 border-b border-slate-200 py-3 text-sm"
                        >
                          <span className="font-medium text-[#0F2442]">
                            {isBn ? landmark.nameBn : landmark.nameEn}
                          </span>
                          <span className="shrink-0 text-xs text-slate-500">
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

          {/* Right Sticky Sidebar (4 cols) */}
          <div className="lg:col-span-4">
            <SiteVisitSidebar
              propertyTitle={property.title}
              lang={lang}
              phoneNumber={t.contact.phones[0] ?? "+880 1711-000000"}
            />
          </div>
        </div>
      </section>

      {/* 3. Bottom Related / Landmark Properties Section */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p
                className={`text-xs font-semibold uppercase text-[#C81E2B] ${
                  isBn ? "" : "font-mono tracking-[0.18em]"
                }`}
              >
                {isBn ? "আরও প্রকল্প" : "Explore More"}
              </p>
              <h2
                className={`mt-2 text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {t.properties.heading}
              </h2>
            </div>

            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B]"
            >
              <span>{t.properties.filters.all}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {otherProjects.map((item) => (
              <Link
                key={item.id}
                href={`/properties/${item.id}`}
                className="group block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                  <FallbackImage
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="mt-4 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-slate-500">
                      {item.location}
                    </p>
                    <h3 className="mt-1 truncate text-lg font-bold text-[#0F2442] transition-colors group-hover:text-[#C81E2B]">
                      {item.title}
                    </h3>
                  </div>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#0F2442] transition-colors group-hover:border-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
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
