"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Compass,
  FileCheck2,
  Hammer,
  Leaf,
  Quote,
  Target,
} from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { aboutData } from "@/src/data/aboutData";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";
import Reveal from "@/src/components/module/custom/common/Reveal";

const QUALITY_ICONS = [Building2, Hammer, Leaf, FileCheck2];
const BN_NUMERALS = ["০১", "০২", "০৩", "০৪"];

export default function AboutPageView() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const pick = (en: string, bn: string) => (isBn ? bn : en);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F2442]">
      {/* 1. Clean Editorial Hero */}
      <section className="relative overflow-hidden bg-[#0F2442] text-white">
        {/* Subtle low-opacity architectural skyline background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <FallbackImage
            src="/architectural-statement.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#081426]/95 via-[#0F2442]/85 to-[#0F2442]/95" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-12 md:px-12 md:py-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-300"
          >
            <Link
              href="/"
              className="transition-colors hover:text-white"
            >
              {pick(aboutData.hero.homeLabelEn, aboutData.hero.homeLabelBn)}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white">
              {pick(aboutData.hero.currentLabelEn, aboutData.hero.currentLabelBn)}
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
              <span
                className={`text-[11px] font-semibold uppercase text-slate-300 ${
                  isBn ? "" : "font-mono tracking-[0.2em]"
                }`}
              >
                {pick(aboutData.hero.eyebrowEn, aboutData.hero.eyebrowBn)}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {pick(aboutData.hero.titleEn, aboutData.hero.titleBn)}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {pick(aboutData.hero.subtitleEn, aboutData.hero.subtitleBn)}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Who We Are & Key Highlights */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-12 md:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-[2px] w-8 bg-[#C81E2B]" />
              <span
                className={`text-xs font-bold uppercase text-[#C81E2B] ${
                  isBn ? "" : "tracking-[0.2em]"
                }`}
              >
                {pick(aboutData.story.eyebrowEn, aboutData.story.eyebrowBn)}
              </span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#0F2442] sm:text-3xl lg:text-4xl">
              {pick(aboutData.story.headingEn, aboutData.story.headingBn)}
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {(isBn
                ? aboutData.story.paragraphsBn
                : aboutData.story.paragraphsEn
              ).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                <FallbackImage
                  src={aboutData.story.image}
                  alt={pick(aboutData.story.imageAltEn, aboutData.story.imageAltBn)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-3 py-2.5 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2B]" />
                  {pick(aboutData.story.captionEn, aboutData.story.captionBn)}
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Sleek Deep Navy 4-column horizontal stats bar */}
        <Reveal delayMs={120}>
          <div className="mt-12 grid grid-cols-2 divide-y divide-white/10 overflow-hidden rounded-2xl bg-[#0F2442] text-white shadow-xl sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {aboutData.stats.map((stat) => (
              <div
                key={stat.labelEn}
                className="flex flex-col justify-center px-5 py-7 odd:border-r odd:border-white/10 sm:odd:border-r-0 md:px-7"
              >
                <span
                  aria-hidden="true"
                  className="mb-3 h-[2px] w-8 bg-[#C81E2B]"
                />
                <span className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {pick(stat.valueEn, stat.valueBn)}
                </span>
                <span className="mt-1.5 text-xs font-medium text-slate-300 sm:text-sm">
                  {pick(stat.labelEn, stat.labelBn)}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 3. Owner / Managing Director Spotlight */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-12 md:py-20">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="mb-2 flex items-center gap-2.5">
                <span className="h-[2px] w-8 bg-[#C81E2B]" />
                <span
                  className={`text-xs font-bold uppercase text-[#C81E2B] ${
                    isBn ? "" : "tracking-[0.2em]"
                  }`}
                >
                  {pick(
                    aboutData.ownerSection.eyebrowEn,
                    aboutData.ownerSection.eyebrowBn
                  )}
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F2442] sm:text-3xl">
                {pick(
                  aboutData.ownerSection.headingEn,
                  aboutData.ownerSection.headingBn
                )}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Portrait Frame with subtle navy/red accent border */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:mx-0">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-[#C81E2B]/35 bg-[#0F2442]/5"
                />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-2 border-[#0F2442]/15 bg-slate-100 shadow-md">
                  <FallbackImage
                    src={aboutData.owner.image}
                    alt={pick(aboutData.owner.nameEn, aboutData.owner.nameBn)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </Reveal>

            {/* Executive Message */}
            <Reveal delayMs={80} className="lg:col-span-7">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#0F2442] sm:text-3xl">
                    {pick(aboutData.owner.nameEn, aboutData.owner.nameBn)}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#C81E2B] sm:text-base">
                    {pick(aboutData.owner.roleEn, aboutData.owner.roleBn)}
                  </p>
                </div>

                <blockquote className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
                  <Quote
                    className="mb-3 h-6 w-6 text-[#C81E2B]/70"
                    aria-hidden="true"
                  />
                  <p className="text-base italic leading-relaxed text-[#0F2442] sm:text-lg">
                    &ldquo;
                    {pick(aboutData.owner.quoteEn, aboutData.owner.quoteBn)}
                    &rdquo;
                  </p>
                </blockquote>

                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  {pick(aboutData.owner.bioEn, aboutData.owner.bioBn)}
                </p>

                {/* Formal Editorial Sign-off */}
                <div className="pt-2">
                  <div className="mb-3 h-[2px] w-10 bg-[#C81E2B]" />
                  <p className="text-base font-bold text-[#0F2442]">
                    {pick(aboutData.owner.nameEn, aboutData.owner.nameBn)}
                  </p>
                  <p className="text-xs font-medium text-slate-500 sm:text-sm">
                    {pick(aboutData.owner.roleEn, aboutData.owner.roleBn)}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Mission & Vision */}
      <section className="border-y border-slate-200/70 bg-slate-50/90">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {/* Mission Card (#C81E2B top accent) */}
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-slate-200 border-t-4 border-t-[#C81E2B] bg-white p-7 shadow-xs transition-shadow hover:shadow-md sm:p-9">
              <div className="mb-5 flex items-center justify-between">
                <span
                  className={`text-xs font-bold uppercase text-[#C81E2B] ${
                    isBn ? "" : "tracking-[0.2em]"
                  }`}
                >
                  {pick(aboutData.mission.eyebrowEn, aboutData.mission.eyebrowBn)}
                </span>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#C81E2B]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#0F2442] sm:text-2xl">
                {pick(aboutData.mission.titleEn, aboutData.mission.titleBn)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {pick(aboutData.mission.textEn, aboutData.mission.textBn)}
              </p>
            </div>
          </Reveal>

          {/* Vision Card (#0F2442 top accent) */}
          <Reveal delayMs={80}>
            <div className="flex h-full flex-col rounded-2xl border border-slate-200 border-t-4 border-t-[#0F2442] bg-white p-7 shadow-xs transition-shadow hover:shadow-md sm:p-9">
              <div className="mb-5 flex items-center justify-between">
                <span
                  className={`text-xs font-bold uppercase text-[#0F2442] ${
                    isBn ? "" : "tracking-[0.2em]"
                  }`}
                >
                  {pick(aboutData.vision.eyebrowEn, aboutData.vision.eyebrowBn)}
                </span>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#0F2442]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#0F2442] sm:text-2xl">
                {pick(aboutData.vision.titleEn, aboutData.vision.titleBn)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {pick(aboutData.vision.textEn, aboutData.vision.textBn)}
              </p>
            </div>
          </Reveal>
        </div>
        </div>
      </section>

      {/* 5. Core Values & Engineering Excellence */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl space-y-16 px-5 py-12 md:px-12 md:py-20">
          {/* Core Values (4-column grid) */}
          <div>
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="h-[2px] w-8 bg-[#C81E2B]" />
                  <span
                    className={`text-xs font-bold uppercase text-[#C81E2B] ${
                      isBn ? "" : "tracking-[0.2em]"
                    }`}
                  >
                    {pick(
                      aboutData.coreValuesSection.eyebrowEn,
                      aboutData.coreValuesSection.eyebrowBn
                    )}
                  </span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-[#0F2442] sm:text-3xl">
                  {pick(
                    aboutData.coreValuesSection.headingEn,
                    aboutData.coreValuesSection.headingBn
                  )}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {pick(
                    aboutData.coreValuesSection.subEn,
                    aboutData.coreValuesSection.subBn
                  )}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
              {aboutData.coreValues.map((value, idx) => {
                const numeral = isBn
                  ? BN_NUMERALS[idx] ?? String(idx + 1)
                  : String(idx + 1).padStart(2, "0");
                const isRed = idx % 2 === 1;
                return (
                  <Reveal key={value.titleEn} delayMs={idx * 60}>
                    <div className="flex h-full flex-col">
                      <span
                        className={`text-3xl font-light sm:text-4xl ${
                          isBn ? "" : "font-mono tracking-tight"
                        } ${isRed ? "text-[#C81E2B]/80" : "text-[#0F2442]/35"}`}
                      >
                        {numeral}
                      </span>
                      <div className="my-4 h-px w-full bg-slate-200" />
                      <h3 className="text-lg font-bold text-[#0F2442]">
                        {pick(value.titleEn, value.titleBn)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {pick(value.descEn, value.descBn)}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Engineering Quality Standards (2x2 grid) */}
          <div className="border-t border-slate-200 pt-14">
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="h-[2px] w-8 bg-[#0F2442]" />
                  <span
                    className={`text-xs font-bold uppercase text-[#0F2442] ${
                      isBn ? "" : "tracking-[0.2em]"
                    }`}
                  >
                    {pick(
                      aboutData.qualitySection.eyebrowEn,
                      aboutData.qualitySection.eyebrowBn
                    )}
                  </span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-[#0F2442] sm:text-3xl">
                  {pick(
                    aboutData.qualitySection.headingEn,
                    aboutData.qualitySection.headingBn
                  )}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {pick(
                    aboutData.qualitySection.subEn,
                    aboutData.qualitySection.subBn
                  )}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {aboutData.qualityStandards.map((item, idx) => {
                const Icon = QUALITY_ICONS[idx % QUALITY_ICONS.length];
                return (
                  <Reveal key={item.titleEn} delayMs={idx * 60}>
                    <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#0F2442]/30 hover:shadow-md">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F2442]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#0F2442] sm:text-lg">
                          {pick(item.titleEn, item.titleBn)}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {pick(item.descEn, item.descBn)}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Conditional Engineering Team Section */}
      {aboutData.engineers.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F8FAFC]">
          <div className="mx-auto max-w-7xl px-5 py-12 md:px-12 md:py-20">
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="h-[2px] w-8 bg-[#C81E2B]" />
                  <span
                    className={`text-xs font-bold uppercase text-[#C81E2B] ${
                      isBn ? "" : "tracking-[0.2em]"
                    }`}
                  >
                    {pick(
                      aboutData.engineersSection.eyebrowEn,
                      aboutData.engineersSection.eyebrowBn
                    )}
                  </span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-[#0F2442] sm:text-3xl">
                  {pick(
                    aboutData.engineersSection.headingEn,
                    aboutData.engineersSection.headingBn
                  )}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {pick(
                    aboutData.engineersSection.subEn,
                    aboutData.engineersSection.subBn
                  )}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {aboutData.engineers.map((engineer, idx) => (
                <Reveal key={engineer.nameEn} delayMs={idx * 60}>
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <div className="relative aspect-[4/3] w-full bg-slate-100">
                      <FallbackImage
                        src={engineer.image}
                        alt={pick(engineer.nameEn, engineer.nameBn)}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-[#0F2442]">
                        {pick(engineer.nameEn, engineer.nameBn)}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#C81E2B]">
                        {pick(engineer.roleEn, engineer.roleBn)}
                      </p>
                      <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                        {pick(
                          engineer.qualificationEn,
                          engineer.qualificationBn
                        )}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-12 md:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#0F2442] px-6 py-12 text-white shadow-xl sm:px-10 md:px-14 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(200,30,43,0.22),transparent_55%)]"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span
                  className={`inline-block text-xs font-bold uppercase text-red-300 ${
                    isBn ? "" : "tracking-[0.2em]"
                  }`}
                >
                  {pick(aboutData.cta.eyebrowEn, aboutData.cta.eyebrowBn)}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {pick(aboutData.cta.headingEn, aboutData.cta.headingBn)}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {pick(aboutData.cta.subEn, aboutData.cta.subBn)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/#residences"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#a91823]"
                >
                  <span>
                    {pick(
                      aboutData.cta.primaryBtnEn,
                      aboutData.cta.primaryBtnBn
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  {pick(
                    aboutData.cta.secondaryBtnEn,
                    aboutData.cta.secondaryBtnBn
                  )}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
