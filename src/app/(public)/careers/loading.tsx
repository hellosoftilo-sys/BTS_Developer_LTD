import React from "react";

export default function CareersLoading() {
  return (
    <div aria-hidden="true" className="page-enter min-h-screen animate-pulse bg-white">
      <section className="border-b border-slate-200 bg-white pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-4 w-28 rounded bg-slate-100" />
          <div className="mt-6 h-12 w-96 max-w-full rounded-lg bg-slate-200/80" />
          <div className="mt-4 h-5 w-80 max-w-full rounded bg-slate-100" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="space-y-5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="h-44 rounded-xl border border-slate-200 bg-slate-50"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
