"use server";

import { revalidatePath } from "next/cache";
import { queryStringFormatter } from "../../lib/formatters";
import { serverFetch } from "../../lib/serverFetch";
import type {
  IGetPropertiesParams,
  IProperty,
  IUpsertPropertyPayload,
} from "../../types/property.types";
import { parseApiResponse, type IApiResponse } from "../core/api.types";

const PROPERTIES_ADMIN_PATH = "/admin/properties";

const revalidatePublicPropertyPaths = (slugOrId?: string) => {
  revalidatePath("/");
  revalidatePath("/properties");
  if (slugOrId) {
    revalidatePath(`/properties/${encodeURIComponent(slugOrId)}`);
  }
};

export const getPropertiesList = async (
  params: IGetPropertiesParams = {}
): Promise<IApiResponse<IProperty[]>> => {
  const qs = queryStringFormatter({
    page: params.page !== undefined ? String(params.page) : undefined,
    limit: params.limit !== undefined ? String(params.limit) : undefined,
    status: params.status || undefined,
    category: params.category || undefined,
    searchTerm: params.searchTerm?.trim() || undefined,
    isFeatured:
      params.isFeatured !== undefined && params.isFeatured !== ""
        ? String(params.isFeatured)
        : undefined,
  });

  const endpoint = qs ? `/properties?${qs}` : "/properties";
  const res = await serverFetch.get(endpoint);
  const parsed = await parseApiResponse<
    IProperty[] | { items?: IProperty[]; counts?: Record<string, number> }
  >(res);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.message,
      meta: parsed.meta,
    };
  }

  const items = Array.isArray(parsed.data)
    ? parsed.data
    : Array.isArray(parsed.data?.items)
      ? parsed.data.items
      : [];

  return {
    success: true,
    message: parsed.message,
    data: items,
    meta: parsed.meta,
  };
};

export const getAdminPropertiesList = async (
  params: IGetPropertiesParams = {}
): Promise<IApiResponse<IProperty[]>> => {
  const qs = queryStringFormatter({
    page: params.page !== undefined ? String(params.page) : undefined,
    limit: params.limit !== undefined ? String(params.limit) : undefined,
    status: params.status || undefined,
    publishStatus: params.publicationStatus || undefined,
    category: params.category || undefined,
    searchTerm: params.searchTerm?.trim() || undefined,
    isFeatured:
      params.isFeatured !== undefined && params.isFeatured !== ""
        ? String(params.isFeatured)
        : undefined,
  });

  const endpoint = qs ? `/admin/properties?${qs}` : "/admin/properties";
  const res = await serverFetch.get(endpoint);
  const parsed = await parseApiResponse<
    IProperty[] | { items?: IProperty[]; counts?: Record<string, number> }
  >(res);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.message,
      meta: parsed.meta,
    };
  }

  const items = Array.isArray(parsed.data)
    ? parsed.data
    : Array.isArray(parsed.data?.items)
      ? parsed.data.items
      : [];

  return {
    success: true,
    message: parsed.message,
    data: items,
    meta: parsed.meta,
  };
};

export const getPropertyDetails = async (
  slugOrId: string
): Promise<IApiResponse<IProperty>> => {
  const res = await serverFetch.get(
    `/properties/${encodeURIComponent(slugOrId)}`
  );
  return parseApiResponse<IProperty>(res);
};

export const createPropertyDraftAction = async (): Promise<
  IApiResponse<IProperty>
> => {
  const res = await serverFetch.post("/properties/draft", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  const parsed = await parseApiResponse<IProperty>(res);
  if (parsed.success) {
    revalidatePath(PROPERTIES_ADMIN_PATH);
  }
  return parsed;
};

export const createPropertyAction = async (
  payload: IUpsertPropertyPayload
): Promise<IApiResponse<IProperty>> => {
  const res = await serverFetch.post("/properties", {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<IProperty>(res);
  if (parsed.success) {
    revalidatePath(PROPERTIES_ADMIN_PATH);
    revalidatePublicPropertyPaths(parsed.data?.slug || parsed.data?.id);
  }
  return parsed;
};

export const updatePropertyAction = async (
  id: string,
  payload: Partial<IUpsertPropertyPayload>
): Promise<IApiResponse<IProperty>> => {
  const res = await serverFetch.patch(`/properties/${encodeURIComponent(id)}`, {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const parsed = await parseApiResponse<IProperty>(res);
  if (parsed.success) {
    revalidatePath(PROPERTIES_ADMIN_PATH);
    revalidatePublicPropertyPaths(parsed.data?.slug || id);
  }
  return parsed;
};

export const publishPropertyAction = async (
  id: string,
  payload: IUpsertPropertyPayload
): Promise<IApiResponse<IProperty>> => {
  const { publicationStatus: _ignored, ...rest } = payload as IUpsertPropertyPayload & {
    publicationStatus?: unknown;
  };
  const res = await serverFetch.patch(
    `/properties/${encodeURIComponent(id)}/publish`,
    {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...rest,
        publishStatus: "PUBLISHED",
      }),
    }
  );
  const parsed = await parseApiResponse<IProperty>(res);
  if (parsed.success) {
    revalidatePath(PROPERTIES_ADMIN_PATH);
    revalidatePath(`/dashboard/properties/${encodeURIComponent(id)}/edit`);
    revalidatePublicPropertyPaths(parsed.data?.slug || id);
  }
  return parsed;
};

export const deletePropertyAction = async (
  id: string
): Promise<IApiResponse<null>> => {
  const res = await serverFetch.delete(
    `/properties/${encodeURIComponent(id)}`
  );
  const parsed = await parseApiResponse<null>(res);
  if (parsed.success) {
    revalidatePath(PROPERTIES_ADMIN_PATH);
    revalidatePublicPropertyPaths(id);
  }
  return parsed;
};

export const uploadPropertyMediaAction = async (
  formData: FormData
): Promise<IApiResponse<{ url: string }>> => {
  const res = await serverFetch.post("/properties/upload-media", {
    body: formData,
  });

  const parsed = await parseApiResponse<{ url?: string } | string>(res);
  if (!parsed.success) {
    return { success: false, message: parsed.message };
  }

  const resolvedUrl =
    typeof parsed.data === "string"
      ? parsed.data
      : typeof parsed.data?.url === "string"
        ? parsed.data.url
        : "";

  if (!resolvedUrl) {
    return {
      success: false,
      message: "Upload succeeded but no media URL was returned by the server.",
    };
  }

  return {
    success: true,
    message: parsed.message,
    data: { url: resolvedUrl },
  };
};
