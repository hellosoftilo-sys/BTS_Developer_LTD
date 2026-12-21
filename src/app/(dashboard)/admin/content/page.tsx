import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { ContentManager } from "../../../../components/module/custom/content/ContentManager";
import { DashboardPageSkeleton } from "../../../../components/shared/DashboardPageSkeleton";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";
import {
  getAboutContent,
  getInspirationsList,
} from "../../../../services/custom/content.service";

async function AdminContentInner() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const [aboutRes, inspirationsRes] = await Promise.all([
    getAboutContent(),
    getInspirationsList(),
  ]);

  const initialAbout = aboutRes.success && aboutRes.data ? aboutRes.data : null;
  const initialInspirations =
    inspirationsRes.success && Array.isArray(inspirationsRes.data)
      ? inspirationsRes.data
      : [];

  const initialError = !aboutRes.success
    ? aboutRes.message
    : !inspirationsRes.success
      ? inspirationsRes.message
      : null;

  return (
    <ContentManager
      initialAbout={initialAbout}
      initialInspirations={initialInspirations}
      initialError={initialError}
    />
  );
}

export default function AdminContentPage() {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <AdminContentInner />
    </Suspense>
  );
}
