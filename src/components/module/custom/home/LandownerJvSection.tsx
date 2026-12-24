"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";

interface JvGuarantee {
  index: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
}

const JV_GUARANTEES: JvGuarantee[] = [
  {
    index: "01",
    titleEn: "Transparent Ratio & Legal Clarity",
    titleBn: "স্বচ্ছ রেশিও ও আইনি নিশ্চয়তা",
    descEn:
      "Clear, equitable landowner-developer sharing ratios backed by verified RAJUK approvals and crystal-clear legal documentation.",
    descBn:
      "ন্যায্য শেয়ারিং রেশিও, রাজউক অনুমোদন এবং শতভাগ স্বচ্ছ আইনি চুক্তিপত্রের পূর্ণ নিশ্চয়তা।",
  },
  {
    index: "02",
    titleEn: "Guaranteed On-Time Handover",
    titleBn: "সময়মতো হস্তান্তরের প্রতিশ্রুতি",
    descEn:
      "Strict construction timelines powered by dedicated project management and penalty-backed delivery commitments.",
    descBn:
      "অভিজ্ঞ প্রজেক্ট ম্যানেজমেন্ট ও নির্ধারিত সময়ের মধ্যে ভবন হস্তান্তরের লিখিত অঙ্গীকার।",
  },
  {
    index: "03",
    titleEn: "Maximum Long-Term Resale Value",
    titleBn: "সর্বোচ্চ রিসেল ও ভাড়ার মূল্য",
    descEn:
      "BNBC Zone-4 seismic engineering, premium facades, and timeless floorplans that command top market valuation for decades.",
    descBn:
      "বিএনবিসি জোন-৪ ভূমিকম্প-সহনশীল কাঠামো ও আধুনিক ডিজাইন, যা আপনার সম্পত্তির বাজারমূল্য বহুগুণ বাড়িয়ে তোলে।",
  },
];

export default function LandownerJvSection() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const pick = (en: string, bn: string) => (isBn ? bn : en);

  return (
    <section
      id="landowner-jv"
      data-living-section="landowner"
      data-living-label-en="Landowner"
      data-living-label-bn="যৌথ উন্নয়ন"
      className="relative z-25 w-full overflow-hidden border-y border-slate-200 bg-[#F8FAFC] py-16 text-[#0F2442] md:py-24"
      style={isBn ? { letterSpacing: 0 } : undefined}
    >
      {/* Living top architectural connector line */}
      <span
        aria-hidden="true"
        className="living-rule-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C81E2B] via-[#0F2442]/25 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Core Value Proposition & CTA */}
          <Reveal className="living-parallax-left lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#C81E2B]"
                />
                <span
                  className={`text-[11px] font-semibold uppercase text-slate-500 ${
                    isBn ? "tracking-normal" : "font-mono tracking-[0.2em]"
                  }`}
                >
                  {pick(
                    "LANDOWNER PARTNERSHIP • JOINT VENTURE",
                    "জমির মালিকদের জন্য • যৌথ নির্মাণ (JV)"
                  )}
                </span>
              </div>

              <h2
                className={`mt-3 text-3xl font-bold leading-[1.12] text-[#0F2442] sm:text-4xl lg:text-[42px] ${
                  isBn ? "tracking-normal" : "tracking-tight"
                }`}
              >
                {pick(
                  "Your Land, Our Architecture.",
                  "আপনার জমি, আমাদের স্থাপত্য।"
                )}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {pick(
                  "Transform your prime plot in Feni into a safe, comfortable, and planned housing project through transparent documentation and 19 years of experience.",
                  "ফেনীর প্রাইম লোকেশনে আপনার জমিকে একটি নিরাপদ, আরামদায়ক ও পরিকল্পিত আবাসন প্রকল্পে রূপান্তর করুন স্বচ্ছ কাগজপত্র ও দীর্ঘ ১৯ বছরের অভিজ্ঞতার মাধ্যমে।"
                )}
              </p>

              <div className="mt-8">
                <Link
                  href="/contact?type=jv"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-7 py-3.5 font-medium text-white transition-colors hover:bg-[#A61722] sm:w-auto"
                >
                  <span>
                    {pick("Submit Land Details →", "জমির তথ্য জমা দিন →")}
                  </span>
                </Link>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                {pick(
                  "Confidential evaluation • Direct meeting with our senior engineering & legal team.",
                  "গোপনীয়তা নিশ্চিত • আমাদের সিনিয়র ইঞ্জিনিয়ারিং ও লিগ্যাল টিমের সাথে সরাসরি মিটিং।"
                )}
              </p>
            </div>
          </Reveal>

          {/* Right Column: 3 Hairline-Divided Guarantees with living vertical spine */}
          <Reveal className="living-parallax-right lg:col-span-7" delayMs={100}>
            <div className="relative pl-5 sm:pl-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 w-[1px] bg-slate-200"
              />
              <span
                aria-hidden="true"
                className="living-rule-y pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[#C81E2B]"
              />
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {JV_GUARANTEES.map((item) => (
                  <div
                    key={item.index}
                    className="flex items-start gap-5 py-6 sm:gap-7 sm:py-7"
                  >
                    <span
                      className={`shrink-0 pt-1 text-sm font-semibold text-[#C81E2B] ${
                        isBn ? "tracking-normal" : "font-mono tracking-[0.12em]"
                      }`}
                    >
                      {item.index}
                    </span>
                    <div>
                      <h3
                        className={`text-lg font-semibold text-[#0F2442] sm:text-xl ${
                          isBn ? "tracking-normal" : "tracking-tight"
                        }`}
                      >
                        {pick(item.titleEn, item.titleBn)}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {pick(item.descEn, item.descBn)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
