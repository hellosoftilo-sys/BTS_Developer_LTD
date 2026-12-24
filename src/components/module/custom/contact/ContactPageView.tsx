"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/src/config/site.config";
import { useLanguage } from "@/src/context/LanguageContext";

type InquiryTypeId = "buy" | "jv" | "commercial" | "general";

const INQUIRY_TYPES: { id: InquiryTypeId; en: string; bn: string }[] = [
  { id: "buy", en: "Buy Property", bn: "প্রপার্টি কিনতে চাই" },
  { id: "jv", en: "Land Joint Venture (JV)", bn: "জমির যৌথ নির্মাণ" },
  { id: "commercial", en: "Commercial Space", bn: "বাণিজ্যিক স্পেস" },
  { id: "general", en: "General Inquiry", bn: "সাধারণ যোগাযোগ" },
];

const PHONE_DISPLAY_EN = "+880 1823-935454";
const PHONE_DISPLAY_BN = "+৮৮০ ১৮২৩-৯৩৫৪৫৪";
const PHONE_HREF = "tel:+8801823935454";
const WHATSAPP_HREF = "https://wa.me/8801823935454";
const FACEBOOK_HREF = "https://www.facebook.com/btsdevl";
const YOUTUBE_HREF = "https://www.youtube.com/@BTSDevelopersLTD";
const MAPS_DIRECTIONS_HREF =
  "https://www.google.com/maps/search/?api=1&query=Feni+Sadar+Feni+Bangladesh";
const MAPS_EMBED_SRC =
  "https://www.google.com/maps?q=Feni+Sadar,+Feni,+Bangladesh&output=embed";

function isInquiryTypeId(value: string | null): value is InquiryTypeId {
  return (
    value === "buy" ||
    value === "jv" ||
    value === "commercial" ||
    value === "general"
  );
}

