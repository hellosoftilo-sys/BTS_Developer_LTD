"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  FileText,
  Globe,
  Hammer,
  Home,
  Image as ImageIcon,
  Layers,
  Loader2,
  Map as MapIcon,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Send,
  Star,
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
type ActiveLang = "en" | "bn";

const SECTIONS: Array<{
  id: SectionId;
  label: string;
  badge?: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "basic-info",
    label: "Essentials",
    badge: "Required",
    subtitle: "Add the required details below to publish immediately. Everything else can be added anytime.",
    icon: Building2,
  },
  {
    id: "pricing-specs",
    label: "Specs & Size",
    badge: "Optional",
    subtitle: "Unit dimensions, building metrics, technical specs, and nearby landmarks.",
    icon: Layers,
  },
  {
    id: "description-amenities",
    label: "Description & Amenities",
    badge: "Optional",
    subtitle: "Project summary, detailed overview, amenities, and highlight tags.",
    icon: FileText,
  },
  {
    id: "media-floor-plans",
    label: "Gallery & Floor Plans",
    badge: "Optional",
    subtitle: "Exterior & interior photo galleries and unit floor plan layouts.",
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

const SPEC_KEY_METRICS = [
  {
    label: "Unit Size",
    enKey: "unitSizeEn",
    bnKey: "unitSizeBn",
    phEn: "e.g. 1,450 – 1,850 Sq. Ft.",
    phBn: "যেমন: ১,৪৫০ – ১,৮৫০ বর্গফুট",
  },
  {
    label: "Stories / Floors",
    enKey: "storiesEn",
    bnKey: "storiesBn",
    phEn: "e.g. G + 9 Stories",
    phBn: "যেমন: জি + ৯ তলা",
  },
  {
    label: "Total Units",
    enKey: "totalUnitsEn",
    bnKey: "totalUnitsBn",
    phEn: "e.g. 27 Apartments",
    phBn: "যেমন: ২৭টি অ্যাপার্টমেন্ট",
  },
  {
    label: "Land Area",
    enKey: "landAreaEn",
    bnKey: "landAreaBn",
    phEn: "e.g. 10 Katha",
    phBn: "যেমন: ১০ কাঠা",
  },
  {
    label: "Price / Sq. Ft.",
    enKey: "pricePerSqftEn",
    bnKey: "pricePerSqftBn",
    phEn: "e.g. BDT 6,500 / Sq. Ft.",
    phBn: "যেমন: ৬,৫০০ টাকা / বর্গফুট",
  },
  {
    label: "Bedrooms",
    enKey: "bedroomsEn",
    bnKey: "bedroomsBn",
    phEn: "e.g. 3 & 4 Beds",
    phBn: "যেমন: ৩ ও ৪ বেড",
  },
  {
    label: "Bathrooms",
    enKey: "bathroomsEn",
    bnKey: "bathroomsBn",
    phEn: "e.g. 3 Baths",
    phBn: "যেমন: ৩ বাথ",
  },
  {
    label: "Apartment Size Range",
    enKey: "apartmentSizeEn",
    bnKey: "apartmentSizeBn",
    phEn: "e.g. 1,450 Sq. Ft.",
    phBn: "যেমন: ১,৪৫০ বর্গফুট",
  },
  {
    label: "Building Height",
    enKey: "buildingHeightEn",
    bnKey: "buildingHeightBn",
    phEn: "e.g. 10 Storied",
    phBn: "যেমন: ১০ তলা",
  },
  {
    label: "Facing",
    enKey: "facingEn",
    bnKey: "facingBn",
    phEn: "e.g. South-East Facing",
    phBn: "যেমন: দক্ষিণ-পূর্ব মুখী",
  },
  {
    label: "Seismic Standard",
    enKey: "seismicStandardEn",
    bnKey: "seismicStandardBn",
    phEn: "e.g. BNBC Compliant Structure",
    phBn: "যেমন: বিএনবিসি মানদণ্ড অনুসরণকৃত",
  },
] as const;

const textareaCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-[13.5px] leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/15";

export function PropertyEditWorkspace({ propertyId }: PropertyEditWorkspaceProps) {
  const router = useRouter();
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [form, setForm] = useState<PropertyFormState>(() =>
    buildInitialPropertyFormState(null)
  );
  const [publicationStatus, setPublicationStatus] =
    useState<PropertyPublicationStatus>("DRAFT");
  const [slugTouched, setSlugTouched] = useState(false);
  const [isEditingSlug, setIsEditingSlug] = useState(false);
  const [showMapOptions, setShowMapOptions] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const [activeSection, setActiveSection] = useState<SectionId>("basic-info");
  const [activeLang, setActiveLang] = useState<ActiveLang>("en");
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

  const isBn = activeLang === "bn";

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fetchProperty = useCallback(
    async (showLoader = false) => {
      if (showLoader) {
        setIsInitialLoading(true);
        setLoadError(null);
      }
      try {
        const res = await fetch(
          `/api/properties/${encodeURIComponent(propertyId)}`,
          { cache: "no-store" }
        );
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
              setSlugTouched(Boolean(parsed.slug && !parsed.slug.startsWith("draft-")));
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
        setSlugTouched(Boolean(loaded.slug && !loaded.slug.startsWith("draft-")));
        isDirtyRef.current = false;
        setAutoSaveStatus("idle");
      } catch {
        setLoadError("Unable to reach server while loading property.");
      } finally {
        setIsInitialLoading(false);
      }
    },
    [propertyId]
  );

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
      const res = await fetch(
        `/api/properties/${encodeURIComponent(propertyId)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal,
        }
      );

      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (!res.ok || json.success === false) {
        setAutoSaveStatus("error");
        setSaveErrorText(json.message || "Auto-save failed");
        return;
      }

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

  const scheduleAutoSave = useCallback(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      void performAutoSave();
    }, 1500);
  }, [performAutoSave]);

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

  const switchSection = (sectionId: SectionId, scrollToTop = true) => {
    setActiveSection(sectionId);
    if (scrollToTop) {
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
      // Ignore clipboard errors
    }
  };

  const publishChecklist = useMemo(() => {
    const hasTitle =
      Boolean(form.titleEn.trim()) &&
      form.titleEn.trim().toLowerCase() !== "untitled property";
    const hasCover = Boolean(form.image.trim());
    const hasLocation = Boolean(form.locationEn.trim());
    const hasTypeAndStage = Boolean(form.category && form.status);
    return {
      items: [
        { key: "cover", label: "Cover Photo", done: hasCover },
        { key: "title", label: "Project Title", done: hasTitle },
        { key: "location", label: "Location", done: hasLocation },
        { key: "type", label: "Type & Stage", done: hasTypeAndStage },
      ],
      ready: hasTitle && hasCover && hasLocation && hasTypeAndStage,
    };
  }, [form.titleEn, form.image, form.locationEn, form.category, form.status]);

  const handlePublishOrUpdate = async () => {
    setValidationError(null);
    const result = validateAndBuildPublishPayload(formRef.current);
    if ("error" in result && result.error) {
      setValidationError(result.error);
      setActiveLang("en");
      switchSection(result.sectionId);
      showToast("error", result.error);
      return;
    }

    if (!result.payload) return;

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
        router.refresh();
        showToast(
          "success",
          publicationStatus === "PUBLISHED"
            ? "Property updated successfully."
            : "Property published! You can add more details anytime."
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

  const displayTitle =
    (isBn ? form.titleBn || form.titleEn : form.titleEn) || "Untitled Property";

  return (
    <div className="relative pb-20">
      {/* Clean Sticky Header */}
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
              <h1 className="truncate text-base font-bold text-[#0B1648] sm:text-lg">
                {displayTitle}
              </h1>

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
            {/* Auto-Save Status */}
            <div className="flex items-center text-xs font-medium">
              {autoSaveStatus === "saving" && (
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0B1648]" />
                  Saving...
                </span>
              )}
              {autoSaveStatus === "dirty" && (
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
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
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                publishChecklist.ready
                  ? "bg-[#0B1648] hover:bg-[#0B1648]/90"
                  : "bg-slate-400 hover:bg-slate-500"
              }`}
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

        {/* Section Tabs + Clean 2-Way Language Switcher */}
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
                    <span>{sec.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Clean English / Bangla Switcher (Never Mixed) */}
            <div className="my-1.5 flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <div
                role="group"
                aria-label="Content language"
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold"
              >
                <button
                  type="button"
                  onClick={() => setActiveLang("en")}
                  className={`rounded-md px-3 py-1 transition-colors ${
                    activeLang === "en"
                      ? "bg-[#0B1648] text-white"
                      : "text-slate-600 hover:text-[#0B1648]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLang("bn")}
                  className={`font-bn rounded-md px-3 py-1 transition-colors ${
                    activeLang === "bn"
                      ? "bg-[#C81E2B] text-white"
                      : "text-slate-600 hover:text-[#C81E2B]"
                  }`}
                >
                  বাংলা
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Publish Readiness Strip (shown for Drafts so user knows exact required items) */}
        {publicationStatus === "DRAFT" && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">
                Required to Publish:
              </span>
              {publishChecklist.items.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveLang("en");
                    switchSection("basic-info", true);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                    item.done
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {item.done ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  )}
                  {item.label}
                </button>
              ))}
            </div>
            {publishChecklist.ready && (
              <span className="text-xs font-semibold text-emerald-700">
                Ready to publish!
              </span>
            )}
          </div>
        )}

        {/* Bangla Mode Helper Banner */}
        {isBn && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-100 bg-red-50/50 px-4 py-2.5 text-xs text-slate-700">
            <span>
              <strong className="font-semibold text-[#C81E2B]">বাংলা মোড:</strong>{" "}
              Bangla translations are optional — you can publish in English first and add Bangla anytime.
            </span>
            <button
              type="button"
              onClick={() => setActiveLang("en")}
              className="font-semibold text-[#0B1648] underline-offset-2 hover:underline"
            >
              Switch to English
            </button>
          </div>
        )}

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

        {/* Focused Section Card */}
        <section
          id="section-workspace-card"
          className="scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-[#0B1648]">
                  {activeSectionMeta.label}
                </h2>
                {activeSectionMeta.badge && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      activeSectionMeta.badge === "Required"
                        ? "bg-red-50 text-[#C81E2B]"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {activeSectionMeta.badge}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                {activeSectionMeta.subtitle}
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500">
              {isBn ? "বাংলা" : "English"}
            </span>
          </div>

          {/* ── TAB 1: ESSENTIALS (REQUIRED TO PUBLISH) ── */}
          {activeSection === "basic-info" && (
            <div className="space-y-8">
              {/* Top Row: Cover Photo + Core Identity */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <CoverHeroUpload
                    value={form.image}
                    onChange={(url) => setField("image", url)}
                    propertyId={propertyId}
                    projectTitle={form.titleEn}
                  />
                </div>

                <div className="space-y-5 lg:col-span-7">
                  {/* Project Title */}
                  {!isBn ? (
                    <div className="space-y-2">
                      <FormInput
                        label="Project Title"
                        required
                        value={form.titleEn}
                        onChange={(e) => handleTitleEnChange(e.target.value)}
                        placeholder="e.g. BTS Home Garden"
                      />

                      {/* Inline Compact URL Slug */}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-1.5 text-xs">
                        {!isEditingSlug ? (
                          <>
                            <span className="truncate text-slate-500">
                              URL:{" "}
                              <code className="font-mono text-[#0B1648]">
                                /properties/{form.slug || "auto-generated"}
                              </code>
                            </span>
                            <button
                              type="button"
                              onClick={() => setIsEditingSlug(true)}
                              className="inline-flex items-center gap-1 font-semibold text-[#0B1648] hover:underline"
                            >
                              <Pencil className="h-3 w-3" />
                              Edit slug
                            </button>
                          </>
                        ) : (
                          <div className="flex w-full items-center gap-2">
                            <span className="text-slate-500">/properties/</span>
                            <input
                              type="text"
                              value={form.slug}
                              onChange={(e) => {
                                setSlugTouched(true);
                                setField("slug", slugify(e.target.value));
                              }}
                              placeholder="bts-home-garden"
                              className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs text-slate-900 focus:border-[#0B1648] focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setSlugTouched(false);
                                setField("slug", slugify(form.titleEn));
                              }}
                              className="text-slate-500 hover:text-slate-800"
                            >
                              Reset
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsEditingSlug(false)}
                              className="rounded bg-[#0B1648] px-2.5 py-1 font-semibold text-white"
                            >
                              Done
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <FormInput
                      label="Project Title (বাংলা)"
                      value={form.titleBn}
                      onChange={(e) => setField("titleBn", e.target.value)}
                      placeholder={
                        form.titleEn
                          ? `English: ${form.titleEn}`
                          : "যেমন: বিটিএস হোম গার্ডেন"
                      }
                    />
                  )}

                  {/* Short Location */}
                  {!isBn ? (
                    <FormInput
                      label="Location"
                      required
                      value={form.locationEn}
                      onChange={(e) => setField("locationEn", e.target.value)}
                      placeholder="e.g. Feni Sadar, Feni"
                    />
                  ) : (
                    <FormInput
                      label="Location (বাংলা)"
                      value={form.locationBn}
                      onChange={(e) => setField("locationBn", e.target.value)}
                      placeholder={
                        form.locationEn
                          ? `English: ${form.locationEn}`
                          : "যেমন: ফেনী সদর, ফেনী"
                      }
                    />
                  )}

                  {/* Project Type & Construction Stage Pills */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-[13px] font-medium text-slate-700">
                        Project Type <span className="text-[#C81E2B]">*</span>
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {PROJECT_TYPE_PILLS.map((opt) => {
                          const Icon = opt.icon;
                          const active = form.category === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setField("category", opt.value)}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-[#0B1648] bg-[#0B1648] text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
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
                      <label className="mb-2 block text-[13px] font-medium text-slate-700">
                        Construction Stage{" "}
                        <span className="text-[#C81E2B]">*</span>
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {CONSTRUCTION_STAGE_PILLS.map((opt) => {
                          const Icon = opt.icon;
                          const active = form.status === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setField("status", opt.value)}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-[#C81E2B] bg-[#C81E2B] text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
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

                  {/* Featured Toggle */}
                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-colors hover:bg-slate-100/70">
                    <span className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                      <Star
                        className={`h-4 w-4 ${
                          form.isFeatured
                            ? "fill-amber-400 text-amber-500"
                            : "text-slate-400"
                        }`}
                      />
                      <span>Feature this property on Homepage</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) => setField("isFeatured", e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0B1648] focus:ring-[#0B1648]"
                    />
                  </label>
                </div>
              </div>

              {/* Optional Handover & Address */}
              <div className="space-y-4 border-t border-slate-100 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Optional Details
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {!isBn ? (
                    <>
                      <FormInput
                        label="Full Address"
                        value={form.addressEn}
                        onChange={(e) => setField("addressEn", e.target.value)}
                        placeholder="Plot / Road / Area"
                      />
                      <FormInput
                        label="Handover Date"
                        value={form.handoverDateEn}
                        onChange={(e) =>
                          setField("handoverDateEn", e.target.value)
                        }
                        placeholder="e.g. December 2027"
                      />
                    </>
                  ) : (
                    <>
                      <FormInput
                        label="Full Address (বাংলা)"
                        value={form.addressBn}
                        onChange={(e) => setField("addressBn", e.target.value)}
                        placeholder={
                          form.addressEn
                            ? `English: ${form.addressEn}`
                            : "প্লট / রোড / এলাকা"
                        }
                      />
                      <FormInput
                        label="Handover Date (বাংলা)"
                        value={form.handoverDateBn}
                        onChange={(e) =>
                          setField("handoverDateBn", e.target.value)
                        }
                        placeholder={
                          form.handoverDateEn
                            ? `English: ${form.handoverDateEn}`
                            : "যেমন: ডিসেম্বর ২০২৭"
                        }
                      />
                    </>
                  )}
                </div>

                {/* Collapsible Map & Coordinates */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/50">
                  <button
                    type="button"
                    onClick={() => setShowMapOptions((v) => !v)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-slate-700 hover:text-[#0B1648]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#C81E2B]" />
                      Map Coordinates &amp; Google Maps Links (Optional)
                    </span>
                    {showMapOptions ? (
                      <ChevronUp className="h-4 w-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    )}
                  </button>

                  {showMapOptions && (
                    <div className="space-y-4 border-t border-slate-200 bg-white p-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormInput
                          label="Latitude"
                          value={form.lat}
                          onChange={(e) => setField("lat", e.target.value)}
                          placeholder="23.0159"
                        />
                        <FormInput
                          label="Longitude"
                          value={form.lng}
                          onChange={(e) => setField("lng", e.target.value)}
                          placeholder="91.3976"
                        />
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <FormInput
                          label="Google Maps Embed URL"
                          value={form.googleMapsEmbedUrl}
                          onChange={(e) =>
                            setField("googleMapsEmbedUrl", e.target.value)
                          }
                          placeholder="https://www.google.com/maps/embed?..."
                        />
                        <FormInput
                          label="Google Maps Direct URL"
                          value={form.googleMapsDirectUrl}
                          onChange={(e) =>
                            setField("googleMapsDirectUrl", e.target.value)
                          }
                          placeholder="https://maps.google.com/?q=..."
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ── TAB 2: SPECS & SIZE (OPTIONAL) ── */}
          {activeSection === "pricing-specs" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SPEC_KEY_METRICS.map((field) => {
                  const activeKey = isBn ? field.bnKey : field.enKey;
                  const enRef = form[field.enKey];
                  return (
                    <FormInput
                      key={field.enKey}
                      label={isBn ? `${field.label} (বাংলা)` : field.label}
                      value={form[activeKey]}
                      onChange={(e) => setField(activeKey, e.target.value)}
                      placeholder={
                        isBn
                          ? enRef
                            ? `English: ${enRef}`
                            : field.phBn
                          : field.phEn
                      }
                    />
                  );
                })}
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

                {form.specifications.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-5 text-center text-xs text-slate-500">
                    No technical specifications added yet. You can add them anytime.
                  </p>
                ) : (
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
                                categoryTitleEn:
                                  SPEC_CATEGORY_META[key].titleEn,
                                categoryTitleBn:
                                  SPEC_CATEGORY_META[key].titleBn,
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

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {!isBn ? (
                            <>
                              <FormInput
                                label="Label"
                                value={spec.labelEn}
                                placeholder="e.g. Foundation"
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
                                label="Detail"
                                value={spec.detailEn}
                                placeholder="e.g. Cast-in-situ RCC Pile"
                                onChange={(e) => {
                                  const next = [...form.specifications];
                                  next[idx] = {
                                    ...next[idx],
                                    detailEn: e.target.value,
                                  };
                                  setField("specifications", next);
                                }}
                              />
                            </>
                          ) : (
                            <>
                              <FormInput
                                label="Label (বাংলা)"
                                value={spec.labelBn}
                                placeholder={
                                  spec.labelEn
                                    ? `English: ${spec.labelEn}`
                                    : "যেমন: ফাউন্ডেশন"
                                }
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
                                label="Detail (বাংলা)"
                                value={spec.detailBn}
                                placeholder={
                                  spec.detailEn
                                    ? `English: ${spec.detailEn}`
                                    : "বিস্তারিত..."
                                }
                                onChange={(e) => {
                                  const next = [...form.specifications];
                                  next[idx] = {
                                    ...next[idx],
                                    detailBn: e.target.value,
                                  };
                                  setField("specifications", next);
                                }}
                              />
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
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
                        {
                          nameEn: "",
                          nameBn: "",
                          distanceEn: "",
                          distanceBn: "",
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Landmark
                  </button>
                </div>

                {form.nearbyLandmarks.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-5 text-center text-xs text-slate-500">
                    No nearby landmarks added yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {form.nearbyLandmarks.map((lm, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:flex-row sm:items-end"
                      >
                        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                          {!isBn ? (
                            <>
                              <FormInput
                                label="Landmark Name"
                                value={lm.nameEn}
                                placeholder="e.g. Feni Government College"
                                onChange={(e) => {
                                  const next = [...form.nearbyLandmarks];
                                  next[idx] = {
                                    ...next[idx],
                                    nameEn: e.target.value,
                                  };
                                  setField("nearbyLandmarks", next);
                                }}
                              />
                              <FormInput
                                label="Distance"
                                value={lm.distanceEn}
                                placeholder="e.g. 5 mins walk"
                                onChange={(e) => {
                                  const next = [...form.nearbyLandmarks];
                                  next[idx] = {
                                    ...next[idx],
                                    distanceEn: e.target.value,
                                  };
                                  setField("nearbyLandmarks", next);
                                }}
                              />
                            </>
                          ) : (
                            <>
                              <FormInput
                                label="Landmark Name (বাংলা)"
                                value={lm.nameBn}
                                placeholder={
                                  lm.nameEn
                                    ? `English: ${lm.nameEn}`
                                    : "যেমন: ফেনী সরকারি কলেজ"
                                }
                                onChange={(e) => {
                                  const next = [...form.nearbyLandmarks];
                                  next[idx] = {
                                    ...next[idx],
                                    nameBn: e.target.value,
                                  };
                                  setField("nearbyLandmarks", next);
                                }}
                              />
                              <FormInput
                                label="Distance (বাংলা)"
                                value={lm.distanceBn}
                                placeholder={
                                  lm.distanceEn
                                    ? `English: ${lm.distanceEn}`
                                    : "যেমন: ৫ মিনিট হাঁটার পথ"
                                }
                                onChange={(e) => {
                                  const next = [...form.nearbyLandmarks];
                                  next[idx] = {
                                    ...next[idx],
                                    distanceBn: e.target.value,
                                  };
                                  setField("nearbyLandmarks", next);
                                }}
                              />
                            </>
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
                )}
              </div>
            </div>
          )}

          {/* ── TAB 3: DESCRIPTION & AMENITIES (OPTIONAL) ── */}
          {activeSection === "description-amenities" && (
            <div className="space-y-6">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {isBn ? "Short Summary (বাংলা)" : "Short Summary"}
                </label>
                <textarea
                  rows={3}
                  value={isBn ? form.summaryBn : form.summaryEn}
                  onChange={(e) =>
                    setField(isBn ? "summaryBn" : "summaryEn", e.target.value)
                  }
                  placeholder={
                    isBn
                      ? form.summaryEn
                        ? `English: ${form.summaryEn}`
                        : "প্রকল্পের সংক্ষিপ্ত সারসংক্ষেপ..."
                      : "Concise summary shown on property cards..."
                  }
                  className={textareaCls}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {isBn ? "Full Description (বাংলা)" : "Full Description"}
                </label>
                <textarea
                  rows={5}
                  value={isBn ? form.descriptionBn : form.descriptionEn}
                  onChange={(e) =>
                    setField(
                      isBn ? "descriptionBn" : "descriptionEn",
                      e.target.value
                    )
                  }
                  placeholder={
                    isBn
                      ? form.descriptionEn
                        ? `English: ${form.descriptionEn}`
                        : "প্রকল্পের বিস্তারিত বিবরণ..."
                      : "Detailed architectural & lifestyle description..."
                  }
                  className={textareaCls}
                />
              </div>

              <div className="space-y-5 border-t border-slate-100 pt-6">
                <TagListInput
                  label={
                    isBn
                      ? "Amenities & Features (বাংলা)"
                      : "Amenities & Features"
                  }
                  values={isBn ? form.amenitiesBn : form.amenitiesEn}
                  onChange={(next) =>
                    setField(isBn ? "amenitiesBn" : "amenitiesEn", next)
                  }
                  placeholder={
                    isBn
                      ? "যেমন: ২৪/৭ নিরাপত্তা, ছাদ বাগান..."
                      : "e.g. 24/7 Security, Rooftop Garden..."
                  }
                />

                <TagListInput
                  label={
                    isBn ? "Key Specs Highlights (বাংলা)" : "Key Specs Highlights"
                  }
                  values={isBn ? form.specsBn : form.specsEn}
                  onChange={(next) =>
                    setField(isBn ? "specsBn" : "specsEn", next)
                  }
                  placeholder={
                    isBn
                      ? "যেমন: উন্নত নির্মাণসামগ্রী..."
                      : "e.g. Superior Materials, Earthquake Resistant..."
                  }
                />

                <TagListInput
                  label={isBn ? "Floor Highlights (বাংলা)" : "Floor Highlights"}
                  values={
                    isBn ? form.floorHighlightsBn : form.floorHighlightsEn
                  }
                  onChange={(next) =>
                    setField(
                      isBn ? "floorHighlightsBn" : "floorHighlightsEn",
                      next
                    )
                  }
                  placeholder={
                    isBn
                      ? "যেমন: পর্যাপ্ত আলো-বাতাস..."
                      : "e.g. Cross-ventilated layout, Spacious balconies..."
                  }
                />
              </div>
            </div>
          )}

          {/* ── TAB 4: GALLERY & FLOOR PLANS (OPTIONAL) ── */}
          {activeSection === "media-floor-plans" && (
            <div className="space-y-8">
              <GalleryDropzoneSection
                group="exterior"
                items={form.exteriorGallery}
                onChange={(next) => setField("exteriorGallery", next)}
                propertyId={propertyId}
                showEn={!isBn}
                showBn={isBn}
              />

              <div className="border-t border-slate-100 pt-6">
                <GalleryDropzoneSection
                  group="interior"
                  items={form.interiorGallery}
                  onChange={(next) => setField("interiorGallery", next)}
                  propertyId={propertyId}
                  showEn={!isBn}
                  showBn={isBn}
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
                      Add unit floor plan drawings, sizes, and room counts.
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
                        <FormInput
                          label={isBn ? "Label (বাংলা)" : "Label"}
                          value={isBn ? fp.labelBn : fp.labelEn}
                          onChange={(e) => {
                            const next = [...form.floorPlans];
                            next[idx] = isBn
                              ? { ...next[idx], labelBn: e.target.value }
                              : { ...next[idx], labelEn: e.target.value };
                            setField("floorPlans", next);
                          }}
                          placeholder={isBn ? "যেমন: টাইপ এ" : "e.g. Type A"}
                        />
                        <FormInput
                          label={isBn ? "Size (বাংলা)" : "Size"}
                          value={isBn ? fp.sizeSqFtBn : fp.sizeSqFt}
                          onChange={(e) => {
                            const next = [...form.floorPlans];
                            next[idx] = isBn
                              ? { ...next[idx], sizeSqFtBn: e.target.value }
                              : { ...next[idx], sizeSqFt: e.target.value };
                            setField("floorPlans", next);
                          }}
                          placeholder={isBn ? "১,৪৫০ বর্গফুট" : "1,450 Sq. Ft."}
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <FormInput
                            label={isBn ? "বেড" : "Beds"}
                            value={isBn ? fp.bedroomsBn : fp.bedrooms}
                            onChange={(e) => {
                              const next = [...form.floorPlans];
                              next[idx] = isBn
                                ? { ...next[idx], bedroomsBn: e.target.value }
                                : { ...next[idx], bedrooms: e.target.value };
                              setField("floorPlans", next);
                            }}
                            placeholder="3"
                          />
                          <FormInput
                            label={isBn ? "বাথ" : "Baths"}
                            value={isBn ? fp.bathroomsBn : fp.bathrooms}
                            onChange={(e) => {
                              const next = [...form.floorPlans];
                              next[idx] = isBn
                                ? { ...next[idx], bathroomsBn: e.target.value }
                                : { ...next[idx], bathrooms: e.target.value };
                              setField("floorPlans", next);
                            }}
                            placeholder="3"
                          />
                          <FormInput
                            label={isBn ? "বারান্দা" : "Balcony"}
                            value={isBn ? fp.balconiesBn : fp.balconies}
                            onChange={(e) => {
                              const next = [...form.floorPlans];
                              next[idx] = isBn
                                ? { ...next[idx], balconiesBn: e.target.value }
                                : { ...next[idx], balconies: e.target.value };
                              setField("floorPlans", next);
                            }}
                            placeholder="2"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          {isBn
                            ? "Highlights (বাংলা, প্রতি লাইনে একটি)"
                            : "Highlights (one per line)"}
                        </label>
                        <textarea
                          rows={2}
                          value={joinLines(
                            isBn ? fp.highlightsBn : fp.highlightsEn
                          )}
                          onChange={(e) => {
                            const next = [...form.floorPlans];
                            next[idx] = isBn
                              ? {
                                  ...next[idx],
                                  highlightsBn: splitLines(e.target.value),
                                }
                              : {
                                  ...next[idx],
                                  highlightsEn: splitLines(e.target.value),
                                };
                            setField("floorPlans", next);
                          }}
                          className={textareaCls}
                        />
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
                    className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-4 text-center transition-colors hover:border-[#0B1648]/50 hover:bg-slate-50"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0B1648] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                      <Plus className="h-4 w-4" />
                    </div>
                    <span className="mt-2.5 text-[13px] font-medium text-slate-800">
                      Add Floor Plan
                    </span>
                    <span className="mt-1 inline-flex items-center rounded bg-slate-200/70 px-1.5 py-0.5 text-[10.5px] font-medium text-slate-600">
                      4:3 Drawing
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

            <div className="flex items-center gap-2.5">
              {nextSection && (
                <button
                  type="button"
                  onClick={() => switchSection(nextSection.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50"
                >
                  Optional: {nextSection.label}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                disabled={isPublishing}
                onClick={() => void handlePublishOrUpdate()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1648] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B1648]/90 disabled:cursor-not-allowed disabled:opacity-60"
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
                    : "Publish Now"}
              </button>
            </div>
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
