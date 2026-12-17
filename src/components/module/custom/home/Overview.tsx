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
    accent: 'text-blue-400',
    description:
      'Grade-A corporate headquarters and mixed-use towers engineered with reinforced shear cores and Low-E glass facades.',
  },
  {
    icon: Home,
    title: 'Modern Residential Estates',
    accent: 'text-[#ef4444]',
    description:
      'Thoughtfully planned family residences and gated communities combining timeless pitched-roof warmth with urban convenience.',
  },
  {
    icon: Compass,
    title: 'Turnkey Architectural Design',
    accent: 'text-blue-400',
    description:
      'End-to-end structural engineering, interior spatial planning, and MEP integration delivered under one unified standard.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Client Governance',
    accent: 'text-[#ef4444]',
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
      className="relative z-25 w-full border-t border-white/10 px-6 py-24 md:px-12"
      style={{
        background:
          'linear-gradient(to bottom, rgba(6, 11, 29, 0.72) 0%, rgba(11, 22, 72, 0.96) 18%, #070d26 100%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div className="mx-auto max-w-6xl space-y-24">
        {/* Signature Residence Section */}
        <div>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#ef4444]">
                BTS Developer&apos;s LTD &nbsp;&middot;&nbsp; Signature Suite 18A
              </p>
              <h2 className="text-3xl font-light tracking-tight text-white md:text-5xl">
                Built from bedrock to living light.
              </h2>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 self-start rounded-full border border-white/20 bg-[#0b1648]/80 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-all hover:border-blue-400 hover:text-blue-200 md:self-auto"
            >
              <span>&uarr;</span>
              <span>Replay 45s Film</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUITE_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-white/12 bg-[#0b1648]/60 p-6 transition-colors hover:border-blue-400/55"
                style={{
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                }}
              >
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-blue-300">
                  {spec.label}
                </p>
                <p className="mb-1 text-2xl font-light text-white">
                  {spec.size}
                </p>
                <p className="text-xs font-light leading-relaxed text-slate-300/80">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Capabilities & Developments Section */}
        <div id="developments" className="border-t border-white/10 pt-20">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-blue-400">
              Our Craft &amp; Portfolio
            </p>
            <h2 className="text-3xl font-light tracking-tight text-white md:text-4xl">
              Commercial Skylines &amp; Residential Sanctuaries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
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
                  className="rounded-2xl border border-white/12 bg-white/[0.03] p-6 transition-colors hover:border-white/25"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Icon className={`h-5 w-5 ${pillar.accent}`} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-lg font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300/80">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Portal CTA Banner */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-blue-400/25 bg-gradient-to-r from-[#0b1648] via-[#13256e] to-[#0b1648] p-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ef4444]">
              BTS Developer&apos;s LTD Portal
            </p>
            <h3 className="mt-1 text-2xl font-light text-white">
              Access project milestones, client records &amp; administration.
            </h3>
          </div>
          <Link
            href="/signin"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#2563EB]"
          >
            <span>Enter Client Portal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
