"use server";

import { revalidatePath } from "next/cache";
import { queryStringFormatter } from "../../lib/formatters";
import { serverFetch } from "../../lib/serverFetch";
import type {
  ICreateInquiryPayload,
  ICreateSiteVisitPayload,
  IGetInquiriesParams,
  IGetSiteVisitsParams,
  IInquiry,
  ISiteVisit,
  IUpdateLeadStatusPayload,
  InquiryStatus,
  SiteVisitStatus,
} from "../../types/leads.types";
import { parseApiResponse, type IApiResponse } from "../core/api.types";

const LEADS_ADMIN_PATH = "/admin/leads";

// ── Inquiries ───────────────────────────────────────────────────────────────

export const getInquiriesList = async (
  params: IGetInquiriesParams = {}
): Promise<IApiResponse<IInquiry[]>> => {
  const qs = queryStringFormatter({
    page: params.page !== undefined ? String(params.page) : undefined,
    limit: params.limit !== undefined ? String(params.limit) : undefined,
    inquiryType: params.inquiryType || undefined,
    status: params.status || undefined,
    searchTerm: params.searchTerm?.trim() || undefined,
  });

  const endpoint = qs ? `/inquiries?${qs}` : "/inquiries";
  const res = await serverFetch.get(endpoint);
  return parseApiResponse<IInquiry[]>(res);
};

export const createInquiryAction = async (
  payload: ICreateInquiryPayload
): Promise<IApiResponse<IInquiry>> => {
  const res = await serverFetch.post("/inquiries", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<IInquiry>(res);
  if (parsed.success) {
    revalidatePath(LEADS_ADMIN_PATH);
  }
  return parsed;
};

export const updateInquiryAction = async (
  id: string,
  payload: IUpdateLeadStatusPayload<InquiryStatus>
): Promise<IApiResponse<IInquiry>> => {
  const res = await serverFetch.patch(`/inquiries/${encodeURIComponent(id)}`, {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<IInquiry>(res);
  if (parsed.success) {
    revalidatePath(LEADS_ADMIN_PATH);
  }
  return parsed;
};

export const deleteInquiryAction = async (
  id: string
): Promise<IApiResponse<null>> => {
  const res = await serverFetch.delete(`/inquiries/${encodeURIComponent(id)}`);
  const parsed = await parseApiResponse<null>(res);
  if (parsed.success) {
    revalidatePath(LEADS_ADMIN_PATH);
  }
  return parsed;
};

// ── Site Visits ─────────────────────────────────────────────────────────────

export const getSiteVisitsList = async (
  params: IGetSiteVisitsParams = {}
): Promise<IApiResponse<ISiteVisit[]>> => {
  const qs = queryStringFormatter({
    page: params.page !== undefined ? String(params.page) : undefined,
    limit: params.limit !== undefined ? String(params.limit) : undefined,
    propertyId: params.propertyId?.trim() || undefined,
    status: params.status || undefined,
    searchTerm: params.searchTerm?.trim() || undefined,
  });

  const endpoint = qs ? `/site-visits?${qs}` : "/site-visits";
  const res = await serverFetch.get(endpoint);
  return parseApiResponse<ISiteVisit[]>(res);
};

export const createSiteVisitAction = async (
  payload: ICreateSiteVisitPayload
): Promise<IApiResponse<ISiteVisit>> => {
  const res = await serverFetch.post("/site-visits", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<ISiteVisit>(res);
  if (parsed.success) {
    revalidatePath(LEADS_ADMIN_PATH);
  }
  return parsed;
};

export const updateSiteVisitAction = async (
  id: string,
  payload: IUpdateLeadStatusPayload<SiteVisitStatus>
): Promise<IApiResponse<ISiteVisit>> => {
  const res = await serverFetch.patch(
    `/site-visits/${encodeURIComponent(id)}`,
    {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );
  const parsed = await parseApiResponse<ISiteVisit>(res);
  if (parsed.success) {
    revalidatePath(LEADS_ADMIN_PATH);
  }
  return parsed;
};

export const deleteSiteVisitAction = async (
  id: string
): Promise<IApiResponse<null>> => {
  const res = await serverFetch.delete(
    `/site-visits/${encodeURIComponent(id)}`
  );
  const parsed = await parseApiResponse<null>(res);
  if (parsed.success) {
    revalidatePath(LEADS_ADMIN_PATH);
  }
  return parsed;
};
