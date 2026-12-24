import React from "react";

export default function PropertyEditLoading() {
  return (
    <div aria-hidden="true" className="page-enter mx-auto max-w-5xl animate-pulse space-y-6">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-24 rounded-lg bg-slate-100" />
          <div className="h-6 w-48 rounded-md bg-slate-200" />
        </div>
        <div className="h-9 w-36 rounded-lg bg-slate-200" />
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="aspect-[16/10] rounded-xl bg-slate-100 lg:col-span-5" />
          <div className="space-y-4 lg:col-span-7">
            <div className="h-10 w-full rounded-lg bg-slate-100" />
            <div className="h-10 w-full rounded-lg bg-slate-100" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-10 rounded-lg bg-slate-100" />
              <div className="h-10 rounded-lg bg-slate-100" />
            </div>
            <div className="h-11 w-full rounded-xl bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
