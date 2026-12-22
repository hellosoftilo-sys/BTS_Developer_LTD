import { NextResponse } from "next/server";
import { serverFetch } from "../../../../lib/serverFetch";
import { getSessionUser } from "../../../../services/core/auth.service";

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
  const backendResponse = await serverFetch.get(`/admin/properties/${encodedId}`);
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

  // Fallback to public endpoint if admin endpoint is unavailable
  if (backendResponse.status === 404) {
    const publicRes = await serverFetch.get(`/properties/${encodedId}`);
    if (publicRes.ok) {
      const publicText = await publicRes.text();
      return new NextResponse(publicText, {
        status: publicRes.status,
        headers: {
          "Content-Type":
            publicRes.headers.get("content-type") ?? "application/json",
        },
      });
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
