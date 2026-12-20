import React from "react";
import { redirect } from "next/navigation";
import { CareersManager } from "../../../../components/module/custom/careers/CareersManager";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";
import {
  getApplicationsList,
  getJobOpeningsList,
} from "../../../../services/custom/careers.service";

export default async function AdminCareersPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const [jobsRes, appsRes] = await Promise.all([
    getJobOpeningsList(),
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
