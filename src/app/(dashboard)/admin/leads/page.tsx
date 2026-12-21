import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { LeadsManager } from "../../../../components/module/custom/leads/LeadsManager";
import { DashboardPageSkeleton } from "../../../../components/shared/DashboardPageSkeleton";
import { SIGNIN_ROUTE } from "../../../../lib/auth-utils";
import { getSessionUser } from "../../../../services/core/auth.service";
import {
  getInquiriesList,
  getSiteVisitsList,
} from "../../../../services/custom/leads.service";

async function AdminLeadsContent() {
  const user = await getSessionUser();
  if (!user) {
    redirect(SIGNIN_ROUTE);
  }

  const [inquiriesRes, visitsRes] = await Promise.all([
    getInquiriesList({ page: 1, limit: 10 }),
    getSiteVisitsList({ page: 1, limit: 10 }),
  ]);

  const initialInquiries =
    inquiriesRes.success && Array.isArray(inquiriesRes.data)
      ? inquiriesRes.data
      : [];
  const initialInquiriesTotal =
    inquiriesRes.meta?.total ?? initialInquiries.length;

  const initialVisits =
    visitsRes.success && Array.isArray(visitsRes.data) ? visitsRes.data : [];
  const initialVisitsTotal = visitsRes.meta?.total ?? initialVisits.length;

  const initialError = !inquiriesRes.success
    ? inquiriesRes.message
    : !visitsRes.success
      ? visitsRes.message
      : null;

  return (
    <LeadsManager
      initialInquiries={initialInquiries}
      initialInquiriesTotal={initialInquiriesTotal}
      initialVisits={initialVisits}
      initialVisitsTotal={initialVisitsTotal}
      initialError={initialError}
    />
  );
}

export default function AdminLeadsPage() {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <AdminLeadsContent />
    </Suspense>
  );
}
