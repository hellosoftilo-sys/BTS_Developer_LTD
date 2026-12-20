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
          className={`group relative aspect-[16/9] w-full overflow-hidden rounded-xl border bg-slate-100 ${
            isDragging
              ? "border-dashed border-[#0B1648] ring-2 ring-[#0B1648]/15"
              : "border-slate-200"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={projectTitle ? `${projectTitle} cover` : "Property cover photo"}
            className="h-full w-full object-cover"
          />

          <div className="absolute left-3 top-3 rounded-md bg-[#0B1648]/85 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-white">
            16:9 Cover
          </div>

          {isUploading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0B1648]/70 text-white">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-[12px] font-medium">Uploading cover photo...</span>
            </div>
          )}

          <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5 opacity-95 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              title="Replace cover photo"
              aria-label="Replace cover photo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white/95 text-[#0B1648] shadow-xs backdrop-blur-xs transition-colors hover:bg-white disabled:opacity-60"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={isUploading}
              onClick={() => {
                setUploadError(null);
                onChange("");
              }}
              title="Remove cover photo"
              aria-label="Remove cover photo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200/90 bg-white/95 text-[#C81E2B] shadow-xs backdrop-blur-xs transition-colors hover:bg-red-50 disabled:opacity-60"
            >
              <Trash2 className="h-3.5 w-3.5" />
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
          className={`flex aspect-[16/9] w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 text-center transition-colors ${
            isDragging
              ? "border-[#0B1648] bg-slate-100/80"
              : "border-slate-300 bg-slate-50/60 hover:border-[#0B1648]/50 hover:bg-slate-50"
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2 text-[#0B1648]">
              <Loader2 className="h-7 w-7 animate-spin" />
              <p className="text-[13.5px] font-medium">Uploading Property Cover Photo...</p>
            </div>
          ) : (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#0B1648] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <ImagePlus className="h-5 w-5" />
              </div>
              <p className="mt-2.5 text-[13.5px] font-medium text-slate-800">
                Click or drag to upload cover photo
              </p>
              <p className="mt-1 text-[12px] text-slate-500">
                JPEG, PNG, or WebP up to 5MB <span className="text-[#C81E2B]">*</span>
              </p>
              <span className="mt-2 inline-flex items-center rounded-md bg-slate-200/70 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                16:9 Cover
              </span>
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
