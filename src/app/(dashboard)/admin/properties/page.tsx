import React from "react";
import { redirect } from "next/navigation";
import { PropertiesManager } from "../../../../components/module/custom/properties/PropertiesManager";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";
import { getPropertiesList } from "../../../../services/custom/property.service";

export default async function AdminPropertiesPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const res = await getPropertiesList({ page: 1, limit: 10 });
  const initialProperties =
    res.success && Array.isArray(res.data) ? res.data : [];
  const initialTotal = res.meta?.total ?? initialProperties.length;
  const initialError = res.success ? null : res.message;

  return (
    <PropertiesManager
      initialProperties={initialProperties}
      initialTotal={initialTotal}
      initialError={initialError}
    />
  );
}
