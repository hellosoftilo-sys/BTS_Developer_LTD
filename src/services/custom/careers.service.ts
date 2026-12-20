"use server";

import { revalidatePath } from "next/cache";
import { queryStringFormatter } from "../../lib/formatters";
import { serverFetch } from "../../lib/serverFetch";
import type {
  ApplicationStatus,
  IGetApplicationsParams,
  IGetJobsParams,
  IJobApplication,
  IJobOpening,
  IUpsertJobOpeningPayload,
} from "../../types/careers.types";
import { parseApiResponse, type IApiResponse } from "../core/api.types";

const CAREERS_ADMIN_PATH = "/admin/careers";

// ── Job Openings ────────────────────────────────────────────────────────────

export const getJobOpeningsList = async (
  params: IGetJobsParams = {}
): Promise<IApiResponse<IJobOpening[]>> => {
  const qs = queryStringFormatter({
    department: params.department || undefined,
    isActive:
      params.isActive !== undefined && params.isActive !== ""
        ? String(params.isActive)
        : undefined,
  });

  const endpoint = qs ? `/careers/jobs?${qs}` : "/careers/jobs";
  const res = await serverFetch.get(endpoint);
  return parseApiResponse<IJobOpening[]>(res);
};

export const createJobOpeningAction = async (
  payload: IUpsertJobOpeningPayload
): Promise<IApiResponse<IJobOpening>> => {
  const res = await serverFetch.post("/careers/jobs", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<IJobOpening>(res);
  if (parsed.success) {
    revalidatePath(CAREERS_ADMIN_PATH);
  }
  return parsed;
};

export const updateJobOpeningAction = async (
  id: string,
  payload: Partial<IUpsertJobOpeningPayload>
): Promise<IApiResponse<IJobOpening>> => {
  const res = await serverFetch.patch(`/careers/jobs/${encodeURIComponent(id)}`, {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<IJobOpening>(res);
  if (parsed.success) {
    revalidatePath(CAREERS_ADMIN_PATH);
  }
  return parsed;
};

export const deleteJobOpeningAction = async (
  id: string
): Promise<IApiResponse<null>> => {
  const res = await serverFetch.delete(
    `/careers/jobs/${encodeURIComponent(id)}`
  );
  const parsed = await parseApiResponse<null>(res);
  if (parsed.success) {
    revalidatePath(CAREERS_ADMIN_PATH);
  }
  return parsed;
};

// ── Candidate Applications ──────────────────────────────────────────────────

export const getApplicationsList = async (
  params: IGetApplicationsParams = {}
): Promise<IApiResponse<IJobApplication[]>> => {
  const qs = queryStringFormatter({
    page: params.page !== undefined ? String(params.page) : undefined,
    limit: params.limit !== undefined ? String(params.limit) : undefined,
    status: params.status || undefined,
    position: params.position?.trim() || undefined,
    searchTerm: params.searchTerm?.trim() || undefined,
  });

  const endpoint = qs
    ? `/careers/applications?${qs}`
    : "/careers/applications";
  const res = await serverFetch.get(endpoint);
  return parseApiResponse<IJobApplication[]>(res);
};

export const submitApplicationAction = async (
  formData: FormData
): Promise<IApiResponse<IJobApplication>> => {
  const res = await serverFetch.post("/careers/apply", {
    body: formData,
  });
  const parsed = await parseApiResponse<IJobApplication>(res);
  if (parsed.success) {
    revalidatePath(CAREERS_ADMIN_PATH);
  }
  return parsed;
};

export const updateApplicationStatusAction = async (
  id: string,
  status: ApplicationStatus
): Promise<IApiResponse<IJobApplication>> => {
  const res = await serverFetch.patch(
    `/careers/applications/${encodeURIComponent(id)}`,
    {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }
  );
  const parsed = await parseApiResponse<IJobApplication>(res);
  if (parsed.success) {
    revalidatePath(CAREERS_ADMIN_PATH);
  }
  return parsed;
};

export const deleteApplicationAction = async (
  id: string
): Promise<IApiResponse<null>> => {
  const res = await serverFetch.delete(
    `/careers/applications/${encodeURIComponent(id)}`
  );
  const parsed = await parseApiResponse<null>(res);
  if (parsed.success) {
    revalidatePath(CAREERS_ADMIN_PATH);
  }
  return parsed;
};
