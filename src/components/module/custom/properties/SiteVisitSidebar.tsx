"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import type { Language } from "@/src/data/translations";

interface SiteVisitSidebarProps {
  propertyTitle: string;
  lang: Language;
  phoneNumber: string;
}

export default function SiteVisitSidebar({
  propertyTitle,
  lang,
  phoneNumber,
}: SiteVisitSidebarProps) {
  const isBn = lang === "bn";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const asciiPhone = phoneNumber.replace(/[০-৯]/g, (d) =>
    String("০১২৩৪৫৬৭৮৯".indexOf(d))
  );
  const sanitizedDigits = asciiPhone.replace(/[^\d+]/g, "");
  const whatsappDigits = sanitizedDigits.replace(/^\+/, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError(
        isBn
          ? "অনুগ্রহ করে আপনার নাম ও মোবাইল নম্বর দিন।"
          : "Please enter your name and phone number."
      );
      return;
    }

    const lines = [
      `Hello BTS Developer's Ltd., I would like to book a site visit for ${propertyTitle}.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      visitDate ? `Preferred Date: ${visitDate}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);

    if (typeof window !== "undefined" && whatsappDigits) {
      window.open(
        `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(lines.join("\n"))}`,
        "_blank",
        "noopener,noreferrer"
      );
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setVisitDate("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  return (
    <aside className="lg:sticky lg:top-24 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
      {/* Clean Editorial Heading */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2B]" />
          <span
            className={`text-[11px] font-semibold uppercase text-slate-500 ${
              isBn ? "" : "font-mono tracking-[0.18em]"
            }`}
          >
            {isBn ? "প্রাইভেট কনসালটেশন" : "Private Consultation"}
          </span>
        </div>
        <h3
          className={`mt-2 text-xl font-bold text-[#0F2442] ${
            isBn ? "" : "tracking-tight"
          }`}
        >
          {isBn ? "সাইট ভিজিট বুক করুন" : "Schedule a Private Visit"}
        </h3>
        <p className="mt-1 truncate text-xs text-slate-500">{propertyTitle}</p>
      </div>

      {/* Form Body */}
      <div className="mt-6">
        {submitted ? (
          <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">
            <CheckCircle2
              className="mx-auto h-9 w-9 text-emerald-600"
              aria-hidden="true"
            />
            <h4 className="mt-3 text-base font-bold text-[#0F2442]">
              {isBn
                ? "আপনার অনুরোধ গ্রহণ করা হয়েছে!"
                : "Site Visit Request Received"}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {isBn
                ? `আমাদের সিনিয়র কনসালটেন্ট শীঘ্রই ${phone} নম্বরে যোগাযোগ করবেন।`
                : `Our senior property advisor will contact you shortly at ${phone}.`}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F2442] transition-colors hover:border-[#0F2442]"
            >
              {isBn ? "আরেকটি অনুরোধ পাঠান" : "Send Another Inquiry"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-[#C81E2B]/30 bg-white px-3.5 py-2.5 text-xs font-medium text-[#C81E2B]"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="visit-name"
                className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
              >
                {isBn ? "আপনার নাম *" : "Full Name *"}
              </label>
              <input
                id="visit-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isBn ? "যেমন: তানভীর আহমেদ" : "e.g. Tanvir Ahmed"}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#0F2442] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="visit-phone"
                className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
              >
                {isBn ? "মোবাইল নম্বর *" : "Phone Number *"}
              </label>
              <input
                id="visit-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={isBn ? "+৮৮০ ১৭১১-০০০০০০" : "+880 1711-000000"}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#0F2442] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="visit-date"
                className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
              >
                {isBn ? "পছন্দের তারিখ" : "Preferred Date"}
              </label>
              <input
                id="visit-date"
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] transition-colors focus:border-[#0F2442] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="visit-message"
                className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
              >
                {isBn ? "বার্তা (ঐচ্ছিক)" : "Message (Optional)"}
              </label>
              <textarea
                id="visit-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isBn
                    ? "আপনার পছন্দের ফ্লোর বা ইউনিট সম্পর্কে লিখুন..."
                    : "Share preferred unit size, floor, or questions..."
                }
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#0F2442] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A61722] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]/40"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                {isBn ? "সাইট ভিজিট বুক করুন" : "Book a Site Visit"}
              </span>
            </button>
          </form>
        )}

        {/* Secondary Quick Action Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
          <a
            href={`tel:${sanitizedDigits}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F2442] transition-colors hover:border-[#0F2442] hover:bg-[#0F2442] hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isBn ? "কল করুন" : "Call Now"}</span>
          </a>

          <a
            href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
              `Hello BTS Developer's LTD, I am interested in ${propertyTitle}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F2442] transition-colors hover:border-[#0F2442] hover:bg-[#0F2442] hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isBn ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
