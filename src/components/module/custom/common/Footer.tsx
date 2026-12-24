"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/src/config/site.config";
import { useLanguage } from "@/src/context/LanguageContext";

/**
 * Public-facing bilingual footer branded for BTS Developer's LTD.
 */
export default function Footer() {
  const { lang, setLang, t } = useLanguage();
  const currentYear = 2026;

  return (
    <footer className="relative z-30 border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={siteConfig.logoUrl}
                alt={siteConfig.appName}
                width={44}
                height={44}
                unoptimized
                className="h-11 w-11 rounded-lg bg-white object-contain p-0.5 shadow-xs ring-1 ring-slate-200"
              />
              <div className="brand-wordmark flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight">
                  <span className="text-[#C81E2B]">{t.brand.bts} </span>
                  <span className="text-[#0F2442]">{t.brand.ltd}</span>
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {t.brand.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600">
              {t.footer.group}
            </p>

            {/* Footer Language Toggle */}
            <div
              role="group"
              aria-label="Footer language switcher"
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
                  lang === "en"
                    ? "bg-[#0F2442] text-white"
                    : "text-[#0F2442]/70 hover:text-[#0F2442]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                aria-pressed={lang === "bn"}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
                  lang === "bn"
                    ? "bg-[#0F2442] text-white"
                    : "text-[#0F2442]/70 hover:text-[#0F2442]"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#0F2442]">
              {t.footer.exploreTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/properties"
                  className="text-slate-600 transition-colors hover:text-[#C81E2B]"
                >
                  {t.nav.residences}
                </Link>
              </li>
              <li>
                <a
                  href="/#inspirations"
                  className="text-slate-600 transition-colors hover:text-[#C81E2B]"
                >
                  {t.nav.inspirations}
                </a>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-600 transition-colors hover:text-[#C81E2B]"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-slate-600 transition-colors hover:text-[#C81E2B]"
                >
                  {t.nav.careers}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-600 transition-colors hover:text-[#C81E2B]"
                >
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  href="/signin"
                  className="text-slate-600 transition-colors hover:text-[#C81E2B]"
                >
                  {t.nav.portal}
                </Link>
              </li>
            </ul>
          </div>

          {/* Portfolio Focus */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#0F2442]">
              {t.footer.developmentsTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {t.footer.devItems.map((item, idx) => (
                <li key={item} className="flex items-center gap-2">
                  <Building2
                    className={`h-4 w-4 shrink-0 ${
                      idx % 2 === 0 ? "text-[#1D4ED8]" : "text-[#C81E2B]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#0F2442]">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="transition-colors hover:text-[#1D4ED8]"
                >
                  {siteConfig.supportEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E2B]" aria-hidden="true" />
                <span>{t.contact.officeAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href="tel:+8801823935454"
                    className="transition-colors hover:text-[#1D4ED8]"
                  >
                    {t.contact.phones[0]}
                  </a>
                  {t.contact.phones[1] && (
                    <a
                      href="tel:+8801611303375"
                      className="transition-colors hover:text-[#1D4ED8]"
                    >
                      {t.contact.phones[1]}
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-3 pt-1 text-xs font-semibold">
                <a
                  href="https://www.facebook.com/btsdevl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F2442] transition-colors hover:text-[#1D4ED8]"
                >
                  Facebook
                </a>
                <span className="text-slate-300">•</span>
                <a
                  href="https://www.youtube.com/@BTSDevelopersLTD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F2442] transition-colors hover:text-[#C81E2B]"
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-8 text-center text-xs text-slate-500 sm:flex-row sm:items-center sm:text-left">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <p>
              &copy; {currentYear} {t.footer.group}. {t.footer.rights}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {t.footer.bottomTag}
            </p>
          </div>
          <p className="sm:ml-auto sm:text-right">
            Developed by{" "}
            <a
              href="https://softilo.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0F2442] transition-colors hover:text-[#C81E2B]"
            >
              softilo.io
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
