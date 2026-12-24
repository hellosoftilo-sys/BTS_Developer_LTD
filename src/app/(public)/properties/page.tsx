import { Suspense } from "react";
import type { Metadata } from "next";
import PropertiesPageView from "@/src/components/module/custom/properties/PropertiesPageView";
import { getPropertiesList } from "@/src/services/custom/property.service";

export const metadata: Metadata = {
  title: "Our Properties",
  description:
    "Explore our residential and housing projects in Feni by BTS Developer's Ltd. — Home Garden, Shopno Bilash, and BTS Tower.",
};

async function PropertiesPageContent() {
  const res = await getPropertiesList({ page: 1, limit: 50 });
  const initialProperties =
    res.success && Array.isArray(res.data) ? res.data : [];
  const initialError = res.success ? null : res.message;

  return (
    <PropertiesPageView
      initialProperties={initialProperties}
      initialError={initialError}
    />
  );
}

function PropertiesPageSkeleton() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-10 md:pt-14 md:pb-16">
          <div className="h-6 w-32 animate-pulse rounded bg-slate-100" />
          <div className="mt-4 h-12 w-72 animate-pulse rounded-lg bg-slate-100" />
          <div className="mt-4 h-5 w-96 max-w-full animate-pulse rounded bg-slate-100" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        <div className="h-20 w-full animate-pulse rounded-2xl bg-white" />
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<PropertiesPageSkeleton />}>
      <PropertiesPageContent />
    </Suspense>
  );
}
