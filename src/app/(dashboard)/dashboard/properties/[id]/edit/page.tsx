import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { PropertyEditWorkspace } from "../../../../../../components/module/custom/properties/PropertyEditWorkspace";
import { DashboardPageSkeleton } from "../../../../../../components/shared/DashboardPageSkeleton";
import { SIGNIN_ROUTE } from "../../../../../../lib/auth-utils";
import { getSessionUser } from "../../../../../../services/core/auth.service";

async function EditPropertyWorkspaceContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const { id } = await params;

  return <PropertyEditWorkspace propertyId={id} />;
}

export default function EditPropertyWorkspacePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <EditPropertyWorkspaceContent params={params} />
    </Suspense>
  );
}
