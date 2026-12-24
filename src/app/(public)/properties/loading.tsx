import React from "react";

export default function PropertiesLoading() {
  return (
    <div aria-hidden="true" className="page-enter min-h-screen animate-pulse bg-[#F8FAFC]">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-10 md:pt-14 md:pb-16">
          <div className="h-5 w-32 rounded bg-slate-100" />
          <div className="mt-4 h-12 w-72 max-w-full rounded-lg bg-slate-200/80" />
          <div className="mt-4 h-5 w-96 max-w-full rounded bg-slate-100" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        <div className="h-16 w-full rounded-2xl bg-white" />
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="aspect-[16/10] w-full bg-slate-100" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-28 rounded bg-slate-100" />
                <div className="h-6 w-48 rounded bg-slate-200/80" />
                <div className="h-4 w-full rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
