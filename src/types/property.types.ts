export type PropertyCategory = "residential" | "commercial" | "land";
export type PropertyStatus = "ongoing" | "upcoming" | "ready";
export type PropertyPublicationStatus = "DRAFT" | "PUBLISHED";
export type GalleryImageType = "exterior" | "interior";
export type SpecificationCategoryKey =
  | "structureSafety"
  | "interiorFinish"
  | "elevatorsUtilities"
  | "securityLifestyle";

export interface IPropertyGalleryItem {
  id?: string;
  type?: GalleryImageType;
  url: string;
  captionEn: string;
  captionBn: string;
  sortOrder?: number;
}

export interface IPropertyFloorPlan {
  id?: string;
  labelEn: string;
  labelBn: string;
  sizeSqFt: string;
  sizeSqFtBn: string;
  bedrooms: string;
  bedroomsBn: string;
  bathrooms: string;
  bathroomsBn: string;
  balconies: string;
  balconiesBn: string;
  image: string;
  highlightsEn: string[];
  highlightsBn: string[];
  sortOrder?: number;
}

export interface IPropertySpecificationItem {
  id?: string;
  categoryKey: SpecificationCategoryKey;
  categoryTitleEn: string;
  categoryTitleBn: string;
  labelEn: string;
  labelBn: string;
  detailEn: string;
  detailBn: string;
  sortOrder?: number;
}

export interface IPropertySpecificationGroup {
  key: SpecificationCategoryKey;
  titleEn: string;
  titleBn: string;
  items: Array<{
    id?: string;
    labelEn: string;
    labelBn: string;
    detailEn: string;
    detailBn: string;
  }>;
}

export interface IPropertyLandmark {
  id?: string;
  nameEn: string;
  nameBn: string;
  distanceEn: string;
  distanceBn: string;
  sortOrder?: number;
}

export interface IPropertyOverview {
  descriptionEn: string;
  descriptionBn: string;
  status?: string;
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
}

export interface IPropertyLocation {
  addressEn: string;
  addressBn: string;
  lat: number;
  lng: number;
  googleMapsEmbedUrl?: string;
  googleMapsDirectUrl?: string;
  nearbyLandmarks?: IPropertyLandmark[];
}

export interface IProperty {
  id: string;
  slug: string;
  category: PropertyCategory;
  status: PropertyStatus;
  publicationStatus?: PropertyPublicationStatus;
  publishStatus?: PropertyPublicationStatus;
  isPublished?: boolean;
  image: string;
  titleEn: string;
  titleBn: string;
  locationEn: string;
  locationBn: string;
  storiesEn: string;
  storiesBn: string;
  unitSizeEn: string;
  unitSizeBn: string;
  specsEn: string[];
  specsBn: string[];
  summaryEn: string;
  summaryBn: string;
  floorHighlightsEn: string[];
  floorHighlightsBn: string[];
  seismicStandardEn: string;
  seismicStandardBn: string;
  amenitiesEn: string[];
  amenitiesBn: string[];
  // Flat fields (list/DB) or nested overview/location (details)
  descriptionEn?: string;
  descriptionBn?: string;
  landAreaEn?: string;
  landAreaBn?: string;
  buildingHeightEn?: string;
  buildingHeightBn?: string;
  totalUnitsEn?: string;
  totalUnitsBn?: string;
  apartmentSizeEn?: string;
  apartmentSizeBn?: string;
  handoverDateEn?: string;
  handoverDateBn?: string;
  facingEn?: string;
  facingBn?: string;
  pricePerSqftEn?: string;
  pricePerSqftBn?: string;
  bedroomsEn?: string;
  bedroomsBn?: string;
  bathroomsEn?: string;
  bathroomsBn?: string;
  addressEn?: string;
  addressBn?: string;
  lat?: number;
  lng?: number;
  googleMapsEmbedUrl?: string;
  googleMapsDirectUrl?: string;
  isFeatured?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
  overview?: IPropertyOverview;
  gallery?: {
    exterior: IPropertyGalleryItem[];
    interior: IPropertyGalleryItem[];
  };
  floorPlans?: IPropertyFloorPlan[];
  specifications?: IPropertySpecificationGroup[] | IPropertySpecificationItem[];
  location?: IPropertyLocation;
  nearbyLandmarks?: IPropertyLandmark[];
}

export interface IUpsertPropertyPayload {
  slug: string;
  category: PropertyCategory;
  status: PropertyStatus;
  image: string;
  titleEn: string;
  titleBn: string;
  locationEn: string;
  locationBn: string;
  storiesEn: string;
  storiesBn: string;
  unitSizeEn: string;
  unitSizeBn: string;
  specsEn: string[];
  specsBn: string[];
  summaryEn: string;
  summaryBn: string;
  floorHighlightsEn: string[];
  floorHighlightsBn: string[];
  seismicStandardEn: string;
  seismicStandardBn: string;
  amenitiesEn: string[];
  amenitiesBn: string[];
  descriptionEn: string;
  descriptionBn: string;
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
  pricePerSqftEn?: string;
  pricePerSqftBn?: string;
  bedroomsEn?: string;
  bedroomsBn?: string;
  bathroomsEn?: string;
  bathroomsBn?: string;
  publicationStatus?: PropertyPublicationStatus;
  publishStatus?: PropertyPublicationStatus;
  addressEn: string;
  addressBn: string;
  lat: number;
  lng: number;
  googleMapsEmbedUrl?: string;
  googleMapsDirectUrl?: string;
  isFeatured?: boolean;
  sortOrder?: number;
  gallery: {
    exterior: IPropertyGalleryItem[];
    interior: IPropertyGalleryItem[];
  };
  floorPlans: IPropertyFloorPlan[];
  specifications: IPropertySpecificationItem[];
  nearbyLandmarks: IPropertyLandmark[];
}

export interface IGetPropertiesParams {
  page?: number;
  limit?: number;
  status?: PropertyStatus | "";
  publicationStatus?: PropertyPublicationStatus | "";
  category?: PropertyCategory | "";
  searchTerm?: string;
  isFeatured?: boolean | "";
}
