"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Hammer,
  Home,
  Image as ImageIcon,
  Layers,
  Loader2,
  Map as MapIcon,
  Pencil,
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
import { CoverHeroUpload } from "./CoverHeroUpload";
import { GalleryDropzoneSection } from "./GalleryDropzoneSection";
import { ImageUploadField } from "./ImageUploadField";
import {
  buildDraftPatchPayload,
  buildInitialPropertyFormState,
  joinLines,
  resolvePublicationStatus,
  slugify,
  SPEC_CATEGORY_META,
  SPEC_CATEGORY_OPTIONS,
  splitLines,
  validateAndBuildPublishPayload,
  type PropertyFormState,
  type SectionId,
} from "./propertyFormUtils";
import { TagListInput } from "./TagListInput";

export interface PropertyEditWorkspaceProps {
  propertyId: string;
}

type AutoSaveStatus = "idle" | "dirty" | "saving" | "saved" | "error";
type LanguageMode = "side-by-side" | "en" | "bn";

const SECTIONS: Array<{
  id: SectionId;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "basic-info",
    label: "Basic Info",
    subtitle: "Project identity, type, location, coordinates & handover",
    icon: Building2,
  },
  {
    id: "pricing-specs",
    label: "Pricing & Specs",
    subtitle: "Unit dimensions, pricing, technical specs & nearby landmarks",
    icon: Layers,
  },
  {
    id: "description-amenities",
    label: "Description & Amenities",
    subtitle: "Bilingual narratives, amenities, specs & floor highlights",
    icon: FileText,
  },
  {
    id: "media-floor-plans",
    label: "Gallery & Floor Plans",
    subtitle: "Exterior & interior photo galleries and unit floor plans",
    icon: ImageIcon,
  },
];

const PROJECT_TYPE_PILLS: Array<{
  value: PropertyCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { value: "residential", label: "Residential", icon: Home },
  { value: "commercial", label: "Commercial", icon: Building2 },
  { value: "land", label: "Land", icon: MapIcon },
];

const CONSTRUCTION_STAGE_PILLS: Array<{
  value: PropertyStatus;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { value: "upcoming", label: "Upcoming", icon: Clock },
  { value: "ongoing", label: "Ongoing", icon: Hammer },
  { value: "ready", label: "Ready", icon: CheckCircle2 },
];

const textareaCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[13.5px] leading-relaxed text-slate-700 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/15";

function LangBadge({ lang }: { lang: "en" | "bn" }) {
  return lang === "en" ? (
    <span className="inline-flex items-center rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-[#0B1648]">
      EN
    </span>
  ) : (
    <span className="font-bn inline-flex items-center rounded bg-red-50 px-1.5 py-0.5 text-[11px] font-medium text-[#C81E2B]">
      বাংলা
    </span>
  );
}

