'use client';

import React from 'react';

/**
 * Props for the Overview component.
 */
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
      className="relative z-25 w-full border-t border-[#f3f0ea]/12 px-6 py-24 md:px-12"
      style={{
        background:
          'linear-gradient(to bottom, rgba(8, 9, 12, 0.65) 0%, rgba(11, 13, 17, 0.94) 16%, #0b0d11 100%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Row */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#d4b483]">
              Signature Residence &nbsp;&middot;&nbsp; Suite 18A
            </p>
            <h2 className="text-3xl font-light tracking-tight text-[#f3f0ea] md:text-5xl">
              Built from bedrock to living light.
            </h2>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#f3f0ea]/15 bg-[#0c0e13]/70 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f3f0ea] transition-all hover:border-[#d4b483]/55 hover:text-[#f3d6a2] md:self-auto"
          >
            <span>&uarr;</span>
            <span>Replay 45s Film</span>
          </button>
        </div>

        {/* 4 Residence Highlight Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SUITE_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="rounded-2xl border border-[#f3f0ea]/12 bg-[#0c0e13]/70 p-6 transition-colors hover:border-[#d4b483]/45"
              style={{
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
              }}
            >
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4b483]">
                {spec.label}
              </p>
              <p className="mb-1 text-2xl font-light text-[#f3f0ea]">
                {spec.size}
              </p>
              <p className="text-xs font-light leading-relaxed text-[#f3f0ea]/60">
                {spec.description}
              </p>
            </div>
          ))}
        </div>

        {/* Minimal Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#f3f0ea]/10 pt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f3f0ea]/35 sm:flex-row">
          <span>AURA 2050 &nbsp;&middot;&nbsp; 45s Mega Architectural Film</span>
          <span>Procedural PBR Textures &amp; Web Audio Soundscape</span>
        </footer>
      </div>
    </section>
  );
}