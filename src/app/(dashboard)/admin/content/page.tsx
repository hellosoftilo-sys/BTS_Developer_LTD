import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { ContentManager } from "../../../../components/module/custom/content/ContentManager";
import { DashboardPageSkeleton } from "../../../../components/shared/DashboardPageSkeleton";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";
import {
  getAboutContent,
  getHeroBanner,
} from "../../../../services/custom/content.service";
import { getPropertiesList } from "../../../../services/custom/property.service";
import type { IHeroBannerProjectOption } from "../../../../types/content.types";

async function AdminContentInner() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const [aboutRes, bannerRes, propertiesRes] = await Promise.all([
    getAboutContent(),
    getHeroBanner(),
    getPropertiesList({ page: 1, limit: 100 }),
  ]);
  const initialAbout = aboutRes.success && aboutRes.data ? aboutRes.data : null;
  const initialBanner =
    bannerRes.success && bannerRes.data ? bannerRes.data : null;
  const projectOptions: IHeroBannerProjectOption[] =
    propertiesRes.success && Array.isArray(propertiesRes.data)
      ? propertiesRes.data.map((p) => ({
          id: p.id,
          slug: p.slug || p.id,
          titleEn: p.titleEn || p.slug || p.id,
          titleBn: p.titleBn,
          status: p.status,
        }))
      : [];
  const initialError = aboutRes.success ? null : aboutRes.message;

  return (
    <ContentManager
      initialAbout={initialAbout}
      initialBanner={initialBanner}
      projectOptions={projectOptions}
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
