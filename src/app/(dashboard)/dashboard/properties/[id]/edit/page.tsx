import React from "react";
import { redirect } from "next/navigation";
import { PropertyEditWorkspace } from "../../../../../../components/module/custom/properties/PropertyEditWorkspace";
import { SIGNIN_ROUTE } from "../../../../../../lib/auth-utils";
import { getSessionUser } from "../../../../../../services/core/auth.service";

export default async function EditPropertyWorkspacePage({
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
