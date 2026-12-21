import React from "react";

export interface DashboardPageSkeletonProps {
  showHeader?: boolean;
}

export function DashboardPageSkeleton({
  showHeader = true,
}: DashboardPageSkeletonProps) {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-6">
      {showHeader && (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="h-6 w-48 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-72 rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
          <div className="h-9 w-32 rounded-lg bg-slate-200 dark:bg-slate-800" />
        </div>
      )}

      <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="h-9 w-64 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
            <div className="h-9 w-28 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
          </div>
          <div className="space-y-3 pt-2">
            <div className="h-11 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
            <div className="h-11 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
            <div className="h-11 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
            <div className="h-11 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