export default function ContactPageView() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const pick = (en: string, bn: string) => (isBn ? bn : en);

  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const urlInquiryType: InquiryTypeId = isInquiryTypeId(typeParam)
    ? typeParam
    : "buy";

  const [selectedInquiryOverride, setSelectedInquiryOverride] =
    useState<InquiryTypeId | null>(null);
  const inquiryType = selectedInquiryOverride ?? urlInquiryType;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedInquiryLabel =
    INQUIRY_TYPES.find((item) => item.id === inquiryType)?.[
      isBn ? "bn" : "en"
    ] ?? "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedPhone) {
      setError(
        pick(
          "Please enter your full name and phone number.",
          "অনুগ্রহ করে আপনার নাম এবং ফোন নম্বর লিখুন।"
        )
      );
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(
        pick(
          "Please enter a valid email address.",
          "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।"
        )
      );
      return;
    }

    const lines = [
      `Hello BTS Developers Ltd.,`,
      `Inquiry Type: ${selectedInquiryLabel}`,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      trimmedEmail ? `Email: ${trimmedEmail}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);

    const waUrl = `${WHATSAPP_HREF}?text=${encodeURIComponent(lines.join("\n"))}`;
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedInquiryOverride(null);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  return (
    <div
      className="min-h-screen bg-white text-[#0F2442]"
      style={isBn ? { letterSpacing: 0 } : undefined}
    >
      {/* 1. White-Mode Architectural Split Header */}
      <section
        data-living-section="contact-hero"
        data-living-label-en="Overview"
        data-living-label-bn="যোগাযোগ"
        className="relative overflow-hidden border-b border-slate-200 bg-white pt-10 pb-12 md:pt-16 md:pb-16"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full bg-gradient-to-r from-[#C81E2B]/70 via-[#0F2442]/15 to-transparent"
        />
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
              {pick("Home", "হোম")}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-slate-600">
              {pick("Contact", "যোগাযোগ")}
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
                isBn ? "tracking-normal" : "font-mono tracking-[0.2em]"
              }`}
            >
              {pick(
                "BTS DEVELOPER'S LTD • CONTACT",
                "বিটিএস ডেভেলপারস লিমিটেড • যোগাযোগ"
              )}
            </span>
          </div>

          {/* 12-Column Split */}
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1
                className={`text-4xl font-bold leading-[1.08] text-[#0F2442] sm:text-5xl lg:text-6xl ${
                  isBn ? "tracking-normal" : "tracking-tight"
                }`}
              >
                {pick(
                  "Let's Build Something Enduring.",
                  "চলুন আপনার নিরাপদ ঠিকানা নিয়ে কথা বলি।"
                )}
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                {pick(
                  "Connect directly with our Feni advisory team for residential flats, land development, or planned housing projects.",
                  "আবাসিক ফ্ল্যাট, আধুনিক ভবন কিংবা জমি উন্নয়ন ও পরিকল্পিত আবাসন প্রকল্প—যেকোনো প্রয়োজনে আমাদের ফেনী অ্যাডভাইজরি টিমের সাথে সরাসরি যোগাযোগ করুন।"
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main 12-Column Split Contact Area */}
      <section
        data-living-section="contact-inquiry"
        data-living-label-en="Inquiry"
        data-living-label-bn="বার্তা"
        className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24"
      >
        <div className="living-rise grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Architectural Contact Ledger */}
          <div className="lg:col-span-5">
            <div className="border-t border-slate-200">
              {/* 1. Direct Phone */}
              <div className="border-b border-slate-200 py-6">
                <p
                  className={`text-xs font-semibold uppercase text-slate-500 ${
                    isBn ? "tracking-normal" : "tracking-[0.16em]"
                  }`}
                >
                  {pick("Direct Phone", "সরাসরি কল করুন")}
                </p>
                <a
                  href={PHONE_HREF}
                  className={`mt-2 inline-block text-2xl font-bold text-[#0F2442] transition-colors hover:text-[#C81E2B] sm:text-3xl ${
                    isBn ? "tracking-normal" : "tracking-tight"
                  }`}
                >
                  {pick(PHONE_DISPLAY_EN, PHONE_DISPLAY_BN)}
                </a>
                <p className="mt-1 text-sm text-slate-500">
                  <a
                    href="tel:+8801611303375"
                    className="transition-colors hover:text-[#C81E2B]"
                  >
                    {pick("+880 1611-303375", "+৮৮০ ১৬১১-৩০৩৩৭৫")}
                  </a>
                </p>
              </div>

              {/* 2. WhatsApp Advisory */}
              <div className="border-b border-slate-200 py-6">
                <p
                  className={`text-xs font-semibold uppercase text-slate-500 ${
                    isBn ? "tracking-normal" : "tracking-[0.16em]"
                  }`}
                >
                  {pick("WhatsApp Advisory", "হোয়াটসঅ্যাপ পরামর্শ")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pick(
                    "Instant project brochures, floor plans, and site-visit scheduling.",
                    "তাৎক্ষণিক প্রজেক্ট ব্রোশিউর, ফ্লোর প্ল্যান ও সাইট ভিজিটের সময়সূচির জন্য।"
                  )}
                </p>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-base font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B]"
                >
                  <span>
                    {pick("Chat on WhatsApp", "হোয়াটসঅ্যাপে চ্যাট করুন")}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* 3. Official Email */}
              <div className="border-b border-slate-200 py-6">
                <p
                  className={`text-xs font-semibold uppercase text-slate-500 ${
                    isBn ? "tracking-normal" : "tracking-[0.16em]"
                  }`}
                >
                  {pick("Official Email", "অফিশিয়াল ইমেইল")}
                </p>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="mt-2 inline-block text-lg font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B]"
                >
                  {siteConfig.supportEmail}
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm font-medium">
                  <a
                    href={FACEBOOK_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-[#1D4ED8]"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={YOUTUBE_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-[#C81E2B]"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* 4. Corporate Office */}
              <div className="border-b border-slate-200 py-6">
                <p
                  className={`text-xs font-semibold uppercase text-slate-500 ${
                    isBn ? "tracking-normal" : "tracking-[0.16em]"
                  }`}
                >
                  {pick("Corporate Office", "কর্পোরেট অফিস")}
                </p>
                <p className="mt-2 text-base font-medium leading-relaxed text-[#0F2442]">
                  {pick(
                    "Feni Sadar, Feni, Bangladesh",
                    "ফেনী সদর, ফেনী, বাংলাদেশ"
                  )}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  {pick(
                    "Sat – Thu, 10:00 AM – 7:00 PM",
                    "শনি – বৃহস্পতি, সকাল ১০টা – সন্ধ্যা ৭টা"
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal, User-Friendly Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10">
              {submitted ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0F2442]">
                    {pick(
                      "Thank You. Inquiry Received.",
                      "ধন্যবাদ। আপনার বার্তাটি পৌঁছেছে।"
                    )}
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    {pick(
                      "Our advisory team will review your request and contact you shortly.",
                      "আমাদের অ্যাডভাইজরি টিম আপনার তথ্য পর্যালোচনা করে শীঘ্রই যোগাযোগ করবে।"
                    )}
                  </p>
                  {selectedInquiryLabel && (
                    <span className="mt-4 inline-block rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold text-[#0F2442]">
                      {selectedInquiryLabel}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 rounded-lg border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-[#0F2442] transition-colors hover:border-[#0F2442]"
                  >
                    {pick("Send Another Message", "নতুন বার্তা পাঠান")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Step 1: Quick Inquiry Type Selector */}
                  <div>
                    <p
                      className={`mb-3 text-xs font-semibold uppercase text-slate-500 ${
                        isBn ? "tracking-normal" : "tracking-[0.14em]"
                      }`}
                    >
                      {pick("1. Select Inquiry Type", "১. যোগাযোগের বিষয় নির্বাচন করুন")}
                    </p>
                    <div
                      role="group"
                      aria-label={pick("Inquiry type", "যোগাযোগের বিষয়")}
                      className="flex flex-wrap gap-2.5"
                    >
                      {INQUIRY_TYPES.map((item) => {
                        const isActive = inquiryType === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedInquiryOverride(item.id)}
                            aria-pressed={isActive}
                            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                              isActive
                                ? "border-[#0F2442] bg-[#0F2442] text-white"
                                : "border-slate-200 bg-white text-slate-600 hover:border-[#0F2442] hover:text-[#0F2442]"
                            }`}
                          >
                            {isBn ? item.bn : item.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Clean Form Fields */}
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="mb-1.5 block text-sm font-medium text-[#0F2442]"
                        >
                          {pick("Full Name", "আপনার নাম")}{" "}
                          <span className="text-[#C81E2B]">*</span>
                        </label>
                        <input
                          id="contact-full-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={pick(
                            "e.g., Tariqul Islam",
                            "যেমন: তারিকুল ইসলাম"
                          )}
                          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#0F2442] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone-number"
                          className="mb-1.5 block text-sm font-medium text-[#0F2442]"
                        >
                          {pick("Phone Number", "ফোন নম্বর")}{" "}
                          <span className="text-[#C81E2B]">*</span>
                        </label>
                        <input
                          id="contact-phone-number"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={pick("+880 1XXX-XXXXXX", "+৮৮০ ১XXX-XXXXXX")}
                          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#0F2442] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-medium text-[#0F2442]"
                      >
                        {pick("Email (Optional)", "ইমেইল - ঐচ্ছিক")}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#0F2442] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-sm font-medium text-[#0F2442]"
                      >
                        {pick(
                          "Message / Preferred Location",
                          "আপনার বার্তা বা পছন্দের লোকেশন"
                        )}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={pick(
                          "Share your preferred area in Feni (e.g., Sadar Hospital Mor, Adalat Para, Mohipal), flat size, or land details...",
                          "ফেনীতে আপনার পছন্দের এলাকা (যেমন: সদর হসপিটাল মোড়, আদালত পাড়া, মহিপাল), ফ্ল্যাটের আয়তন বা জমির বিবরণ লিখুন..."
                        )}
                        className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3 text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#0F2442] focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#C81E2B]/30 bg-[#C81E2B]/5 px-4 py-2.5 text-sm font-medium text-[#C81E2B]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#C81E2B] px-8 py-3.5 font-medium text-white transition-colors hover:bg-[#A61722] sm:w-auto"
                  >
                    {pick("Send via WhatsApp →", "হোয়াটসঅ্যাপে পাঠান →")}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Framed Corporate Office Map Band */}
      <section
        data-living-section="contact-location"
        data-living-label-en="Location"
        data-living-label-bn="অবস্থান"
        className="relative mx-auto max-w-7xl px-5 pb-16 md:px-10 md:pb-24"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute top-0 right-5 left-5 h-[1.5px] bg-gradient-to-r from-transparent via-[#C81E2B]/65 to-transparent md:right-10 md:left-10"
        />
        <div className="living-heading-reveal mb-5 flex flex-col justify-between gap-3 pt-8 sm:flex-row sm:items-end">
          <h2
            className={`text-2xl font-bold text-[#0F2442] sm:text-3xl ${
              isBn ? "tracking-normal" : "tracking-tight"
            }`}
          >
            {pick("Visit Our Corporate Office", "আমাদের অফিসে আসুন")}
          </h2>
          <a
            href={MAPS_DIRECTIONS_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B]"
          >
            <span>
              {pick(
                "Get Directions on Google Maps",
                "গুগল ম্যাপে দিকনির্দেশনা দেখুন"
              )}
            </span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="h-[360px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 md:h-[440px]">
          <iframe
            title={pick(
              "BTS Developer's LTD Corporate Office Location",
              "বিটিএস ডেভেলপারস লিমিটেড কর্পোরেট অফিস লোকেশন"
            )}
            src={MAPS_EMBED_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </section>
    </div>
  );
}
