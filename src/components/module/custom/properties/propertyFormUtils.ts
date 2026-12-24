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
    exterior: form.exteriorGallery
      .filter((g) => g.url.trim())
      .map((g, idx) => {
        const capEn = g.captionEn.trim() || g.captionBn.trim() || "Exterior view";
        const capBn = g.captionBn.trim() || capEn;
        return {
          url: g.url.trim(),
          captionEn: capEn,
          captionBn: capBn,
          sortOrder: idx,
        };
      }),
    interior: form.interiorGallery
      .filter((g) => g.url.trim())
      .map((g, idx) => {
        const capEn = g.captionEn.trim() || g.captionBn.trim() || "Interior view";
        const capBn = g.captionBn.trim() || capEn;
        return {
          url: g.url.trim(),
          captionEn: capEn,
          captionBn: capBn,
          sortOrder: idx,
        };
      }),
  },
  floorPlans: form.floorPlans
    .filter((fp) => fp.image.trim() && (fp.labelEn.trim() || fp.labelBn.trim()))
    .map((fp, idx) => {
      const labelEn = fp.labelEn.trim() || fp.labelBn.trim();
      const labelBn = fp.labelBn.trim() || labelEn;
      const sizeSqFt = fp.sizeSqFt.trim() || fp.sizeSqFtBn.trim() || "-";
      const sizeSqFtBn = fp.sizeSqFtBn.trim() || sizeSqFt;
      const bedrooms = fp.bedrooms.trim() || fp.bedroomsBn.trim() || "-";
      const bedroomsBn = fp.bedroomsBn.trim() || bedrooms;
      const bathrooms = fp.bathrooms.trim() || fp.bathroomsBn.trim() || "-";
      const bathroomsBn = fp.bathroomsBn.trim() || bathrooms;
      const balconies = fp.balconies.trim() || fp.balconiesBn.trim() || "-";
      const balconiesBn = fp.balconiesBn.trim() || balconies;
      const highlightsEn = fp.highlightsEn.filter(Boolean);
      const highlightsBn = fp.highlightsBn.filter(Boolean);
      const safeEn =
        highlightsEn.length > 0
          ? highlightsEn
          : highlightsBn.length > 0
            ? highlightsBn
            : [labelEn];
      const safeBn = highlightsBn.length > 0 ? highlightsBn : safeEn;

      return {
        labelEn,
        labelBn,
        sizeSqFt,
        sizeSqFtBn,
        bedrooms,
        bedroomsBn,
        bathrooms,
        bathroomsBn,
        balconies,
        balconiesBn,
        image: fp.image.trim(),
        highlightsEn: safeEn,
        highlightsBn: safeBn,
        sortOrder: idx,
      };
    }),
  specifications: form.specifications
    .filter((s) => (s.labelEn.trim() || s.labelBn.trim()) && (s.detailEn.trim() || s.detailBn.trim()))
    .map((s, idx) => {
      const labelEn = s.labelEn.trim() || s.labelBn.trim();
      const labelBn = s.labelBn.trim() || labelEn;
      const detailEn = s.detailEn.trim() || s.detailBn.trim();
      const detailBn = s.detailBn.trim() || detailEn;
      return {
        categoryKey: s.categoryKey,
        categoryTitleEn:
          s.categoryTitleEn || SPEC_CATEGORY_META[s.categoryKey].titleEn,
        categoryTitleBn:
          s.categoryTitleBn || SPEC_CATEGORY_META[s.categoryKey].titleBn,
        labelEn,
        labelBn,
        detailEn,
        detailBn,
        sortOrder: idx,
      };
    }),
  nearbyLandmarks: form.nearbyLandmarks
    .filter((l) => (l.nameEn.trim() || l.nameBn.trim()) && (l.distanceEn.trim() || l.distanceBn.trim()))
    .map((l, idx) => {
      const nameEn = l.nameEn.trim() || l.nameBn.trim();
      const nameBn = l.nameBn.trim() || nameEn;
      const distanceEn = l.distanceEn.trim() || l.distanceBn.trim();
      const distanceBn = l.distanceBn.trim() || distanceEn;
      return {
        nameEn,
        nameBn,
        distanceEn,
        distanceBn,
        sortOrder: idx,
      };
    }),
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
  const titleEn = form.titleEn.trim();
  if (!titleEn || titleEn.toLowerCase() === "untitled property") {
    return {
      error: "Project Title is required before publishing.",
      sectionId: "basic-info",
    };
  }

  const slug = (form.slug.trim() || slugify(titleEn)).trim();
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return {
      error: "URL Slug must contain only lowercase letters, numbers, and hyphens.",
      sectionId: "basic-info",
    };
  }

  if (!form.image.trim()) {
    return {
      error: "Cover Photo is required before publishing.",
      sectionId: "basic-info",
    };
  }

  if (!form.locationEn.trim()) {
    return {
      error: "Location is required before publishing.",
      sectionId: "basic-info",
    };
  }

  const latParsed = form.lat.trim() ? Number(form.lat) : 23.0159;
  const lngParsed = form.lng.trim() ? Number(form.lng) : 91.3976;
  if (!Number.isFinite(latParsed) || latParsed < -90 || latParsed > 90) {
    return {
      error: "Latitude must be a number between -90 and 90.",
      sectionId: "basic-info",
    };
  }
  if (!Number.isFinite(lngParsed) || lngParsed < -180 || lngParsed > 180) {
    return {
      error: "Longitude must be a number between -180 and 180.",
      sectionId: "basic-info",
    };
  }

  return {
    payload: {
      slug,
      category: form.category,
      status: form.status,
      publishStatus: "PUBLISHED",
      image: form.image.trim(),
      isFeatured: form.isFeatured,
      sortOrder: Number.isFinite(Number(form.sortOrder))
        ? Number(form.sortOrder)
        : 0,
      titleEn,
      titleBn: form.titleBn.trim(),
      locationEn: form.locationEn.trim(),
      locationBn: form.locationBn.trim(),
      storiesEn: form.storiesEn.trim(),
      storiesBn: form.storiesBn.trim(),
      unitSizeEn: form.unitSizeEn.trim(),
      unitSizeBn: form.unitSizeBn.trim(),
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
      lat: latParsed,
      lng: lngParsed,
      googleMapsEmbedUrl: form.googleMapsEmbedUrl.trim() || undefined,
      googleMapsDirectUrl: form.googleMapsDirectUrl.trim() || undefined,
      ...serializeNestedItems(form),
    },
  };
};
