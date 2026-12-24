"use client";

import React, { useRef, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";

export default function GlobalInspirationSection() {
  const { lang, t } = useLanguage();
  const isBn = lang === "bn";
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const items = t.inspirations.items;
  const totalLabel = String(items.length).padStart(2, "0");

  const handleMobileScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Infinity;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== mobileActiveIndex) {
      setMobileActiveIndex(closestIndex);
    }
  };

  const scrollToCard = (index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;
    setMobileActiveIndex(index);
    card.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section
      id="inspirations"
      data-living-section="inspirations"
      data-living-label-en="Global"
      data-living-label-bn="অনুপ্রেরণা"
      className="relative z-25 w-full scroll-mt-16 overflow-hidden bg-white px-5 py-16 text-[#0F2442] sm:px-8 md:py-24 lg:px-12"
    >
      {/* Living top architectural connector hairline */}
      <span
        aria-hidden="true"
        className="living-rule-x pointer-events-none absolute top-0 left-0 h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#0F2442]/18 to-[#C81E2B]/55"
      />

      <div className="living-rise relative z-10 mx-auto max-w-7xl">
        {/* Minimal Luxury Section Header */}
        <Reveal>
          <div className="mb-8 max-w-3xl lg:mb-10">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C81E2B]" />
              <span
                className={`font-mono text-[11px] font-semibold uppercase text-[#0F2442]/70 ${
                  isBn ? "tracking-normal" : "tracking-[0.26em]"
                }`}
              >
                {t.inspirations.eyebrow}
              </span>
            </div>
            <h2
              className={`text-3xl font-semibold text-[#0F2442] sm:text-4xl lg:text-5xl ${
                isBn ? "tracking-normal" : "tracking-tight"
              }`}
            >
              {t.inspirations.heading}
            </h2>
          </div>
        </Reveal>

        {/* Desktop Experience: Interactive Expanding Accordion Gallery */}
        <Reveal>
          <div className="hidden h-[430px] w-full gap-3 lg:flex xl:h-[480px]">
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              const indexNumber = String(index + 1).padStart(2, "0");

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  aria-label={`${item.name} — ${item.city}`}
                  className={`group relative h-full overflow-hidden rounded-2xl bg-[#0F2442] text-left transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/40 ${
                    isActive
                      ? "flex-[4] border border-slate-200 shadow-sm"
                      : "flex-[1] cursor-pointer border border-slate-200 brightness-75 hover:brightness-95"
                  }`}
                >
                  <FallbackImage
                    src={item.image}
                    fallbackSrc="/finale-cityscape.jpg"
                    alt={`${item.name} — ${item.city}`}
                    fill
                    sizes={isActive ? "(min-width: 1280px) 60vw, 55vw" : "18vw"}
                    quality={95}
                    className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "scale-100" : "scale-105 group-hover:scale-100"
                    }`}
                  />

                  {/* Bottom Dark Gradient Overlay */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-[#081426]/90 via-[#081426]/20 to-transparent"
                        : "bg-gradient-to-t from-[#081426]/85 via-[#081426]/30 to-[#081426]/40"
                    }`}
                  />

                  {/* Subtle Crimson Top Accent Line on Active Panel */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 right-0 left-0 h-[2px] bg-[#C81E2B] transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Top Index Number */}
                  <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
                    <span
                      className={`font-mono text-xs font-medium tracking-[0.2em] transition-colors duration-300 ${
                        isActive ? "text-white/90" : "text-white/60"
                      }`}
                    >
                      {indexNumber}
                    </span>
                    {isActive && (
                      <span className="h-px w-6 bg-[#C81E2B]" aria-hidden="true" />
                    )}
                  </div>

                  {/* Active Panel Bottom-Left Content */}
                  <div
                    className={`absolute right-8 bottom-8 left-8 z-10 transition-all duration-500 ${
                      isActive
                        ? "translate-y-0 opacity-100 delay-150"
                        : "pointer-events-none translate-y-3 opacity-0"
                    }`}
                  >
                    <div className="mb-2.5 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2B]" />
                      <span
                        className={`font-mono text-[11px] font-medium uppercase text-slate-200 ${
                          isBn ? "tracking-normal" : "tracking-[0.22em]"
                        }`}
                      >
                        {item.city}
                      </span>
                    </div>
                    <h3
                      className={`text-3xl font-semibold text-white ${
                        isBn ? "tracking-normal" : "tracking-tight"
                      }`}
                    >
                      {item.name}
                    </h3>
                  </div>

                  {/* Inactive Panel Minimal Vertical Editorial Title */}
                  <div
                    aria-hidden={isActive}
                    className={`absolute right-0 bottom-7 left-0 z-10 flex justify-center transition-all duration-300 ${
                      isActive
                        ? "pointer-events-none translate-y-2 opacity-0"
                        : "translate-y-0 opacity-100"
                    }`}
                  >
                    <span className="max-h-[220px] truncate text-sm font-medium tracking-wide text-white/85 [writing-mode:vertical-rl] rotate-180">
                      {item.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Mobile & Tablet Experience: Cinematic Snap-Scroll Story Cards */}
        <div className="flex flex-col lg:hidden">
          <div
            ref={scrollContainerRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8"
          >
            {items.map((item, index) => {
              const indexNumber = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className="relative h-[360px] min-w-[82vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-slate-200 bg-[#0F2442] sm:h-[400px] sm:min-w-[60vw]"
                >
                  <FallbackImage
                    src={item.image}
                    fallbackSrc="/finale-cityscape.jpg"
                    alt={`${item.name} — ${item.city}`}
                    fill
                    sizes="(max-width: 640px) 82vw, 60vw"
                    quality={95}
                    className="object-cover"
                  />

                  {/* Clean Bottom Gradient Overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081426]/90 via-[#081426]/25 to-transparent"
                  />

                  {/* Bottom-Left Index, City Label & Crisp Title */}
                  <div className="absolute right-6 bottom-6 left-6 z-10">
                    <div className="mb-3 font-mono text-[11px] font-medium tracking-[0.22em] text-white/75">
                      {indexNumber} / {totalLabel}
                    </div>
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2B]" />
                      <span
                        className={`font-mono text-[11px] font-medium uppercase text-slate-200 ${
                          isBn ? "tracking-normal" : "tracking-[0.2em]"
                        }`}
                      >
                        {item.city}
                      </span>
                    </div>
                    <h3
                      className={`text-2xl font-semibold text-white ${
                        isBn ? "tracking-normal" : "tracking-tight"
                      }`}
                    >
                      {item.name}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Minimal Progress Indicator Dots */}
          <div
            className="mt-4 flex items-center justify-center gap-2"
            role="tablist"
            aria-label={t.inspirations.heading}
          >
            {items.map((item, index) => {
              const isActive = index === mobileActiveIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToCard(index)}
                  aria-label={`${item.name} (${index + 1}/${items.length})`}
                  aria-selected={isActive}
                  role="tab"
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-[#C81E2B]"
                      : "w-1.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
