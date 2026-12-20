import type {
  IProperty,
  IPropertyFloorPlan,
  IPropertyGalleryItem,
  IPropertyLandmark,
  IPropertySpecificationGroup,
  IPropertySpecificationItem,
  IUpsertPropertyPayload,
  PropertyCategory,
  PropertyPublicationStatus,
  PropertyStatus,
  SpecificationCategoryKey,
} from "../../../../types/property.types";
import type { ISelectOption } from "../../../common/form/FormSelect";

export type SectionId =
  | "basic-info"
  | "pricing-specs"
  | "description-amenities"
  | "media-floor-plans";

export const CATEGORY_OPTIONS: ISelectOption[] = [
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Land", value: "land" },
];

export const STATUS_OPTIONS: ISelectOption[] = [
  { label: "Ongoing", value: "ongoing" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Ready", value: "ready" },
];

export const SPEC_CATEGORY_META: Record<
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

export const SPEC_CATEGORY_OPTIONS: ISelectOption[] = (
  Object.keys(SPEC_CATEGORY_META) as SpecificationCategoryKey[]
).map((key) => ({
  value: key,
  label: SPEC_CATEGORY_META[key].titleEn,
}));

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

export const splitLines = (text: string): string[] =>
  text
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

export const joinLines = (items?: string[]): string =>
  Array.isArray(items) ? items.join("\n") : "";

export const resolvePublicationStatus = (
  property?: Partial<IProperty> | null
): PropertyPublicationStatus => {
  if (!property) return "DRAFT";
  if (property.publicationStatus === "DRAFT" || property.publicationStatus === "PUBLISHED") {
    return property.publicationStatus;
  }
  if (property.publishStatus === "DRAFT" || property.publishStatus === "PUBLISHED") {
    return property.publishStatus;
  }
  if (property.isPublished === false) return "DRAFT";
  if ((property.status as string | undefined) === "DRAFT") return "DRAFT";
  return "PUBLISHED";
};

export const flattenSpecifications = (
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

export interface PropertyFormState {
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
  pricePerSqftEn: string;
  pricePerSqftBn: string;
  bedroomsEn: string;
  bedroomsBn: string;
  bathroomsEn: string;
  bathroomsBn: string;
  seismicStandardEn: string;
  seismicStandardBn: string;
  specsEn: string[];
  specsBn: string[];
  summaryEn: string;
  summaryBn: string;
  descriptionEn: string;
  descriptionBn: string;
  floorHighlightsEn: string[];
  floorHighlightsBn: string[];
  amenitiesEn: string[];
  amenitiesBn: string[];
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

export const buildInitialPropertyFormState = (
  property?: IProperty | null
): PropertyFormState => {
  const rawStatus = property?.status as string | undefined;
  const normalizedStatus: PropertyStatus =
    rawStatus === "ongoing" || rawStatus === "upcoming" || rawStatus === "ready"
      ? rawStatus
      : "ongoing";

  return {
    slug: property?.slug ?? "",
    category: property?.category ?? "residential",
    status: normalizedStatus,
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
    pricePerSqftEn: property?.pricePerSqftEn ?? "",
    pricePerSqftBn: property?.pricePerSqftBn ?? "",
    bedroomsEn: property?.bedroomsEn ?? "",
    bedroomsBn: property?.bedroomsBn ?? "",
    bathroomsEn: property?.bathroomsEn ?? "",
    bathroomsBn: property?.bathroomsBn ?? "",
    seismicStandardEn: property?.seismicStandardEn ?? "",
    seismicStandardBn: property?.seismicStandardBn ?? "",
    specsEn: Array.isArray(property?.specsEn) ? property.specsEn : [],
    specsBn: Array.isArray(property?.specsBn) ? property.specsBn : [],
    summaryEn: property?.summaryEn ?? "",
    summaryBn: property?.summaryBn ?? "",
    descriptionEn:
      property?.overview?.descriptionEn ?? property?.descriptionEn ?? "",
    descriptionBn:
      property?.overview?.descriptionBn ?? property?.descriptionBn ?? "",
    floorHighlightsEn: Array.isArray(property?.floorHighlightsEn)
      ? property.floorHighlightsEn
      : [],
    floorHighlightsBn: Array.isArray(property?.floorHighlightsBn)
      ? property.floorHighlightsBn
      : [],
    amenitiesEn: Array.isArray(property?.amenitiesEn) ? property.amenitiesEn : [],
    amenitiesBn: Array.isArray(property?.amenitiesBn) ? property.amenitiesBn : [],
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
  };
};

const serializeNestedItems = (form: PropertyFormState) => ({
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
    categoryTitleEn:
      s.categoryTitleEn || SPEC_CATEGORY_META[s.categoryKey].titleEn,
    categoryTitleBn:
      s.categoryTitleBn || SPEC_CATEGORY_META[s.categoryKey].titleBn,
    labelEn: s.labelEn.trim(),
    labelBn: s.labelBn.trim(),
    detailEn: s.detailEn.trim(),
    detailBn: s.detailBn.trim(),
    sortOrder: idx,
  })),
  nearbyLandmarks: form.nearbyLandmarks.map((l, idx) => ({
    nameEn: l.nameEn.trim(),
    nameBn: l.nameBn.trim(),
    distanceEn: l.distanceEn.trim(),
    distanceBn: l.distanceBn.trim(),
    sortOrder: idx,
  })),
});

