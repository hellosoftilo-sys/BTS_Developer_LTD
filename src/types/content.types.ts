export interface ICorporateOwner {
  nameEn: string;
  nameBn: string;
  roleEn: string;
  roleBn: string;
  image: string;
  quoteEn: string;
  quoteBn: string;
  bioEn: string;
  bioBn: string;
}

export interface ICorporateStatement {
  titleEn: string;
  titleBn: string;
  textEn: string;
  textBn: string;
}

export interface ICorporateStat {
  valueEn: string;
  valueBn: string;
  labelEn: string;
  labelBn: string;
}

export interface ICorporateValueItem {
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
}

export interface ITeamEngineer {
  id: string;
  nameEn: string;
  nameBn: string;
  roleEn: string;
  roleBn: string;
  qualificationEn: string;
  qualificationBn: string;
  image: string;
  sortOrder?: number;
  isActive?: boolean;
}

export interface IAboutContent {
  owner: ICorporateOwner;
  mission: ICorporateStatement;
  vision: ICorporateStatement;
  stats: ICorporateStat[];
  coreValues: ICorporateValueItem[];
  qualityStandards: ICorporateValueItem[];
  engineers: ITeamEngineer[];
}

export interface IUpdateAboutPayload {
  owner: ICorporateOwner;
  mission: ICorporateStatement;
  vision: ICorporateStatement;
  stats: ICorporateStat[];
  coreValues: ICorporateValueItem[];
  qualityStandards: ICorporateValueItem[];
}

export interface IUpsertEngineerPayload {
  nameEn: string;
  nameBn: string;
  roleEn: string;
  roleBn: string;
  qualificationEn: string;
  qualificationBn: string;
  image: string;
  sortOrder?: number;
  isActive?: boolean;
}

export interface IGlobalInspiration {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  cityEn: string;
  cityBn: string;
  heightOrTagEn: string;
  heightOrTagBn: string;
  image: string;
  inspirationEn: string;
  inspirationBn: string;
  takeawayTitleEn: string;
  takeawayTitleBn: string;
  takeawayDescEn: string;
  takeawayDescBn: string;
  engineeringTagEn: string;
  engineeringTagBn: string;
  sortOrder?: number;
}

export interface IHeroBanner {
  id: string;
  image: string;
  titleEn: string | null;
  titleBn: string | null;
  badgeEn: string | null;
  badgeBn: string | null;
  linkUrl: string | null;
  offerEndsAt: string | null;
  isActive: boolean;
  updatedAt?: string | null;
}

export interface IUpdateHeroBannerPayload {
  image: string;
  titleEn?: string | null;
  titleBn?: string | null;
  badgeEn?: string | null;
  badgeBn?: string | null;
  linkUrl?: string | null;
  offerEndsAt?: string | null;
  isActive: boolean;
}

export interface IHeroBannerProjectOption {
  id: string;
  slug: string;
  titleEn: string;
  titleBn?: string;
  status?: string;
}

export interface IUpsertInspirationPayload {
  slug: string;
  nameEn: string;
  nameBn: string;
  cityEn: string;
  cityBn: string;
  heightOrTagEn: string;
  heightOrTagBn: string;
  image: string;
  inspirationEn: string;
  inspirationBn: string;
  takeawayTitleEn: string;
  takeawayTitleBn: string;
  takeawayDescEn: string;
  takeawayDescBn: string;
  engineeringTagEn: string;
  engineeringTagBn: string;
  sortOrder?: number;
}

export interface IHeroBanner {
  id: string;
  image: string;
  titleEn: string | null;
  titleBn: string | null;
  badgeEn: string | null;
  badgeBn: string | null;
  linkUrl: string | null;
  offerEndsAt: string | null;
  isActive: boolean;
  updatedAt?: string | null;
}

export interface IUpdateHeroBannerPayload {
  image: string;
  titleEn?: string | null;
  titleBn?: string | null;
  badgeEn?: string | null;
  badgeBn?: string | null;
  linkUrl?: string | null;
  offerEndsAt?: string | null;
  isActive: boolean;
}

export interface IHeroBannerProjectOption {
  id: string;
  slug: string;
  titleEn: string;
  titleBn?: string;
  status?: string;
}
