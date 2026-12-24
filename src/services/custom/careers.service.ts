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
const CAREERS_PUBLIC_PATH = "/careers";

const revalidateCareerPaths = () => {
  revalidatePath(CAREERS_ADMIN_PATH);
  revalidatePath(CAREERS_PUBLIC_PATH);
};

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

export const getAdminJobOpeningsList = async (
  params: IGetJobsParams = {}
): Promise<IApiResponse<IJobOpening[]>> => {
  if (params.isActive !== undefined && params.isActive !== "") {
    return getJobOpeningsList({
      department: params.department,
      isActive: params.isActive,
    });
  }

  const [activeRes, inactiveRes] = await Promise.all([
    getJobOpeningsList({ department: params.department, isActive: true }),
    getJobOpeningsList({ department: params.department, isActive: false }),
  ]);

  if (!activeRes.success && !inactiveRes.success) {
    return {
      success: false,
      message: activeRes.message || inactiveRes.message,
    };
  }

  const combined = [
    ...(activeRes.success && Array.isArray(activeRes.data) ? activeRes.data : []),
    ...(inactiveRes.success && Array.isArray(inactiveRes.data)
      ? inactiveRes.data
      : []),
  ];

  const deduped = Array.from(
    new Map(combined.map((job) => [job.id, job])).values()
  ).sort((a, b) => {
    const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return bTime - aTime;
  });

  return {
    success: true,
    message: activeRes.message || inactiveRes.message || "Job openings retrieved",
    data: deduped,
  };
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
    revalidateCareerPaths();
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
    revalidateCareerPaths();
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
    revalidateCareerPaths();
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
