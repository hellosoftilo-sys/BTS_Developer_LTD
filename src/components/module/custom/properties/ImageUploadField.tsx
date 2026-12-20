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

export type ImageUploadVariant =
  | "cover"
  | "gallery"
  | "floorplan"
  | "square"
  | "portrait";

const VARIANT_META: Record<
  ImageUploadVariant,
  {
    boxClass: string;
    imgClass: string;
    ratioHint: string;
  }
> = {
  cover: {
    boxClass: "w-full max-w-md aspect-[16/9] max-h-[240px]",
    imgClass: "object-cover",
    ratioHint: "16:9 Cover",
  },
  gallery: {
    boxClass: "w-full max-w-xs aspect-[4/3]",
    imgClass: "object-cover",
    ratioHint: "4:3 Gallery",
  },
  floorplan: {
    boxClass: "w-full aspect-[4/3] bg-slate-50 p-2",
    imgClass: "object-contain",
    ratioHint: "4:3 Floor Plan",
  },
  square: {
    boxClass: "w-36 h-36 aspect-square",
    imgClass: "object-cover",
    ratioHint: "1:1 Photo",
  },
  portrait: {
    boxClass: "w-36 aspect-[3/4]",
    imgClass: "object-cover",
    ratioHint: "3:4 Portrait",
  },
};

export interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  propertyId?: string;
  required?: boolean;
  error?: string;
  variant?: ImageUploadVariant;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  propertyId,
  required,
  error,
  variant = "cover",
}: ImageUploadFieldProps) {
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
      setUploadError("Image size must be 5MB or less.");
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      if (propertyId) {
        formData.append("propertyId", propertyId);
      }
      const res = await uploadPropertyMediaAction(formData);
      if (res.success && res.data?.url) {
        onChange(res.data.url);
      } else {
        setUploadError(res.message || "Failed to upload image.");
      }
    } catch {
      setUploadError("Failed to upload image. Please try again.");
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

  const displayError = uploadError || error;
  const meta = VARIANT_META[variant];

  return (
    <div className="flex flex-col">
      <label className="mb-1.5 text-[13px] font-medium text-slate-700">
        {label}
        {required && (
          <span className="ml-0.5 text-[#C81E2B]" aria-hidden="true">
            *
          </span>
        )}
      </label>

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
          className={`group relative overflow-hidden rounded-xl border bg-slate-50 ${meta.boxClass} ${
            isDragging
              ? "border-dashed border-[#0B1648] ring-2 ring-[#0B1648]/15"
              : displayError
                ? "border-[#C81E2B]"
                : "border-slate-200"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={label}
            className={`h-full w-full ${meta.imgClass}`}
          />

          {isUploading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#0B1648]/70 text-white">
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span className="text-[11.5px] font-medium">Uploading...</span>
            </div>
          )}

          <div className="absolute right-2 top-2 flex items-center gap-1 opacity-95 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              title={`Replace ${label}`}
              aria-label={`Replace ${label}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/90 bg-white/95 text-[#0B1648] shadow-xs backdrop-blur-xs transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={isUploading}
              onClick={() => {
                setUploadError(null);
                onChange("");
              }}
              title={`Remove ${label}`}
              aria-label={`Remove ${label}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-red-200/90 bg-white/95 text-[#C81E2B] shadow-xs backdrop-blur-xs transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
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
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed p-3 text-center transition-colors ${meta.boxClass} ${
            isDragging
              ? "border-[#0B1648] bg-slate-100/80"
              : displayError
                ? "border-[#C81E2B] bg-red-50/40"
                : "border-slate-300 bg-slate-50/60 hover:border-[#0B1648]/50 hover:bg-slate-50"
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-1.5 text-[#0B1648]">
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span className="text-[12px] font-medium">Uploading...</span>
            </div>
          ) : (
            <>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0B1648] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-2 text-[12.5px] font-medium text-slate-700">
                Upload image
              </p>
              <span className="mt-1 inline-flex items-center rounded bg-slate-200/70 px-1.5 py-0.5 text-[10.5px] font-medium text-slate-600">
                {meta.ratioHint}
              </span>
            </>
          )}
        </div>
      )}

      {displayError && (
        <p role="alert" className="mt-1.5 text-[12.5px] font-medium text-[#C81E2B]">
          {displayError}
        </p>
      )}
    </div>
  );
}
