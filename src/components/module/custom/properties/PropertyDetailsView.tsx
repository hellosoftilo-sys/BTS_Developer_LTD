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
import type { PropertyStatusKey } from "@/src/data/translations";
import type {
  IProperty,
  IPropertySpecificationGroup,
  SpecificationCategoryKey,
} from "@/src/types/property.types";
import {
  buildInitialPropertyFormState,
  resolvePublicationStatus,
  SPEC_CATEGORY_META,
} from "@/src/components/module/custom/properties/propertyFormUtils";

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
  property: IProperty | null;
  otherProperties?: IProperty[];
}

export default function PropertyDetailsView({
  property,
  otherProperties = [],
}: PropertyDetailsViewProps) {
  const { lang, t } = useLanguage();
  const isBn = lang === "bn";

  const isPublished =
    Boolean(property) && resolvePublicationStatus(property) === "PUBLISHED";

  const normalized = useMemo(
    () => (property && isPublished ? buildInitialPropertyFormState(property) : null),
    [property, isPublished]
  );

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
    if (!normalized) return [];
    const list =
      galleryTab === "exterior"
        ? normalized.exteriorGallery
        : normalized.interiorGallery;
    return list
      .filter((img) => Boolean(img.url))
      .map((img) => ({
        url: img.url,
        caption: isBn
          ? img.captionBn || img.captionEn
          : img.captionEn || img.captionBn,
      }));
  }, [normalized, galleryTab, isBn]);

  const groupedSpecifications = useMemo(() => {
    if (!normalized) return [];
    const groupsMap = new Map<
      SpecificationCategoryKey,
      IPropertySpecificationGroup
    >();
    for (const spec of normalized.specifications) {
      const key = spec.categoryKey;
      const existing = groupsMap.get(key);
      if (existing) {
        existing.items.push({
          id: spec.id,
          labelEn: spec.labelEn,
          labelBn: spec.labelBn,
          detailEn: spec.detailEn,
          detailBn: spec.detailBn,
        });
      } else {
        groupsMap.set(key, {
          key,
          titleEn:
            spec.categoryTitleEn || SPEC_CATEGORY_META[key]?.titleEn || key,
          titleBn:
            spec.categoryTitleBn || SPEC_CATEGORY_META[key]?.titleBn || key,
          items: [
            {
              id: spec.id,
              labelEn: spec.labelEn,
              labelBn: spec.labelBn,
              detailEn: spec.detailEn,
              detailBn: spec.detailBn,
            },
          ],
        });
      }
    }
    return Array.from(groupsMap.values());
  }, [normalized]);

  if (!property || !normalized || !isPublished) {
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

  const pick = (en?: string, bn?: string) =>
    (isBn ? bn || en : en || bn) ?? "";

  const title = pick(normalized.titleEn, normalized.titleBn);
  const location = pick(normalized.locationEn, normalized.locationBn);
  const summary = pick(normalized.summaryEn, normalized.summaryBn);
  const description = pick(normalized.descriptionEn, normalized.descriptionBn);
  const seismicStandard = pick(
    normalized.seismicStandardEn,
    normalized.seismicStandardBn
  );
  const amenities = isBn
    ? normalized.amenitiesBn.length > 0
      ? normalized.amenitiesBn
      : normalized.amenitiesEn
    : normalized.amenitiesEn.length > 0
      ? normalized.amenitiesEn
      : normalized.amenitiesBn;

  const statusKey: PropertyStatusKey =
    normalized.status === "ongoing" ||
    normalized.status === "ready" ||
    normalized.status === "upcoming"
      ? normalized.status
      : "ongoing";

  const otherProjects = otherProperties
    .filter(
      (item) =>
        resolvePublicationStatus(item) === "PUBLISHED" &&
        item.id !== property.id &&
        item.slug !== property.slug
    )
    .slice(0, 3);

  const floorPlans = normalized.floorPlans;
  const activeFloorPlan =
    floorPlans[activeFloorPlanIdx] ?? floorPlans[0] ?? null;

  const hasGallery =
    normalized.exteriorGallery.length > 0 ||
    normalized.interiorGallery.length > 0;

  const hasCoordinates = Boolean(normalized.lat && normalized.lng);
  const mapsEmbedUrl =
    normalized.googleMapsEmbedUrl ||
    (hasCoordinates
      ? `https://maps.google.com/maps?q=${encodeURIComponent(
          normalized.lat
        )},${encodeURIComponent(normalized.lng)}&z=15&output=embed`
      : "");
  const mapsDirectUrl =
    normalized.googleMapsDirectUrl ||
    (hasCoordinates
      ? `https://maps.google.com/?q=${encodeURIComponent(
          normalized.lat
        )},${encodeURIComponent(normalized.lng)}`
      : "");
  const siteAddress = pick(normalized.addressEn, normalized.addressBn);
  const hasLocationSection =
    Boolean(mapsEmbedUrl) ||
    Boolean(siteAddress) ||
    normalized.nearbyLandmarks.length > 0;

  const openGalleryLightbox = (index: number) => {
    setLightboxState({ images: activeGalleryImages, index });
  };

  const openFloorPlanLightbox = () => {
    if (!activeFloorPlan) return;
    setLightboxState({
      images: [
        {
          url: activeFloorPlan.image,
          caption: pick(activeFloorPlan.labelEn, activeFloorPlan.labelBn),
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
          title,
          text: summary,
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
      value:
        pick(normalized.landAreaEn, normalized.landAreaBn) ||
        pick(normalized.unitSizeEn, normalized.unitSizeBn) ||
        "—",
    },
    {
      label: isBn ? "ভবনের উচ্চতা" : "Stories",
      value:
        pick(normalized.buildingHeightEn, normalized.buildingHeightBn) ||
        pick(normalized.storiesEn, normalized.storiesBn) ||
        "—",
    },
    {
      label: isBn ? "ইউনিটের আয়তন" : "Unit Size",
      value:
        pick(normalized.apartmentSizeEn, normalized.apartmentSizeBn) ||
        pick(normalized.unitSizeEn, normalized.unitSizeBn) ||
        "—",
    },
    {
      label: isBn ? "হস্তান্তর" : "Handover",
      value:
        pick(normalized.handoverDateEn, normalized.handoverDateBn) ||
        t.properties.status[statusKey],
    },
  ];

  const overviewMeta = [
    {
      label: isBn ? "জমির আয়তন" : "Land Area",
      value: pick(normalized.landAreaEn, normalized.landAreaBn),
    },
    {
      label: isBn ? "ভবনের উচ্চতা" : "Building Height",
      value: pick(normalized.buildingHeightEn, normalized.buildingHeightBn),
    },
    {
      label: isBn ? "মোট ইউনিট" : "Total Units",
      value: pick(normalized.totalUnitsEn, normalized.totalUnitsBn),
    },
    {
      label: isBn ? "ইউনিটের আয়তন" : "Apartment / Plot Size",
      value: pick(normalized.apartmentSizeEn, normalized.apartmentSizeBn),
    },
    {
      label: isBn ? "হস্তান্তরের সময়" : "Handover Date",
      value: pick(normalized.handoverDateEn, normalized.handoverDateBn),
    },
    {
      label: isBn ? "ভবনের মুখ" : "Facing",
      value: pick(normalized.facingEn, normalized.facingBn),
    },
  ].filter((meta) => Boolean(meta.value));

  const keySpecs = isBn
    ? normalized.specsBn.length > 0
      ? normalized.specsBn
      : normalized.specsEn
    : normalized.specsEn.length > 0
      ? normalized.specsEn
      : normalized.specsBn;

  const pricePerSqft = pick(
    normalized.pricePerSqftEn,
    normalized.pricePerSqftBn
  );
  const bedsText = pick(normalized.bedroomsEn, normalized.bedroomsBn);
  const bathsText = pick(normalized.bathroomsEn, normalized.bathroomsBn);

  const heroInfoCards = [
    ...quickSpecs,
    ...(pricePerSqft
      ? [{ label: isBn ? "মূল্য / বর্গফুট" : "Price / Sq. Ft.", value: pricePerSqft }]
      : []),
    ...(bedsText || bathsText
      ? [
          {
            label: isBn ? "বেড ও বাথ" : "Beds & Baths",
            value: [bedsText, bathsText].filter(Boolean).join(" · "),
          },
        ]
      : []),
  ];

  return (
    <div className="bg-white text-[#0F2442]">
      {/* 1. Editorial Header & 1/3 Image + 2/3 Key Info Hero */}
      <section
        data-living-section="property-showcase"
        data-living-label-en="Showcase"
        data-living-label-bn="পরিচিতি"
        className="mx-auto max-w-7xl px-5 pt-8 pb-6 md:px-10 md:pt-12"
      >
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
            {title}
          </span>
        </nav>

        {/* 1/3 Image (Left) + 2/3 Most Important Info (Right) */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: 1/3 Width Portrait Architectural Image */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() =>
                setLightboxState({
                  images: [{ url: normalized.image, caption: title }],
                  index: 0,
                })
              }
              aria-label={isBn ? "ছবি বড় করে দেখুন" : "View full image"}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]"
            >
              <FallbackImage
                src={normalized.image}
                alt={title}
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F2442]/85 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isBn ? "পূর্ণ ছবি দেখুন" : "Full View"}</span>
              </span>
            </button>
          </div>

          {/* Right: 2/3 Width Most Important Project Information */}
          <div className="flex flex-col justify-between lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-[#0F2442]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      STATUS_DOT_COLORS[statusKey]
                    }`}
                  />
                  <span>{t.properties.status[statusKey]}</span>
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0F2442]">
                  {t.properties.filters[normalized.category]}
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#C81E2B]"
                    aria-hidden="true"
                  />
                  <span>{location}</span>
                </span>
              </div>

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

            <h1
              className={`mt-4 text-3xl font-bold text-[#0F2442] sm:text-4xl lg:text-5xl ${
                isBn ? "" : "tracking-tight"
              }`}
            >
              {title}
            </h1>

            {summary && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                {summary}
              </p>
            )}

            {/* Key Specs Grid */}
            <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:grid-cols-3">
              {heroInfoCards.map((spec) => (
                <div key={spec.label} className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {spec.label}
                  </p>
                  <p className="text-sm font-bold text-[#0F2442] sm:text-base">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Highlights */}
            {keySpecs.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {isBn ? "প্রধান বৈশিষ্ট্য" : "Key Highlights"}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {keySpecs.slice(0, 6).map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#0F2442]"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#C81E2B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {siteAddress && (
              <p className="mt-6 flex items-start gap-2 text-xs font-medium text-slate-600 sm:text-sm">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E2B]"
                  aria-hidden="true"
                />
                <span>{siteAddress}</span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. Main 12-Column Split Layout */}
      <section
        data-living-section="property-details"
        data-living-label-en="Details"
        data-living-label-bn="বিস্তারিত"
        className="relative mx-auto max-w-7xl px-5 md:px-10"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute top-0 right-5 left-5 h-[1.5px] bg-gradient-to-r from-[#C81E2B]/65 via-[#0F2442]/15 to-transparent md:right-10 md:left-10"
        />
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
                {description || summary}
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
              {seismicStandard && (
                <div className="mt-8 border-l-2 border-[#C81E2B] pl-4 text-sm text-[#0F2442]">
                  <p className="text-xs font-semibold uppercase text-[#C81E2B]">
                    {t.properties.labels.seismicStandard}
                  </p>
                  <p className="mt-1 font-medium leading-relaxed text-[#0F2442]">
                    {seismicStandard}
                  </p>
                </div>
              )}
            </div>

            {/* B. Exterior & Interior Gallery */}
            {hasGallery && (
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
                        className="object-cover object-[50%_25%] transition-transform duration-500 ease-out group-hover:scale-105"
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
                        className="bg-white object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-lg bg-[#0F2442] px-3 py-1.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#C81E2B]">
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

              {groupedSpecifications.length > 0 && (
                <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
                  {groupedSpecifications.map((category, idx) => (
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
                        {category.items.map((spec, sIdx) => (
                          <div key={spec.id ?? `${spec.labelEn}-${sIdx}`}>
                            <dt className="text-xs font-medium text-slate-500">
                              {pick(spec.labelEn, spec.labelBn)}
                            </dt>
                            <dd className="mt-0.5 text-sm font-semibold text-[#0F2442]">
                              {pick(spec.detailEn, spec.detailBn)}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              )}

              {/* Signature Amenities */}
              {amenities.length > 0 && (
                <div className="mt-10 border-t border-slate-200 pt-8">
                  <h3 className="text-xs font-semibold uppercase text-slate-500">
                    {t.properties.labels.amenities}
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {amenities.map((amenity) => (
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
              )}
            </div>

            {/* E. Live Location & Nearby Landmarks */}
            {hasLocationSection && (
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

                  {mapsDirectUrl && (
                    <a
                      href={mapsDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B] sm:self-auto"
                    >
                      <span>
                        {isBn ? "গুগল ম্যাপে দেখুন" : "Open in Google Maps"}
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* Clean Framed Google Maps Iframe */}
                {mapsEmbedUrl && (
                  <div className="mt-6 h-[340px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                    <iframe
                      title={`${title} Google Map`}
                      src={mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                      allowFullScreen
                    />
                  </div>
                )}

                {/* Site Address & Compact Hairline Landmarks List */}
                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
                  {siteAddress && (
                    <div className="md:col-span-5">
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        {isBn ? "প্রকল্পের ঠিকানা" : "Site Address"}
                      </p>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-[#0F2442]">
                        {siteAddress}
                      </p>
                    </div>
                  )}

                  {normalized.nearbyLandmarks.length > 0 && (
                    <div className={siteAddress ? "md:col-span-7" : "md:col-span-12"}>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        {isBn ? "নিকটবর্তী স্থাপনাসমূহ" : "Nearby Landmarks"}
                      </p>
                      <ul className="mt-3 border-t border-slate-200">
                        {normalized.nearbyLandmarks.map((landmark, lIdx) => (
                          <li
                            key={landmark.id ?? `${landmark.nameEn}-${lIdx}`}
                            className="flex items-center justify-between gap-4 border-b border-slate-200 py-3 text-sm"
                          >
                            <span className="font-medium text-[#0F2442]">
                              {pick(landmark.nameEn, landmark.nameBn)}
                            </span>
                            <span className="shrink-0 text-xs text-slate-500">
                              {pick(landmark.distanceEn, landmark.distanceBn)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Sidebar (4 cols) */}
          <div className="lg:col-span-4">
            <SiteVisitSidebar
              propertyTitle={title}
              lang={lang}
              phoneNumber={t.contact.phones[0] ?? "+880 1711-000000"}
            />
          </div>
        </div>
      </section>

      {/* 3. Bottom Related / Landmark Properties Section */}
      {otherProjects.length > 0 && (
        <section
          data-living-section="property-related"
          data-living-label-en="Related"
          data-living-label-bn="আরও প্রকল্প"
          className="relative overflow-hidden border-t border-slate-200 bg-white py-16"
        >
          <span
            aria-hidden="true"
            className="living-rule-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C81E2B] via-[#0F2442]/20 to-transparent"
          />
          <div className="living-rise mx-auto max-w-7xl px-5 md:px-10">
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
              {otherProjects.map((item) => {
                const itemTitle = pick(item.titleEn, item.titleBn);
                const itemLocation = pick(item.locationEn, item.locationBn);
                return (
                  <Link
                    key={item.id}
                    href={`/properties/${encodeURIComponent(
                      item.slug || item.id
                    )}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                      <FallbackImage
                        src={item.image}
                        alt={itemTitle}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-slate-500">
                          {itemLocation}
                        </p>
                        <h3 className="mt-1 truncate text-lg font-bold text-[#0F2442] transition-colors group-hover:text-[#C81E2B]">
                          {itemTitle}
                        </h3>
                      </div>

                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#0F2442] transition-colors group-hover:border-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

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
