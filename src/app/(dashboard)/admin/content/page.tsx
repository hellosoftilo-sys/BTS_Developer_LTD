import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { ContentManager } from "../../../../components/module/custom/content/ContentManager";
import { DashboardPageSkeleton } from "../../../../components/shared/DashboardPageSkeleton";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";
import { getAboutContent } from "../../../../services/custom/content.service";

async function AdminContentInner() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const aboutRes = await getAboutContent();
  const initialAbout = aboutRes.success && aboutRes.data ? aboutRes.data : null;
  const initialError = aboutRes.success ? null : aboutRes.message;

  return (
    <ContentManager initialAbout={initialAbout} initialError={initialError} />
  );
}

export default function AdminContentPage() {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <AdminContentInner />
    </Suspense>
  );
}
