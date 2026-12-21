"use server";

import { serverFetch } from "../../lib/serverFetch";
import type {
  ICloudinarySettings,
  ICloudinaryTestResult,
  ITestCloudinarySettingsPayload,
  IUpdateCloudinarySettingsPayload,
} from "../../types/system.types";
import { parseApiResponse, type IApiResponse } from "./api.types";

export const getCloudinarySettings = async (): Promise<
  IApiResponse<ICloudinarySettings>
> => {
  const res = await serverFetch.get("/admin/settings/cloudinary");
  return parseApiResponse<ICloudinarySettings>(res);
};

export const updateCloudinarySettings = async (
  payload: IUpdateCloudinarySettingsPayload
): Promise<IApiResponse<ICloudinarySettings>> => {
  const res = await serverFetch.patch("/admin/settings/cloudinary", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseApiResponse<ICloudinarySettings>(res);
};

export const testCloudinaryConnection = async (
  payload?: ITestCloudinarySettingsPayload
): Promise<IApiResponse<ICloudinaryTestResult>> => {
  const res = await serverFetch.post("/admin/settings/cloudinary/test", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload ?? {}),
  });
  return parseApiResponse<ICloudinaryTestResult>(res);
};
