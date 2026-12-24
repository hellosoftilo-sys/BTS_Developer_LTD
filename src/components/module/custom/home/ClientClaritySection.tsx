"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";

type ProcessTrack = "buyers" | "landowners";

interface ProcessStep {
  index: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  tagEn: string;
  tagBn: string;
}

interface FaqItem {
  qEn: string;
  qBn: string;
  aEn: string;
  aBn: string;
}

const BUYER_STEPS: ProcessStep[] = [
  {
    index: "01",
    titleEn: "Private Consultation & Site Visit",
    titleBn: "পরামর্শ ও সাইট ভিজিট",
    descEn:
      "Share your budget and preferred location. Visit the actual site and inspect floorplans with our advisors.",
    descBn:
      "আপনার বাজেট ও পছন্দের এলাকা জানান। আমাদের অ্যাডভাইজরের সাথে সরাসরি সাইট ও ফ্লোরপ্ল্যান ঘুরে দেখুন।",
    tagEn: "Zero Obligation",
    tagBn: "সম্পূর্ণ ফ্রি ভিজিট",
  },
  {
    index: "02",
    titleEn: "Legal & RAJUK Verification",
    titleBn: "আইনি ও রাজউক যাচাই",
    descEn:
      "Review complete land deeds, RAJUK approval plans, and BNBC soil-test reports transparently before deciding.",
    descBn:
      "সিদ্ধান্ত নেওয়ার আগেই জমির দলিল, রাজউক অনুমোদন ও সয়েল টেস্ট রিপোর্ট যাচাই করার পূর্ণ সুযোগ।",
    tagEn: "100% Document Clarity",
    tagBn: "শতভাগ কাগজপত্রের স্বচ্ছতা",
  },
  {
    index: "03",
    titleEn: "Flexible Booking & Bank Loan",
    titleBn: "সহজ বুকিং ও হোম লোন",
    descEn:
      "Lock your unit with clear installment milestones and dedicated assistance for home loans from top banks.",
    descBn:
      "সুনির্দিষ্ট কিস্তি প্ল্যানে বুকিং নিশ্চিত করুন এবং শীর্ষ ব্যাংকগুলো থেকে হোম লোনের পূর্ণ সহায়তা পান।",
    tagEn: "No Hidden Charges",
    tagBn: "কোনো গোপন চার্জ নেই",
  },
  {
    index: "04",
    titleEn: "Tracked Build & On-Time Handover",
    titleBn: "নির্মাণ আপডেট ও হস্তান্তর",
    descEn:
      "Receive regular construction updates and take possession of your finished space on the committed date.",
    descBn:
      "নিয়মিত নির্মাণ কাজের আপডেট পান এবং নির্ধারিত তারিখে বুঝে নিন আপনার আধুনিক ও নিরাপদ ঠিকানা।",
    tagEn: "Penalty-Backed Timeline",
    tagBn: "সময়মতো হস্তান্তর",
  },
];

