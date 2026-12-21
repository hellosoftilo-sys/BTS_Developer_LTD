import React, { Suspense } from "react";
import Link from "next/link";
import {
  OverviewStats,
  OverviewStatsSkeleton,
} from "../../../../components/module/core/dashboard/OverviewStats";
import { siteConfig } from "../../../../config/site.config";
import { getSessionUser } from "../../../../services/core/auth.service";
import {
  getDashboardStats,
  type IDashboardStat,
} from "../../../../services/core/dashboard.service";

const FALLBACK_ADMIN_STATS: IDashboardStat[] = [
  {
    id: "total-users",
    label: "Total Users",
    value: "—",
    change: "Connect backend /dashboard/stats",
    trend: "neutral",
    icon: "Users",
  },
  {
    id: "active-admins",
    label: "Administrators",
    value: "—",
    trend: "neutral",
    icon: "ShieldCheck",
  },
  {
    id: "active-sessions",
    label: "Active Today",
    value: "—",
    trend: "neutral",
    icon: "Activity",
  },
  {
    id: "growth",
    label: "Workspace Mode",
    value: siteConfig.features.enablePublicLanding ? "Public SaaS" : "Private App",
    trend: "up",
    icon: "TrendingUp",
  },
];

async function WelcomeHeading() {
  const user = await getSessionUser();

  return (
    <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
      Welcome back{user?.name ? `, ${user.name}` : ""}
    </h1>
  );
}

async function AdminStatsSection() {
  const statsRes = await getDashboardStats("admin");

  const stats =
    statsRes.success && Array.isArray(statsRes.data) && statsRes.data.length > 0
      ? statsRes.data
      : FALLBACK_ADMIN_STATS;

  return <OverviewStats stats={stats} />;
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Suspense
            fallback={
              <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                Welcome back
              </h1>
            }
          >
            <WelcomeHeading />
          </Suspense>
          <p className="mt-1 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
            System overview for {siteConfig.appName}.
          </p>
        </div>

        <Link
          href="/admin/dashboard/users"
          style={{ backgroundColor: "var(--color-secondary)" }}
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-opacity hover:opacity-90"
        >
          Manage Users
        </Link>
      </div>

      <Suspense fallback={<OverviewStatsSkeleton count={4} />}>
        <AdminStatsSection />
      </Suspense>
    </div>
  );
}
