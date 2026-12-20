"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Layers,
  Loader2,
  Plus,
  RefreshCw,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { publishPropertyAction } from "../../../../services/custom/property.service";
import type {
  IProperty,
  PropertyCategory,
  PropertyPublicationStatus,
  PropertyStatus,
  SpecificationCategoryKey,
} from "../../../../types/property.types";
import { FormInput } from "../../../common/form/FormInput";
import { FormSelect } from "../../../common/form/FormSelect";
import { ImageUploadField } from "./ImageUploadField";
import {
  buildDraftPatchPayload,
  buildInitialPropertyFormState,
  CATEGORY_OPTIONS,
  joinLines,
  resolvePublicationStatus,
  slugify,
  SPEC_CATEGORY_META,
  SPEC_CATEGORY_OPTIONS,
  splitLines,
  STATUS_OPTIONS,
  validateAndBuildPublishPayload,
  type PropertyFormState,
  type SectionId,
} from "./propertyFormUtils";
import { TagListInput } from "./TagListInput";

export interface PropertyEditWorkspaceProps {
  propertyId: string;
}

type AutoSaveStatus = "idle" | "dirty" | "saving" | "saved" | "error";

const SECTIONS: Array<{
  id: SectionId;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "basic-info",
    label: "1. Basic Info",
    subtitle: "Title, type, location & handover",
    icon: Building2,
  },
  {
    id: "pricing-specs",
    label: "2. Pricing & Specs",
    subtitle: "Size, beds/baths, floors & units",
    icon: Layers,
  },
  {
    id: "description-amenities",
    label: "3. Description & Amenities",
    subtitle: "Bilingual copy & feature tags",
    icon: FileText,
  },
  {
    id: "media-floor-plans",
    label: "4. Media & Floor Plans",
    subtitle: "Cover, gallery & floor plans",
    icon: ImageIcon,
  },
];

const textareaCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20";

