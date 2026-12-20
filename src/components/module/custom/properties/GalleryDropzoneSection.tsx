"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { uploadPropertyMediaAction } from "../../../../services/custom/property.service";
import type { IPropertyGalleryItem } from "../../../../types/property.types";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export interface GalleryDropzoneSectionProps {
  group: "exterior" | "interior";
  items: IPropertyGalleryItem[];
  onChange: (next: IPropertyGalleryItem[]) => void;
  propertyId: string;
  showEn: boolean;
  showBn: boolean;
}

/**
 * Multi-image drag-and-drop gallery uploader with visual grid cards
 * and bilingual captions.
 */
export function GalleryDropzoneSection({
  group,
  items,
  onChange,
  propertyId,
  showEn,
  showBn,
}: GalleryDropzoneSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const labelTitle = group === "exterior" ? "Exterior Gallery" : "Interior Gallery";

  const handleFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    setUploadError(null);
    const validFiles: File[] = [];
    for (const file of files) {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        setUploadError("Only JPEG, PNG, and WebP images are allowed.");
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setUploadError(`"${file.name}" exceeds the 5MB limit.`);
        continue;
      }
      validFiles.push(file);
    }

    if (validFiles.length === 0) return;

    setIsUploading(true);
    try {
      const uploadedItems: IPropertyGalleryItem[] = [];
      for (const file of validFiles) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("propertyId", propertyId);
        const res = await uploadPropertyMediaAction(formData);
        if (res.success && res.data?.url) {
          uploadedItems.push({
            url: res.data.url,
            captionEn: "",
            captionBn: "",
            type: group,
          });
        } else {
          setUploadError(res.message || `Failed to upload ${file.name}.`);
        }
      }

      if (uploadedItems.length > 0) {
        onChange([...items, ...uploadedItems]);
      }
    } catch {
      setUploadError("Failed to upload gallery images. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (!isUploading && e.dataTransfer.files.length > 0) {
      void handleFiles(e.dataTransfer.files);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-bold text-[#0B1648]">
          {labelTitle}{" "}
          <span className="ml-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
            {items.length}
          </span>
        </h3>
        <p className="text-xs text-slate-500">
          Drag and drop multiple {group} photos or click to browse.
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          if (e.target.files) {
            void handleFiles(e.target.files);
          }
          e.target.value = "";
        }}
        className="hidden"
      />

      {/* Compact Grid of Uploaded Items + Add Image Tile */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="relative aspect-[4/3] w-full bg-slate-100">
              {item.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.captionEn || `${labelTitle} #${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-slate-400">
                  No image
                </div>
              )}
              <span className="absolute left-2 top-2 rounded-md bg-[#0B1648]/85 px-1.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums text-white">
                #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                title="Remove image"
                aria-label="Remove image"
                className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-red-200/90 bg-white/95 text-[#C81E2B] opacity-95 shadow-xs backdrop-blur-xs transition-opacity hover:bg-red-50 group-hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>

            {(showEn || showBn) && (
              <div className="space-y-2 p-2.5">
                {showEn && (
                  <div className="flex items-center gap-1.5">
                    <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-[#0B1648]">
                      EN
                    </span>
                    <input
                      type="text"
                      value={item.captionEn}
                      onChange={(e) => {
                        const next = [...items];
                        next[idx] = { ...next[idx], captionEn: e.target.value };
                        onChange(next);
                      }}
                      placeholder="Caption..."
                      className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-[12px] text-slate-700 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-1 focus:ring-[#0B1648]/20"
                    />
                  </div>
                )}
                {showBn && (
                  <div className="flex items-center gap-1.5">
                    <span className="font-bn shrink-0 rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-medium text-[#C81E2B]">
                      বাংলা
                    </span>
                    <input
                      type="text"
                      value={item.captionBn}
                      onChange={(e) => {
                        const next = [...items];
                        next[idx] = { ...next[idx], captionBn: e.target.value };
                        onChange(next);
                      }}
                      placeholder="ক্যাপশন..."
                      className="font-bn w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-[12px] text-slate-700 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-1 focus:ring-[#0B1648]/20"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Add Image Upload Tile (same compact aspect-[4/3] grid tile) */}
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
          className={`flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed p-3 text-center transition-colors ${
            isDragging
              ? "border-[#0B1648] bg-slate-100/80"
              : "border-slate-300 bg-slate-50/60 hover:border-[#0B1648]/50 hover:bg-slate-50"
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-1.5 text-[#0B1648]">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="text-[12px] font-medium">Uploading...</span>
            </div>
          ) : (
            <>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0B1648] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <ImagePlus className="h-4 w-4" />
              </div>
              <p className="mt-2 text-[12.5px] font-medium text-slate-800">
                Add Image
              </p>
              <span className="mt-1 inline-flex items-center rounded bg-slate-200/70 px-1.5 py-0.5 text-[10.5px] font-medium text-slate-600">
                4:3 Gallery
              </span>
            </>
          )}
        </div>
      </div>

      {uploadError && (
        <p role="alert" className="text-[12.5px] font-medium text-[#C81E2B]">
          {uploadError}
        </p>
      )}
    </div>
  );
}
