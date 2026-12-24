"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";
import ArchitecturalGridLines from "@/src/components/module/custom/common/ArchitecturalGridLines";

export default function ContactSection() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <section
      id="contact"
      data-living-section="contact"
      data-living-label-en="Contact"
      data-living-label-bn="যোগাযোগ"
      className="relative z-25 w-full overflow-hidden border-t border-slate-200 bg-[#F8FAFC] px-5 py-20 sm:px-8 lg:px-12"
      style={isBn ? { letterSpacing: 0 } : undefined}
    >
      {/* Living converging top hairline */}
      <span
        aria-hidden="true"
        className="living-rule-x-center pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#C81E2B] to-transparent"
      />
      <ArchitecturalGridLines />
      <div className="living-rise relative z-10 mx-auto max-w-4xl text-center">
        <Reveal>
          <div className="mb-3 inline-flex items-center justify-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
            <span
              className={`text-[11px] font-semibold uppercase text-[#0F2442] ${
                isBn ? "" : "font-mono tracking-[0.26em]"
              }`}
            >
              {isBn ? "যোগাযোগ করুন" : "GET IN TOUCH"}
            </span>
          </div>

          <h2
            className={`text-3xl font-semibold text-[#0F2442] sm:text-4xl lg:text-5xl ${
              isBn ? "" : "tracking-tight"
            }`}
          >
            {isBn
              ? "আপনার স্বপ্নের ঠিকানা নিয়ে কথা বলতে প্রস্তুত?"
              : "Ready to Discuss Your Dream Home?"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {isBn
              ? "ফেনীতে আমাদের প্রকল্পসমূহ, আধুনিক ফ্ল্যাট বুকিং অথবা জমি উন্নয়ন বিষয়ে সরাসরি পরামর্শের জন্য যোগাযোগ করুন।"
              : "Connect with BTS Developers Ltd. in Feni for flat bookings, project details, or planned housing inquiries."}
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#C81E2B] px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#A61722] sm:w-auto sm:text-base"
            >
              <span>{isBn ? "যোগাযোগ করতে প্রস্তুত" : "Ready to Contact"}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
