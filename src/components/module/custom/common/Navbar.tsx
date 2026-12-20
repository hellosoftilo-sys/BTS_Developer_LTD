"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/src/config/site.config";
import { ThemeToggle } from "@/src/components/shared/ThemeToggle";
import { useLanguage } from "@/src/context/LanguageContext";

/**
 * Public-facing navigation bar branded for BTS Developer's LTD.
 */
export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { lang, setLang, t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: t.nav.residences, href: "/properties", isRoute: true },
        { label: t.nav.inspirations, href: "/#inspirations", isRoute: false },
        { label: t.nav.about, href: "/about", isRoute: true },
        { label: t.nav.contact, href: "/contact", isRoute: true },
    ];

    return (
        <header
            className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-all duration-300 ${scrolled
                ? "border-slate-200/70 bg-white/85 shadow-sm"
                : "border-slate-200/80 bg-white/95"
                }`}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Brand Logo & Wordmark */}
                <Link
                    href="/"
                    className="group flex items-center gap-2.5 sm:gap-3 transition-opacity hover:opacity-95 focus:outline-none"
                >
                    {/* Logo Mark — Clean & Proportional */}
                    <div className="relative h-16 w-16  shrink-0 overflow-hidden ">
                        <Image
                            src={siteConfig.logoUrl}
                            alt={siteConfig.appName}
                            width={52}
                            height={52}
                            unoptimized
                            className="h-full w-full object-contain"
                        />
                    </div>

                    {/* Primary Brand Lockup */}
                    <div className="flex flex-col justify-center leading-none">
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
                            item.isRoute &&
                            (pathname === item.href ||
                                pathname.startsWith(`${item.href}/`));

                        return item.isRoute ? (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`relative rounded px-1 py-1 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/20 ${isActive
                                    ? "font-semibold text-[#0F2442]"
                                    : "font-medium text-[#0F2442]/80 hover:text-[#C81E2B]"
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
                        ) : (
                            <a
                                key={item.href}
                                href={item.href}
                                className="rounded px-1 py-1 text-sm font-medium text-[#0F2442]/80 transition-colors hover:text-[#C81E2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/20"
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>

                {/* Actions: Language Switcher Pill + Client Portal */}
                <div className="hidden items-center gap-3 lg:flex">
                    <ThemeToggle />

                    {/* High-contrast Language Switcher Pill */}
                    <div
                        role="group"
                        aria-label="Language switcher"
                        className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 shadow-xs"
                    >
                        <button
                            type="button"
                            onClick={() => setLang("en")}
                            aria-pressed={lang === "en"}
                            className={`rounded-full px-3 py-1 text-xs font-bold tracking-wide transition-all ${lang === "en"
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
                            className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${lang === "bn"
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
                        className="inline-flex max-md:hidden items-center rounded-full border border-slate-200 bg-slate-100 p-0.5"
                    >
                        <button
                            type="button"
                            onClick={() => setLang("en")}
                            aria-pressed={lang === "en"}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${lang === "en"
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
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${lang === "bn"
                                ? "bg-[#0F2442] text-white"
                                : "text-[#0F2442]/70"
                                }`}
                        >
                            বাংলা
                        </button>
                    </div>

                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                        className="rounded-lg p-2 text-[#0F2442] hover:bg-slate-100"
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {mobileOpen && (
                <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
                    <nav className="flex flex-col space-y-1.5">
                        {navLinks.map((item) => {
                            const isActive =
                                item.isRoute &&
                                (pathname === item.href ||
                                    pathname.startsWith(`${item.href}/`));

                            return item.isRoute ? (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/20 ${isActive
                                        ? "bg-slate-50 font-semibold text-[#0F2442]"
                                        : "font-medium text-[#0F2442] hover:bg-slate-100"
                                        }`}
                                >
                                    <span>{item.label}</span>
                                    {isActive && (
                                        <span
                                            aria-hidden="true"
                                            className="h-1.5 w-1.5 rounded-full bg-[#C81E2B]"
                                        />
                                    )}
                                </Link>
                            ) : (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-lg px-3 py-2 text-sm font-medium text-[#0F2442] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/20"
                                >
                                    {item.label}
                                </a>
                            );
                        })}

                    </nav>
                    <div
                        role="group"
                        aria-label="Language switcher"
                        className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5"
                    >
                        <button
                            type="button"
                            onClick={() => setLang("en")}
                            aria-pressed={lang === "en"}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${lang === "en"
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
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${lang === "bn"
                                ? "bg-[#0F2442] text-white"
                                : "text-[#0F2442]/70"
                                }`}
                        >
                            বাংলা
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}
