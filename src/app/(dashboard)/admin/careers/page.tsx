import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { CareersManager } from "../../../../components/module/custom/careers/CareersManager";
import { DashboardPageSkeleton } from "../../../../components/shared/DashboardPageSkeleton";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";
import {
  getAdminJobOpeningsList,
  getApplicationsList,
} from "../../../../services/custom/careers.service";

async function AdminCareersContent() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const [jobsRes, appsRes] = await Promise.all([
    getAdminJobOpeningsList(),
    getApplicationsList({ page: 1, limit: 10 }),
  ]);

  const initialJobs =
    jobsRes.success && Array.isArray(jobsRes.data) ? jobsRes.data : [];
  const initialApplications =
    appsRes.success && Array.isArray(appsRes.data) ? appsRes.data : [];
  const initialApplicationsTotal =
    appsRes.meta?.total ?? initialApplications.length;

  const initialError = !jobsRes.success
    ? jobsRes.message
    : !appsRes.success
      ? appsRes.message
      : null;

  return (
    <CareersManager
      initialJobs={initialJobs}
      initialApplications={initialApplications}
      initialApplicationsTotal={initialApplicationsTotal}
      initialError={initialError}
    />
  );
}

export default function AdminCareersPage() {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <AdminCareersContent />
    </Suspense>
  );
}
