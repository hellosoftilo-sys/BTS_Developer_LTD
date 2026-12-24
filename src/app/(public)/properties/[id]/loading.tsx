import React from "react";

export default function PropertyDetailsLoading() {
  return (
    <div aria-hidden="true" className="page-enter min-h-screen animate-pulse bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-8 pb-16 md:px-10 md:pt-12">
        <div className="h-4 w-48 rounded bg-slate-100" />
        <div className="mt-6 h-12 w-80 max-w-full rounded-lg bg-slate-200/80" />
        <div className="mt-8 aspect-[16/9] w-full rounded-xl bg-slate-100 md:aspect-[21/9]" />
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="h-24 rounded-xl bg-slate-100" />
            <div className="h-48 rounded-xl bg-slate-100" />
          </div>
          <div className="h-72 rounded-xl bg-slate-100 lg:col-span-4" />
        </div>
      </section>
    </div>
  );
}
