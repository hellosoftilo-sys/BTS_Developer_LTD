import React, { Suspense } from "react";
import { DashboardQuickActions } from "../../../../components/module/custom/dashboard/DashboardQuickActions";
import {
  ExecutiveOverview,
  ExecutiveOverviewSkeleton,
  type ExecutiveKpiData,
  type RecentLeadItem,
} from "../../../../components/module/custom/dashboard/ExecutiveOverview";
import { resolvePublicationStatus } from "../../../../components/module/custom/properties/propertyFormUtils";
import { siteConfig } from "../../../../config/site.config";
import { getSessionUser } from "../../../../services/core/auth.service";
import {
  getApplicationsList,
  getJobOpeningsList,
} from "../../../../services/custom/careers.service";
import {
  getInquiriesList,
  getSiteVisitsList,
} from "../../../../services/custom/leads.service";
import { getAdminPropertiesList } from "../../../../services/custom/property.service";
import type { InquiryType } from "../../../../types/leads.types";

const INQUIRY_TYPE_LABEL: Record<InquiryType, string> = {
  buy: "Buy Inquiry",
  jv: "Joint Venture (JV)",
  commercial: "Commercial Inquiry",
  general: "General Inquiry",
};

async function WelcomeHeading() {
  const user = await getSessionUser();

  return (
    <h1 className="text-xl font-semibold tracking-tight text-[#0B1648] sm:text-2xl">
      Welcome back{user?.name ? `, ${user.name}` : ""}
    </h1>
  );
}

async function ExecutiveOverviewSection() {
  const [
    propertiesResult,
    inquiriesResult,
    newInquiriesResult,
    visitsResult,
    pendingVisitsResult,
    applicationsResult,
    jobsResult,
  ] = await Promise.allSettled([
    getAdminPropertiesList({ page: 1, limit: 100 }),
    getInquiriesList({ page: 1, limit: 5 }),
    getInquiriesList({ page: 1, limit: 1, status: "new" }),
    getSiteVisitsList({ page: 1, limit: 5 }),
    getSiteVisitsList({ page: 1, limit: 1, status: "pending" }),
    getApplicationsList({ page: 1, limit: 1 }),
    getJobOpeningsList({ isActive: true }),
  ]);

  // Properties
  const propertiesRes =
    propertiesResult.status === "fulfilled" ? propertiesResult.value : null;
  const allProperties =
    propertiesRes?.success && Array.isArray(propertiesRes.data)
      ? propertiesRes.data
      : [];
  const totalProperties = propertiesRes?.success
    ? (propertiesRes.meta?.total ?? allProperties.length)
    : 0;
  const publishedProperties = allProperties.filter(
    (p) => resolvePublicationStatus(p) === "PUBLISHED"
  ).length;
  const draftProperties = allProperties.filter(
    (p) => resolvePublicationStatus(p) === "DRAFT"
  ).length;
  const ongoingProjects = allProperties.filter(
    (p) => p.status === "ongoing"
  ).length;
  const readyProjects = allProperties.filter(
    (p) => p.status === "ready"
  ).length;
  const upcomingProjects = allProperties.filter(
    (p) => p.status === "upcoming"
  ).length;
  const recentProperties = allProperties.slice(0, 4);

  // Inquiries
  const inquiriesRes =
    inquiriesResult.status === "fulfilled" ? inquiriesResult.value : null;
  const inquiries =
    inquiriesRes?.success && Array.isArray(inquiriesRes.data)
      ? inquiriesRes.data
      : [];
  const inquiriesTotal = inquiriesRes?.success
    ? (inquiriesRes.meta?.total ?? inquiries.length)
    : 0;

  const newInquiriesRes =
    newInquiriesResult.status === "fulfilled" ? newInquiriesResult.value : null;
  const newInquiriesCount = newInquiriesRes?.success
    ? (newInquiriesRes.meta?.total ??
      (Array.isArray(newInquiriesRes.data) ? newInquiriesRes.data.length : 0))
    : inquiries.filter((i) => i.status === "new").length;

  // Site Visits
  const visitsRes =
    visitsResult.status === "fulfilled" ? visitsResult.value : null;
  const visits =
    visitsRes?.success && Array.isArray(visitsRes.data) ? visitsRes.data : [];
  const visitsTotal = visitsRes?.success
    ? (visitsRes.meta?.total ?? visits.length)
    : 0;

  const pendingVisitsRes =
    pendingVisitsResult.status === "fulfilled"
      ? pendingVisitsResult.value
      : null;
  const pendingVisitsCount = pendingVisitsRes?.success
    ? (pendingVisitsRes.meta?.total ??
      (Array.isArray(pendingVisitsRes.data)
        ? pendingVisitsRes.data.length
        : 0))
    : visits.filter((v) => v.status === "pending").length;

  // Careers
  const applicationsRes =
    applicationsResult.status === "fulfilled" ? applicationsResult.value : null;
  const totalApplications = applicationsRes?.success
    ? (applicationsRes.meta?.total ??
      (Array.isArray(applicationsRes.data) ? applicationsRes.data.length : 0))
    : 0;

  const jobsRes = jobsResult.status === "fulfilled" ? jobsResult.value : null;
  const openRoles =
    jobsRes?.success && Array.isArray(jobsRes.data)
      ? jobsRes.data.filter((job) => job.isActive !== false).length
      : 0;

  const kpis: ExecutiveKpiData = {
    totalProperties,
    publishedProperties,
    draftProperties,
    totalLeads: inquiriesTotal + visitsTotal,
    newUnreadLeads: newInquiriesCount + pendingVisitsCount,
    totalApplications,
    openRoles,
    ongoingProjects,
    readyProjects,
    upcomingProjects,
  };

  const recentLeads: RecentLeadItem[] = [
    ...inquiries.map(
      (inq): RecentLeadItem => ({
        kind: "inquiry",
        id: inq.id,
        name: inq.name,
        phone: inq.phone,
        subject:
          inq.message?.trim() ||
          INQUIRY_TYPE_LABEL[inq.inquiryType] ||
          "Property Inquiry",
        status: inq.status,
        createdAt: inq.createdAt,
      })
    ),
    ...visits.map(
      (visit): RecentLeadItem => ({
        kind: "visit",
        id: visit.id,
        name: visit.name,
        phone: visit.phone,
        subject: visit.propertyTitle
          ? `Site Visit · ${visit.propertyTitle}`
          : "Site Visit Booking",
        status: visit.status,
        createdAt: visit.createdAt,
      })
    ),
  ]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  return (
    <ExecutiveOverview
      kpis={kpis}
      recentLeads={recentLeads}
      recentProperties={recentProperties}
    />
  );
}

export default function AdminDashboardPage() {
  const cleanAppName = siteConfig.appName.replace(/\.+$/, "");

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Suspense
            fallback={
              <h1 className="text-xl font-semibold tracking-tight text-[#0B1648] sm:text-2xl">
                Welcome back
              </h1>
            }
          >
            <WelcomeHeading />
          </Suspense>
          <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500">
            System overview for {cleanAppName}.
          </p>
        </div>

        <DashboardQuickActions />
      </div>

      <Suspense fallback={<ExecutiveOverviewSkeleton />}>
        <ExecutiveOverviewSection />
      </Suspense>
    </div>
  );
}