const LANDOWNER_STEPS: ProcessStep[] = [
  {
    index: "01",
    titleEn: "Confidential Plot Assessment",
    titleBn: "জমির প্রাথমিক মূল্যায়ন",
    descEn:
      "Submit your plot size and location. Our architects evaluate maximum FAR, layout potential, and market value.",
    descBn:
      "আপনার জমির তথ্য দিন। আমাদের আর্কিটেক্ট টিম সর্বোচ্চ FAR, ডিজাইন সম্ভাবনা ও বাজারমূল্য যাচাই করবে।",
    tagEn: "100% Confidential",
    tagBn: "সম্পূর্ণ গোপনীয়তা",
  },
  {
    index: "02",
    titleEn: "Fair Ratio & Transparent Agreement",
    titleBn: "স্বচ্ছ রেশিও ও চুক্তি",
    descEn:
      "Agree on an equitable sharing ratio, signing money, and clear legal terms verified by your own lawyer.",
    descBn:
      "ন্যায্য শেয়ারিং রেশিও, সাইনিং মানি এবং আপনার আইনজীবীর মাধ্যমে যাচাইকৃত স্বচ্ছ চুক্তিপত্র।",
    tagEn: "Equitable Terms",
    tagBn: "ন্যায্য অংশীদারিত্ব",
  },
  {
    index: "03",
    titleEn: "RAJUK Approval & Engineering",
    titleBn: "রাজউক অনুমোদন ও নির্মাণ",
    descEn:
      "We handle all RAJUK permits, utility connections, and BNBC Zone-4 seismic-grade construction end-to-end.",
    descBn:
      "রাজউক অনুমোদন, ইউটিলিটি সংযোগ এবং বিএনবিসি জোন-৪ মানদণ্ডে সম্পূর্ণ নির্মাণের দায়িত্ব আমাদের।",
    tagEn: "Hassle-Free Execution",
    tagBn: "ঝামেলামুক্ত নির্মাণ",
  },
  {
    index: "04",
    titleEn: "Guaranteed Handover & Legacy",
    titleBn: "হস্তান্তর ও দীর্ঘমেয়াদী ভ্যালু",
    descEn:
      "Receive your share of premium apartments/commercial units on time, engineered for maximum resale value.",
    descBn:
      "নির্ধারিত সময়ে বুঝে নিন আপনার প্রিমিয়াম ফ্ল্যাট বা কমার্শিয়াল অংশ—যা প্রজন্মের পর প্রজন্ম ভ্যালু ধরে রাখবে।",
    tagEn: "Maximum Asset Value",
    tagBn: "সর্বোচ্চ সম্পদ মূল্য",
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    qEn: "Can I verify RAJUK approvals and land documents before booking?",
    qBn: "বুকিং দেওয়ার আগে কি রাজউক অনুমোদন ও জমির কাগজপত্র যাচাই করা যাবে?",
    aEn: "Yes. We share complete copies of land deeds, mutation records, and RAJUK-approved architectural plans during your first office consultation so your lawyer can verify everything before any booking payment.",
    aBn: "অবশ্যই। কোনো বুকিং মানি দেওয়ার আগেই আমাদের অফিসে এসে জমির দলিল, নামজারি এবং রাজউক অনুমোদিত প্ল্যানের কপি আপনার আইনজীবীকে দিয়ে যাচাই করে নিতে পারবেন।",
  },
  {
    qEn: "Do you assist with bank home loans and flexible installments?",
    qBn: "হোম লোন ও কিস্তিতে ফ্ল্যাট কেনার সুবিধা আছে কি?",
    aEn: "Yes. Our projects are eligible for home financing from leading banks and financial institutions (such as DBH, IDLC, and BRAC Bank), alongside tailored construction-linked installment plans.",
    aBn: "হ্যাঁ। আমাদের প্রজেক্টগুলোতে ডিবিএইচ, আইডিএলসি ও ব্র্যাক ব্যাংকসহ শীর্ষ প্রতিষ্ঠান থেকে হোম লোন সুবিধা এবং নির্মাণের অগ্রগতির সাথে সামঞ্জস্যপূর্ণ সহজ কিস্তির ব্যবস্থা রয়েছে।",
  },
  {
    qEn: "How can NRB (Non-Resident Bangladeshi) clients book from abroad?",
    qBn: "প্রবাসী (NRB) ক্রেতারা বিদেশ থেকে কীভাবে নিরাপদে বুকিং দিতে পারবেন?",
    aEn: "We offer live video site tours, digital document verification, and dedicated advisory support so NRB buyers and landowners can complete every step securely from anywhere in the world.",
    aBn: "প্রবাসীদের জন্য আমাদের রয়েছে লাইভ ভিডিও সাইট ট্যুর, ডিজিটাল ডকুমেন্ট ভেরিফিকেশন এবং ডেডিকেটেড অ্যাডভাইজর সাপোর্ট—যাতে বিদেশে বসেই নিশ্চিন্তে সব প্রক্রিয়া সম্পন্ন করা যায়।",
  },
  {
    qEn: "How do you ensure on-time handover and earthquake safety?",
    qBn: "সময়মতো হস্তান্তর এবং ভূমিকম্পের নিরাপত্তা কীভাবে নিশ্চিত করা হয়?",
    aEn: "Every structure is engineered to BNBC Zone-4 seismic standards with third-party material testing (BUET-verified steel and concrete), backed by transparent handover commitments in our agreement.",
    aBn: "প্রতিটি ভবন বিএনবিসি জোন-৪ মানদণ্ডে এবং বুয়েট পরীক্ষিত রড ও নির্মাণ সামগ্রী দিয়ে তৈরি হয়, এবং চুক্তিপত্রে সুস্পষ্ট হ্যান্ডওভার গ্যারান্টি উল্লেখ থাকে।",
  },
];

