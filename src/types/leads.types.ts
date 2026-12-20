export type InquiryType = "buy" | "jv" | "commercial" | "general";
export type InquiryStatus = "new" | "contacted" | "qualified" | "closed";
export type SiteVisitStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface IInquiry {
  id: string;
  inquiryType: InquiryType;
  name: string;
  phone: string;
  email?: string | null;
  message?: string | null;
  status: InquiryStatus;
  adminNotes?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface ISiteVisit {
  id: string;
  propertyId?: string | null;
  propertyTitle: string;
  name: string;
  phone: string;
  visitDate?: string | null;
  message?: string | null;
  status: SiteVisitStatus;
  adminNotes?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface ICreateInquiryPayload {
  inquiryType: InquiryType;
  name: string;
  phone: string;
  email?: string;
  message?: string;
}

export interface ICreateSiteVisitPayload {
  propertyId?: string;
  propertyTitle: string;
  name: string;
  phone: string;
  visitDate?: string;
  message?: string;
}

export interface IUpdateLeadStatusPayload<TStatus extends string = string> {
  status?: TStatus;
  adminNotes?: string;
}

export interface IGetInquiriesParams {
  page?: number;
  limit?: number;
  inquiryType?: InquiryType | "";
  status?: InquiryStatus | "";
  searchTerm?: string;
}

export interface IGetSiteVisitsParams {
  page?: number;
  limit?: number;
  propertyId?: string;
  status?: SiteVisitStatus | "";
  searchTerm?: string;
}
