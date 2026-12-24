"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "../../lib/serverFetch";
import type {
  IAboutContent,
  IGlobalInspiration,
  ITeamEngineer,
  IUpdateAboutPayload,
  IUpsertEngineerPayload,
  IUpsertInspirationPayload,
} from "../../types/content.types";
import { parseApiResponse, type IApiResponse } from "../core/api.types";

const CONTENT_ADMIN_PATH = "/admin/content";

// ── About / Corporate Profile ───────────────────────────────────────────────

export const getAboutContent = async (): Promise<
  IApiResponse<IAboutContent>
> => {
  const res = await serverFetch.get("/content/about");
  return parseApiResponse<IAboutContent>(res);
};

export const updateAboutContentAction = async (
  payload: IUpdateAboutPayload
): Promise<IApiResponse<IAboutContent>> => {
  const res = await serverFetch.put("/content/about", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<IAboutContent>(res);
  if (parsed.success) {
    revalidatePath(CONTENT_ADMIN_PATH);
    revalidatePath("/about");
    revalidatePath("/");
  }
  return parsed;
};

// ── Engineering Team ────────────────────────────────────────────────────────

export const createEngineerAction = async (
  payload: IUpsertEngineerPayload
): Promise<IApiResponse<ITeamEngineer>> => {
  const res = await serverFetch.post("/content/engineers", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<ITeamEngineer>(res);
  if (parsed.success) {
    revalidatePath(CONTENT_ADMIN_PATH);
  }
  return parsed;
};

export const updateEngineerAction = async (
  id: string,
  payload: Partial<IUpsertEngineerPayload>
): Promise<IApiResponse<ITeamEngineer>> => {
  const res = await serverFetch.patch(
    `/content/engineers/${encodeURIComponent(id)}`,
    {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );
  const parsed = await parseApiResponse<ITeamEngineer>(res);
  if (parsed.success) {
    revalidatePath(CONTENT_ADMIN_PATH);
  }
  return parsed;
};

export const deleteEngineerAction = async (
  id: string
): Promise<IApiResponse<null>> => {
  const res = await serverFetch.delete(
    `/content/engineers/${encodeURIComponent(id)}`
  );
  const parsed = await parseApiResponse<null>(res);
  if (parsed.success) {
    revalidatePath(CONTENT_ADMIN_PATH);
  }
  return parsed;
};

// ── Global Inspirations ─────────────────────────────────────────────────────

export const getInspirationsList = async (): Promise<
  IApiResponse<IGlobalInspiration[]>
> => {
  const res = await serverFetch.get("/content/inspirations");
  return parseApiResponse<IGlobalInspiration[]>(res);
};

export const createInspirationAction = async (
  payload: IUpsertInspirationPayload
): Promise<IApiResponse<IGlobalInspiration>> => {
  const res = await serverFetch.post("/content/inspirations", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<IGlobalInspiration>(res);
  if (parsed.success) {
    revalidatePath(CONTENT_ADMIN_PATH);
  }
  return parsed;
};

export const updateInspirationAction = async (
  id: string,
  payload: Partial<IUpsertInspirationPayload>
): Promise<IApiResponse<IGlobalInspiration>> => {
  const res = await serverFetch.patch(
    `/content/inspirations/${encodeURIComponent(id)}`,
    {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );
  const parsed = await parseApiResponse<IGlobalInspiration>(res);
  if (parsed.success) {
    revalidatePath(CONTENT_ADMIN_PATH);
  }
  return parsed;
};

export const deleteInspirationAction = async (
  id: string
): Promise<IApiResponse<null>> => {
  const res = await serverFetch.delete(
    `/content/inspirations/${encodeURIComponent(id)}`
  );
  const parsed = await parseApiResponse<null>(res);
  if (parsed.success) {
    revalidatePath(CONTENT_ADMIN_PATH);
  }
  return parsed;
};
