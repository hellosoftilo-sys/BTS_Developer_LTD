"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Compass,
  PhoneCall,
} from "lucide-react";
import { siteConfig } from "@/src/config/site.config";
import { ThemeToggle } from "@/src/components/shared/ThemeToggle";
import { useLanguage } from "@/src/context/LanguageContext";

const INDEX_EN = ["01", "02", "03", "04"];
const INDEX_BN = ["০১", "০২", "০৩", "০৪"];

/**
 * Public-facing navigation bar branded for BTS Developer's LTD.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const isBn = lang === "bn";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    {
      label: t.nav.residences,
      subEn: "Residential & Commercial",
      subBn: "আবাসিক ও বাণিজ্যিক প্রকল্প",
      href: "/properties",
      icon: Building2,
    },
    {
      label: t.nav.about,
      subEn: "19+ Years Legacy in Feni",
      subBn: "ফেনীতে ১৯+ বছরের ঐতিহ্য",
      href: "/about",
      icon: Compass,
    },
    {
      label: t.nav.careers,
      subEn: "Join Our Engineering Team",
      subBn: "আমাদের টিমে যোগ দিন",
      href: "/careers",
      icon: Briefcase,
    },
    {
      label: t.nav.contact,
      subEn: "Schedule a Consultation",
      subBn: "পরামর্শের জন্য যোগাযোগ",
      href: "/contact",
      icon: PhoneCall,
    },
  ];

  return (
    <>
      {/* Soft Backdrop Blur Overlay when Mobile Menu is Open */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-30 bg-[#0B1648]/30 backdrop-blur-[3px] transition-opacity duration-300 ease-out lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <header
        className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-all duration-300 ${
          scrolled || mobileOpen
            ? "border-slate-200/80 bg-white/95 shadow-sm"
            : "border-slate-200/80 bg-white/95"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo & Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5 transition-opacity hover:opacity-95 focus:outline-none sm:gap-3"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden">
              <Image
                src={siteConfig.logoUrl}
                alt={siteConfig.appName}
                width={52}
                height={52}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>

            <div className="brand-wordmark flex flex-col justify-center leading-none">
              <span className="text-[15px] font-extrabold tracking-tight sm:text-[17px]">
                <span className="text-[#C81E2B]">{t.brand.bts} </span>
                <span className="text-[#0F2442]">{t.brand.ltd}</span>
              </span>

              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-[8px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:text-[9px] sm:tracking-[0.16em]">
                  A Concern Of
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F2442] sm:text-[11px]">
                  BTS GROUP
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {navLinks.map((item) => {
              const isActive =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded px-1 py-1 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/20 ${
                    isActive
                      ? "font-semibold text-[#0F2442]"
                      : "arch-link font-medium text-[#0F2442]/80 hover:text-[#0F2442]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-1 -bottom-0.5 left-1 h-0.5 rounded-full bg-[#C81E2B]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />

            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 shadow-xs"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`rounded-full px-3 py-1 text-xs font-bold tracking-wide transition-all ${
                  lang === "en"
                    ? "bg-[#0F2442] text-white shadow-xs"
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
                    ? "bg-[#0F2442] text-white shadow-xs"
                    : "text-[#0F2442]/70 hover:text-[#0F2442]"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 max-md:hidden"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                  lang === "en"
                    ? "bg-[#0F2442] text-white"
                    : "text-[#0F2442]/70"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                aria-pressed={lang === "bn"}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                  lang === "bn"
                    ? "bg-[#0F2442] text-white"
                    : "text-[#0F2442]/70"
                }`}
              >
                বাংলা
              </button>
            </div>

            <ThemeToggle />

            {/* Animated Hamburger → X Morph Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/25 ${
                mobileOpen
                  ? "border-[#0F2442]/20 bg-[#0F2442] text-white shadow-sm"
                  : "border-slate-200/80 bg-white text-[#0F2442] hover:bg-slate-50"
              }`}
            >
              <span className="relative flex h-4 w-4 flex-col items-center justify-center">
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen ? "rotate-45" : "-translate-y-[5px]"
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] rounded-full bg-current transition-all duration-200 ease-out ${
                    mobileOpen ? "w-0 opacity-0" : "w-3 translate-x-0.5 opacity-100"
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileOpen ? "-rotate-45" : "translate-y-[5px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Unique Architectural Mobile Dropdown with Smooth Grid-Row Expand + Staggered Reveal */}
        <div
          aria-hidden={!mobileOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
            mobileOpen
              ? "pointer-events-auto grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            {/* Crimson-to-Navy Accent Hairline */}
            <div className="h-[2px] w-full bg-gradient-to-r from-[#C81E2B] via-[#0F2442] to-transparent" />

            <div className="bg-white/98 px-4 pt-4 pb-5 shadow-[0_20px_40px_-15px_rgba(11,22,72,0.16)]">
              <nav aria-label="Mobile navigation" className="space-y-2">
                {navLinks.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
                  const indexLabel = isBn ? INDEX_BN[idx] : INDEX_EN[idx];

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        transitionDelay: mobileOpen ? `${idx * 45}ms` : "0ms",
                      }}
                      className={`group relative flex items-center justify-between overflow-hidden rounded-xl border px-3.5 py-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        mobileOpen
                          ? "translate-y-0 opacity-100"
                          : "-translate-y-2 opacity-0"
                      } ${
                        isActive
                          ? "border-[#0F2442]/15 bg-[#0F2442]/[0.04] shadow-[0_1px_2px_rgba(15,36,66,0.04)]"
                          : "border-transparent bg-slate-50/70 hover:border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {/* Active Left Crimson Indicator Bar */}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#C81E2B]"
                        />
                      )}

                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isActive
                              ? "border-[#0F2442] bg-[#0F2442] text-white"
                              : "border-slate-200/80 bg-white text-[#0F2442] group-hover:border-[#0F2442]/30"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>

                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[10px] font-bold ${
                                isBn ? "" : "font-mono tracking-wider"
                              } ${
                                isActive ? "text-[#C81E2B]" : "text-slate-400"
                              }`}
                            >
                              {indexLabel}
                            </span>
                            <span
                              className={`text-[15px] leading-tight ${
                                isActive
                                  ? "font-bold text-[#0F2442]"
                                  : "font-semibold text-[#0F2442]"
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                          <span className="mt-0.5 text-[11.5px] text-slate-500">
                            {isBn ? item.subBn : item.subEn}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isActive
                            ? "text-[#C81E2B]"
                            : "text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F2442]"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Bottom Utility Bar: Heritage Tag + Sliding Language Switcher */}
              <div
                style={{
                  transitionDelay: mobileOpen ? "190ms" : "0ms",
                }}
                className={`mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 transition-all duration-300 ease-out ${
                  mobileOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#C81E2B]"
                  />
                  <span
                    className={`text-[11px] font-semibold uppercase text-slate-500 ${
                      isBn ? "" : "font-mono tracking-[0.14em]"
                    }`}
                  >
                    {isBn ? "ফেনী · ২০০৭ থেকে" : "FENI · SINCE 2007"}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Language switcher"
                  className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5"
                >
                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => setLang("en")}
                    aria-pressed={lang === "en"}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all duration-200 ${
                      lang === "en"
                        ? "bg-[#0F2442] text-white shadow-xs"
                        : "text-[#0F2442]/70 hover:text-[#0F2442]"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => setLang("bn")}
                    aria-pressed={lang === "bn"}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all duration-200 ${
                      lang === "bn"
                        ? "bg-[#C81E2B] text-white shadow-xs"
                        : "text-[#0F2442]/70 hover:text-[#0F2442]"
                    }`}
                  >
                    বাংলা
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
