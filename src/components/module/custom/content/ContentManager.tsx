"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import type {
  IAboutContent,
  IHeroBanner,
  IHeroBannerProjectOption,
} from "../../../../types/content.types";
import { AboutProfileForm } from "./AboutProfileForm";
import { HeroBannerForm } from "./HeroBannerForm";

export interface ContentManagerProps {
  initialAbout: IAboutContent | null;
  initialBanner?: IHeroBanner | null;
  projectOptions?: IHeroBannerProjectOption[];
  initialError?: string | null;
}

export function ContentManager({
  initialAbout,
  initialBanner = null,
  projectOptions = [],
  initialError = null,
}: ContentManagerProps) {
  const [about, setAbout] = useState<IAboutContent | null>(initialAbout);
  const [banner, setBanner] = useState<IHeroBanner | null>(initialBanner);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(initialError ? { type: "error", text: initialError } : null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
          Site Content &amp; Hero Banner
        </h1>
        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">
          Publish promotional offer banners on the homepage hero and manage bilingual company statistics.
        </p>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role={feedback.type === "error" ? "alert" : "status"}
          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.type === "error"
              ? "border-[#C81E2B]/30 bg-red-50 text-[#C81E2B]"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
            className="rounded p-1 hover:bg-black/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <HeroBannerForm
        initialBanner={banner}
        projectOptions={projectOptions}
        onSaved={(updated, msg) => {
          setBanner(updated);
          setFeedback({ type: "success", text: msg });
        }}
        onError={(msg) => setFeedback({ type: "error", text: msg })}
      />

      <AboutProfileForm
        initialAbout={about}
        onSaved={(updated, msg) => {
          setAbout(updated);
          setFeedback({ type: "success", text: msg });
        }}
        onError={(msg) => setFeedback({ type: "error", text: msg })}
      />
    </div>
  );
}
