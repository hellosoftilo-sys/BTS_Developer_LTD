import React from "react";
import { redirect } from "next/navigation";
import { AdminTabsLayout } from "../../../../components/shared/AdminTabsLayout";
import { CloudinarySettingsCard } from "../../../../components/module/core/system/CloudinarySettingsCard";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";

export default async function AdminMediaStoragePage() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  return (
    <AdminTabsLayout hub="system">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0B1648] dark:text-slate-100">
            Media &amp; Storage
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Configure Cloudinary CDN credentials and default upload folder for
            property images and floor plans.
          </p>
        </div>

        <CloudinarySettingsCard />
      </div>
    </AdminTabsLayout>
  );
}
