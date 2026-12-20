"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import {
  createPropertyAction,
  updatePropertyAction,
} from "../../../../services/custom/property.service";
import type {
  IProperty,
  IPropertyFloorPlan,
  IPropertyGalleryItem,
  IPropertyLandmark,
  IPropertySpecificationGroup,
  IPropertySpecificationItem,
  IUpsertPropertyPayload,
  PropertyCategory,
  PropertyStatus,
  SpecificationCategoryKey,
} from "../../../../types/property.types";
import { FormInput } from "../../../common/form/FormInput";
import { FormSelect, type ISelectOption } from "../../../common/form/FormSelect";
import { SubmitButton } from "../../../common/form/SubmitButton";
import { ImageUploadField } from "./ImageUploadField";

type TabId =
  | "basics"
  | "overview"
  | "location"
  | "gallery"
  | "floorPlans"
  | "specifications";

const TABS: Array<{ id: TabId; label: string }> = [
  { id: "basics", label: "1. Basics" },
  { id: "overview", label: "2. Overview" },
  { id: "location", label: "3. Location" },
  { id: "gallery", label: "4. Gallery" },
  { id: "floorPlans", label: "5. Floor Plans" },
  { id: "specifications", label: "6. Specs" },
];

const CATEGORY_OPTIONS: ISelectOption[] = [
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Land", value: "land" },
];

