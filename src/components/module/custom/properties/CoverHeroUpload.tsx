"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, RefreshCw, Trash2 } from "lucide-react";
import { uploadPropertyMediaAction } from "../../../../services/custom/property.service";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export interface CoverHeroUploadProps {
  value: string;
  onChange: (url: string) => void;
  propertyId: string;
  projectTitle?: string;
}

/**
 * Full-width visual-first cover photo hero with drag-and-drop upload
 * and floating action bar.
 */
export function CoverHeroUpload({
  value,
  onChange,
  propertyId,
  projectTitle,
}: CoverHeroUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const uploadFile = async (file: File) => {
    setUploadError(null);

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setUploadError("Only JPEG, PNG, and WebP images are allowed.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setUploadError("Cover image size must be 5MB or less.");
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("propertyId", propertyId);
      const res = await uploadPropertyMediaAction(formData);
      if (res.success && res.data?.url) {
        onChange(res.data.url);
      } else {
        setUploadError(res.message || "Failed to upload cover image.");
      }
    } catch {
      setUploadError("Failed to upload cover image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) {
      void uploadFile(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (isUploading) return;
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void uploadFile(file);
    }
  };

  return (
    <div id="cover-hero" className="space-y-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`group relative h-56 w-full overflow-hidden rounded-2xl border bg-slate-100 sm:h-72 ${
            isDragging
              ? "border-2 border-dashed border-[#0B1648] ring-4 ring-[#0B1648]/10"
              : "border-slate-200"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={projectTitle ? `${projectTitle} cover` : "Property cover photo"}
            className="h-full w-full object-cover"
          />

          <div className="absolute left-4 top-4 rounded-lg bg-[#0B1648]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
            Cover Photo
          </div>

          {isUploading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0B1648]/70 text-white">
              <Loader2 className="h-7 w-7 animate-spin" />
              <span className="text-xs font-semibold">Uploading cover photo...</span>
            </div>
          )}

          <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 p-1.5 shadow-sm backdrop-blur-sm">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1648] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B1648]/90 disabled:opacity-60"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Change Cover
            </button>
            <button
              type="button"
              disabled={isUploading}
              onClick={() => {
                setUploadError(null);
                onChange("");
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#C81E2B] transition-colors hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (!isUploading) fileInputRef.current?.click();
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !isUploading) {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex h-56 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 text-center transition-colors sm:h-72 ${
            isDragging
              ? "border-[#0B1648] bg-slate-100"
              : "border-slate-300 bg-white hover:border-[#0B1648] hover:bg-slate-50/70"
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2 text-[#0B1648]">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p className="text-sm font-semibold">Uploading Property Cover Photo...</p>
            </div>
          ) : (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#0B1648]">
                <ImagePlus className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-[#0B1648]">
                Click or drag to upload Property Cover Photo — Recommended 16:9
              </p>
              <p className="mt-1 text-xs text-slate-500">
                JPEG, PNG, or WebP up to 5MB <span className="text-[#C81E2B]">*</span>
              </p>
            </>
          )}
        </div>
      )}

      {uploadError && (
        <p role="alert" className="text-xs font-medium text-[#C81E2B]">
          {uploadError}
        </p>
      )}
    </div>
  );
}
