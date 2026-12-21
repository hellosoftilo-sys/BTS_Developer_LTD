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

const FALLBACK_USER_STATS: IDashboardStat[] = [
  {
    id: "activity",
    label: "Recent Activity",
    value: "—",
    change: "Connect backend /dashboard/stats",
    trend: "neutral",
    icon: "Activity",
  },
  {
    id: "account-status",
    label: "Account Status",
    value: "Active",
    trend: "up",
    icon: "ShieldCheck",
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

async function UserStatsSection() {
  const statsRes = await getDashboardStats("user");

  const stats =
    statsRes.success && Array.isArray(statsRes.data) && statsRes.data.length > 0
      ? statsRes.data
      : FALLBACK_USER_STATS;

  return <OverviewStats stats={stats} />;
}

export default function UserDashboardPage() {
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
            Your personal workspace in {siteConfig.appName}.
          </p>
        </div>

        <Link
          href="/my-profile"
          style={{ backgroundColor: "var(--color-secondary)" }}
          className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-opacity hover:opacity-90"
        >
          View Profile
        </Link>
      </div>

      <Suspense fallback={<OverviewStatsSkeleton count={2} />}>
        <UserStatsSection />
      </Suspense>
    </div>
  );
}
