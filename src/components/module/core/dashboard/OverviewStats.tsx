import React from "react";
import {
  Activity,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { IDashboardStat } from "../../../../services/core/dashboard.service";

const STAT_ICON_MAP: Record<
  NonNullable<IDashboardStat["icon"]>,
  LucideIcon
> = {
  Users,
  ShieldCheck,
  Activity,
  TrendingUp,
};

export interface OverviewStatsProps {
  stats: IDashboardStat[];
}

export function OverviewStatsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div
      aria-hidden="true"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <div className="h-7 w-16 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3.5 w-20 rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function OverviewStats({ stats }: OverviewStatsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = (stat.icon ? STAT_ICON_MAP[stat.icon] : undefined) ?? TrendingUp;
        const trendColor =
          stat.trend === "up"
            ? "text-emerald-600 dark:text-emerald-400"
            : stat.trend === "down"
            ? "text-red-600 dark:text-red-400"
            : "text-slate-500 dark:text-slate-400";

        return (
          <div
            key={stat.id}
            className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1648]/[0.06] text-[#0B1648] dark:bg-[var(--color-primary)]/15 dark:text-[var(--color-primary)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-2">
              <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-100">
                {stat.value}
              </p>
              {stat.change && (
                <span className={`text-[11.5px] font-medium tabular-nums ${trendColor}`}>
                  {stat.change}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