export const buildDraftPatchPayload = (
  form: PropertyFormState
): Partial<IUpsertPropertyPayload> => {
  const lat = Number(form.lat);
  const lng = Number(form.lng);

  return {
    slug: form.slug.trim() || undefined,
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
    pricePerSqftEn: form.pricePerSqftEn.trim() || undefined,
    pricePerSqftBn: form.pricePerSqftBn.trim() || undefined,
    bedroomsEn: form.bedroomsEn.trim() || undefined,
    bedroomsBn: form.bedroomsBn.trim() || undefined,
    bathroomsEn: form.bathroomsEn.trim() || undefined,
    bathroomsBn: form.bathroomsBn.trim() || undefined,
    seismicStandardEn: form.seismicStandardEn.trim(),
    seismicStandardBn: form.seismicStandardBn.trim(),
    specsEn: form.specsEn,
    specsBn: form.specsBn,
    summaryEn: form.summaryEn.trim(),
    summaryBn: form.summaryBn.trim(),
    descriptionEn: form.descriptionEn.trim(),
    descriptionBn: form.descriptionBn.trim(),
    floorHighlightsEn: form.floorHighlightsEn,
    floorHighlightsBn: form.floorHighlightsBn,
    amenitiesEn: form.amenitiesEn,
    amenitiesBn: form.amenitiesBn,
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
    lat: Number.isFinite(lat) ? lat : 23.0159,
    lng: Number.isFinite(lng) ? lng : 91.3976,
    googleMapsEmbedUrl: form.googleMapsEmbedUrl.trim() || undefined,
    googleMapsDirectUrl: form.googleMapsDirectUrl.trim() || undefined,
    ...serializeNestedItems(form),
  };
};

