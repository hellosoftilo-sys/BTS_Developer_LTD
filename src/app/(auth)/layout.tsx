import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Building2, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "../../components/shared/ThemeToggle";
import { siteConfig } from "../../config/site.config";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const brandHref = siteConfig.features.enablePublicLanding ? "/" : "/signin";

  return (
    <div className="min-h-dvh bg-white text-slate-900 sm:bg-slate-50 dark:bg-slate-950 dark:text-slate-100 lg:grid lg:h-screen lg:grid-cols-12 lg:overflow-hidden">
      {/* Desktop Left Architectural Brand Panel (Hidden on Mobile/Tablet) */}
      <aside className="relative hidden h-full flex-col justify-between overflow-hidden bg-[#0F2442] p-10 text-white lg:col-span-6 lg:flex xl:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,30,43,0.22),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(29,78,216,0.2),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Top Brand + Back Link */}
        <div className="relative flex items-center justify-between">
          <Link href={brandHref} className="flex items-center gap-3">
            {siteConfig.logoUrl ? (
              <Image
                src={siteConfig.logoUrl}
                alt={siteConfig.appName}
                width={42}
                height={42}
                unoptimized
                className="h-10 w-10 rounded-xl bg-white p-1 object-contain"
              />
            ) : (
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                {siteConfig.appName.slice(0, 2).toUpperCase()}
              </span>
            )}
            <div>
              <p className="text-lg font-bold tracking-tight text-white">
                {siteConfig.appName}
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-300">
                A Concern of BTS Group
              </p>
            </div>
          </Link>

          {siteConfig.features.enablePublicLanding && (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Public Site</span>
            </Link>
          )}
        </div>

        {/* Center Architectural Editorial Copy */}
        <div className="relative my-auto max-w-lg py-6">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-red-300">
              CLIENT &amp; MANAGEMENT PORTAL
            </span>
          </div>
          <h2 className="text-4xl font-bold leading-[1.15] tracking-tight text-white xl:text-5xl">
            Engineering Lasting Landmarks Across Feni.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Access your residential portfolio, manage project milestones, and
            track client inquiries from one unified workspace.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-8">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-red-300">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Since 2007</p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Trusted residential &amp; commercial developments
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-emerald-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">BNBC Standard</p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Verified structural &amp; seismic compliance
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="relative flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-400">
          <span>© 2026 {siteConfig.appName}</span>
          <span>Feni Sadar, Bangladesh</span>
        </div>
      </aside>

      {/* Form Column: Full-bleed non-card on Mobile, Centered Card on Tablet/Desktop */}
      <div className="relative flex min-h-dvh flex-col justify-between sm:items-center sm:justify-center sm:px-6 sm:py-8 lg:col-span-6 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:px-10">
        {/* Mobile Top Bar (Full-bleed, no card) */}
        <header className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800/80 sm:hidden">
          <Link
            href={brandHref}
            className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 dark:text-white"
          >
            {siteConfig.logoUrl ? (
              <Image
                src={siteConfig.logoUrl}
                alt={siteConfig.appName}
                width={32}
                height={32}
                unoptimized
                className="h-8 w-8 rounded-lg object-contain"
              />
            ) : (
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                {siteConfig.appName.slice(0, 2).toUpperCase()}
              </span>
            )}
            <span>{siteConfig.appName}</span>
          </Link>
          <ThemeToggle />
        </header>

        {/* Tablet/Desktop Theme Toggle */}
        <div className="hidden sm:block sm:absolute sm:right-6 sm:top-6">
          <ThemeToggle />
        </div>

        <div className="flex flex-1 flex-col justify-center px-6 py-8 sm:w-full sm:max-w-md sm:flex-none sm:px-0 sm:py-0 sm:space-y-6">
          {/* Tablet Brand Header (Hidden on Mobile where top bar shows it, and on Desktop where left panel shows it) */}
          <div className="hidden flex-col items-center text-center sm:flex lg:hidden">
            <Link
              href={brandHref}
              className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {siteConfig.logoUrl ? (
                <Image
                  src={siteConfig.logoUrl}
                  alt={siteConfig.appName}
                  width={36}
                  height={36}
                  unoptimized
                  className="h-9 w-9 rounded-lg object-contain"
                />
              ) : (
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white shadow-xs"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  {siteConfig.appName.slice(0, 2).toUpperCase()}
                </span>
              )}
              <span>{siteConfig.appName}</span>
            </Link>
          </div>

          {/* Card wrapper ONLY on sm+ (Desktop/Tablet); flat full-bleed on Mobile */}
          <div className="sm:rounded-2xl sm:border sm:border-slate-200 sm:bg-white sm:p-8 sm:shadow-sm dark:sm:border-slate-800 dark:sm:bg-slate-900">
            {children}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400 sm:mt-0">
            Need help?{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-medium text-[var(--color-primary)] hover:underline"
            >
              {siteConfig.supportEmail}
            </a>
          </p>
        </div>

        {/* Mobile Bottom Spacer/Link */}
        {siteConfig.features.enablePublicLanding && (
          <div className="border-t border-slate-100 px-6 py-4 text-center dark:border-slate-800/80 sm:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {siteConfig.appName}</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
