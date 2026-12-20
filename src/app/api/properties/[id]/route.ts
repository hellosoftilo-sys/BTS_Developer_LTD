import { NextResponse } from "next/server";
import { serverFetch } from "../../../../lib/serverFetch";
import { getSessionUser } from "../../../../services/core/auth.service";
import type { IProperty } from "../../../../types/property.types";

const extractItems = (data: unknown): IProperty[] => {
  if (Array.isArray(data)) return data as IProperty[];
  if (
    data &&
    typeof data === "object" &&
    "items" in data &&
    Array.isArray((data as { items?: unknown }).items)
  ) {
    return (data as { items: IProperty[] }).items;
  }
  return [];
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json(
      { success: false, message: "Property ID is required" },
      { status: 400 }
    );
  }

  const encodedId = encodeURIComponent(id);
  const backendResponse = await serverFetch.get(`/properties/${encodedId}`);
  const bodyText = await backendResponse.text();

  if (backendResponse.ok) {
    return new NextResponse(bodyText, {
      status: backendResponse.status,
      headers: {
        "Content-Type":
          backendResponse.headers.get("content-type") ?? "application/json",
      },
    });
  }

  // Fallback for backends where public GET /properties/:slugOrId filters out drafts
  if (backendResponse.status === 404) {
    const withDraftParam = await serverFetch.get(
      `/properties/${encodedId}?includeDrafts=true`
    );
    if (withDraftParam.ok) {
      const draftText = await withDraftParam.text();
      return new NextResponse(draftText, {
        status: withDraftParam.status,
        headers: {
          "Content-Type":
            withDraftParam.headers.get("content-type") ?? "application/json",
        },
      });
    }

    for (const listPath of [
      "/properties?limit=100&publicationStatus=DRAFT",
      "/properties?limit=100",
    ]) {
      const listRes = await serverFetch.get(listPath);
      if (!listRes.ok) continue;
      try {
        const listJson = (await listRes.json()) as {
          success?: boolean;
          data?: unknown;
        };
        const items = extractItems(listJson.data);
        const matched = items.find((item) => item.id === id || item.slug === id);
        if (matched) {
          return NextResponse.json(
            {
              success: true,
              message: "Property fetched successfully",
              data: matched,
            },
            { status: 200 }
          );
        }
      } catch {
        // Ignore parse failure and try next fallback
      }
    }
  }

  return new NextResponse(bodyText, {
    status: backendResponse.status,
    headers: {
      "Content-Type":
        backendResponse.headers.get("content-type") ?? "application/json",
    },
  });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json(
      { success: false, message: "Property ID is required" },
      { status: 400 }
    );
  }

  let bodyText: string;
  try {
    const json = await request.json();
    bodyText = JSON.stringify(json);
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const backendResponse = await serverFetch.patch(
    `/properties/${encodeURIComponent(id)}`,
    {
      headers: { "Content-Type": "application/json" },
      body: bodyText,
    }
  );
  const responseText = await backendResponse.text();

  return new NextResponse(responseText, {
    status: backendResponse.status,
    headers: {
      "Content-Type":
        backendResponse.headers.get("content-type") ?? "application/json",
    },
  });
}
