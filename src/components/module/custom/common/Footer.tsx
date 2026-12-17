import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/src/config/site.config";

/**
 * Public-facing footer branded for BTS Developer's LTD in white/light mode.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative z-30 border-t border-slate-200 bg-slate-50 text-slate-600"
    >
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
              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight">
                  <span className="text-[#B91C1C]">BTS </span>
                  <span className="text-[#0B1648]">Developer&apos;s LTD</span>
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Building Tomorrow&apos;s Landmarks
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#0B1648]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#showcase"
                  className="text-slate-600 transition-colors hover:text-[#1D4ED8]"
                >
                  3D Architectural Showcase
                </a>
              </li>
              <li>
                <a
                  href="#residences"
                  className="text-slate-600 transition-colors hover:text-[#1D4ED8]"
                >
                  Signature Residences
                </a>
              </li>
              <li>
                <a
                  href="#developments"
                  className="text-slate-600 transition-colors hover:text-[#1D4ED8]"
                >
                  Core Capabilities
                </a>
              </li>
              <li>
                <Link
                  href="/signin"
                  className="text-slate-600 transition-colors hover:text-[#1D4ED8]"
                >
                  Client &amp; Partner Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Portfolio Focus */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#0B1648]">
              Developments
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>High-Rise Commercial Towers</span>
              </li>
              <li className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
                <span>Modern Residential Estates</span>
              </li>
              <li className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>Turnkey Engineering &amp; Design</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#0B1648]">
              Contact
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
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <span>Corporate Headquarters, Dhaka</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <span>Client Advisory Desk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.appName}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-wider text-slate-500">
            Residential &bull; Commercial &bull; Infrastructure
          </p>
        </div>
      </div>
    </footer>
  );
}
