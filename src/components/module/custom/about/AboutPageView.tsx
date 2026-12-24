"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { aboutData, type AboutStat } from "@/src/data/aboutData";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";
import Reveal from "@/src/components/module/custom/common/Reveal";

const BN_NUMERALS = ["০১", "০২", "০৩", "০৪", "০৫"];

export interface AboutPageViewProps {
  stats?: AboutStat[];
}

export default function AboutPageView({ stats }: AboutPageViewProps) {
  const displayStats = stats && stats.length > 0 ? stats : aboutData.stats;
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const [portraitFailed, setPortraitFailed] = useState(false);

  const pick = (en: string, bn: string) => (isBn ? bn : en);
  const showMonogramPlaceholder = !aboutData.owner.image || portraitFailed;

  return (
    <div className="min-h-screen bg-white text-[#0F2442]">
      {/* 1. Hero Section (White-Mode Architectural Split Header) */}
      <section
        data-living-section="about-hero"
        data-living-label-en="Overview"
        data-living-label-bn="পরিচিতি"
        className="relative bg-white pt-10 pb-12 md:pt-16 md:pb-16"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs text-slate-400"
          >
            <Link
              href="/"
              className="rounded transition-colors hover:text-[#0F2442] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/20"
            >
              {pick(aboutData.hero.homeLabelEn, aboutData.hero.homeLabelBn)}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-slate-600">
              {pick(
                aboutData.hero.currentLabelEn,
                aboutData.hero.currentLabelBn
              )}
            </span>
          </nav>

          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-2.5">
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
                ? "বিটিএস ডেভেলপারস লিমিটেড • আমাদের সম্পর্কে"
                : "BTS DEVELOPER'S LTD • ABOUT US"}
            </span>
          </div>

          {/* 12-Column Split */}
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1
                className={`text-4xl font-bold leading-[1.08] text-[#0F2442] sm:text-5xl lg:text-6xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {pick(aboutData.hero.titleEn, aboutData.hero.titleBn)}
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                {pick(aboutData.hero.subtitleEn, aboutData.hero.subtitleBn)}
              </p>
            </div>
          </div>
        </div>

        {/* Wide Architectural Image Frame */}
        <div className="mx-auto mt-10 max-w-7xl px-5 md:mt-14 md:px-10">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl bg-slate-100 md:aspect-[16/6]">
            <FallbackImage
              src={aboutData.story.image}
              alt={pick(aboutData.story.imageAltEn, aboutData.story.imageAltBn)}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2B]"
            />
            <span>
              {pick(aboutData.story.captionEn, aboutData.story.captionBn)}
            </span>
          </p>
        </div>
      </section>

      {/* 2. Who We Are + Seamless Hairline Stats Ledger */}
      <section
        data-living-section="about-story"
        data-living-label-en="Story"
        data-living-label-bn="আমাদের গল্প"
        className="relative mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute top-0 right-5 left-5 h-[1.5px] bg-gradient-to-r from-[#C81E2B]/65 via-[#0F2442]/15 to-transparent md:right-10 md:left-10"
        />
        <div className="living-rise grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#C81E2B]" />
              <span
                className={`text-xs font-bold uppercase text-[#C81E2B] ${
                  isBn ? "" : "tracking-[0.2em]"
                }`}
              >
                {pick(aboutData.story.eyebrowEn, aboutData.story.eyebrowBn)}
              </span>
            </div>
            <h2
              className={`text-3xl font-bold leading-tight text-[#0F2442] sm:text-4xl ${
                isBn ? "" : "tracking-tight"
              }`}
            >
              {pick(aboutData.story.headingEn, aboutData.story.headingBn)}
            </h2>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {(isBn
                ? aboutData.story.paragraphsBn
                : aboutData.story.paragraphsEn
              ).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Hairline-divided 4-column Stats Ledger */}
        <Reveal delayMs={120}>
          <div className="mt-14 grid grid-cols-2 gap-y-8 border-y border-slate-200 py-8 md:mt-20 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-slate-200">
            {displayStats.map((stat, idx) => (
              <div
                key={`${stat.labelEn}-${idx}`}
                className={`flex flex-col justify-center ${
                  idx === 0
                    ? "pr-4 md:pr-8"
                    : idx === displayStats.length - 1
                      ? "pl-4 md:pl-8"
                      : "px-4 md:px-8"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="mb-3 h-[2px] w-6 bg-[#C81E2B]"
                />
                <span
                  className={`text-3xl font-semibold text-[#0F2442] sm:text-4xl ${
                    isBn ? "" : "tracking-tight"
                  }`}
                >
                  {pick(stat.valueEn, stat.valueBn)}
                </span>
                <span className="mt-1.5 text-xs font-medium text-slate-500 sm:text-sm">
                  {pick(stat.labelEn, stat.labelBn)}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 3. Message from the Managing Director (Editorial Spread) */}
      <section
        data-living-section="about-md"
        data-living-label-en="Leadership"
        data-living-label-bn="নেতৃত্ব"
        className="relative overflow-hidden border-y border-slate-200 bg-[#F8FAFC] py-16 md:py-24"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C81E2B] via-[#0F2442]/20 to-transparent"
        />
        <div className="living-rise mx-auto max-w-7xl px-5 md:px-10">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <div className="mb-2.5 flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#C81E2B]" />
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
              <h2
                className={`text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {pick(
                  aboutData.ownerSection.headingEn,
                  aboutData.ownerSection.headingBn
                )}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Left: Portrait Frame or Executive Monogram Placeholder */}
            <Reveal className="lg:col-span-4">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-[#0F2442] lg:mx-0">
                {showMonogramPlaceholder ? (
                  <div className="flex h-full w-full flex-col justify-between p-4">
                    <div className="flex h-full w-full flex-col justify-between border border-white/15 p-6">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-semibold uppercase text-white/60 ${
                            isBn ? "" : "font-mono tracking-[0.22em]"
                          }`}
                        >
                          BTS
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#C81E2B]"
                        />
                      </div>

                      <div className="my-auto flex flex-col items-center text-center">
                        <span
                          className={`text-5xl font-light text-white/95 ${
                            isBn ? "" : "font-mono tracking-[0.18em]"
                          }`}
                        >
                          TI
                        </span>
                        <span
                          aria-hidden="true"
                          className="mt-4 h-[2px] w-10 bg-[#C81E2B]"
                        />
                      </div>

                      <div className="border-t border-white/15 pt-4">
                        <p className="text-sm font-semibold text-white">
                          {pick(aboutData.owner.nameEn, aboutData.owner.nameBn)}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-300">
                          {pick(aboutData.owner.roleEn, aboutData.owner.roleBn)}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Image
                    src={aboutData.owner.image}
                    alt={pick(aboutData.owner.nameEn, aboutData.owner.nameBn)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                    onError={() => setPortraitFailed(true)}
                  />
                )}
              </div>
            </Reveal>

            {/* Right: Airy Editorial Typography */}
            <Reveal delayMs={80} className="lg:col-span-8">
              <blockquote className="border-l-2 border-[#C81E2B] pl-6">
                <p className="text-xl font-medium leading-relaxed text-[#0F2442] sm:text-2xl lg:text-3xl">
                  &ldquo;
                  {pick(aboutData.owner.quoteEn, aboutData.owner.quoteBn)}
                  &rdquo;
                </p>
              </blockquote>

              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                {pick(aboutData.owner.bioEn, aboutData.owner.bioBn)}
              </p>

              <p className="mt-8 border-t border-slate-200 pt-5 text-sm font-semibold text-[#0F2442] sm:text-base">
                {isBn
                  ? `${aboutData.owner.nameBn} — ${aboutData.owner.roleBn}`
                  : `${aboutData.owner.nameEn} — ${aboutData.owner.roleEn}`}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Mission & Vision (Borderless Hairline Split) */}
      <section
        data-living-section="about-mission"
        data-living-label-en="Mission"
        data-living-label-bn="লক্ষ্য"
        className="relative mx-auto max-w-7xl px-5 md:px-10"
      >
        <div className="living-rise my-16 grid grid-cols-1 border-y border-slate-200 md:my-24 md:grid-cols-2 md:divide-x md:divide-slate-200">
          {/* Mission */}
          <Reveal>
            <div className="py-10 md:py-14 md:pr-12">
              <span
                className={`block text-xs font-bold uppercase text-[#C81E2B] ${
                  isBn ? "" : "font-mono tracking-[0.2em]"
                }`}
              >
                {isBn ? "০১ / আমাদের উদ্দেশ্য" : "01 / OUR MISSION"}
              </span>
              <h2
                className={`mt-4 text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {pick(aboutData.mission.titleEn, aboutData.mission.titleBn)}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {pick(aboutData.mission.textEn, aboutData.mission.textBn)}
              </p>
            </div>
          </Reveal>

          {/* Vision */}
          <Reveal delayMs={80}>
            <div className="border-t border-slate-200 py-10 md:border-t-0 md:py-14 md:pl-12">
              <span
                className={`block text-xs font-bold uppercase text-[#0F2442]/60 ${
                  isBn ? "" : "font-mono tracking-[0.2em]"
                }`}
              >
                {isBn ? "০২ / আমাদের লক্ষ্য" : "02 / OUR VISION"}
              </span>
              <h2
                className={`mt-4 text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {pick(aboutData.vision.titleEn, aboutData.vision.titleBn)}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {pick(aboutData.vision.textEn, aboutData.vision.textBn)}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Core Values ("The Principles That Guide Every Brick") */}
      <section
        data-living-section="about-values"
        data-living-label-en="Values"
        data-living-label-bn="মূল্যবোধ"
        className="relative mx-auto max-w-7xl px-5 pb-16 md:px-10 md:pb-24"
      >
        <Reveal>
          <div className="living-heading-reveal mb-12 max-w-2xl">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#C81E2B]" />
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
            <h2
              className={`text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                isBn ? "" : "tracking-tight"
              }`}
            >
              {pick(
                aboutData.coreValuesSection.headingEn,
                aboutData.coreValuesSection.headingBn
              )}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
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
                <div className="flex h-full flex-col border-t border-slate-200 pt-6">
                  <span
                    className={`text-3xl font-light sm:text-4xl ${
                      isBn ? "" : "font-mono tracking-tight"
                    } ${isRed ? "text-[#C81E2B]/80" : "text-[#0F2442]/35"}`}
                  >
                    {numeral}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0F2442]">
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
      </section>

      {/* 6. Uncompromising Construction Standards (Sticky Architectural Ledger) */}
      <section
        data-living-section="about-standards"
        data-living-label-en="Standards"
        data-living-label-bn="নির্মাণ মান"
        className="relative mx-auto max-w-7xl px-5 md:px-10"
      >
        <div className="relative grid grid-cols-1 gap-10 border-t border-slate-200 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <span
            aria-hidden="true"
            className="living-rule-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C81E2B] via-[#0F2442]/20 to-transparent"
          />
          {/* Left: Sticky Intro */}
          <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#C81E2B]" />
              <span
                className={`text-xs font-bold uppercase text-[#C81E2B] ${
                  isBn ? "" : "tracking-[0.2em]"
                }`}
              >
                {pick(
                  aboutData.qualitySection.eyebrowEn,
                  aboutData.qualitySection.eyebrowBn
                )}
              </span>
            </div>
            <h2
              className={`text-2xl font-bold text-[#0F2442] sm:text-3xl lg:text-4xl ${
                isBn ? "" : "tracking-tight"
              }`}
            >
              {pick(
                aboutData.qualitySection.headingEn,
                aboutData.qualitySection.headingBn
              )}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {pick(
                aboutData.qualitySection.subEn,
                aboutData.qualitySection.subBn
              )}
            </p>
          </div>

          {/* Right: 4 Architectural Rows */}
          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-7">
            {aboutData.qualityStandards.map((item, idx) => {
              const numeral = isBn
                ? BN_NUMERALS[idx] ?? String(idx + 1)
                : String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={item.titleEn}
                  className="group -mx-4 flex items-start gap-6 px-4 py-7 transition-colors hover:bg-[#F8FAFC]"
                >
                  <span
                    className={`shrink-0 pt-1 text-sm font-medium text-[#C81E2B] ${
                      isBn ? "" : "font-mono"
                    }`}
                  >
                    {numeral}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0F2442]">
                      {pick(item.titleEn, item.titleBn)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {pick(item.descEn, item.descBn)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conditional Engineering Team Section (Preserved) */}
      {aboutData.engineers.length > 0 && (
        <section
          data-living-section="about-team"
          data-living-label-en="Team"
          data-living-label-bn="টিম"
          className="relative overflow-hidden border-t border-slate-200 bg-[#F8FAFC] py-16 md:py-24"
        >
          <span
            aria-hidden="true"
            className="living-rule-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C81E2B]/70 via-[#0F2442]/15 to-transparent"
          />
          <div className="living-rise mx-auto max-w-7xl px-5 md:px-10">
            <Reveal>
              <div className="mb-12 max-w-2xl">
                <div className="mb-2.5 flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-[2px] w-7 bg-[#C81E2B]" />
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
                <h2
                  className={`text-2xl font-bold text-[#0F2442] sm:text-3xl ${
                    isBn ? "" : "tracking-tight"
                  }`}
                >
                  {pick(
                    aboutData.engineersSection.headingEn,
                    aboutData.engineersSection.headingBn
                  )}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {pick(
                    aboutData.engineersSection.subEn,
                    aboutData.engineersSection.subBn
                  )}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {aboutData.engineers.map((engineer, idx) => (
                <Reveal key={engineer.nameEn} delayMs={idx * 60}>
                  <div className="border-t border-slate-200 pt-6">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                      <FallbackImage
                        src={engineer.image}
                        alt={pick(engineer.nameEn, engineer.nameBn)}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0F2442]">
                      {pick(engineer.nameEn, engineer.nameBn)}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#C81E2B]">
                      {pick(engineer.roleEn, engineer.roleBn)}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {pick(
                        engineer.qualificationEn,
                        engineer.qualificationBn
                      )}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Bottom Partner CTA (Solid Flat Deep Navy — Zero Gradients) */}
      <section
        data-living-section="about-cta"
        data-living-label-en="Connect"
        data-living-label-bn="যোগাযোগ"
        data-living-dark="true"
        className="mx-auto max-w-7xl px-5 pb-16 md:px-10 md:pb-24"
      >
        <Reveal>
          <div className="living-aperture flex flex-col justify-between gap-8 rounded-xl bg-[#0F2442] px-8 py-12 text-white md:px-14 md:py-16 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span
                className={`inline-block text-xs font-bold uppercase text-[#C81E2B] ${
                  isBn ? "" : "tracking-[0.2em]"
                }`}
              >
                {pick(aboutData.cta.eyebrowEn, aboutData.cta.eyebrowBn)}
              </span>
              <h2
                className={`mt-2.5 text-2xl font-bold text-white sm:text-3xl ${
                  isBn ? "" : "tracking-tight"
                }`}
              >
                {pick(aboutData.cta.headingEn, aboutData.cta.headingBn)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {pick(aboutData.cta.subEn, aboutData.cta.subBn)}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/properties"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C81E2B] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A61722] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:w-auto"
              >
                <span>
                  {pick(aboutData.cta.primaryBtnEn, aboutData.cta.primaryBtnBn)}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:w-auto"
              >
                {pick(
                  aboutData.cta.secondaryBtnEn,
                  aboutData.cta.secondaryBtnBn
                )}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
