'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Compass, Home, ShieldCheck } from 'lucide-react';

interface OverviewProps {
  /** Optional callback to replay the 45s film and scroll back to the top. */
  onReplay?: () => void;
}

interface ResidenceSpec {
  label: string;
  size: string;
  description: string;
}

const SUITE_SPECS: ResidenceSpec[] = [
  {
    label: 'Living Salon',
    size: '1,140 sq ft',
    description:
      'Warm oak flooring, tailored lounge seating, and acoustic horizon glazing.',
  },
  {
    label: 'Culinary Island',
    size: '420 sq ft',
    description:
      'Calacatta white marble island with dual warm architectural pendant lights.',
  },
  {
    label: 'Master Suite',
    size: '590 sq ft',
    description:
      'Soft circadian bedside illumination, walnut millwork, and quiet skyline views.',
  },
  {
    label: 'Sky Balcony',
    size: '310 sq ft',
    description:
      'Cantilevered panoramic terrace overlooking the illuminated podium plaza.',
  },
];

const DEVELOPMENT_PILLARS = [
  {
    icon: Building2,
    title: 'High-Rise Commercial Towers',
    accent: 'text-[#1D4ED8]',
    iconBg: 'bg-blue-50',
    description:
      'Grade-A corporate headquarters and mixed-use towers engineered with reinforced shear cores and Low-E glass facades.',
  },
  {
    icon: Home,
    title: 'Modern Residential Estates',
    accent: 'text-[#B91C1C]',
    iconBg: 'bg-red-50',
    description:
      'Thoughtfully planned family residences and gated communities combining timeless pitched-roof warmth with urban convenience.',
  },
  {
    icon: Compass,
    title: 'Turnkey Architectural Design',
    accent: 'text-[#1D4ED8]',
    iconBg: 'bg-blue-50',
    description:
      'End-to-end structural engineering, interior spatial planning, and MEP integration delivered under one unified standard.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Client Governance',
    accent: 'text-[#B91C1C]',
    iconBg: 'bg-red-50',
    description:
      'Dedicated digital portal for milestone tracking, handover documentation, and direct advisory support.',
  },
];

export default function Overview({ onReplay }: OverviewProps) {
  const handleReplay = () => {
    if (onReplay) {
      onReplay();
      return;
    }
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      // Ignore scroll restrictions inside embedded iframes
    }
  };

  return (
    <section
      id="residences"
      className="relative z-25 w-full border-t border-slate-200 bg-white/95 px-6 py-24 backdrop-blur-md md:px-12"
    >
      <div className="mx-auto max-w-6xl space-y-24">
        {/* Signature Residence Section */}
        <div>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B91C1C]">
                BTS Developer&apos;s LTD &nbsp;&middot;&nbsp; Signature Suite 18A
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0B1648] md:text-5xl">
                Built from bedrock to living light.
              </h2>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B1648] shadow-xs transition-all hover:border-[#1D4ED8] hover:text-[#1D4ED8] md:self-auto"
            >
              <span>&uarr;</span>
              <span>Replay 45s Film</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUITE_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:border-[#1D4ED8]/50 hover:bg-white hover:shadow-md"
              >
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1D4ED8]">
                  {spec.label}
                </p>
                <p className="mb-1 text-2xl font-semibold text-[#0B1648]">
                  {spec.size}
                </p>
                <p className="text-xs leading-relaxed text-slate-600">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Capabilities & Developments Section */}
        <div id="developments" className="border-t border-slate-200 pt-20">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[#1D4ED8]">
              Our Craft &amp; Portfolio
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0B1648] md:text-4xl">
              Commercial Skylines &amp; Residential Sanctuaries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              From landmark high-rise towers to thoughtfully crafted family homes,
              BTS Developer&apos;s LTD delivers structural integrity, architectural
              clarity, and enduring value.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {DEVELOPMENT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
                >
                  <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${pillar.iconBg}`}>
                    <Icon className={`h-5 w-5 ${pillar.accent}`} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-[#0B1648]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Portal CTA Banner */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-gradient-to-r from-[#f8fafc] via-blue-50/60 to-[#f8fafc] p-8 shadow-sm md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B91C1C]">
              BTS Developer&apos;s LTD Portal
            </p>
            <h3 className="mt-1 text-2xl font-semibold text-[#0B1648]">
              Access project milestones, client records &amp; administration.
            </h3>
          </div>
          <Link
            href="/signin"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1e40af]"
          >
            <span>Enter Client Portal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
