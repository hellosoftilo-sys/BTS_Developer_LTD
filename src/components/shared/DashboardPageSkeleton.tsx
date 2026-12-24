import React from "react";

export interface DashboardPageSkeletonProps {
  showHeader?: boolean;
  showStats?: boolean;
}

export function DashboardPageSkeleton({
  showHeader = true,
  showStats = true,
}: DashboardPageSkeletonProps) {
  return (
    <div aria-hidden="true" className="page-enter animate-pulse space-y-6">
      {showHeader && (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="h-6 w-48 rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-72 max-w-full rounded-md bg-slate-100 dark:bg-slate-800/70" />
          </div>
          <div className="h-9 w-36 rounded-lg bg-slate-200 dark:bg-slate-800" />
        </div>
      )}

      {showStats && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-3 w-24 rounded bg-slate-200/80 dark:bg-slate-800" />
              <div className="mt-3 h-7 w-16 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          ))}
        </div>
      )}

      <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="h-9 w-64 max-w-full rounded-lg bg-slate-100 dark:bg-slate-800/70" />
            <div className="flex gap-2">
              <div className="h-9 w-28 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
              <div className="h-9 w-28 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
            </div>
          </div>
          <div className="space-y-3 pt-2">
            {[0, 1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="h-12 rounded-lg bg-slate-100/90 dark:bg-slate-800/70"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
