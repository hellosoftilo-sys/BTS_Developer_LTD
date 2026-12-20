"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, RefreshCw, Trash2, Upload } from "lucide-react";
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
}

export function ImageUploadField({
  label,
  value,
  onChange,
  propertyId,
  required,
  error,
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

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-2.5 ${
            displayError ? "border-[#C81E2B]" : "border-slate-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt={label}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0B1648]">
                Image uploaded
              </p>
              <p className="text-[11px] text-slate-500">
                JPEG, PNG, or WebP
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {isUploading ? "Uploading..." : "Change"}
            </button>
            <button
              type="button"
              disabled={isUploading}
              onClick={() => {
                setUploadError(null);
                onChange("");
              }}
              aria-label={`Remove ${label}`}
              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#C81E2B] transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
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
          className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-dashed px-4 py-3 transition-colors ${
            isDragging
              ? "border-[#0B1648] bg-slate-100"
              : displayError
                ? "border-[#C81E2B] bg-red-50/40"
                : "border-slate-300 bg-white hover:border-[#0B1648] hover:bg-slate-50/70"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0B1648]">
              {isUploading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0B1648]">
                {isUploading
                  ? "Uploading image..."
                  : "Click or drag to upload image"}
              </p>
              <p className="text-[11px] text-slate-500">
                JPEG, PNG, or WebP up to 5MB
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648]">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Upload
          </span>
        </div>
      )}

      {displayError && (
        <p role="alert" className="text-xs font-medium text-[#C81E2B]">
          {displayError}
        </p>
      )}
    </div>
  );
}