const STATUS_OPTIONS: ISelectOption[] = [
  { label: "Ongoing", value: "ongoing" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Ready", value: "ready" },
];

const SPEC_CATEGORY_META: Record<
  SpecificationCategoryKey,
  { titleEn: string; titleBn: string }
> = {
  structureSafety: {
    titleEn: "Structure & Safety",
    titleBn: "কাঠামো ও নিরাপত্তা",
  },
  interiorFinish: {
    titleEn: "Interior Finish",
    titleBn: "অভ্যন্তরীণ ফিনিশিং",
  },
  elevatorsUtilities: {
    titleEn: "Elevators & Utilities",
    titleBn: "লিফট ও ইউটিলিটি",
  },
  securityLifestyle: {
    titleEn: "Security & Lifestyle",
    titleBn: "নিরাপত্তা ও লাইফস্টাইল",
  },
};

const SPEC_CATEGORY_OPTIONS: ISelectOption[] = (
  Object.keys(SPEC_CATEGORY_META) as SpecificationCategoryKey[]
).map((key) => ({
  value: key,
  label: SPEC_CATEGORY_META[key].titleEn,
}));

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const splitLines = (text: string): string[] =>
  text
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

const joinLines = (items?: string[]): string =>
  Array.isArray(items) ? items.join("\n") : "";

const flattenSpecifications = (
  specs?: IPropertySpecificationGroup[] | IPropertySpecificationItem[]
): IPropertySpecificationItem[] => {
  if (!Array.isArray(specs) || specs.length === 0) return [];
  const first = specs[0];
  if ("items" in first && Array.isArray(first.items)) {
    const groups = specs as IPropertySpecificationGroup[];
    return groups.flatMap((group) =>
      group.items.map((item) => ({
        categoryKey: group.key,
        categoryTitleEn: group.titleEn,
        categoryTitleBn: group.titleBn,
        labelEn: item.labelEn,
        labelBn: item.labelBn,
        detailEn: item.detailEn,
        detailBn: item.detailBn,
      }))
    );
  }
  return specs as IPropertySpecificationItem[];
};

interface FormState {
  slug: string;
  category: PropertyCategory;
  status: PropertyStatus;
  image: string;
  isFeatured: boolean;
  sortOrder: string;
  titleEn: string;
  titleBn: string;
  locationEn: string;
  locationBn: string;
  storiesEn: string;
  storiesBn: string;
  unitSizeEn: string;
  unitSizeBn: string;
  seismicStandardEn: string;
  seismicStandardBn: string;
  specsEnText: string;
  specsBnText: string;
  summaryEn: string;
  summaryBn: string;
  descriptionEn: string;
  descriptionBn: string;
  floorHighlightsEnText: string;
  floorHighlightsBnText: string;
  amenitiesEnText: string;
  amenitiesBnText: string;
  landAreaEn: string;
  landAreaBn: string;
  buildingHeightEn: string;
  buildingHeightBn: string;
  totalUnitsEn: string;
  totalUnitsBn: string;
  apartmentSizeEn: string;
  apartmentSizeBn: string;
  handoverDateEn: string;
  handoverDateBn: string;
  facingEn: string;
  facingBn: string;
  addressEn: string;
  addressBn: string;
  lat: string;
  lng: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectUrl: string;
  exteriorGallery: IPropertyGalleryItem[];
  interiorGallery: IPropertyGalleryItem[];
  floorPlans: IPropertyFloorPlan[];
  specifications: IPropertySpecificationItem[];
  nearbyLandmarks: IPropertyLandmark[];
}

const buildInitialState = (property?: IProperty | null): FormState => ({
  slug: property?.slug ?? "",
  category: property?.category ?? "residential",
  status: property?.status ?? "ongoing",
  image: property?.image ?? "",
  isFeatured: Boolean(property?.isFeatured),
  sortOrder: String(property?.sortOrder ?? 0),
  titleEn: property?.titleEn ?? "",
  titleBn: property?.titleBn ?? "",
  locationEn: property?.locationEn ?? "",
  locationBn: property?.locationBn ?? "",
  storiesEn: property?.storiesEn ?? "",
  storiesBn: property?.storiesBn ?? "",
  unitSizeEn: property?.unitSizeEn ?? "",
  unitSizeBn: property?.unitSizeBn ?? "",
  seismicStandardEn: property?.seismicStandardEn ?? "",
  seismicStandardBn: property?.seismicStandardBn ?? "",
  specsEnText: joinLines(property?.specsEn),
  specsBnText: joinLines(property?.specsBn),
  summaryEn: property?.summaryEn ?? "",
  summaryBn: property?.summaryBn ?? "",
  descriptionEn:
    property?.overview?.descriptionEn ?? property?.descriptionEn ?? "",
  descriptionBn:
    property?.overview?.descriptionBn ?? property?.descriptionBn ?? "",
  floorHighlightsEnText: joinLines(property?.floorHighlightsEn),
  floorHighlightsBnText: joinLines(property?.floorHighlightsBn),
  amenitiesEnText: joinLines(property?.amenitiesEn),
  amenitiesBnText: joinLines(property?.amenitiesBn),
  landAreaEn: property?.overview?.landAreaEn ?? property?.landAreaEn ?? "",
  landAreaBn: property?.overview?.landAreaBn ?? property?.landAreaBn ?? "",
  buildingHeightEn:
    property?.overview?.buildingHeightEn ?? property?.buildingHeightEn ?? "",
  buildingHeightBn:
    property?.overview?.buildingHeightBn ?? property?.buildingHeightBn ?? "",
  totalUnitsEn:
    property?.overview?.totalUnitsEn ?? property?.totalUnitsEn ?? "",
  totalUnitsBn:
    property?.overview?.totalUnitsBn ?? property?.totalUnitsBn ?? "",
  apartmentSizeEn:
    property?.overview?.apartmentSizeEn ?? property?.apartmentSizeEn ?? "",
  apartmentSizeBn:
    property?.overview?.apartmentSizeBn ?? property?.apartmentSizeBn ?? "",
  handoverDateEn:
    property?.overview?.handoverDateEn ?? property?.handoverDateEn ?? "",
  handoverDateBn:
    property?.overview?.handoverDateBn ?? property?.handoverDateBn ?? "",
  facingEn: property?.overview?.facingEn ?? property?.facingEn ?? "",
  facingBn: property?.overview?.facingBn ?? property?.facingBn ?? "",
  addressEn: property?.location?.addressEn ?? property?.addressEn ?? "",
  addressBn: property?.location?.addressBn ?? property?.addressBn ?? "",
  lat:
    property?.location?.lat !== undefined
      ? String(property.location.lat)
      : property?.lat !== undefined
        ? String(property.lat)
        : "23.0159",
  lng:
    property?.location?.lng !== undefined
      ? String(property.location.lng)
      : property?.lng !== undefined
        ? String(property.lng)
        : "91.3976",
  googleMapsEmbedUrl:
    property?.location?.googleMapsEmbedUrl ??
    property?.googleMapsEmbedUrl ??
    "",
  googleMapsDirectUrl:
    property?.location?.googleMapsDirectUrl ??
    property?.googleMapsDirectUrl ??
    "",
  exteriorGallery: property?.gallery?.exterior ?? [],
  interiorGallery: property?.gallery?.interior ?? [],
  floorPlans: property?.floorPlans ?? [],
  specifications: flattenSpecifications(property?.specifications),
  nearbyLandmarks:
    property?.location?.nearbyLandmarks ?? property?.nearbyLandmarks ?? [],
});

export interface PropertyFormModalProps {
  isOpen: boolean;
  property: IProperty | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export function PropertyFormModal({
  isOpen,
  property,
  onClose,
  onSaved,
}: PropertyFormModalProps) {
  const isEdit = Boolean(property?.id);
  const [activeTab, setActiveTab] = useState<TabId>("basics");
  const [form, setForm] = useState<FormState>(() => buildInitialState(property));
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validateAndBuildPayload = (): IUpsertPropertyPayload | null => {
    const requiredText: Array<[string, string, TabId]> = [
      [form.titleEn, "Title (EN)", "basics"],
      [form.titleBn, "Title (BN)", "basics"],
      [form.slug, "Slug", "basics"],
      [form.image, "Cover Image URL", "basics"],
      [form.locationEn, "Location (EN)", "basics"],
      [form.locationBn, "Location (BN)", "basics"],
      [form.storiesEn, "Stories (EN)", "basics"],
      [form.storiesBn, "Stories (BN)", "basics"],
      [form.unitSizeEn, "Unit Size (EN)", "basics"],
      [form.unitSizeBn, "Unit Size (BN)", "basics"],
      [form.seismicStandardEn, "Seismic Standard (EN)", "basics"],
      [form.seismicStandardBn, "Seismic Standard (BN)", "basics"],
      [form.summaryEn, "Summary (EN)", "overview"],
      [form.summaryBn, "Summary (BN)", "overview"],
      [form.descriptionEn, "Description (EN)", "overview"],
      [form.descriptionBn, "Description (BN)", "overview"],
      [form.landAreaEn, "Land Area (EN)", "overview"],
      [form.landAreaBn, "Land Area (BN)", "overview"],
      [form.buildingHeightEn, "Building Height (EN)", "overview"],
      [form.buildingHeightBn, "Building Height (BN)", "overview"],
      [form.totalUnitsEn, "Total Units (EN)", "overview"],
      [form.totalUnitsBn, "Total Units (BN)", "overview"],
      [form.apartmentSizeEn, "Apartment Size (EN)", "overview"],
      [form.apartmentSizeBn, "Apartment Size (BN)", "overview"],
      [form.handoverDateEn, "Handover Date (EN)", "overview"],
      [form.handoverDateBn, "Handover Date (BN)", "overview"],
      [form.facingEn, "Facing (EN)", "overview"],
      [form.facingBn, "Facing (BN)", "overview"],
      [form.addressEn, "Full Address (EN)", "location"],
      [form.addressBn, "Full Address (BN)", "location"],
    ];

    for (const [val, label, tab] of requiredText) {
      if (!val.trim()) {
        setActiveTab(tab);
        setErrorMessage(`${label} is required.`);
        return null;
      }
    }

    if (!/^[a-z0-9-]+$/.test(form.slug.trim())) {
      setActiveTab("basics");
      setErrorMessage("Slug must be lowercase kebab-case (a-z, 0-9, hyphens).");
      return null;
    }

    const specsEn = splitLines(form.specsEnText);
    const specsBn = splitLines(form.specsBnText);
    const floorHighlightsEn = splitLines(form.floorHighlightsEnText);
    const floorHighlightsBn = splitLines(form.floorHighlightsBnText);
    const amenitiesEn = splitLines(form.amenitiesEnText);
    const amenitiesBn = splitLines(form.amenitiesBnText);

    if (
      specsEn.length === 0 ||
      specsBn.length === 0 ||
      floorHighlightsEn.length === 0 ||
      floorHighlightsBn.length === 0 ||
      amenitiesEn.length === 0 ||
      amenitiesBn.length === 0
    ) {
      setActiveTab("overview");
      setErrorMessage(
        "Specs, Floor Highlights, and Amenities (both EN and BN) each require at least 1 item (one per line)."
      );
      return null;
    }

    const lat = Number(form.lat);
    const lng = Number(form.lng);
    if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
      setActiveTab("location");
      setErrorMessage("Latitude must be a number between -90 and 90.");
      return null;
    }
    if (!Number.isFinite(lng) || lng < -180 || lng > 180) {
      setActiveTab("location");
      setErrorMessage("Longitude must be a number between -180 and 180.");
      return null;
    }

    return {
      slug: form.slug.trim(),
      category: form.category,
      status: form.status,
      image: form.image.trim(),
      isFeatured: form.isFeatured,
      sortOrder: Number.isFinite(Number(form.sortOrder))
        ? Number(form.sortOrder)
        : 0,
      titleEn: form.titleEn.trim(),
      titleBn: form.titleBn.trim(),
      locationEn: form.locationEn.trim(),
      locationBn: form.locationBn.trim(),
      storiesEn: form.storiesEn.trim(),
      storiesBn: form.storiesBn.trim(),
      unitSizeEn: form.unitSizeEn.trim(),
      unitSizeBn: form.unitSizeBn.trim(),
      seismicStandardEn: form.seismicStandardEn.trim(),
      seismicStandardBn: form.seismicStandardBn.trim(),
      specsEn,
      specsBn,
      summaryEn: form.summaryEn.trim(),
      summaryBn: form.summaryBn.trim(),
      descriptionEn: form.descriptionEn.trim(),
      descriptionBn: form.descriptionBn.trim(),
      floorHighlightsEn,
      floorHighlightsBn,
      amenitiesEn,
      amenitiesBn,
      landAreaEn: form.landAreaEn.trim(),
      landAreaBn: form.landAreaBn.trim(),
      buildingHeightEn: form.buildingHeightEn.trim(),
      buildingHeightBn: form.buildingHeightBn.trim(),
      totalUnitsEn: form.totalUnitsEn.trim(),
      totalUnitsBn: form.totalUnitsBn.trim(),
      apartmentSizeEn: form.apartmentSizeEn.trim(),
      apartmentSizeBn: form.apartmentSizeBn.trim(),
      handoverDateEn: form.handoverDateEn.trim(),
      handoverDateBn: form.handoverDateBn.trim(),
      facingEn: form.facingEn.trim(),
      facingBn: form.facingBn.trim(),
      addressEn: form.addressEn.trim(),
      addressBn: form.addressBn.trim(),
      lat,
      lng,
      googleMapsEmbedUrl: form.googleMapsEmbedUrl.trim() || undefined,
      googleMapsDirectUrl: form.googleMapsDirectUrl.trim() || undefined,
      gallery: {
        exterior: form.exteriorGallery.map((g, idx) => ({
          url: g.url.trim(),
          captionEn: g.captionEn.trim(),
          captionBn: g.captionBn.trim(),
          sortOrder: idx,
        })),
        interior: form.interiorGallery.map((g, idx) => ({
          url: g.url.trim(),
          captionEn: g.captionEn.trim(),
          captionBn: g.captionBn.trim(),
          sortOrder: idx,
        })),
      },
      floorPlans: form.floorPlans.map((fp, idx) => ({
        labelEn: fp.labelEn.trim(),
        labelBn: fp.labelBn.trim(),
        sizeSqFt: fp.sizeSqFt.trim(),
        sizeSqFtBn: fp.sizeSqFtBn.trim(),
        bedrooms: fp.bedrooms.trim(),
        bedroomsBn: fp.bedroomsBn.trim(),
        bathrooms: fp.bathrooms.trim(),
        bathroomsBn: fp.bathroomsBn.trim(),
        balconies: fp.balconies.trim(),
        balconiesBn: fp.balconiesBn.trim(),
        image: fp.image.trim(),
        highlightsEn: fp.highlightsEn.filter(Boolean),
        highlightsBn: fp.highlightsBn.filter(Boolean),
        sortOrder: idx,
      })),
      specifications: form.specifications.map((s, idx) => ({
        categoryKey: s.categoryKey,
        categoryTitleEn: SPEC_CATEGORY_META[s.categoryKey].titleEn,
        categoryTitleBn: SPEC_CATEGORY_META[s.categoryKey].titleBn,
        labelEn: s.labelEn.trim(),
        labelBn: s.labelBn.trim(),
        detailEn: s.detailEn.trim(),
        detailBn: s.detailBn.trim(),
        sortOrder: idx,
      })),
      nearbyLandmarks: form.nearbyLandmarks.map((lm, idx) => ({
        nameEn: lm.nameEn.trim(),
        nameBn: lm.nameBn.trim(),
        distanceEn: lm.distanceEn.trim(),
        distanceBn: lm.distanceBn.trim(),
        sortOrder: idx,
      })),
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const payload = validateAndBuildPayload();
    if (!payload) return;

    setIsSubmitting(true);
    try {
      const res = isEdit && property
        ? await updatePropertyAction(property.id, payload)
        : await createPropertyAction(payload);

      if (!res.success) {
        setErrorMessage(res.message || "Failed to save property.");
        return;
      }

      onSaved(
        isEdit
          ? `Property "${payload.titleEn}" updated successfully.`
          : `Property "${payload.titleEn}" created successfully.`
      );
      onClose();
    } catch {
      setErrorMessage("Unexpected error while saving property.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const textareaCls =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <h3
              id="property-modal-title"
              className="text-lg font-bold text-[#0B1648]"
            >
              {isEdit ? `Edit Property: ${property?.titleEn}` : "Add New Property"}
            </h3>
            <p className="text-xs text-slate-500">
              Bilingual (EN / BN) project details, media, floor plans, and technical specs.
            </p>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 px-6 py-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? "bg-[#0B1648] text-white"
                  : "text-slate-600 hover:bg-slate-200/70 hover:text-[#0B1648]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-5 overflow-y-auto p-6">
            {errorMessage && (
              <div
                role="alert"
                className="rounded-lg border border-[#C81E2B]/30 bg-red-50 px-4 py-3 text-sm font-medium text-[#C81E2B]"
              >
                {errorMessage}
              </div>
            )}

            {activeTab === "basics" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    label="Title (English)"
                    required
                    value={form.titleEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      setField("titleEn", val);
                      if (!slugTouched) setField("slug", slugify(val));
                    }}
                    placeholder="e.g. Home Garden"
                  />
                  <FormInput
                    label="Title (Bangla)"
                    required
                    value={form.titleBn}
                    onChange={(e) => setField("titleBn", e.target.value)}
                    placeholder="e.g. হোম গার্ডেন"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <FormInput
                    label="Slug"
                    required
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setField("slug", e.target.value.toLowerCase());
                    }}
                    placeholder="bts-home-garden"
                  />
                  <FormSelect
                    label="Category"
                    required
                    value={form.category}
                    onChange={(e) =>
                      setField("category", e.target.value as PropertyCategory)
                    }
                    options={CATEGORY_OPTIONS}
                  />
                  <FormSelect
                    label="Status"
                    required
                    value={form.status}
                    onChange={(e) =>
                      setField("status", e.target.value as PropertyStatus)
                    }
                    options={STATUS_OPTIONS}
                  />
                </div>

                <ImageUploadField
                  label="Cover Image"
                  variant="cover"
                  required
                  value={form.image}
                  onChange={(url) => setField("image", url)}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput
                    label="Location (English)"
                    required
                    value={form.locationEn}
                    onChange={(e) => setField("locationEn", e.target.value)}
                  />
                  <FormInput
                    label="Location (Bangla)"
                    required
                    value={form.locationBn}
                    onChange={(e) => setField("locationBn", e.target.value)}
                  />
                  <FormInput
                    label="Stories / Structure (EN)"
                    required
                    value={form.storiesEn}
                    onChange={(e) => setField("storiesEn", e.target.value)}
                  />
                  <FormInput
                    label="Stories / Structure (BN)"
                    required
                    value={form.storiesBn}
                    onChange={(e) => setField("storiesBn", e.target.value)}
                  />
                  <FormInput
                    label="Unit Size (EN)"
                    required
                    value={form.unitSizeEn}
                    onChange={(e) => setField("unitSizeEn", e.target.value)}
                  />
                  <FormInput
                    label="Unit Size (BN)"
                    required
                    value={form.unitSizeBn}
                    onChange={(e) => setField("unitSizeBn", e.target.value)}
                  />
                  <FormInput
                    label="Seismic Standard (EN)"
                    required
                    value={form.seismicStandardEn}
                    onChange={(e) => setField("seismicStandardEn", e.target.value)}
                  />
                  <FormInput
                    label="Seismic Standard (BN)"
                    required
                    value={form.seismicStandardBn}
                    onChange={(e) => setField("seismicStandardBn", e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) => setField("isFeatured", e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0B1648] focus:ring-[#0B1648]"
                    />
                    Featured Property
                  </label>
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-slate-700">
                      Sort Order
                    </label>
                    <input
                      type="number"
                      value={form.sortOrder}
                      onChange={(e) => setField("sortOrder", e.target.value)}
                      className="w-24 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "overview" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Summary (EN) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={form.summaryEn}
                      onChange={(e) => setField("summaryEn", e.target.value)}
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
                      className={textareaCls}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Overview Description (EN) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={form.descriptionEn}
                      onChange={(e) => setField("descriptionEn", e.target.value)}
                      className={textareaCls}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Overview Description (BN) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={form.descriptionBn}
                      onChange={(e) => setField("descriptionBn", e.target.value)}
                      className={textareaCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput label="Land Area (EN)" required value={form.landAreaEn} onChange={(e) => setField("landAreaEn", e.target.value)} />
                  <FormInput label="Land Area (BN)" required value={form.landAreaBn} onChange={(e) => setField("landAreaBn", e.target.value)} />
                  <FormInput label="Building Height (EN)" required value={form.buildingHeightEn} onChange={(e) => setField("buildingHeightEn", e.target.value)} />
                  <FormInput label="Building Height (BN)" required value={form.buildingHeightBn} onChange={(e) => setField("buildingHeightBn", e.target.value)} />
                  <FormInput label="Total Units (EN)" required value={form.totalUnitsEn} onChange={(e) => setField("totalUnitsEn", e.target.value)} />
                  <FormInput label="Total Units (BN)" required value={form.totalUnitsBn} onChange={(e) => setField("totalUnitsBn", e.target.value)} />
                  <FormInput label="Apartment Size (EN)" required value={form.apartmentSizeEn} onChange={(e) => setField("apartmentSizeEn", e.target.value)} />
                  <FormInput label="Apartment Size (BN)" required value={form.apartmentSizeBn} onChange={(e) => setField("apartmentSizeBn", e.target.value)} />
                  <FormInput label="Handover Date (EN)" required value={form.handoverDateEn} onChange={(e) => setField("handoverDateEn", e.target.value)} />
                  <FormInput label="Handover Date (BN)" required value={form.handoverDateBn} onChange={(e) => setField("handoverDateBn", e.target.value)} />
                  <FormInput label="Facing (EN)" required value={form.facingEn} onChange={(e) => setField("facingEn", e.target.value)} />
                  <FormInput label="Facing (BN)" required value={form.facingBn} onChange={(e) => setField("facingBn", e.target.value)} />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Key Specs (EN, one per line) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea rows={3} value={form.specsEnText} onChange={(e) => setField("specsEnText", e.target.value)} className={textareaCls} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Key Specs (BN, one per line) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea rows={3} value={form.specsBnText} onChange={(e) => setField("specsBnText", e.target.value)} className={textareaCls} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Floor Highlights (EN, one per line) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea rows={3} value={form.floorHighlightsEnText} onChange={(e) => setField("floorHighlightsEnText", e.target.value)} className={textareaCls} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Floor Highlights (BN, one per line) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea rows={3} value={form.floorHighlightsBnText} onChange={(e) => setField("floorHighlightsBnText", e.target.value)} className={textareaCls} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Amenities (EN, one per line) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea rows={3} value={form.amenitiesEnText} onChange={(e) => setField("amenitiesEnText", e.target.value)} className={textareaCls} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Amenities (BN, one per line) <span className="text-[#C81E2B]">*</span>
                    </label>
                    <textarea rows={3} value={form.amenitiesBnText} onChange={(e) => setField("amenitiesBnText", e.target.value)} className={textareaCls} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "location" && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormInput label="Address (EN)" required value={form.addressEn} onChange={(e) => setField("addressEn", e.target.value)} />
                  <FormInput label="Address (BN)" required value={form.addressBn} onChange={(e) => setField("addressBn", e.target.value)} />
                  <FormInput label="Latitude (-90 to 90)" required type="number" step="any" value={form.lat} onChange={(e) => setField("lat", e.target.value)} />
                  <FormInput label="Longitude (-180 to 180)" required type="number" step="any" value={form.lng} onChange={(e) => setField("lng", e.target.value)} />
                  <FormInput label="Google Maps Embed URL (Optional)" value={form.googleMapsEmbedUrl} onChange={(e) => setField("googleMapsEmbedUrl", e.target.value)} />
                  <FormInput label="Google Maps Direct URL (Optional)" value={form.googleMapsDirectUrl} onChange={(e) => setField("googleMapsDirectUrl", e.target.value)} />
                </div>

                <div className="space-y-3 border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-[#0B1648]">
                      Nearby Landmarks
                    </h4>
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

                  {form.nearbyLandmarks.map((lm, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-5">
                      <FormInput label="Name (EN)" value={lm.nameEn} onChange={(e) => {
                        const next = [...form.nearbyLandmarks];
                        next[idx] = { ...next[idx], nameEn: e.target.value };
                        setField("nearbyLandmarks", next);
                      }} />
                      <FormInput label="Name (BN)" value={lm.nameBn} onChange={(e) => {
                        const next = [...form.nearbyLandmarks];
                        next[idx] = { ...next[idx], nameBn: e.target.value };
                        setField("nearbyLandmarks", next);
                      }} />
                      <FormInput label="Distance (EN)" value={lm.distanceEn} onChange={(e) => {
                        const next = [...form.nearbyLandmarks];
                        next[idx] = { ...next[idx], distanceEn: e.target.value };
                        setField("nearbyLandmarks", next);
                      }} />
                      <FormInput label="Distance (BN)" value={lm.distanceBn} onChange={(e) => {
                        const next = [...form.nearbyLandmarks];
                        next[idx] = { ...next[idx], distanceBn: e.target.value };
                        setField("nearbyLandmarks", next);
                      }} />
                      <div className="flex items-end justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setField(
                              "nearbyLandmarks",
                              form.nearbyLandmarks.filter((_, i) => i !== idx)
                            )
                          }
                          className="rounded-lg p-2 text-[#C81E2B] hover:bg-red-50"
                          aria-label="Remove landmark"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "gallery" && (
              <div className="space-y-6">
                {(["exterior", "interior"] as const).map((groupKey) => {
                  const listKey =
                    groupKey === "exterior"
                      ? "exteriorGallery"
                      : "interiorGallery";
                  const items = form[listKey];
                  return (
                    <div key={groupKey} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold capitalize text-[#0B1648]">
                          {groupKey} Gallery ({items.length})
                        </h4>
                        <button
                          type="button"
                          onClick={() =>
                            setField(listKey, [
                              ...items,
                              { url: "", captionEn: "", captionBn: "" },
                            ])
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1648] hover:bg-slate-50"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add {groupKey} Image
                        </button>
                      </div>

                      {items.map((item, idx) => (
                        <div key={idx} className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-500">
                              Image #{idx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setField(
                                  listKey,
                                  items.filter((_, i) => i !== idx)
                                )
                              }
                              className="rounded p-1 text-[#C81E2B] hover:bg-red-50"
                              aria-label="Remove image"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <ImageUploadField
                            label="Image URL"
                            variant="gallery"
                            value={item.url}
                            onChange={(url) => {
                              const next = [...items];
                              next[idx] = { ...next[idx], url };
                              setField(listKey, next);
                            }}
                          />
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <FormInput
                              label="Caption (EN)"
                              value={item.captionEn}
                              onChange={(e) => {
                                const next = [...items];
                                next[idx] = { ...next[idx], captionEn: e.target.value };
                                setField(listKey, next);
                              }}
                            />
                            <FormInput
                              label="Caption (BN)"
                              value={item.captionBn}
                              onChange={(e) => {
                                const next = [...items];
                                next[idx] = { ...next[idx], captionBn: e.target.value };
                                setField(listKey, next);
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === "floorPlans" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-[#0B1648]">
                    Floor Plans ({form.floorPlans.length})
                  </h4>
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
                  <div key={idx} className="space-y-3 rounded-xl border border-slate-200 bg-white p-3.5">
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
                        className="rounded p-1 text-[#C81E2B] hover:bg-red-50"
                        aria-label="Remove floor plan"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <ImageUploadField
                      label="Floor Plan Image"
                      variant="floorplan"
                      value={fp.image}
                      onChange={(url) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], image: url };
                        setField("floorPlans", next);
                      }}
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <FormInput label="Label (EN)" value={fp.labelEn} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], labelEn: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Label (BN)" value={fp.labelBn} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], labelBn: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Size Sq.Ft (EN)" value={fp.sizeSqFt} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], sizeSqFt: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Size Sq.Ft (BN)" value={fp.sizeSqFtBn} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], sizeSqFtBn: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Bedrooms (EN)" value={fp.bedrooms} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], bedrooms: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Bedrooms (BN)" value={fp.bedroomsBn} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], bedroomsBn: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Bathrooms (EN)" value={fp.bathrooms} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], bathrooms: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Bathrooms (BN)" value={fp.bathroomsBn} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], bathroomsBn: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Balconies (EN)" value={fp.balconies} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], balconies: e.target.value };
                        setField("floorPlans", next);
                      }} />
                      <FormInput label="Balconies (BN)" value={fp.balconiesBn} onChange={(e) => {
                        const next = [...form.floorPlans];
                        next[idx] = { ...next[idx], balconiesBn: e.target.value };
                        setField("floorPlans", next);
                      }} />
                    </div>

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
            )}

            {activeTab === "specifications" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-[#0B1648]">
                    Technical Specifications ({form.specifications.length})
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      setField("specifications", [
                        ...form.specifications,
                        {
                          categoryKey: "structureSafety",
                          categoryTitleEn: SPEC_CATEGORY_META.structureSafety.titleEn,
                          categoryTitleBn: SPEC_CATEGORY_META.structureSafety.titleBn,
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

                {form.specifications.map((spec, idx) => (
                  <div key={idx} className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <FormSelect
                        label="Category"
                        value={spec.categoryKey}
                        onChange={(e) => {
                          const key = e.target.value as SpecificationCategoryKey;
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
                      <FormInput label="Label (EN)" value={spec.labelEn} onChange={(e) => {
                        const next = [...form.specifications];
                        next[idx] = { ...next[idx], labelEn: e.target.value };
                        setField("specifications", next);
                      }} />
                      <FormInput label="Label (BN)" value={spec.labelBn} onChange={(e) => {
                        const next = [...form.specifications];
                        next[idx] = { ...next[idx], labelBn: e.target.value };
                        setField("specifications", next);
                      }} />
                      <FormInput label="Detail (EN)" value={spec.detailEn} onChange={(e) => {
                        const next = [...form.specifications];
                        next[idx] = { ...next[idx], detailEn: e.target.value };
                        setField("specifications", next);
                      }} />
                      <FormInput label="Detail (BN)" value={spec.detailBn} onChange={(e) => {
                        const next = [...form.specifications];
                        next[idx] = { ...next[idx], detailBn: e.target.value };
                        setField("specifications", next);
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>
            <SubmitButton
              isLoading={isSubmitting}
              loadingText={isEdit ? "Updating..." : "Creating..."}
              className="bg-[#0B1648] text-white hover:bg-[#0B1648]/90"
            >
              {isEdit ? "Save Changes" : "Create Property"}
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}
