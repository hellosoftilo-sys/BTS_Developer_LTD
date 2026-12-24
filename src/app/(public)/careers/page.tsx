import { Suspense } from "react";
import type { Metadata } from "next";
import CareersPageView from "@/src/components/module/custom/careers/CareersPageView";
import { getJobOpeningsList } from "@/src/services/custom/careers.service";

export const metadata: Metadata = {
  title: {
    absolute: "Careers | BTS Developer's LTD",
  },
  description:
    "Explore career opportunities at BTS Developer's LTD in Feni, Bangladesh. Join our civil engineering, architecture, sales, and operations teams.",
};

async function CareersPageContent() {
  const res = await getJobOpeningsList({ isActive: true });
  const initialJobs =
    res.success && Array.isArray(res.data) ? res.data : [];
  const initialError = res.success ? null : res.message;

  return (
    <CareersPageView
      initialJobs={initialJobs}
      initialError={initialError}
    />
  );
}

function CareersPageSkeleton() {
  return (
    <div className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-white pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />
          <div className="mt-6 h-12 w-96 max-w-full animate-pulse rounded-lg bg-slate-100" />
          <div className="mt-4 h-5 w-80 max-w-full animate-pulse rounded bg-slate-100" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="space-y-5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="h-44 animate-pulse rounded-xl border border-slate-200 bg-slate-50"
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function CareersPage() {
  return (
    <Suspense fallback={<CareersPageSkeleton />}>
      <CareersPageContent />
    </Suspense>
  );
}
