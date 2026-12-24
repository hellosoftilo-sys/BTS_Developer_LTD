import React from "react";

export default function PublicLoading() {
  return (
    <div aria-hidden="true" className="page-enter min-h-screen animate-pulse bg-white">
      <section className="border-b border-slate-200 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-4 w-32 rounded bg-slate-100" />
          <div className="mt-5 h-12 w-96 max-w-full rounded-lg bg-slate-200/80" />
          <div className="mt-4 h-5 w-[32rem] max-w-full rounded bg-slate-100" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="h-80 rounded-2xl border border-slate-200 bg-slate-50"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
