"use client";

import React, { useRef, useState } from "react";
import { ImageIcon, Loader2, Upload } from "lucide-react";
import { uploadPropertyMediaAction } from "../../../../services/custom/property.service";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  propertyId?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  propertyId,
  required,
  error,
  placeholder = "https://... or upload an image",
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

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

  const displayError = uploadError || error;

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-700">
        {label}
        {required && (
          <span className="ml-0.5 text-[#C81E2B]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImageIcon className="h-4 w-4 text-slate-400" aria-hidden="true" />
          )}
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => {
            setUploadError(null);
            onChange(e.target.value);
          }}
          placeholder={placeholder}
          className={`flex-1 rounded-lg border bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
            displayError
              ? "border-[#C81E2B] focus:border-[#C81E2B] focus:ring-[#C81E2B]/20"
              : "border-slate-300 focus:border-[#0B1648] focus:ring-[#0B1648]/20"
          }`}
        />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isUploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {isUploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      {displayError && (
        <p role="alert" className="text-xs font-medium text-[#C81E2B]">
          {displayError}
        </p>
      )}
    </div>
  );
}