export const validateAndBuildPublishPayload = (
  form: PropertyFormState
):
  | { payload: IUpsertPropertyPayload; error?: never }
  | { error: string; sectionId: SectionId; payload?: never } => {
  const requiredText: Array<[string, string, SectionId]> = [
    [form.titleEn, "Title (EN)", "basic-info"],
    [form.titleBn, "Title (BN)", "basic-info"],
    [form.slug, "Slug", "basic-info"],
    [form.locationEn, "Location (EN)", "basic-info"],
    [form.locationBn, "Location (BN)", "basic-info"],
    [form.addressEn, "Full Address (EN)", "basic-info"],
    [form.addressBn, "Full Address (BN)", "basic-info"],
    [form.handoverDateEn, "Handover Date (EN)", "basic-info"],
    [form.handoverDateBn, "Handover Date (BN)", "basic-info"],
    [form.storiesEn, "Stories (EN)", "pricing-specs"],
    [form.storiesBn, "Stories (BN)", "pricing-specs"],
    [form.unitSizeEn, "Unit Size (EN)", "pricing-specs"],
    [form.unitSizeBn, "Unit Size (BN)", "pricing-specs"],
    [form.landAreaEn, "Land Area (EN)", "pricing-specs"],
    [form.landAreaBn, "Land Area (BN)", "pricing-specs"],
    [form.buildingHeightEn, "Building Height (EN)", "pricing-specs"],
    [form.buildingHeightBn, "Building Height (BN)", "pricing-specs"],
    [form.totalUnitsEn, "Total Units (EN)", "pricing-specs"],
    [form.totalUnitsBn, "Total Units (BN)", "pricing-specs"],
    [form.apartmentSizeEn, "Apartment Size (EN)", "pricing-specs"],
    [form.apartmentSizeBn, "Apartment Size (BN)", "pricing-specs"],
    [form.facingEn, "Facing (EN)", "pricing-specs"],
    [form.facingBn, "Facing (BN)", "pricing-specs"],
    [form.seismicStandardEn, "Seismic Standard (EN)", "pricing-specs"],
    [form.seismicStandardBn, "Seismic Standard (BN)", "pricing-specs"],
    [form.summaryEn, "Summary (EN)", "description-amenities"],
    [form.summaryBn, "Summary (BN)", "description-amenities"],
    [form.descriptionEn, "Description (EN)", "description-amenities"],
    [form.descriptionBn, "Description (BN)", "description-amenities"],
    [form.image, "Cover Image URL", "media-floor-plans"],
  ];

  for (const [val, label, sectionId] of requiredText) {
    if (!val.trim()) {
      return { error: `${label} is required before publishing.`, sectionId };
    }
  }

  if (!/^[a-z0-9-]+$/.test(form.slug.trim())) {
    return {
      error: "Slug must be lowercase kebab-case (a-z, 0-9, hyphens).",
      sectionId: "basic-info",
    };
  }

  const lat = Number(form.lat);
  const lng = Number(form.lng);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
    return {
      error: "Latitude must be a number between -90 and 90.",
      sectionId: "basic-info",
    };
  }
  if (!Number.isFinite(lng) || lng < -180 || lng > 180) {
    return {
      error: "Longitude must be a number between -180 and 180.",
      sectionId: "basic-info",
    };
  }

  if (
    form.specsEn.length === 0 ||
    form.specsBn.length === 0 ||
    form.floorHighlightsEn.length === 0 ||
    form.floorHighlightsBn.length === 0 ||
    form.amenitiesEn.length === 0 ||
    form.amenitiesBn.length === 0
  ) {
    return {
      error:
        "Key Specs, Floor Highlights, and Amenities (both EN and BN) each require at least 1 tag.",
      sectionId: "description-amenities",
    };
  }

  return {
    payload: {
      slug: form.slug.trim(),
      category: form.category,
      status: form.status,
      publicationStatus: "PUBLISHED",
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
      pricePerSqftEn: form.pricePerSqftEn.trim() || undefined,
      pricePerSqftBn: form.pricePerSqftBn.trim() || undefined,
      bedroomsEn: form.bedroomsEn.trim() || undefined,
      bedroomsBn: form.bedroomsBn.trim() || undefined,
      bathroomsEn: form.bathroomsEn.trim() || undefined,
      bathroomsBn: form.bathroomsBn.trim() || undefined,
      seismicStandardEn: form.seismicStandardEn.trim(),
      seismicStandardBn: form.seismicStandardBn.trim(),
      specsEn: form.specsEn,
      specsBn: form.specsBn,
      summaryEn: form.summaryEn.trim(),
      summaryBn: form.summaryBn.trim(),
      descriptionEn: form.descriptionEn.trim(),
      descriptionBn: form.descriptionBn.trim(),
      floorHighlightsEn: form.floorHighlightsEn,
      floorHighlightsBn: form.floorHighlightsBn,
      amenitiesEn: form.amenitiesEn,
      amenitiesBn: form.amenitiesBn,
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
      ...serializeNestedItems(form),
    },
  };
};
