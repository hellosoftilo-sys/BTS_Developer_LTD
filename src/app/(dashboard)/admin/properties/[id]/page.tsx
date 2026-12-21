import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminPropertyPreview } from "../../../../../components/module/custom/properties/AdminPropertyPreview";
import { DashboardPageSkeleton } from "../../../../../components/shared/DashboardPageSkeleton";
import { SIGNIN_ROUTE } from "../../../../../lib/auth-utils";
import { getSessionUser } from "../../../../../services/core/auth.service";
import { getPropertyDetails } from "../../../../../services/custom/property.service";

async function AdminPropertyPreviewContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const { id } = await params;
  const res = await getPropertyDetails(id);

  return (
    <AdminPropertyPreview
      propertyId={id}
      initialProperty={res.success && res.data ? res.data : null}
      initialError={res.success ? null : res.message}
    />
  );
}

export default function AdminPropertyPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <AdminPropertyPreviewContent params={params} />
    </Suspense>
  );
}
