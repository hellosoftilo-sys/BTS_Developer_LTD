"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  Maximize2,
  Pencil,
  Ruler,
  ShieldCheck,
  Star,
} from "lucide-react";
import type { IProperty } from "../../../../types/property.types";
import ImageLightboxModal, { type LightboxImageItem } from "./ImageLightboxModal";
import {
  buildInitialPropertyFormState,
  resolvePublicationStatus,
  SPEC_CATEGORY_META,
} from "./propertyFormUtils";

export interface AdminPropertyPreviewProps {
  propertyId: string;
  initialProperty: IProperty | null;
  initialError?: string | null;
}

type PreviewLang = "en" | "bn";

const formatTimestamp = (iso?: string): string => {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export function AdminPropertyPreview({
  propertyId,
  initialProperty,
  initialError,
}: AdminPropertyPreviewProps) {
  const [lang, setLang] = useState<PreviewLang>("en");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const normalized = useMemo(
    () => (initialProperty ? buildInitialPropertyFormState(initialProperty) : null),
    [initialProperty]
  );

  const lightboxImages: LightboxImageItem[] = useMemo(() => {
    if (!normalized) return [];
    const items: LightboxImageItem[] = [];
    if (normalized.image) {
      items.push({
        url: normalized.image,
        caption:
          (lang === "en" ? normalized.titleEn : normalized.titleBn) ||
          "Cover Photo",
      });
    }
    for (const img of normalized.exteriorGallery) {
      if (img.url) {
        items.push({
          url: img.url,
          caption:
            (lang === "en" ? img.captionEn : img.captionBn) ||
            "Exterior Gallery",
        });
      }
    }
    for (const img of normalized.interiorGallery) {
      if (img.url) {
        items.push({
          url: img.url,
          caption:
            (lang === "en" ? img.captionEn : img.captionBn) ||
            "Interior Gallery",
        });
      }
    }
    for (const fp of normalized.floorPlans) {
      if (fp.image) {
        items.push({
          url: fp.image,
          caption:
            (lang === "en" ? fp.labelEn : fp.labelBn) || "Floor Plan",
        });
      }
    }
    return items;
  }, [normalized, lang]);

  const openLightboxForUrl = (url: string) => {
    const idx = lightboxImages.findIndex((item) => item.url === url);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  if (!initialProperty || !normalized) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-8 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-[#C81E2B]" />
        <h2 className="mt-3 text-lg font-bold text-[#0B1648]">
          Unable to Load Property Preview
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {initialError || "The requested property could not be found."}
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            href="/admin/properties"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B1648] hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const pubStatus = resolvePublicationStatus(initialProperty);
  const isPublished = pubStatus === "PUBLISHED";
  const editHref = `/dashboard/properties/${encodeURIComponent(
    initialProperty.id || propertyId
  )}/edit`;
  const liveHref = `/properties/${encodeURIComponent(
    normalized.slug || initialProperty.id
  )}`;

  const title =
    (lang === "en" ? normalized.titleEn : normalized.titleBn) ||
    normalized.titleEn ||
    "Untitled Property";
  const location =
    (lang === "en" ? normalized.locationEn : normalized.locationBn) ||
    normalized.locationEn ||
    "—";
  const address =
    (lang === "en" ? normalized.addressEn : normalized.addressBn) ||
    normalized.addressEn ||
    "—";
  const summary =
    lang === "en" ? normalized.summaryEn : normalized.summaryBn;
  const description =
    lang === "en" ? normalized.descriptionEn : normalized.descriptionBn;
  const amenities =
    lang === "en" ? normalized.amenitiesEn : normalized.amenitiesBn;
  const keySpecs = lang === "en" ? normalized.specsEn : normalized.specsBn;
  const floorHighlights =
    lang === "en" ? normalized.floorHighlightsEn : normalized.floorHighlightsBn;

  const bedsText =
    lang === "en" ? normalized.bedroomsEn : normalized.bedroomsBn;
  const bathsText =
    lang === "en" ? normalized.bathroomsEn : normalized.bathroomsBn;
  const bedsBathsCombined = [bedsText, bathsText].filter(Boolean).join(" · ");

  const keySpecsStrip = [
    {
      label: lang === "en" ? "Floors / Stories" : "তলা",
      value:
        (lang === "en" ? normalized.storiesEn : normalized.storiesBn) || "—",
      icon: Layers,
    },
    {
      label: lang === "en" ? "Unit Size" : "ইউনিট সাইজ",
      value:
        (lang === "en" ? normalized.unitSizeEn : normalized.unitSizeBn) || "—",
      icon: Ruler,
    },
    {
      label: lang === "en" ? "Beds & Baths" : "বেড ও বাথ",
      value: bedsBathsCombined || "—",
      icon: BedDouble,
    },
    {
      label: lang === "en" ? "Handover Date" : "হ্যান্ডওভার",
      value:
        (lang === "en"
          ? normalized.handoverDateEn
          : normalized.handoverDateBn) || "—",
      icon: Calendar,
    },
    {
      label: lang === "en" ? "Total Units" : "মোট ইউনিট",
      value:
        (lang === "en" ? normalized.totalUnitsEn : normalized.totalUnitsBn) ||
        "—",
      icon: Building2,
    },
    {
      label: lang === "en" ? "Price / Sqft" : "মূল্য / বর্গফুট",
      value:
        (lang === "en"
          ? normalized.pricePerSqftEn
          : normalized.pricePerSqftBn) || "—",
      icon: Bath,
    },
  ];

  const secondaryDetails = [
    {
      label: lang === "en" ? "Land Area" : "জমির পরিমাণ",
      value:
        (lang === "en" ? normalized.landAreaEn : normalized.landAreaBn) || "—",
    },
    {
      label: lang === "en" ? "Building Height" : "ভবনের উচ্চতা",
      value:
        (lang === "en"
          ? normalized.buildingHeightEn
          : normalized.buildingHeightBn) || "—",
    },
    {
      label: lang === "en" ? "Apartment Size Range" : "অ্যাপার্টমেন্ট সাইজ",
      value:
        (lang === "en"
          ? normalized.apartmentSizeEn
          : normalized.apartmentSizeBn) || "—",
    },
    {
      label: lang === "en" ? "Facing" : "মুখী",
      value:
        (lang === "en" ? normalized.facingEn : normalized.facingBn) || "—",
      icon: Compass,
    },
    {
      label: lang === "en" ? "Seismic Standard" : "ভূমিকম্প মানদণ্ড",
      value:
        (lang === "en"
          ? normalized.seismicStandardEn
          : normalized.seismicStandardBn) || "—",
      icon: ShieldCheck,
    },
    {
      label: lang === "en" ? "Full Address" : "পূর্ণ ঠিকানা",
      value: address,
      icon: MapPin,
    },
  ];

  const allGalleryItems = [
    ...normalized.exteriorGallery.map((g) => ({ ...g, groupLabel: "Exterior" })),
    ...normalized.interiorGallery.map((g) => ({ ...g, groupLabel: "Interior" })),
  ].filter((g) => Boolean(g.url));

  return (
    <div
      lang={lang}
      className={`relative pb-16 ${lang === "bn" ? "font-bn" : ""}`}
    >
      {/* Sticky Top Action Bar */}
      <header className="sticky -top-5 z-20 -mx-5 -mt-5 mb-6 border-b border-slate-200/80 bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:-top-6 sm:-mx-6 sm:-mt-6 sm:px-6 lg:-top-7 lg:-mx-7 lg:-mt-7 lg:px-7">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/properties"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-[12.5px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Properties
            </Link>

            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ring-1 ring-inset ${
                isPublished
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                  : "bg-amber-50 text-amber-800 ring-amber-600/20"
              }`}
            >
              {isPublished ? "Published" : "Draft"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Language Preview Toggle */}
            <div
              role="group"
              aria-label="Preview language"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-md px-3 py-1 transition-colors ${
                  lang === "en"
                    ? "bg-[#0B1648] text-white"
                    : "text-slate-600 hover:text-[#0B1648]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`rounded-md px-3 py-1 transition-colors ${
                  lang === "bn"
                    ? "bg-[#C81E2B] text-white"
                    : "text-slate-600 hover:text-[#0B1648]"
                }`}
              >
                বাংলা
              </button>
            </div>

            {isPublished && (
              <Link
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Live Page
              </Link>
            )}

            <Link
              href={editHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1648] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B1648]/90"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit Property
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-6">
        {/* Full-Bleed Cover Hero */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="relative h-64 w-full bg-slate-100 sm:h-80">
            {normalized.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={normalized.image}
                alt={title}
                onClick={() => openLightboxForUrl(normalized.image)}
                className="h-full w-full cursor-zoom-in object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
                <Building2 className="h-10 w-10" />
                <span className="text-xs font-medium">No Cover Image Uploaded</span>
              </div>
            )}

            {normalized.image && (
              <button
                type="button"
                onClick={() => openLightboxForUrl(normalized.image)}
                className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-[#0B1648] shadow-sm hover:bg-white"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Zoom
              </button>
            )}
          </div>

          <div className="border-t border-slate-100 p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold capitalize text-[#0B1648]">
                {normalized.category}
              </span>
              <span
                className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold capitalize ${
                  normalized.status === "ready"
                    ? "bg-emerald-50 text-emerald-700"
                    : normalized.status === "upcoming"
                      ? "bg-amber-50 text-amber-800"
                      : "bg-blue-50 text-[#0B1648]"
                }`}
              >
                {normalized.status}
              </span>
              {normalized.isFeatured && (
                <span className="inline-flex items-center gap-1 rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-[#C81E2B]">
                  <Star className="h-3 w-3 fill-[#C81E2B]" />
                  Featured
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-bold text-[#0B1648] sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-[#C81E2B]" />
              <span>{location}</span>
            </p>
          </div>
        </section>

        {/* Key Specs Strip */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {keySpecsStrip.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <Icon className="h-3.5 w-3.5 text-[#C81E2B]" />
                  <span className="truncate">{item.label}</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#0B1648]">
                  {item.value}
                </p>
              </div>
            );
          })}
        </section>

        {/* Additional Property Details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 text-base font-bold text-[#0B1648]">
            {lang === "en" ? "Project Specifications & Location" : "প্রকল্পের বিবরণ ও অবস্থান"}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryDetails.map((detail) => (
              <div
                key={detail.label}
                className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {detail.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0B1648]">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Description & Amenities */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-[#0B1648]">
            {lang === "en" ? "Overview & Description" : "সারসংক্ষেপ ও বিবরণ"}
          </h2>

          {summary && (
            <p className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm font-medium leading-relaxed text-slate-700">
              {summary}
            </p>
          )}

          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-600">
            {description || "—"}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 md:grid-cols-3">
            <div>
              <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0B1648]">
                {lang === "en" ? "Amenities & Features" : "সুবিধাসমূহ"}
              </h3>
              {amenities.length > 0 ? (
                <ul className="space-y-1.5">
                  {amenities.map((tag, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C81E2B]" />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">—</p>
              )}
            </div>

            <div>
              <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0B1648]">
                {lang === "en" ? "Key Spec Highlights" : "মূল বৈশিষ্ট্য"}
              </h3>
              {keySpecs.length > 0 ? (
                <ul className="space-y-1.5">
                  {keySpecs.map((tag, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B1648]" />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">—</p>
              )}
            </div>

            <div>
              <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0B1648]">
                {lang === "en" ? "Floor Highlights" : "ফ্লোর হাইলাইটস"}
              </h3>
              {floorHighlights.length > 0 ? (
                <ul className="space-y-1.5">
                  {floorHighlights.map((tag, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B1648]" />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">—</p>
              )}
            </div>
          </div>
        </section>

        {/* Technical Specifications & Nearby Landmarks */}
        {(normalized.specifications.length > 0 ||
          normalized.nearbyLandmarks.length > 0) && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {normalized.specifications.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="mb-4 text-base font-bold text-[#0B1648]">
                  {lang === "en" ? "Technical Specifications" : "কারিগরি স্পেসিফিকেশন"}
                </h2>
                <div className="space-y-2.5">
                  {normalized.specifications.map((spec, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#C81E2B]">
                        {lang === "en"
                          ? spec.categoryTitleEn ||
                            SPEC_CATEGORY_META[spec.categoryKey]?.titleEn
                          : spec.categoryTitleBn ||
                            SPEC_CATEGORY_META[spec.categoryKey]?.titleBn}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#0B1648]">
                        {(lang === "en" ? spec.labelEn : spec.labelBn) || "—"}
                      </p>
                      <p className="text-xs text-slate-600">
                        {(lang === "en" ? spec.detailEn : spec.detailBn) || "—"}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {normalized.nearbyLandmarks.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="mb-4 text-base font-bold text-[#0B1648]">
                  {lang === "en" ? "Nearby Landmarks" : "নিকটবর্তী ল্যান্ডমার্ক"}
                </h2>
                <div className="space-y-2.5">
                  {normalized.nearbyLandmarks.map((lm, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5"
                    >
                      <span className="text-xs font-semibold text-[#0B1648]">
                        {(lang === "en" ? lm.nameEn : lm.nameBn) || "—"}
                      </span>
                      <span className="shrink-0 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-[#C81E2B] ring-1 ring-slate-200">
                        {(lang === "en" ? lm.distanceEn : lm.distanceBn) || "—"}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Media Gallery */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0B1648]">
              {lang === "en" ? "Media Gallery" : "মিডিয়া গ্যালারি"}{" "}
              <span className="ml-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                {allGalleryItems.length}
              </span>
            </h2>
          </div>

          {allGalleryItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allGalleryItems.map((item, idx) => {
                const caption =
                  (lang === "en" ? item.captionEn : item.captionBn) ||
                  item.captionEn;
                return (
                  <button
                    key={`${item.url}-${idx}`}
                    type="button"
                    onClick={() => openLightboxForUrl(item.url)}
                    className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left transition-colors hover:border-[#0B1648]"
                  >
                    <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.url}
                        alt={caption || `${item.groupLabel} #${idx + 1}`}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded bg-[#0B1648]/90 px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                        {item.groupLabel}
                      </span>
                    </div>
                    {caption && (
                      <p className="truncate px-3 py-2 text-xs font-medium text-slate-700">
                        {caption}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              No gallery images uploaded yet.
            </p>
          )}
        </section>

        {/* Floor Plans */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0B1648]">
              {lang === "en" ? "Floor Plans" : "ফ্লোর প্ল্যান"}{" "}
              <span className="ml-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                {normalized.floorPlans.length}
              </span>
            </h2>
          </div>

          {normalized.floorPlans.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {normalized.floorPlans.map((fp, idx) => {
                const fpLabel =
                  (lang === "en" ? fp.labelEn : fp.labelBn) ||
                  fp.labelEn ||
                  `Floor Plan #${idx + 1}`;
                const fpSize =
                  (lang === "en" ? fp.sizeSqFt : fp.sizeSqFtBn) || "—";
                const fpBeds =
                  (lang === "en" ? fp.bedrooms : fp.bedroomsBn) || "—";
                const fpBaths =
                  (lang === "en" ? fp.bathrooms : fp.bathroomsBn) || "—";
                const fpBalconies =
                  (lang === "en" ? fp.balconies : fp.balconiesBn) || "—";
                const fpHighlights =
                  lang === "en" ? fp.highlightsEn : fp.highlightsBn;

                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                  >
                    {fp.image && (
                      <button
                        type="button"
                        onClick={() => openLightboxForUrl(fp.image)}
                        className="group relative block h-52 w-full overflow-hidden border-b border-slate-200 bg-white"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={fp.image}
                          alt={fpLabel}
                          className="h-full w-full object-contain p-2 transition-transform duration-200 group-hover:scale-105"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white/95 px-2 py-1 text-[11px] font-semibold text-[#0B1648]">
                          <Maximize2 className="h-3 w-3" />
                          Zoom
                        </span>
                      </button>
                    )}

                    <div className="space-y-3 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#0B1648]">
                          {fpLabel}
                        </h3>
                        <span className="rounded-md bg-white px-2.5 py-0.5 text-xs font-semibold text-[#C81E2B] ring-1 ring-slate-200">
                          {fpSize}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-slate-200">
                          <span className="block text-[10px] text-slate-400">
                            Beds
                          </span>
                          <span className="font-semibold text-[#0B1648]">
                            {fpBeds}
                          </span>
                        </div>
                        <div className="rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-slate-200">
                          <span className="block text-[10px] text-slate-400">
                            Baths
                          </span>
                          <span className="font-semibold text-[#0B1648]">
                            {fpBaths}
                          </span>
                        </div>
                        <div className="rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-slate-200">
                          <span className="block text-[10px] text-slate-400">
                            Balconies
                          </span>
                          <span className="font-semibold text-[#0B1648]">
                            {fpBalconies}
                          </span>
                        </div>
                      </div>

                      {Array.isArray(fpHighlights) && fpHighlights.length > 0 && (
                        <ul className="space-y-1 pt-1">
                          {fpHighlights.map((h, hIdx) => (
                            <li
                              key={hIdx}
                              className="flex items-start gap-1.5 text-xs text-slate-600"
                            >
                              <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#0B1648]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-400">No floor plans added yet.</p>
          )}
        </section>

        {/* Quick Admin Metadata Footer */}
        <footer className="rounded-2xl border border-slate-200 bg-white px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>
                <strong className="font-semibold text-[#0B1648]">Slug:</strong>{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[#0B1648]">
                  /{normalized.slug || "—"}
                </code>
              </span>
              <span>
                <strong className="font-semibold text-[#0B1648]">Featured:</strong>{" "}
                {normalized.isFeatured ? "Yes" : "No"}
              </span>
              <span>
                <strong className="font-semibold text-[#0B1648]">Sort Order:</strong>{" "}
                {normalized.sortOrder}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>
                <strong className="font-semibold text-[#0B1648]">Created:</strong>{" "}
                {formatTimestamp(initialProperty.createdAt)}
              </span>
              <span>
                <strong className="font-semibold text-[#0B1648]">Updated:</strong>{" "}
                {formatTimestamp(initialProperty.updatedAt)}
              </span>
            </div>
          </div>
        </footer>
      </div>

      <ImageLightboxModal
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
