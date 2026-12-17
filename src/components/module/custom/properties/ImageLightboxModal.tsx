"use client";

import React, { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import FallbackImage from "@/src/components/module/custom/common/FallbackImage";

export interface LightboxImageItem {
  url: string;
  caption: string;
}

interface ImageLightboxModalProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export default function ImageLightboxModal({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxModalProps) {
  const isOpen = activeIndex !== null && images.length > 0;
  const total = images.length;

  const handlePrev = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, total, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, total, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || activeIndex === null) return null;

  const current = images[activeIndex] ?? images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || "Image preview"}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A1628]/95 p-4 text-white backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tabular-nums text-white">
            {activeIndex + 1} / {total}
          </span>
          {current.caption && (
            <p className="hidden text-sm font-medium text-slate-200 sm:block">
              {current.caption}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#C81E2B] hover:bg-[#C81E2B]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative mx-auto my-4 flex h-[70vh] w-full max-w-6xl items-center justify-center sm:h-[76vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0F2442]/40">
          <FallbackImage
            src={current.url}
            alt={current.caption}
            fill
            sizes="(max-width: 1280px) 100vw, 1152px"
            quality={95}
            className="object-contain"
            priority
          />
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0F2442]/80 text-white shadow-lg backdrop-blur-sm transition-all hover:border-[#C81E2B] hover:bg-[#C81E2B] sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0F2442]/80 text-white shadow-lg backdrop-blur-sm transition-all hover:border-[#C81E2B] hover:bg-[#C81E2B] sm:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Caption (Mobile-friendly) */}
      <div
        className="mx-auto w-full max-w-4xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {current.caption && (
          <p className="text-sm font-medium text-slate-200 sm:hidden">
            {current.caption}
          </p>
        )}
      </div>
    </div>
  );
}