export function PropertyEditWorkspace({ propertyId }: PropertyEditWorkspaceProps) {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [form, setForm] = useState<PropertyFormState>(() =>
    buildInitialPropertyFormState(null)
  );
  const [publicationStatus, setPublicationStatus] =
    useState<PropertyPublicationStatus>("DRAFT");
  const [slugTouched, setSlugTouched] = useState(false);

  const [activeSection, setActiveSection] = useState<SectionId>("basic-info");
  const [autoSaveStatus, setAutoSaveStatus] = useState<AutoSaveStatus>("idle");
  const [saveErrorText, setSaveErrorText] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);

  const [validationError, setValidationError] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const formRef = useRef<PropertyFormState>(form);
  formRef.current = form;

  const isDirtyRef = useRef(false);
  const editSeqRef = useRef(0);
  const debounceTimerRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fetchProperty = useCallback(async () => {
    setIsInitialLoading(true);
    setLoadError(null);
    try {
      const res = await fetch(`/api/properties/${encodeURIComponent(propertyId)}`, {
        cache: "no-store",
      });
      const json = (await res.json()) as {
        success?: boolean;
        message?: string;
        data?: IProperty;
      };

      if (!res.ok || !json.success || !json.data) {
        try {
          const cached = sessionStorage.getItem(
            `bts_property_draft_${propertyId}`
          );
          if (cached) {
            const parsed = JSON.parse(cached) as IProperty;
            setForm(buildInitialPropertyFormState(parsed));
            setPublicationStatus(resolvePublicationStatus(parsed));
            setSlugTouched(Boolean(parsed.slug));
            isDirtyRef.current = false;
            setAutoSaveStatus("idle");
            return;
          }
        } catch {
          // Ignore storage parse errors
        }
        setLoadError(json.message || "Failed to load property details.");
        return;
      }

      const loaded = json.data;
      try {
        sessionStorage.removeItem(`bts_property_draft_${propertyId}`);
      } catch {
        // Ignore storage errors
      }
      setForm(buildInitialPropertyFormState(loaded));
      setPublicationStatus(resolvePublicationStatus(loaded));
      setSlugTouched(Boolean(loaded.slug));
      isDirtyRef.current = false;
      setAutoSaveStatus("idle");
    } catch {
      setLoadError("Unable to reach server while loading property.");
    } finally {
      setIsInitialLoading(false);
    }
  }, [propertyId]);

  useEffect(() => {
    void fetchProperty();
  }, [fetchProperty]);

  const performAutoSave = useCallback(async () => {
    if (!isDirtyRef.current) return;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const capturedEditSeq = editSeqRef.current;

    setAutoSaveStatus("saving");
    setSaveErrorText(null);

    try {
      const payload = buildDraftPatchPayload(formRef.current);
      const res = await fetch(`/api/properties/${encodeURIComponent(propertyId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (!res.ok || json.success === false) {
        setAutoSaveStatus("error");
        setSaveErrorText(json.message || "Auto-save failed");
        return;
      }

      // Never overwrite user input with response; only clear dirty if no newer edits occurred
      if (editSeqRef.current === capturedEditSeq) {
        isDirtyRef.current = false;
        setAutoSaveStatus("saved");
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      setAutoSaveStatus("error");
      setSaveErrorText("Network error while saving");
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  }, [propertyId]);

  // Debounced 1,500ms auto-save trigger
  const scheduleAutoSave = useCallback(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      void performAutoSave();
    }, 1500);
  }, [performAutoSave]);

  // Cleanup timers and in-flight requests on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Lightweight beforeunload warning ONLY when a save is currently in-flight
  const isSaving = autoSaveStatus === "saving";
  useEffect(() => {
    if (!isSaving) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isSaving]);

  const setField = <K extends keyof PropertyFormState>(
    key: K,
    value: PropertyFormState[K]
  ) => {
    editSeqRef.current += 1;
    isDirtyRef.current = true;
    setAutoSaveStatus((prev) => (prev === "saving" ? "saving" : "dirty"));
    setValidationError(null);
    setForm((prev) => ({ ...prev, [key]: value }));
    scheduleAutoSave();
  };

  const scrollToSection = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePublishOrUpdate = async () => {
    setValidationError(null);
    const result = validateAndBuildPublishPayload(formRef.current);
    if ("error" in result && result.error) {
      setValidationError(result.error);
      scrollToSection(result.sectionId);
      showToast("error", result.error);
      return;
    }

    if (!result.payload) return;

    // Cancel pending auto-save and abort any in-flight PATCH before publishing
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    setIsPublishing(true);
    try {
      const res = await publishPropertyAction(propertyId, result.payload);
      if (res.success) {
        isDirtyRef.current = false;
        setAutoSaveStatus("saved");
        setPublicationStatus("PUBLISHED");
        showToast(
          "success",
          publicationStatus === "PUBLISHED"
            ? "Property updated and published."
            : "Property published successfully."
        );
      } else {
        const msg = res.message || "Failed to publish property.";
        setValidationError(msg);
        showToast("error", msg);
      }
    } catch {
      const msg = "Unexpected error while publishing property.";
      setValidationError(msg);
      showToast("error", msg);
    } finally {
      setIsPublishing(false);
    }
  };

  if (isInitialLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-6 py-4">
          <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
          <div className="h-9 w-32 animate-pulse rounded-lg bg-slate-200" />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white" />
          <div className="space-y-6 lg:col-span-3">
            <div className="h-72 animate-pulse rounded-xl border border-slate-200 bg-white" />
            <div className="h-72 animate-pulse rounded-xl border border-slate-200 bg-white" />
          </div>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-red-200 bg-white p-8 text-center">
        <AlertCircle className="mx-auto h-10 w-10 text-[#C81E2B]" />
        <h2 className="mt-3 text-lg font-bold text-[#0B1648]">
          Unable to Load Property
        </h2>
        <p className="mt-1 text-sm text-slate-600">{loadError}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            href="/admin/properties"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Properties
          </Link>
          <button
            type="button"
            onClick={() => void fetchProperty()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1648] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B1648]/90"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative pb-16">
      {/* Sticky Top Action Bar */}
      <div className="sticky -top-6 z-20 -mx-6 -mt-6 mb-6 border-b border-slate-200 bg-white px-6 py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/admin/properties"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Properties
            </Link>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-base font-bold text-[#0B1648] sm:text-lg">
                  {form.titleEn.trim() || "Untitled Property Draft"}
                </h1>
                <span
                  className={`inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                    publicationStatus === "PUBLISHED"
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                      : "bg-amber-50 text-amber-800 ring-amber-600/20"
                  }`}
                >
                  {publicationStatus === "PUBLISHED" ? "Published" : "Draft"}
                </span>
              </div>
              <p className="truncate font-mono text-[11px] text-slate-400">
                ID: {propertyId}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Auto-Save Status Indicator */}
            <div className="flex items-center text-xs font-medium">
              {autoSaveStatus === "saving" && (
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0B1648]" />
                  Saving...
                </span>
              )}
              {autoSaveStatus === "dirty" && (
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  Unsaved changes
                </span>
              )}
              {autoSaveStatus === "saved" && (
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Saved just now
                </span>
              )}
              {autoSaveStatus === "error" && (
                <button
                  type="button"
                  onClick={() => void performAutoSave()}
                  title={saveErrorText || "Click to retry saving"}
                  className="inline-flex items-center gap-1.5 rounded-md bg-red-50 px-2.5 py-1 font-semibold text-[#C81E2B] ring-1 ring-inset ring-[#C81E2B]/20 hover:bg-red-100"
                >
                  <AlertCircle className="h-3.5 w-3.5" />
                  Save failed — Retry
                </button>
              )}
            </div>

            <button
              type="button"
              disabled={isPublishing}
              onClick={() => void handlePublishOrUpdate()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1648] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B1648]/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPublishing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {isPublishing
                ? "Publishing..."
                : publicationStatus === "PUBLISHED"
                  ? "Update Property"
                  : "Publish Property"}
            </button>
          </div>
        </div>
      </div>

      {/* Validation Error Banner */}
      {validationError && (
        <div
          role="alert"
          className="mx-auto mb-6 flex max-w-7xl items-center justify-between rounded-xl border border-[#C81E2B]/30 bg-red-50 px-4 py-3 text-sm font-medium text-[#C81E2B]"
        >
          <span>{validationError}</span>
          <button
            type="button"
            onClick={() => setValidationError(null)}
            aria-label="Dismiss error"
            className="rounded p-1 hover:bg-black/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Main Workspace Grid: Left Section Anchors + Stacked Cards */}
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-start">
        {/* Left Section-Jump Anchors (Desktop) */}
        <aside className="w-full shrink-0 lg:sticky lg:top-20 lg:w-64">
          <nav
            aria-label="Property sections"
            className="rounded-xl border border-slate-200 bg-white p-3"
          >
            <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Sections
            </p>
            <ul className="space-y-1">
              {SECTIONS.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-[#0B1648] text-white"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isActive ? "text-white" : "text-[#C81E2B]"
                        }`}
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold">
                          {sec.label}
                        </span>
                        <span
                          className={`block truncate text-[11px] ${
                            isActive ? "text-slate-200" : "text-slate-500"
                          }`}
                        >
                          {sec.subtitle}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Stacked Form Cards */}
        <div className="min-w-0 flex-1 space-y-6">
          {/* SECTION 1: BASIC INFO */}
          <section
            id="basic-info"
            className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h2 className="text-base font-bold text-[#0B1648]">
                1. Basic Info
              </h2>
              <p className="text-xs text-slate-500">
                Bilingual project identity, category, location, and scheduled handover.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Project Title (EN)"
                  required
                  value={form.titleEn}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!slugTouched) {
                      editSeqRef.current += 1;
                      isDirtyRef.current = true;
                      setAutoSaveStatus("dirty");
                      setForm((prev) => ({
                        ...prev,
                        titleEn: val,
                        slug: slugify(val),
                      }));
                      scheduleAutoSave();
                    } else {
                      setField("titleEn", val);
                    }
                  }}
                  placeholder="e.g. BTS Home Garden"
                />
                <FormInput
                  label="Project Title (BN)"
                  required
                  value={form.titleBn}
                  onChange={(e) => setField("titleBn", e.target.value)}
                  placeholder="e.g. বিটিএস হোম গার্ডেন"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FormInput
                  label="URL Slug"
                  required
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setField("slug", slugify(e.target.value));
                  }}
                  placeholder="e.g. bts-home-garden"
                />
                <FormSelect
                  label="Project Type"
                  required
                  value={form.category}
                  onChange={(e) =>
                    setField("category", e.target.value as PropertyCategory)
                  }
                  options={CATEGORY_OPTIONS}
                />
                <FormSelect
                  label="Construction Stage"
                  required
                  value={form.status}
                  onChange={(e) =>
                    setField("status", e.target.value as PropertyStatus)
                  }
                  options={STATUS_OPTIONS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Short Location (EN)"
                  required
                  value={form.locationEn}
                  onChange={(e) => setField("locationEn", e.target.value)}
                  placeholder="e.g. Feni Sadar, Feni"
                />
                <FormInput
                  label="Short Location (BN)"
                  required
                  value={form.locationBn}
                  onChange={(e) => setField("locationBn", e.target.value)}
                  placeholder="e.g. ফেনী সদর, ফেনী"
                />
                <FormInput
                  label="Full Address (EN)"
                  required
                  value={form.addressEn}
                  onChange={(e) => setField("addressEn", e.target.value)}
                  placeholder="Plot / Road / Area"
                />
                <FormInput
                  label="Full Address (BN)"
                  required
                  value={form.addressBn}
                  onChange={(e) => setField("addressBn", e.target.value)}
                  placeholder="প্লট / রোড / এলাকা"
                />
                <FormInput
                  label="Handover Date (EN)"
                  required
                  value={form.handoverDateEn}
                  onChange={(e) => setField("handoverDateEn", e.target.value)}
                  placeholder="e.g. December 2027"
                />
                <FormInput
                  label="Handover Date (BN)"
                  required
                  value={form.handoverDateBn}
                  onChange={(e) => setField("handoverDateBn", e.target.value)}
                  placeholder="e.g. ডিসেম্বর ২০২৭"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <FormInput
                  label="Latitude"
                  required
                  value={form.lat}
                  onChange={(e) => setField("lat", e.target.value)}
                  placeholder="23.0159"
                />
                <FormInput
                  label="Longitude"
                  required
                  value={form.lng}
                  onChange={(e) => setField("lng", e.target.value)}
                  placeholder="91.3976"
                />
                <FormInput
                  label="Sort Order"
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) => setField("sortOrder", e.target.value)}
                />
                <div className="flex items-end pb-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#0B1648]">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) => setField("isFeatured", e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0B1648] focus:ring-[#0B1648]"
                    />
                    Featured Project
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Google Maps Embed URL (Optional)"
                  value={form.googleMapsEmbedUrl}
                  onChange={(e) => setField("googleMapsEmbedUrl", e.target.value)}
                  placeholder="https://www.google.com/maps/embed?..."
                />
                <FormInput
                  label="Google Maps Direct URL (Optional)"
                  value={form.googleMapsDirectUrl}
                  onChange={(e) => setField("googleMapsDirectUrl", e.target.value)}
                  placeholder="https://maps.google.com/?q=..."
                />
              </div>
            </div>
          </section>

          {/* SECTION 2: PRICING & SPECIFICATIONS */}
          <section
            id="pricing-specs"
            className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h2 className="text-base font-bold text-[#0B1648]">
                2. Pricing &amp; Specifications
              </h2>
              <p className="text-xs text-slate-500">
                Unit dimensions, bedrooms/bathrooms, price per sqft, floors, units, and technical specs.
              </p>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Price / Sqft (EN)"
                  value={form.pricePerSqftEn}
                  onChange={(e) => setField("pricePerSqftEn", e.target.value)}
                  placeholder="e.g. BDT 6,500 / Sq. Ft."
                />
                <FormInput
                  label="Price / Sqft (BN)"
                  value={form.pricePerSqftBn}
                  onChange={(e) => setField("pricePerSqftBn", e.target.value)}
                  placeholder="e.g. ৬,৫০০ টাকা / বর্গফুট"
                />
                <FormInput
                  label="Bedrooms (EN)"
                  value={form.bedroomsEn}
                  onChange={(e) => setField("bedroomsEn", e.target.value)}
                  placeholder="e.g. 3 & 4 Beds"
                />
                <FormInput
                  label="Bedrooms (BN)"
                  value={form.bedroomsBn}
                  onChange={(e) => setField("bedroomsBn", e.target.value)}
                  placeholder="e.g. ৩ ও ৪ বেড"
                />
                <FormInput
                  label="Bathrooms (EN)"
                  value={form.bathroomsEn}
                  onChange={(e) => setField("bathroomsEn", e.target.value)}
                  placeholder="e.g. 3 Baths"
                />
                <FormInput
                  label="Bathrooms (BN)"
                  value={form.bathroomsBn}
                  onChange={(e) => setField("bathroomsBn", e.target.value)}
                  placeholder="e.g. ৩ বাথ"
                />
                <FormInput
                  label="Unit Size (EN)"
                  required
                  value={form.unitSizeEn}
                  onChange={(e) => setField("unitSizeEn", e.target.value)}
                  placeholder="e.g. 1,450 - 1,850 Sq. Ft."
                />
                <FormInput
                  label="Unit Size (BN)"
                  required
                  value={form.unitSizeBn}
                  onChange={(e) => setField("unitSizeBn", e.target.value)}
                  placeholder="e.g. ১,৪৫০ - ১,৮৫০ বর্গফুট"
                />
                <FormInput
                  label="Apartment Size Range (EN)"
                  required
                  value={form.apartmentSizeEn}
                  onChange={(e) => setField("apartmentSizeEn", e.target.value)}
                  placeholder="e.g. 1,450 Sq. Ft."
                />
                <FormInput
                  label="Apartment Size Range (BN)"
                  required
                  value={form.apartmentSizeBn}
                  onChange={(e) => setField("apartmentSizeBn", e.target.value)}
                  placeholder="e.g. ১,৪৫০ বর্গফুট"
                />
                <FormInput
                  label="Stories / Floors (EN)"
                  required
                  value={form.storiesEn}
                  onChange={(e) => setField("storiesEn", e.target.value)}
                  placeholder="e.g. G + 9 Stories"
                />
                <FormInput
                  label="Stories / Floors (BN)"
                  required
                  value={form.storiesBn}
                  onChange={(e) => setField("storiesBn", e.target.value)}
                  placeholder="e.g. জি + ৯ তলা"
                />
                <FormInput
                  label="Building Height (EN)"
                  required
                  value={form.buildingHeightEn}
                  onChange={(e) => setField("buildingHeightEn", e.target.value)}
                  placeholder="e.g. 10 Storied"
                />
                <FormInput
                  label="Building Height (BN)"
                  required
                  value={form.buildingHeightBn}
                  onChange={(e) => setField("buildingHeightBn", e.target.value)}
                  placeholder="e.g. ১০ তলা"
                />
                <FormInput
                  label="Total Units (EN)"
                  required
                  value={form.totalUnitsEn}
                  onChange={(e) => setField("totalUnitsEn", e.target.value)}
                  placeholder="e.g. 27 Apartments"
                />
                <FormInput
                  label="Total Units (BN)"
                  required
                  value={form.totalUnitsBn}
                  onChange={(e) => setField("totalUnitsBn", e.target.value)}
                  placeholder="e.g. ২৭টি অ্যাপার্টমেন্ট"
                />
                <FormInput
                  label="Land Area (EN)"
                  required
                  value={form.landAreaEn}
                  onChange={(e) => setField("landAreaEn", e.target.value)}
                  placeholder="e.g. 10 Katha"
                />
                <FormInput
                  label="Land Area (BN)"
                  required
                  value={form.landAreaBn}
                  onChange={(e) => setField("landAreaBn", e.target.value)}
                  placeholder="e.g. ১০ কাঠা"
                />
                <FormInput
                  label="Facing (EN)"
                  required
                  value={form.facingEn}
                  onChange={(e) => setField("facingEn", e.target.value)}
                  placeholder="e.g. South-East Facing"
                />
                <FormInput
                  label="Facing (BN)"
                  required
                  value={form.facingBn}
                  onChange={(e) => setField("facingBn", e.target.value)}
                  placeholder="e.g. দক্ষিণ-পূর্ব মুখী"
                />
                <FormInput
                  label="Seismic Standard (EN)"
                  required
                  value={form.seismicStandardEn}
                  onChange={(e) => setField("seismicStandardEn", e.target.value)}
                  placeholder="e.g. BNBC Compliant Structure"
                />
                <FormInput
                  label="Seismic Standard (BN)"
                  required
                  value={form.seismicStandardBn}
                  onChange={(e) => setField("seismicStandardBn", e.target.value)}
                  placeholder="e.g. বিএনবিসি মানদণ্ড অনুসরণকৃত"
                />
              </div>

              {/* Technical Specifications */}
              <div className="border-t border-slate-100 pt-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#0B1648]">
                    Technical Specifications ({form.specifications.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setField("specifications", [
                        ...form.specifications,
                        {
                          categoryKey: "structureSafety",
                          categoryTitleEn:
                            SPEC_CATEGORY_META.structureSafety.titleEn,
                          categoryTitleBn:
                            SPEC_CATEGORY_META.structureSafety.titleBn,
                          labelEn: "",
                          labelBn: "",
                          detailEn: "",
                          detailBn: "",
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Specification
                  </button>
                </div>

                <div className="space-y-3">
                  {form.specifications.map((spec, idx) => (
                    <div
                      key={idx}
                      className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <FormSelect
                          label="Category"
                          value={spec.categoryKey}
                          onChange={(e) => {
                            const key = e.target
                              .value as SpecificationCategoryKey;
                            const next = [...form.specifications];
                            next[idx] = {
                              ...next[idx],
                              categoryKey: key,
                              categoryTitleEn: SPEC_CATEGORY_META[key].titleEn,
                              categoryTitleBn: SPEC_CATEGORY_META[key].titleBn,
                            };
                            setField("specifications", next);
                          }}
                          options={SPEC_CATEGORY_OPTIONS}
                          containerClassName="flex-1"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setField(
                              "specifications",
                              form.specifications.filter((_, i) => i !== idx)
                            )
                          }
                          className="mt-5 rounded p-2 text-[#C81E2B] hover:bg-red-50"
                          aria-label="Remove specification"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <FormInput
                          label="Label (EN)"
                          value={spec.labelEn}
                          onChange={(e) => {
                            const next = [...form.specifications];
                            next[idx] = {
                              ...next[idx],
                              labelEn: e.target.value,
                            };
                            setField("specifications", next);
                          }}
                        />
                        <FormInput
                          label="Label (BN)"
                          value={spec.labelBn}
                          onChange={(e) => {
                            const next = [...form.specifications];
                            next[idx] = {
                              ...next[idx],
                              labelBn: e.target.value,
                            };
                            setField("specifications", next);
                          }}
                        />
                        <FormInput
                          label="Detail (EN)"
                          value={spec.detailEn}
                          onChange={(e) => {
                            const next = [...form.specifications];
                            next[idx] = {
                              ...next[idx],
                              detailEn: e.target.value,
                            };
                            setField("specifications", next);
                          }}
                        />
                        <FormInput
                          label="Detail (BN)"
                          value={spec.detailBn}
                          onChange={(e) => {
                            const next = [...form.specifications];
                            next[idx] = {
                              ...next[idx],
                              detailBn: e.target.value,
                            };
                            setField("specifications", next);
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Landmarks */}
              <div className="border-t border-slate-100 pt-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#0B1648]">
                    Nearby Landmarks ({form.nearbyLandmarks.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setField("nearbyLandmarks", [
                        ...form.nearbyLandmarks,
                        { nameEn: "", nameBn: "", distanceEn: "", distanceBn: "" },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Landmark
                  </button>
                </div>

                <div className="space-y-3">
                  {form.nearbyLandmarks.map((lm, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-5"
                    >
                      <FormInput
                        label="Name (EN)"
                        value={lm.nameEn}
                        onChange={(e) => {
                          const next = [...form.nearbyLandmarks];
                          next[idx] = { ...next[idx], nameEn: e.target.value };
                          setField("nearbyLandmarks", next);
                        }}
                      />
                      <FormInput
                        label="Name (BN)"
                        value={lm.nameBn}
                        onChange={(e) => {
                          const next = [...form.nearbyLandmarks];
                          next[idx] = { ...next[idx], nameBn: e.target.value };
                          setField("nearbyLandmarks", next);
                        }}
                      />
                      <FormInput
                        label="Distance (EN)"
                        value={lm.distanceEn}
                        onChange={(e) => {
                          const next = [...form.nearbyLandmarks];
                          next[idx] = {
                            ...next[idx],
                            distanceEn: e.target.value,
                          };
                          setField("nearbyLandmarks", next);
                        }}
                      />
                      <FormInput
                        label="Distance (BN)"
                        value={lm.distanceBn}
                        onChange={(e) => {
                          const next = [...form.nearbyLandmarks];
                          next[idx] = {
                            ...next[idx],
                            distanceBn: e.target.value,
                          };
                          setField("nearbyLandmarks", next);
                        }}
                      />
                      <div className="flex items-end justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setField(
                              "nearbyLandmarks",
                              form.nearbyLandmarks.filter((_, i) => i !== idx)
                            )
                          }
                          className="rounded-lg border border-red-200 bg-white p-2 text-[#C81E2B] hover:bg-red-50"
                          aria-label="Remove landmark"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: DESCRIPTION & AMENITIES */}
          <section
            id="description-amenities"
            className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h2 className="text-base font-bold text-[#0B1648]">
                3. Description &amp; Amenities
              </h2>
              <p className="text-xs text-slate-500">
                Bilingual project narratives and feature tags for listings and detail pages.
              </p>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Summary (EN) <span className="text-[#C81E2B]">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={form.summaryEn}
                    onChange={(e) => setField("summaryEn", e.target.value)}
                    placeholder="Concise summary for property cards..."
                    className={textareaCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Summary (BN) <span className="text-[#C81E2B]">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={form.summaryBn}
                    onChange={(e) => setField("summaryBn", e.target.value)}
                    placeholder="সংক্ষিপ্ত সারসংক্ষেপ..."
                    className={textareaCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Full Description (EN) <span className="text-[#C81E2B]">*</span>
                  </label>
                  <textarea
                    rows={5}
                    value={form.descriptionEn}
                    onChange={(e) => setField("descriptionEn", e.target.value)}
                    placeholder="Detailed architectural & lifestyle description..."
                    className={textareaCls}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Full Description (BN) <span className="text-[#C81E2B]">*</span>
                  </label>
                  <textarea
                    rows={5}
                    value={form.descriptionBn}
                    onChange={(e) => setField("descriptionBn", e.target.value)}
                    placeholder="বিস্তারিত বিবরণ..."
                    className={textareaCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
                <TagListInput
                  label="Amenities & Feature Tags (EN)"
                  required
                  values={form.amenitiesEn}
                  onChange={(next) => setField("amenitiesEn", next)}
                  placeholder="e.g. 24/7 Security, Rooftop Garden..."
                />
                <TagListInput
                  label="Amenities & Feature Tags (BN)"
                  required
                  values={form.amenitiesBn}
                  onChange={(next) => setField("amenitiesBn", next)}
                  placeholder="যেমন: ২৪/৭ নিরাপত্তা, ছাদ বাগান..."
                />
                <TagListInput
                  label="Key Specs Highlights (EN)"
                  required
                  values={form.specsEn}
                  onChange={(next) => setField("specsEn", next)}
                  placeholder="e.g. Superior Materials..."
                />
                <TagListInput
                  label="Key Specs Highlights (BN)"
                  required
                  values={form.specsBn}
                  onChange={(next) => setField("specsBn", next)}
                  placeholder="যেমন: উন্নত নির্মাণসামগ্রী..."
                />
                <TagListInput
                  label="Floor Highlights (EN)"
                  required
                  values={form.floorHighlightsEn}
                  onChange={(next) => setField("floorHighlightsEn", next)}
                  placeholder="e.g. Cross-ventilated layout..."
                />
                <TagListInput
                  label="Floor Highlights (BN)"
                  required
                  values={form.floorHighlightsBn}
                  onChange={(next) => setField("floorHighlightsBn", next)}
                  placeholder="যেমন: পর্যাপ্ত আলো-বাতাস..."
                />
              </div>
            </div>
          </section>

          {/* SECTION 4: MEDIA & FLOOR PLANS */}
          <section
            id="media-floor-plans"
            className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h2 className="text-base font-bold text-[#0B1648]">
                4. Media &amp; Floor Plans
              </h2>
              <p className="text-xs text-slate-500">
                Upload cover image, exterior/interior gallery photos, and floor plans directly to this draft.
              </p>
            </div>

            <div className="space-y-6">
              <ImageUploadField
                label="Cover Image"
                required
                propertyId={propertyId}
                value={form.image}
                onChange={(url) => setField("image", url)}
              />

              {/* Exterior & Interior Galleries */}
              {(["exterior", "interior"] as const).map((group) => {
                const list =
                  group === "exterior"
                    ? form.exteriorGallery
                    : form.interiorGallery;
                const key =
                  group === "exterior" ? "exteriorGallery" : "interiorGallery";
                return (
                  <div
                    key={group}
                    className="space-y-3 border-t border-slate-100 pt-5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold capitalize text-[#0B1648]">
                        {group} Gallery ({list.length})
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setField(key, [
                            ...list,
                            { url: "", captionEn: "", captionBn: "", type: group },
                          ])
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add {group} image
                      </button>
                    </div>

                    {list.map((item, idx) => (
                      <div
                        key={idx}
                        className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-600">
                            Image #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setField(
                                key,
                                list.filter((_, i) => i !== idx)
                              )
                            }
                            className="rounded p-1 text-[#C81E2B] hover:bg-red-50"
                            aria-label="Remove image"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <ImageUploadField
                          label="Image"
                          propertyId={propertyId}
                          value={item.url}
                          onChange={(url) => {
                            const next = [...list];
                            next[idx] = { ...next[idx], url };
                            setField(key, next);
                          }}
                        />
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <FormInput
                            label="Caption (EN)"
                            value={item.captionEn}
                            onChange={(e) => {
                              const next = [...list];
                              next[idx] = {
                                ...next[idx],
                                captionEn: e.target.value,
                              };
                              setField(key, next);
                            }}
                          />
                          <FormInput
                            label="Caption (BN)"
                            value={item.captionBn}
                            onChange={(e) => {
                              const next = [...list];
                              next[idx] = {
                                ...next[idx],
                                captionBn: e.target.value,
                              };
                              setField(key, next);
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}

              {/* Floor Plans */}
              <div className="space-y-3 border-t border-slate-100 pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#0B1648]">
                    Floor Plans ({form.floorPlans.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setField("floorPlans", [
                        ...form.floorPlans,
                        {
                          labelEn: "",
                          labelBn: "",
                          sizeSqFt: "",
                          sizeSqFtBn: "",
                          bedrooms: "",
                          bedroomsBn: "",
                          bathrooms: "",
                          bathroomsBn: "",
                          balconies: "",
                          balconiesBn: "",
                          image: "",
                          highlightsEn: [],
                          highlightsBn: [],
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Floor Plan
                  </button>
                </div>

                {form.floorPlans.map((fp, idx) => (
                  <div
                    key={idx}
                    className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#0B1648]">
                        Floor Plan #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setField(
                            "floorPlans",
                            form.floorPlans.filter((_, i) => i !== idx)
                          )
                        }
                        className="rounded p-1 text-[#C81E2B] hover:bg-red-50"
                        aria-label="Remove floor plan"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <FormInput
                        label="Label (EN)"
                        value={fp.labelEn}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = { ...next[idx], labelEn: e.target.value };
                          setField("floorPlans", next);
                        }}
                        placeholder="e.g. Type A"
                      />
                      <FormInput
                        label="Label (BN)"
                        value={fp.labelBn}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = { ...next[idx], labelBn: e.target.value };
                          setField("floorPlans", next);
                        }}
                        placeholder="e.g. টাইপ এ"
                      />
                      <FormInput
                        label="Size (EN)"
                        value={fp.sizeSqFt}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = { ...next[idx], sizeSqFt: e.target.value };
                          setField("floorPlans", next);
                        }}
                        placeholder="1,450 Sq. Ft."
                      />
                      <FormInput
                        label="Size (BN)"
                        value={fp.sizeSqFtBn}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = {
                            ...next[idx],
                            sizeSqFtBn: e.target.value,
                          };
                          setField("floorPlans", next);
                        }}
                        placeholder="১,৪৫০ বর্গফুট"
                      />
                      <FormInput
                        label="Bedrooms (EN)"
                        value={fp.bedrooms}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = { ...next[idx], bedrooms: e.target.value };
                          setField("floorPlans", next);
                        }}
                      />
                      <FormInput
                        label="Bedrooms (BN)"
                        value={fp.bedroomsBn}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = {
                            ...next[idx],
                            bedroomsBn: e.target.value,
                          };
                          setField("floorPlans", next);
                        }}
                      />
                      <FormInput
                        label="Bathrooms (EN)"
                        value={fp.bathrooms}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = {
                            ...next[idx],
                            bathrooms: e.target.value,
                          };
                          setField("floorPlans", next);
                        }}
                      />
                      <FormInput
                        label="Bathrooms (BN)"
                        value={fp.bathroomsBn}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = {
                            ...next[idx],
                            bathroomsBn: e.target.value,
                          };
                          setField("floorPlans", next);
                        }}
                      />
                      <FormInput
                        label="Balconies (EN)"
                        value={fp.balconies}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = {
                            ...next[idx],
                            balconies: e.target.value,
                          };
                          setField("floorPlans", next);
                        }}
                      />
                      <FormInput
                        label="Balconies (BN)"
                        value={fp.balconiesBn}
                        onChange={(e) => {
                          const next = [...form.floorPlans];
                          next[idx] = {
                            ...next[idx],
                            balconiesBn: e.target.value,
                          };
                          setField("floorPlans", next);
                        }}
                      />
                    </div>

                    <ImageUploadField
                      label="Floor Plan Image"
                      propertyId={propertyId}
                      value={fp.image}
                      onChange={(url) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], image: url };
                        setField("floorPlans", next);
                      }}
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Highlights (EN, one per line)
                        </label>
                        <textarea
                          rows={2}
                          value={joinLines(fp.highlightsEn)}
                          onChange={(e) => {
                            const next = [...form.floorPlans];
                            next[idx] = {
                              ...next[idx],
                              highlightsEn: splitLines(e.target.value),
                            };
                            setField("floorPlans", next);
                          }}
                          className={textareaCls}
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Highlights (BN, one per line)
                        </label>
                        <textarea
                          rows={2}
                          value={joinLines(fp.highlightsBn)}
                          onChange={(e) => {
                            const next = [...form.floorPlans];
                            next[idx] = {
                              ...next[idx],
                              highlightsBn: splitLines(e.target.value),
                            };
                            setField("floorPlans", next);
                          }}
                          className={textareaCls}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border bg-white px-4 py-3 text-sm font-semibold shadow-lg ${
            toast.type === "error"
              ? "border-[#C81E2B]/30 text-[#C81E2B]"
              : "border-emerald-200 text-emerald-700"
          }`}
        >
          {toast.type === "error" ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close notification"
            className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
