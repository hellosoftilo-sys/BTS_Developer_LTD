"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Clock,
  ImagePlus,
  Loader2,
  Megaphone,
  RefreshCw,
  Save,
  Trash2,
} from "lucide-react";
import {
  updateHeroBannerAction,
  uploadContentMediaAction,
} from "../../../../services/custom/content.service";
import type {
  IHeroBanner,
  IHeroBannerProjectOption,
} from "../../../../types/content.types";

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const CUSTOM_LINK_VALUE = "__custom__";

function isoToDateTimeLocal(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function dateTimeLocalToIso(localVal: string): string | null {
  const trimmed = localVal.trim();
  if (!trimmed) return null;
  const d = new Date(trimmed);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

function normalizeProjectPath(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  // Strip localhost or origin if someone previously pasted a full /properties/... URL
  const match = trimmed.match(/\/properties\/[^?#\s]+/i);
  if (match && /^https?:\/\/localhost(?::\d+)?\//i.test(trimmed)) {
    return match[0];
  }
  return trimmed;
}

export interface HeroBannerFormProps {
  initialBanner: IHeroBanner | null;
  projectOptions?: IHeroBannerProjectOption[];
  onSaved: (updated: IHeroBanner, message: string) => void;
  onError: (message: string) => void;
}

export function HeroBannerForm({
  initialBanner,
  projectOptions = [],
  onSaved,
  onError,
}: HeroBannerFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const initialNormalizedLink = normalizeProjectPath(
    initialBanner?.linkUrl ?? ""
  );

  const projectLinkSet = useMemo(
    () =>
      new Set(
        projectOptions.map((p) => `/properties/${p.slug || p.id}`)
      ),
    [projectOptions]
  );

  const [image, setImage] = useState(initialBanner?.image ?? "");
  const [badgeEn, setBadgeEn] = useState(initialBanner?.badgeEn ?? "");
  const [badgeBn, setBadgeBn] = useState(initialBanner?.badgeBn ?? "");
  const [titleEn, setTitleEn] = useState(initialBanner?.titleEn ?? "");
  const [titleBn, setTitleBn] = useState(initialBanner?.titleBn ?? "");
  const [linkUrl, setLinkUrl] = useState(initialNormalizedLink);
  const [isCustomLink, setIsCustomLink] = useState(
    Boolean(
      initialNormalizedLink && !projectLinkSet.has(initialNormalizedLink)
    )
  );
  const [offerEndsAtLocal, setOfferEndsAtLocal] = useState(
    isoToDateTimeLocal(initialBanner?.offerEndsAt)
  );
  const [isActive, setIsActive] = useState(Boolean(initialBanner?.isActive));
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const selectedDropdownValue = isCustomLink
    ? CUSTOM_LINK_VALUE
    : projectLinkSet.has(linkUrl)
      ? linkUrl
      : "";

  const handleLinkSelectChange = (value: string) => {
    if (value === CUSTOM_LINK_VALUE) {
      setIsCustomLink(true);
      if (projectLinkSet.has(linkUrl)) {
        setLinkUrl("");
      }
      return;
    }
    setIsCustomLink(false);
    setLinkUrl(value);
  };

  const handleUploadFile = async (file: File) => {
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      onError(
        "Only JPEG, PNG, and WebP images are allowed for the hero banner."
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      onError("Banner image size must be 5MB or less.");
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await uploadContentMediaAction(formData);
      if (res.success && res.data?.url) {
        setImage(res.data.url);
        setIsActive(true);
      } else {
        onError(res.message || "Failed to upload banner image.");
      }
    } catch {
      onError("Failed to upload banner image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) {
      void handleUploadFile(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (isUploading) return;
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void handleUploadFile(file);
    }
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      const normalizedLink = normalizeProjectPath(linkUrl);
      const res = await updateHeroBannerAction({
        image: image.trim(),
        badgeEn: badgeEn.trim() || null,
        badgeBn: badgeBn.trim() || null,
        titleEn: titleEn.trim() || null,
        titleBn: titleBn.trim() || null,
        linkUrl: normalizedLink || null,
        offerEndsAt: dateTimeLocalToIso(offerEndsAtLocal),
        isActive: isActive && image.trim().length > 0,
      });

      if (res.success && res.data) {
        setImage(res.data.image);
        setIsActive(res.data.isActive);
        setLinkUrl(res.data.linkUrl ?? "");
        setOfferEndsAtLocal(isoToDateTimeLocal(res.data.offerEndsAt));
        onSaved(
          res.data,
          res.data.isActive
            ? "Hero offer banner published on the homepage."
            : "Hero banner updated (default showcase active)."
        );
      } else {
        onError(res.message || "Failed to save hero banner.");
      }
    } catch {
      onError("Failed to save hero banner. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveImage = () => {
    setImage("");
    setIsActive(false);
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1648]/5 text-[#C81E2B]">
            <Megaphone className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Hero Offer &amp; Update Banner
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
              Publish any promotional offer, event notice, or project update image on the right side of the homepage hero section.
            </p>
          </div>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={isActive}
            disabled={!image.trim()}
            onChange={(e) => setIsActive(e.target.checked)}
            className="h-4 w-4 accent-[#C81E2B]"
          />
          <span>
            {isActive && image.trim() ? "Published Live" : "Draft / Hidden"}
          </span>
        </label>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Banner Image Upload & Preview */}
        <div className="space-y-2.5 lg:col-span-6">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Banner Image (Recommended 16:10 or 4:3)
          </label>

          {image ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`group relative aspect-[16/10] w-full overflow-hidden rounded-xl border bg-slate-100 ${
                isDragging
                  ? "border-dashed border-[#0B1648] ring-2 ring-[#0B1648]/15"
                  : "border-slate-200"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={titleEn || "Hero offer banner preview"}
                className="h-full w-full object-cover"
              />

              {badgeEn && (
                <div className="absolute top-3 left-3 rounded-full bg-[#C81E2B] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
                  {badgeEn}
                </div>
              )}

              {offerEndsAtLocal && (
                <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#0B1648]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-sm backdrop-blur-sm">
                  <Clock className="h-3 w-3 text-[#F87171]" />
                  <span>Countdown Active</span>
                </div>
              )}

              <div className="absolute right-3 bottom-3 flex items-center gap-2">
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm transition hover:bg-white"
                >
                  {isUploading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="h-3.5 w-3.5" />
                  )}
                  Replace
                </button>
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={handleRemoveImage}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-600/95 px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => !isUploading && fileInputRef.current?.click()}
              className={`flex aspect-[16/10] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 text-center transition ${
                isDragging
                  ? "border-[#0B1648] bg-[#0B1648]/5"
                  : "border-slate-300 bg-slate-50 hover:border-[#0B1648]/50 hover:bg-slate-100/70"
              }`}
            >
              {isUploading ? (
                <Loader2 className="h-8 w-8 animate-spin text-[#0B1648]" />
              ) : (
                <ImagePlus className="h-8 w-8 text-slate-400" />
              )}
              <p className="mt-2.5 text-sm font-semibold text-slate-700">
                {isUploading
                  ? "Uploading banner image..."
                  : "Click or drag & drop banner image"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                PNG, JPG, or WebP up to 5MB
              </p>
            </div>
          )}
        </div>

        {/* Optional Banner Metadata */}
        <div className="space-y-3.5 lg:col-span-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Offer Badge (EN){" "}
                <span className="text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                value={badgeEn}
                onChange={(e) => setBadgeEn(e.target.value)}
                placeholder="e.g. SPECIAL OFFER"
                maxLength={80}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0B1648]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Offer Badge (BN){" "}
                <span className="text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                value={badgeBn}
                onChange={(e) => setBadgeBn(e.target.value)}
                placeholder="যেমন: বিশেষ অফার"
                maxLength={80}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0B1648]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Banner Caption (EN){" "}
                <span className="text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Eid Booking Campaign 2027"
                maxLength={160}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0B1648]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Banner Caption (BN){" "}
                <span className="text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                value={titleBn}
                onChange={(e) => setTitleBn(e.target.value)}
                placeholder="যেমন: ঈদ বুকিং ক্যাম্পেইন ২০২৭"
                maxLength={160}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0B1648]"
              />
            </div>
          </div>

          {/* Offer Countdown End Time */}
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="block text-xs font-medium text-slate-600">
                Offer Countdown End Time{" "}
                <span className="text-slate-400">(optional)</span>
              </label>
              {offerEndsAtLocal && (
                <button
                  type="button"
                  onClick={() => setOfferEndsAtLocal("")}
                  className="text-[11px] font-medium text-[#C81E2B] hover:underline"
                >
                  Clear timer
                </button>
              )}
            </div>
            <input
              type="datetime-local"
              value={offerEndsAtLocal}
              onChange={(e) => setOfferEndsAtLocal(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0B1648]"
            />
            <p className="mt-1 text-[11px] text-slate-400">
              Shows a live countdown timer on the homepage banner until this date &amp; time.
            </p>
          </div>

          {/* Click-through Project Dropdown */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-600">
              Click-through Destination{" "}
              <span className="text-slate-400">(optional)</span>
            </label>
            <select
              value={selectedDropdownValue}
              onChange={(e) => handleLinkSelectChange(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0B1648]"
            >
              <option value="">No Link (Non-clickable banner)</option>
              {projectOptions.length > 0 && (
                <optgroup label="Select Project (Opens Details Page)">
                  {projectOptions.map((project) => {
                    const href = `/properties/${project.slug || project.id}`;
                    return (
                      <option key={project.id} value={href}>
                        {project.titleEn}
                        {project.status ? ` (${project.status})` : ""}
                      </option>
                    );
                  })}
                </optgroup>
              )}
              <option value={CUSTOM_LINK_VALUE}>Custom URL...</option>
            </select>

            {isCustomLink && (
              <input
                type="text"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="/properties or https://..."
                maxLength={500}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0B1648]"
              />
            )}
          </div>

          <div className="flex items-center justify-end pt-2">
            <button
              type="submit"
              disabled={isSaving || isUploading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1648] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#C81E2B] disabled:opacity-60"
            >
              {isSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {isSaving ? "Saving..." : "Save Hero Banner"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