export function PropertyEditWorkspace({ propertyId }: PropertyEditWorkspaceProps) {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [form, setForm] = useState<PropertyFormState>(() =>
    buildInitialPropertyFormState(null)
  );
  const [publicationStatus, setPublicationStatus] =
    useState<PropertyPublicationStatus>("DRAFT");
  const [slugTouched, setSlugTouched] = useState(false);
  const [isEditingSlug, setIsEditingSlug] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const [activeSection, setActiveSection] = useState<SectionId>("basic-info");
  const [languageMode, setLanguageMode] = useState<LanguageMode>("side-by-side");
  const [autoSaveStatus, setAutoSaveStatus] = useState<AutoSaveStatus>("idle");
  const [saveErrorText, setSaveErrorText] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);

  const [validationError, setValidationError] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const formRef = useRef<PropertyFormState>(form);
  useEffect(() => {
    formRef.current = form;
  }, [form]);

  const isDirtyRef = useRef(false);
  const editSeqRef = useRef(0);
  const debounceTimerRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const showEn = languageMode === "side-by-side" || languageMode === "en";
  const showBn = languageMode === "side-by-side" || languageMode === "bn";
  const bilingualGridCls =
    languageMode === "side-by-side"
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
      : "grid grid-cols-1 gap-4";

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fetchProperty = useCallback(async (showLoader = false) => {
    if (showLoader) {
      setIsInitialLoading(true);
      setLoadError(null);
    }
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
    let active = true;
    const load = async () => {
      if (active) {
        await fetchProperty(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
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
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      formRef.current = next;
      return next;
    });
    scheduleAutoSave();
  };

  const handleTitleEnChange = (val: string) => {
    if (!slugTouched) {
      editSeqRef.current += 1;
      isDirtyRef.current = true;
      setAutoSaveStatus((prev) => (prev === "saving" ? "saving" : "dirty"));
      setValidationError(null);
      setForm((prev) => {
        const next = {
          ...prev,
          titleEn: val,
          slug: slugify(val),
        };
        formRef.current = next;
        return next;
      });
      scheduleAutoSave();
    } else {
      setField("titleEn", val);
    }
  };

  const switchSection = (sectionId: SectionId, scrollToCard = true) => {
    setActiveSection(sectionId);
    if (scrollToCard) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById("section-workspace-card");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(propertyId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  const handlePublishOrUpdate = async () => {
    setValidationError(null);
    const result = validateAndBuildPublishPayload(formRef.current);
    if ("error" in result && result.error) {
      setValidationError(result.error);
      if (!formRef.current.image.trim()) {
        const hero = document.getElementById("cover-hero");
        hero?.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        switchSection(result.sectionId);
      }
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

  const activeSectionIdx = SECTIONS.findIndex((s) => s.id === activeSection);
  const activeSectionMeta = SECTIONS[activeSectionIdx] ?? SECTIONS[0];
  const prevSection = activeSectionIdx > 0 ? SECTIONS[activeSectionIdx - 1] : null;
  const nextSection =
    activeSectionIdx < SECTIONS.length - 1 ? SECTIONS[activeSectionIdx + 1] : null;

  if (isInitialLoading) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 py-4">
          <div className="h-6 w-56 animate-pulse rounded bg-slate-200" />
          <div className="h-9 w-36 animate-pulse rounded-lg bg-slate-200" />
        </div>
        <div className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-white sm:h-72" />
        <div className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-8 text-center">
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
            onClick={() => void fetchProperty(true)}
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
    <div className="relative pb-20">
      {/* Sticky Top Action Bar + Horizontal Section Tabs */}
      <header className="sticky -top-10 z-20 -mx-5 -mt-5 mb-6 border-b border-slate-200 bg-white sm:-mx-6 sm:-mt-6 lg:-mx-7 lg:-mt-7">
        {/* Top Action Row */}
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Link
              href="/admin/properties"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Properties
            </Link>

            <div className="flex min-w-0 flex-1 items-center gap-2">
              <input
                type="text"
                aria-label="Project title"
                value={form.titleEn}
                onChange={(e) => handleTitleEnChange(e.target.value)}
                placeholder="Untitled Property Draft"
                className="min-w-0 flex-1 truncate rounded-lg border border-transparent bg-transparent px-2 py-1 text-base font-bold text-[#0B1648] placeholder:text-slate-400 hover:border-slate-200 focus:border-[#0B1648] focus:bg-white focus:outline-none sm:text-lg"
              />

              <span
                className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                  publicationStatus === "PUBLISHED"
                    ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                    : "bg-amber-50 text-amber-800 ring-amber-600/20"
                }`}
              >
                {publicationStatus === "PUBLISHED" ? "Published" : "Draft"}
              </span>

              <button
                type="button"
                onClick={() => void handleCopyId()}
                title={`Copy Property ID: ${propertyId}`}
                aria-label="Copy Property ID"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#0B1648]"
              >
                {copiedId ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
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
                  Unsaved
                </span>
              )}
              {autoSaveStatus === "saved" && (
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Saved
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
                  Retry Save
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

        {/* Sticky Horizontal Section Tabs + Language Mode Toggle */}
        <div className="border-t border-slate-100 bg-slate-50/70">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6">
            <nav
              aria-label="Property sections"
              className="-mb-px flex items-center gap-1 overflow-x-auto"
            >
              {SECTIONS.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => switchSection(sec.id, false)}
                    className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#C81E2B] text-[#0B1648]"
                        : "border-transparent text-slate-500 hover:border-slate-300 hover:text-[#0B1648]"
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        isActive ? "text-[#C81E2B]" : "text-slate-400"
                      }`}
                    />
                    {sec.label}
                  </button>
                );
              })}
            </nav>

            {/* Language Toggle */}
            <div
              role="group"
              aria-label="Form language view"
              className="my-1.5 inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-semibold"
            >
              {(
                [
                  { id: "side-by-side", label: "Side-by-Side" },
                  { id: "en", label: "EN" },
                  { id: "bn", label: "বাংলা" },
                ] as const
              ).map((mode) => {
                const active = languageMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setLanguageMode(mode.id)}
                    className={`rounded-md px-2.5 py-1 transition-colors ${
                      active
                        ? "bg-[#0B1648] text-white"
                        : "text-slate-600 hover:text-[#0B1648]"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Centered Workspace */}
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Validation Error Banner */}
        {validationError && (
          <div
            role="alert"
            className="flex items-center justify-between rounded-xl border border-[#C81E2B]/30 bg-red-50 px-4 py-3 text-sm font-medium text-[#C81E2B]"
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

        {/* Compact Cover Image + Side-by-Side Quick Controls */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <CoverHeroUpload
              value={form.image}
              onChange={(url) => setField("image", url)}
              propertyId={propertyId}
              projectTitle={form.titleEn}
            />
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <FormSelect
                label="Project Type"
                required
                value={form.category}
                onChange={(e) =>
                  setField("category", e.target.value as PropertyCategory)
                }
                options={PROJECT_TYPE_PILLS.map((opt) => ({
                  label: opt.label,
                  value: opt.value,
                }))}
              />

              <FormSelect
                label="Construction Stage"
                required
                value={form.status}
                onChange={(e) =>
                  setField("status", e.target.value as PropertyStatus)
                }
                options={CONSTRUCTION_STAGE_PILLS.map((opt) => ({
                  label: opt.label,
                  value: opt.value,
                }))}
              />

              <FormInput
                label="Handover Date (EN)"
                value={form.handoverDateEn}
                onChange={(e) => setField("handoverDateEn", e.target.value)}
                placeholder="e.g. December 2027"
              />

              <div className="flex flex-col justify-end">
                <label className="mb-1.5 text-[13px] font-medium text-slate-700">
                  Homepage Highlight
                </label>
                <label className="flex h-[38px] cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 text-[13.5px] font-medium text-slate-700 transition-colors hover:bg-slate-100/70">
                  <span>Featured Project</span>
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setField("isFeatured", e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#0B1648] focus:ring-[#0B1648]"
                  />
                </label>
              </div>
            </div>

            <p className="text-[12px] text-slate-500">
              Display order is managed from the Properties table using the up/down arrows.
            </p>
          </div>
        </div>

        {/* Focused Section Card */}
        <section
          id="section-workspace-card"
          className="scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-[#0B1648]">
                {activeSectionMeta.label}
              </h2>
              <p className="text-xs text-slate-500">
                {activeSectionMeta.subtitle}
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
              Step {activeSectionIdx + 1} of {SECTIONS.length}
            </span>
          </div>

          {/* TAB 1: BASIC INFO */}
          {activeSection === "basic-info" && (
            <div className="space-y-6">
              {/* Project Title (Bilingual) + Auto-generated Slug */}
              <div className="space-y-2.5">
                <div className={bilingualGridCls}>
                  {showEn && (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <span>
                          Project Title <span className="text-[#C81E2B]">*</span>
                        </span>
                        <LangBadge lang="en" />
                      </label>
                      <FormInput
                        value={form.titleEn}
                        onChange={(e) => handleTitleEnChange(e.target.value)}
                        placeholder="e.g. BTS Home Garden"
                      />
                    </div>
                  )}
                  {showBn && (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <span>
                          Project Title <span className="text-[#C81E2B]">*</span>
                        </span>
                        <LangBadge lang="bn" />
                      </label>
                      <FormInput
                        value={form.titleBn}
                        onChange={(e) => setField("titleBn", e.target.value)}
                        placeholder="e.g. বিটিএস হোম গার্ডেন"
                      />
                    </div>
                  )}
                </div>

                {/* Compact Auto-Generated URL Slug Preview + Edit Toggle */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                  {!isEditingSlug ? (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2 text-xs">
                        <span className="font-semibold text-slate-500">URL Slug:</span>
                        <code className="truncate rounded bg-white px-2 py-0.5 font-mono text-[#0B1648] ring-1 ring-slate-200">
                          /properties/{form.slug || "auto-generated-slug"}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsEditingSlug(true)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#0B1648] hover:bg-slate-100"
                      >
                        <Pencil className="h-3 w-3" />
                        Edit
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-600">
                        /properties/
                      </span>
                      <input
                        type="text"
                        value={form.slug}
                        onChange={(e) => {
                          setSlugTouched(true);
                          setField("slug", slugify(e.target.value));
                        }}
                        placeholder="bts-home-garden"
                        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setSlugTouched(false);
                          setField("slug", slugify(form.titleEn));
                        }}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                      >
                        Auto
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditingSlug(false)}
                        className="rounded-md bg-[#0B1648] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B1648]/90"
                      >
                        Done
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Visual Pill Selectors: Project Type & Construction Stage */}
              <div className="grid grid-cols-1 gap-5 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Project Type <span className="text-[#C81E2B]">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPE_PILLS.map((opt) => {
                      const Icon = opt.icon;
                      const active = form.category === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setField("category", opt.value)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? "border-[#0B1648] bg-[#0B1648] text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Construction Stage <span className="text-[#C81E2B]">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CONSTRUCTION_STAGE_PILLS.map((opt) => {
                      const Icon = opt.icon;
                      const active = form.status === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setField("status", opt.value)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? "border-[#C81E2B] bg-[#C81E2B] text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Location, Address, Handover */}
              <div className="space-y-4">
                <div className={bilingualGridCls}>
                  {showEn && (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <span>
                          Short Location <span className="text-[#C81E2B]">*</span>
                        </span>
                        <LangBadge lang="en" />
                      </label>
                      <FormInput
                        value={form.locationEn}
                        onChange={(e) => setField("locationEn", e.target.value)}
                        placeholder="e.g. Feni Sadar, Feni"
                      />
                    </div>
                  )}
                  {showBn && (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <span>
                          Short Location <span className="text-[#C81E2B]">*</span>
                        </span>
                        <LangBadge lang="bn" />
                      </label>
                      <FormInput
                        value={form.locationBn}
                        onChange={(e) => setField("locationBn", e.target.value)}
                        placeholder="e.g. ফেনী সদর, ফেনী"
                      />
                    </div>
                  )}
                </div>

                <div className={bilingualGridCls}>
                  {showEn && (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <span>
                          Full Address <span className="text-[#C81E2B]">*</span>
                        </span>
                        <LangBadge lang="en" />
                      </label>
                      <FormInput
                        value={form.addressEn}
                        onChange={(e) => setField("addressEn", e.target.value)}
                        placeholder="Plot / Road / Area"
                      />
                    </div>
                  )}
                  {showBn && (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <span>
                          Full Address <span className="text-[#C81E2B]">*</span>
                        </span>
                        <LangBadge lang="bn" />
                      </label>
                      <FormInput
                        value={form.addressBn}
                        onChange={(e) => setField("addressBn", e.target.value)}
                        placeholder="প্লট / রোড / এলাকা"
                      />
                    </div>
                  )}
                </div>

                <div className={bilingualGridCls}>
                  {showEn && (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <span>
                          Handover Date <span className="text-[#C81E2B]">*</span>
                        </span>
                        <LangBadge lang="en" />
                      </label>
                      <FormInput
                        value={form.handoverDateEn}
                        onChange={(e) => setField("handoverDateEn", e.target.value)}
                        placeholder="e.g. December 2027"
                      />
                    </div>
                  )}
                  {showBn && (
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <span>
                          Handover Date <span className="text-[#C81E2B]">*</span>
                        </span>
                        <LangBadge lang="bn" />
                      </label>
                      <FormInput
                        value={form.handoverDateBn}
                        onChange={(e) => setField("handoverDateBn", e.target.value)}
                        placeholder="e.g. ডিসেম্বর ২০২৭"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Coordinates */}
              <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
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
          )}

          {/* TAB 2: PRICING & SPECS */}
          {activeSection === "pricing-specs" && (
            <div className="space-y-6">
              <div className="space-y-4">
                {(
                  [
                    {
                      label: "Price / Sqft",
                      enKey: "pricePerSqftEn",
                      bnKey: "pricePerSqftBn",
                      phEn: "e.g. BDT 6,500 / Sq. Ft.",
                      phBn: "e.g. ৬,৫০০ টাকা / বর্গফুট",
                      required: false,
                    },
                    {
                      label: "Bedrooms",
                      enKey: "bedroomsEn",
                      bnKey: "bedroomsBn",
                      phEn: "e.g. 3 & 4 Beds",
                      phBn: "e.g. ৩ ও ৪ বেড",
                      required: false,
                    },
                    {
                      label: "Bathrooms",
                      enKey: "bathroomsEn",
                      bnKey: "bathroomsBn",
                      phEn: "e.g. 3 Baths",
                      phBn: "e.g. ৩ বাথ",
                      required: false,
                    },
                    {
                      label: "Unit Size",
                      enKey: "unitSizeEn",
                      bnKey: "unitSizeBn",
                      phEn: "e.g. 1,450 - 1,850 Sq. Ft.",
                      phBn: "e.g. ১,৪৫০ - ১,৮৫০ বর্গফুট",
                      required: true,
                    },
                    {
                      label: "Apartment Size Range",
                      enKey: "apartmentSizeEn",
                      bnKey: "apartmentSizeBn",
                      phEn: "e.g. 1,450 Sq. Ft.",
                      phBn: "e.g. ১,৪৫০ বর্গফুট",
                      required: true,
                    },
                    {
                      label: "Stories / Floors",
                      enKey: "storiesEn",
                      bnKey: "storiesBn",
                      phEn: "e.g. G + 9 Stories",
                      phBn: "e.g. জি + ৯ তলা",
                      required: true,
                    },
                    {
                      label: "Building Height",
                      enKey: "buildingHeightEn",
                      bnKey: "buildingHeightBn",
                      phEn: "e.g. 10 Storied",
                      phBn: "e.g. ১০ তলা",
                      required: true,
                    },
                    {
                      label: "Total Units",
                      enKey: "totalUnitsEn",
                      bnKey: "totalUnitsBn",
                      phEn: "e.g. 27 Apartments",
                      phBn: "e.g. ২৭টি অ্যাপার্টমেন্ট",
                      required: true,
                    },
                    {
                      label: "Land Area",
                      enKey: "landAreaEn",
                      bnKey: "landAreaBn",
                      phEn: "e.g. 10 Katha",
                      phBn: "e.g. ১০ কাঠা",
                      required: true,
                    },
                    {
                      label: "Facing",
                      enKey: "facingEn",
                      bnKey: "facingBn",
                      phEn: "e.g. South-East Facing",
                      phBn: "e.g. দক্ষিণ-পূর্ব মুখী",
                      required: true,
                    },
                    {
                      label: "Seismic Standard",
                      enKey: "seismicStandardEn",
                      bnKey: "seismicStandardBn",
                      phEn: "e.g. BNBC Compliant Structure",
                      phBn: "e.g. বিএনবিসি মানদণ্ড অনুসরণকৃত",
                      required: true,
                    },
                  ] as const
                ).map((field) => (
                  <div key={field.enKey} className={bilingualGridCls}>
                    {showEn && (
                      <div className="space-y-1.5">
                        <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                          <span>
                            {field.label}{" "}
                            {field.required && (
                              <span className="text-[#C81E2B]">*</span>
                            )}
                          </span>
                          <LangBadge lang="en" />
                        </label>
                        <FormInput
                          value={form[field.enKey]}
                          onChange={(e) => setField(field.enKey, e.target.value)}
                          placeholder={field.phEn}
                        />
                      </div>
                    )}
                    {showBn && (
                      <div className="space-y-1.5">
                        <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                          <span>
                            {field.label}{" "}
                            {field.required && (
                              <span className="text-[#C81E2B]">*</span>
                            )}
                          </span>
                          <LangBadge lang="bn" />
                        </label>
                        <FormInput
                          value={form[field.bnKey]}
                          onChange={(e) => setField(field.bnKey, e.target.value)}
                          placeholder={field.phBn}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Technical Specifications */}
              <div className="border-t border-slate-100 pt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0B1648]">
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
                      className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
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
                          className="mt-5 rounded-lg p-2 text-[#C81E2B] hover:bg-red-50"
                          aria-label="Remove specification"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className={bilingualGridCls}>
                        {showEn && (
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
                        )}
                        {showBn && (
                          <FormInput
                            label="Label (বাংলা)"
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
                        )}
                        {showEn && (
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
                        )}
                        {showBn && (
                          <FormInput
                            label="Detail (বাংলা)"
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
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Landmarks */}
              <div className="border-t border-slate-100 pt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0B1648]">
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
                      className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:flex-row sm:items-end"
                    >
                      <div className={`flex-1 ${bilingualGridCls}`}>
                        {showEn && (
                          <FormInput
                            label="Name (EN)"
                            value={lm.nameEn}
                            onChange={(e) => {
                              const next = [...form.nearbyLandmarks];
                              next[idx] = { ...next[idx], nameEn: e.target.value };
                              setField("nearbyLandmarks", next);
                            }}
                          />
                        )}
                        {showBn && (
                          <FormInput
                            label="Name (বাংলা)"
                            value={lm.nameBn}
                            onChange={(e) => {
                              const next = [...form.nearbyLandmarks];
                              next[idx] = { ...next[idx], nameBn: e.target.value };
                              setField("nearbyLandmarks", next);
                            }}
                          />
                        )}
                        {showEn && (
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
                        )}
                        {showBn && (
                          <FormInput
                            label="Distance (বাংলা)"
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
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setField(
                            "nearbyLandmarks",
                            form.nearbyLandmarks.filter((_, i) => i !== idx)
                          )
                        }
                        className="self-end rounded-lg border border-red-200 bg-white p-2 text-[#C81E2B] hover:bg-red-50"
                        aria-label="Remove landmark"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DESCRIPTION & AMENITIES */}
          {activeSection === "description-amenities" && (
            <div className="space-y-6">
              <div className={bilingualGridCls}>
                {showEn && (
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <span>
                        Summary <span className="text-[#C81E2B]">*</span>
                      </span>
                      <LangBadge lang="en" />
                    </label>
                    <textarea
                      rows={3}
                      value={form.summaryEn}
                      onChange={(e) => setField("summaryEn", e.target.value)}
                      placeholder="Concise summary for property cards..."
                      className={textareaCls}
                    />
                  </div>
                )}
                {showBn && (
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <span>
                        Summary <span className="text-[#C81E2B]">*</span>
                      </span>
                      <LangBadge lang="bn" />
                    </label>
                    <textarea
                      rows={3}
                      value={form.summaryBn}
                      onChange={(e) => setField("summaryBn", e.target.value)}
                      placeholder="সংক্ষিপ্ত সারসংক্ষেপ..."
                      className={textareaCls}
                    />
                  </div>
                )}
              </div>

              <div className={bilingualGridCls}>
                {showEn && (
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <span>
                        Full Description <span className="text-[#C81E2B]">*</span>
                      </span>
                      <LangBadge lang="en" />
                    </label>
                    <textarea
                      rows={5}
                      value={form.descriptionEn}
                      onChange={(e) => setField("descriptionEn", e.target.value)}
                      placeholder="Detailed architectural & lifestyle description..."
                      className={textareaCls}
                    />
                  </div>
                )}
                {showBn && (
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <span>
                        Full Description <span className="text-[#C81E2B]">*</span>
                      </span>
                      <LangBadge lang="bn" />
                    </label>
                    <textarea
                      rows={5}
                      value={form.descriptionBn}
                      onChange={(e) => setField("descriptionBn", e.target.value)}
                      placeholder="বিস্তারিত বিবরণ..."
                      className={textareaCls}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-5 border-t border-slate-100 pt-6">
                <div className={bilingualGridCls}>
                  {showEn && (
                    <TagListInput
                      label="Amenities & Feature Tags (EN)"
                      required
                      values={form.amenitiesEn}
                      onChange={(next) => setField("amenitiesEn", next)}
                      placeholder="e.g. 24/7 Security, Rooftop Garden..."
                    />
                  )}
                  {showBn && (
                    <TagListInput
                      label="Amenities & Feature Tags (বাংলা)"
                      required
                      values={form.amenitiesBn}
                      onChange={(next) => setField("amenitiesBn", next)}
                      placeholder="যেমন: ২৪/৭ নিরাপত্তা, ছাদ বাগান..."
                    />
                  )}
                </div>

                <div className={bilingualGridCls}>
                  {showEn && (
                    <TagListInput
                      label="Key Specs Highlights (EN)"
                      required
                      values={form.specsEn}
                      onChange={(next) => setField("specsEn", next)}
                      placeholder="e.g. Superior Materials..."
                    />
                  )}
                  {showBn && (
                    <TagListInput
                      label="Key Specs Highlights (বাংলা)"
                      required
                      values={form.specsBn}
                      onChange={(next) => setField("specsBn", next)}
                      placeholder="যেমন: উন্নত নির্মাণসামগ্রী..."
                    />
                  )}
                </div>

                <div className={bilingualGridCls}>
                  {showEn && (
                    <TagListInput
                      label="Floor Highlights (EN)"
                      required
                      values={form.floorHighlightsEn}
                      onChange={(next) => setField("floorHighlightsEn", next)}
                      placeholder="e.g. Cross-ventilated layout..."
                    />
                  )}
                  {showBn && (
                    <TagListInput
                      label="Floor Highlights (বাংলা)"
                      required
                      values={form.floorHighlightsBn}
                      onChange={(next) => setField("floorHighlightsBn", next)}
                      placeholder="যেমন: পর্যাপ্ত আলো-বাতাস..."
                    />
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: GALLERY & FLOOR PLANS */}
          {activeSection === "media-floor-plans" && (
            <div className="space-y-8">
              <GalleryDropzoneSection
                group="exterior"
                items={form.exteriorGallery}
                onChange={(next) => setField("exteriorGallery", next)}
                propertyId={propertyId}
                showEn={showEn}
                showBn={showBn}
              />

              <div className="border-t border-slate-100 pt-6">
                <GalleryDropzoneSection
                  group="interior"
                  items={form.interiorGallery}
                  onChange={(next) => setField("interiorGallery", next)}
                  propertyId={propertyId}
                  showEn={showEn}
                  showBn={showBn}
                />
              </div>

              {/* Floor Plans */}
              <div className="space-y-4 border-t border-slate-100 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1648]">
                      Floor Plans{" "}
                      <span className="ml-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                        {form.floorPlans.length}
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      Add unit floor plan layouts, dimensions, and room counts.
                    </p>
                  </div>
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

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {form.floorPlans.map((fp, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[12px] font-semibold text-[#0B1648]">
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
                          className="rounded-lg p-1 text-[#C81E2B] hover:bg-red-50"
                          aria-label="Remove floor plan"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <ImageUploadField
                        label="Floor Plan Drawing"
                        variant="floorplan"
                        propertyId={propertyId}
                        value={fp.image}
                        onChange={(url) => {
                          const next = [...form.floorPlans];
                          next[idx] = { ...next[idx], image: url };
                          setField("floorPlans", next);
                        }}
                      />

                      <div className="grid grid-cols-1 gap-2.5">
                      {showEn && (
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
                      )}
                      {showBn && (
                        <FormInput
                          label="Label (বাংলা)"
                          value={fp.labelBn}
                          onChange={(e) => {
                            const next = [...form.floorPlans];
                            next[idx] = { ...next[idx], labelBn: e.target.value };
                            setField("floorPlans", next);
                          }}
                          placeholder="e.g. টাইপ এ"
                        />
                      )}
                      {showEn && (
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
                      )}
                      {showBn && (
                        <FormInput
                          label="Size (বাংলা)"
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
                      )}
                      {showEn && (
                        <FormInput
                          label="Bedrooms (EN)"
                          value={fp.bedrooms}
                          onChange={(e) => {
                            const next = [...form.floorPlans];
                            next[idx] = { ...next[idx], bedrooms: e.target.value };
                            setField("floorPlans", next);
                          }}
                        />
                      )}
                      {showBn && (
                        <FormInput
                          label="Bedrooms (বাংলা)"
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
                      )}
                      {showEn && (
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
                      )}
                      {showBn && (
                        <FormInput
                          label="Bathrooms (বাংলা)"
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
                      )}
                      {showEn && (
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
                      )}
                      {showBn && (
                        <FormInput
                          label="Balconies (বাংলা)"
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
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {showEn && (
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
                      )}
                      {showBn && (
                        <div>
                          <label className="mb-1 block text-xs font-medium text-slate-700">
                            Highlights (বাংলা, one per line)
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
                      )}
                    </div>
                  </div>
                ))}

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
                    className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-4 text-center transition-colors hover:border-[#0B1648]/50 hover:bg-slate-50"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0B1648] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                      <Plus className="h-4 w-4" />
                    </div>
                    <span className="mt-2.5 text-[13px] font-medium text-slate-800">
                      Add Floor Plan
                    </span>
                    <span className="mt-1 inline-flex items-center rounded bg-slate-200/70 px-1.5 py-0.5 text-[10.5px] font-medium text-slate-600">
                      4:3 Floor Plan
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Card Footer Navigation */}
          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
            {prevSection ? (
              <button
                type="button"
                onClick={() => switchSection(prevSection.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {prevSection.label}
              </button>
            ) : (
              <span />
            )}

            {nextSection ? (
              <button
                type="button"
                onClick={() => switchSection(nextSection.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1648] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B1648]/90"
              >
                Next: {nextSection.label}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isPublishing}
                onClick={() => void handlePublishOrUpdate()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C81E2B]/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPublishing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                {isPublishing
                  ? "Publishing..."
                  : publicationStatus === "PUBLISHED"
                    ? "Update Property"
                    : "Publish Property"}
              </button>
            )}
          </div>
        </section>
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
