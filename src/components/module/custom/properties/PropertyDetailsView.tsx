"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/src/config/site.config";
import { useLanguage } from "@/src/context/LanguageContext";
import type { PropertyStatusKey } from "@/src/data/translations";

const STATUS_BADGE_STYLES: Record<PropertyStatusKey, string> = {
  ongoing: "border-[#1D4ED8]/30 bg-[#1D4ED8] text-white",
  ready: "border-emerald-600/30 bg-emerald-600 text-white",
  upcoming: "border-[#C81E2B]/30 bg-[#C81E2B] text-white",
};

interface PropertyDetailsViewProps {
  id: string;
}

export default function PropertyDetailsView({ id }: PropertyDetailsViewProps) {
  const { lang, t, setSelectedProject } = useLanguage();
  const router = useRouter();

  const items = t.properties.items;
  const property = items.find((item) => item.id === id);

  if (!property) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C81E2B]">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[#0F2442]">
          {lang === "bn" ? "প্রকল্পটি পাওয়া যায়নি।" : "Project Not Found"}
        </h1>
        <Link
          href="/#residences"
          className="mt-8 inline-flex items-center gap-2 rounded-none bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#9F1220]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.nav.residences}</span>
        </Link>
      </section>
    );
  }

  const otherProjects = items.filter((item) => item.id !== property.id).slice(0, 3);

  const handleBookVisit = () => {
    setSelectedProject(property.title);
    router.push("/#contact");
  };

  return (
    <div className="bg-white text-[#0F2442]">
      {/* Architectural Hero Banner */}
      <section className="relative min-h-[54vh] w-full overflow-hidden bg-[#0A1628] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.image}
          alt={property.title}
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallbackApplied) {
              img.dataset.fallbackApplied = "1";
              img.src = "/flagship-tower.jpg";
            }
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/65 to-[#0A1628]/40" />

        <div className="relative mx-auto flex min-h-[54vh] max-w-7xl flex-col justify-between px-5 py-10 sm:px-8 lg:px-12">
          <div>
            <Link
              href="/#residences"
              className="inline-flex items-center gap-2 rounded-none border border-white/25 bg-[#0A1628]/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-[#C81E2B] hover:bg-[#C81E2B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.residences}</span>
            </Link>
          </div>

          <div className="max-w-4xl pt-12">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${
                  STATUS_BADGE_STYLES[property.status]
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {t.properties.status[property.status]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200">
                <MapPin className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
                <span>{property.location}</span>
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {property.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {property.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Key Architectural Specs Strip */}
      <section className="border-b border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
          <div className="py-6 sm:pr-6">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Layers className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
              <span>{t.properties.labels.stories}</span>
            </p>
            <p className="mt-1.5 text-lg font-bold text-[#0F2442]">
              {property.stories}
            </p>
          </div>
          <div className="py-6 sm:px-6">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Maximize2 className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
              <span>{t.properties.labels.unitSize}</span>
            </p>
            <p className="mt-1.5 text-lg font-bold text-[#0F2442]">
              {property.unitSize}
            </p>
          </div>
          <div className="py-6 sm:pl-6">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <MapPin className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
              <span>{t.properties.labels.location}</span>
            </p>
            <p className="mt-1.5 text-lg font-bold text-[#0F2442]">
              {property.location}
            </p>
          </div>
        </div>
      </section>

      {/* Main Dossier Content */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Highlights, Standards & Amenities */}
          <div className="space-y-12 lg:col-span-8">
            {/* Floor Highlights */}
            <div>
              <h2 className="flex items-center gap-2.5 text-xl font-bold text-[#0F2442] sm:text-2xl">
                <Building2 className="h-5 w-5 text-[#C81E2B]" aria-hidden="true" />
                <span>{t.properties.labels.floorHighlights}</span>
              </h2>
              <ul className="mt-5 space-y-3.5">
                {property.floorHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 border border-slate-200 bg-[#F8FAFC] p-4 text-sm font-medium text-[#0F2442] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C81E2B]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structural & BNBC Standard */}
            <div className="border-l-4 border-[#C81E2B] bg-[#F8FAFC] p-6">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C81E2B]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.properties.labels.seismicStandard}</span>
              </h3>
              <p className="mt-2 text-base font-semibold text-[#0F2442]">
                {property.seismicStandard}
              </p>
            </div>

            {/* Signature Amenities */}
            <div>
              <h2 className="text-xl font-bold text-[#0F2442] sm:text-2xl">
                {t.properties.labels.amenities}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 border border-slate-200 bg-white px-4 py-3.5 text-sm font-medium text-[#0F2442]"
                  >
                    <span className="h-2 w-2 shrink-0 bg-[#C81E2B]" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sticky Consultation Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 border border-slate-200 bg-[#0F2442] p-7 text-white shadow-xl">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                  {t.contact.eyebrow}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                {property.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {t.contact.sub}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
                  <span>{t.contact.phones[0]}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
                  <span>{siteConfig.supportEmail}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBookVisit}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#C81E2B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9F1220] hover:shadow-md hover:shadow-[#C81E2B]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]/40"
              >
                <span>{t.properties.labels.bookVisit}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Other Landmark Projects */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-[#0F2442]">
              {t.properties.heading}
            </h2>
            <Link
              href="/#residences"
              className="rounded-none border border-[#0F2442]/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0F2442] transition-all hover:border-[#C81E2B] hover:text-[#C81E2B]"
            >
              {t.properties.filters.all}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherProjects.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col border border-slate-200 bg-white"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F2442]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackApplied) {
                        img.dataset.fallbackApplied = "1";
                        img.src = "/flagship-tower.jpg";
                      }
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-slate-500">
                    {item.location}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#0F2442]">
                    {item.title}
                  </h3>
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/properties/${item.id}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#C81E2B] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#9F1220] hover:shadow-md hover:shadow-[#C81E2B]/20"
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
    </div>
  );
}
