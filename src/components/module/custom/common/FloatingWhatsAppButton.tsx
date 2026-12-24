"use client";

import React from "react";
import { useLanguage } from "@/src/context/LanguageContext";

const WHATSAPP_NUMBER = "8801823935454";

/**
 * Floating bottom-right WhatsApp quick-action button for all public pages.
 * Gently nudges with an attention ring every 7 seconds without distracting
 * from page reading, and respects prefers-reduced-motion.
 */
export default function FloatingWhatsAppButton() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const greeting = isBn
    ? "আসসালামু আলাইকুম, আমি BTS Developer's Ltd.-এর প্রপার্টি সম্পর্কে জানতে চাই।"
    : "Hello, I would like to inquire about BTS Developer's Ltd. properties.";

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;
  const label = isBn ? "হোয়াটসঅ্যাপে কথা বলুন" : "Chat on WhatsApp";

  return (
    <div className="fixed right-4 bottom-[max(3.5rem,calc(env(safe-area-inset-bottom)+3rem))] z-40 flex items-center gap-2.5 sm:right-6 sm:bottom-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="whatsapp-attention group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] transition-transform duration-300 hover:scale-105 hover:bg-[#20BD5A] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:h-14 sm:w-14"
      >
        {/* Expanding 7-second focus pulse ring */}
        <span
          aria-hidden="true"
          className="whatsapp-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]"
        />

        {/* Hover Tooltip (Desktop) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[calc(100%+12px)] hidden whitespace-nowrap rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0F2442] opacity-0 shadow-md backdrop-blur-md transition-all duration-300 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex sm:items-center sm:gap-2"
        >
          <span className="h-2 w-2 rounded-full bg-[#25D366]" />
          {label}
        </span>

        {/* Official WhatsApp Glyph */}
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="relative z-10 h-6 w-6 fill-current sm:h-7 sm:w-7"
        >
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.76 12.76 0 0 0 6.33 1.67h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2Zm0 23.38h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.59 10.59 0 0 1-1.63-5.65c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.56 10.56 0 0 1 3.11 7.52c0 5.87-4.77 10.62-10.72 10.52Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </a>
    </div>
  );
}