export default function ClientClaritySection() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const pick = (en: string, bn: string) => (isBn ? bn : en);

  const [activeTrack, setActiveTrack] = useState<ProcessTrack>("buyers");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const steps = activeTrack === "buyers" ? BUYER_STEPS : LANDOWNER_STEPS;

  return (
    <section
      id="clarity-guide"
      data-living-section="clarity"
      data-living-label-en="Process"
      data-living-label-bn="প্রক্রিয়া"
      className="relative z-25 w-full overflow-hidden bg-white py-16 text-[#0F2442] md:py-24"
      style={isBn ? { letterSpacing: 0 } : undefined}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        {/* Part A: Dual-Track "How It Works" Step-by-Step Process */}
        <Reveal>
          <div className="living-heading-reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
                  {pick("TRANSPARENT PROCESS", "স্বচ্ছ প্রক্রিয়া")}
                </span>
              </div>

              <h2
                className={`mt-3 text-3xl font-bold leading-[1.12] text-[#0F2442] sm:text-4xl ${
                  isBn ? "tracking-normal" : "tracking-tight"
                }`}
              >
                {pick(
                  "How Everything Works, Step by Step",
                  "আমাদের কাজের স্বচ্ছ প্রক্রিয়া"
                )}
              </h2>
            </div>

            {/* Clean Interactive Mode Toggle */}
            <div
              role="tablist"
              aria-label={pick("Process track", "প্রক্রিয়ার ধরন")}
              className="inline-flex w-fit rounded-lg border border-slate-200 bg-[#F8FAFC] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === "buyers"}
                onClick={() => setActiveTrack("buyers")}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  activeTrack === "buyers"
                    ? "bg-[#0F2442] text-white"
                    : "text-slate-500 hover:text-[#0F2442]"
                }`}
              >
                {pick("For Property Buyers", "প্রপার্টি ক্রেতাদের জন্য")}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === "landowners"}
                onClick={() => setActiveTrack("landowners")}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  activeTrack === "landowners"
                    ? "bg-[#0F2442] text-white"
                    : "text-slate-500 hover:text-[#0F2442]"
                }`}
              >
                {pick("For Landowners (JV)", "জমির মালিকদের জন্য")}
              </button>
            </div>
          </div>
        </Reveal>

        {/* 4-Step Horizontal Architectural Timeline with live scroll-drawn progress rule */}
        <Reveal delayMs={80}>
          <div className="relative">
            <span
              aria-hidden="true"
              className="living-rule-x pointer-events-none absolute top-0 left-0 z-10 h-[2px] w-full bg-gradient-to-r from-[#C81E2B] via-[#C81E2B]/70 to-[#0F2442]/30"
            />
            <div className="grid grid-cols-1 divide-y divide-slate-200 border-t border-b border-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
            {steps.map((step) => (
              <div
                key={`${activeTrack}-${step.index}`}
                className="arch-step flex flex-col justify-between py-8 sm:px-5 lg:px-7 first:lg:pl-0 last:lg:pr-0"
              >
                <div>
                  <span
                    className={`block text-sm font-semibold text-[#C81E2B] ${
                      isBn ? "tracking-normal" : "font-mono tracking-[0.14em]"
                    }`}
                  >
                    {step.index}
                  </span>

                  <h3
                    className={`mt-3 text-lg font-semibold text-[#0F2442] ${
                      isBn ? "tracking-normal" : "tracking-tight"
                    }`}
                  >
                    {pick(step.titleEn, step.titleBn)}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pick(step.descEn, step.descBn)}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-px w-4 bg-[#C81E2B]"
                  />
                  <span
                    className={`text-[11px] font-semibold uppercase text-slate-500 ${
                      isBn ? "tracking-normal" : "font-mono tracking-[0.12em]"
                    }`}
                  >
                    {pick(step.tagEn, step.tagBn)}
                  </span>
                </div>
              </div>
            ))}
            </div>
          </div>
        </Reveal>

        {/* Part B: Compact "Quick Clarity FAQ" Directly Below */}
        <div className="mt-16 md:mt-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Left Column */}
            <Reveal className="lg:col-span-4">
              <div>
                <span
                  className={`block text-[11px] font-semibold uppercase text-slate-500 ${
                    isBn ? "tracking-normal" : "font-mono tracking-[0.2em]"
                  }`}
                >
                  {pick("COMMON QUESTIONS", "সচরাচর জিজ্ঞাসিত প্রশ্ন")}
                </span>

                <h3
                  className={`mt-2 text-2xl font-bold leading-snug text-[#0F2442] sm:text-3xl ${
                    isBn ? "tracking-normal" : "tracking-tight"
                  }`}
                >
                  {pick(
                    "Clear Answers Before You Decide.",
                    "সিদ্ধান্ত নেওয়ার আগে স্পষ্ট উত্তর।"
                  )}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {pick(
                    "Straightforward answers on legal verification, home financing, NRB booking, and structural safety.",
                    "আইনি যাচাই, হোম লোন, প্রবাসী বুকিং ও নির্মাণ নিরাপত্তা নিয়ে সরাসরি উত্তর।"
                  )}
                </p>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B]"
                  >
                    <span>
                      {pick(
                        "Still have questions? Talk to us →",
                        "আরও প্রশ্ন আছে? আমাদের সাথে কথা বলুন →"
                      )}
                    </span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Hairline Accordion, Zero Boxes */}
            <Reveal className="lg:col-span-8" delayMs={100}>
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const panelId = `clarity-faq-panel-${idx}`;
                  const buttonId = `clarity-faq-btn-${idx}`;

                  return (
                    <div key={idx} className="py-5 sm:py-6">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-start justify-between gap-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/30"
                      >
                        <span
                          className={`text-base font-semibold text-[#0F2442] sm:text-lg ${
                            isBn ? "tracking-normal" : "tracking-tight"
                          }`}
                        >
                          {pick(item.qEn, item.qBn)}
                        </span>
                        <span
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[#0F2442]"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="mt-3 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                        >
                          {pick(item.aEn, item.aBn)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
