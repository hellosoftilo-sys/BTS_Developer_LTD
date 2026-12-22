import { Suspense } from "react";
import PropertyDetailsView from "@/src/components/module/custom/properties/PropertyDetailsView";
import {
  getPropertiesList,
  getPropertyDetails,
} from "@/src/services/custom/property.service";

async function PropertyDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);

  const [detailsRes, listRes] = await Promise.all([
    getPropertyDetails(decodedId),
    getPropertiesList({ page: 1, limit: 4 }),
  ]);

  const property =
    detailsRes.success && detailsRes.data ? detailsRes.data : null;
  const otherProperties =
    listRes.success && Array.isArray(listRes.data) ? listRes.data : [];

  return (
    <PropertyDetailsView
      property={property}
      otherProperties={otherProperties}
    />
  );
}

function PropertyDetailsSkeleton() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-12">
        <div className="h-4 w-48 animate-pulse rounded bg-slate-100" />
        <div className="mt-6 h-12 w-80 max-w-full animate-pulse rounded-lg bg-slate-100" />
        <div className="mt-8 aspect-[16/9] w-full animate-pulse rounded-xl bg-slate-100 md:aspect-[21/9]" />
        <div className="mt-8 h-20 w-full animate-pulse rounded-lg bg-slate-100" />
      </section>
    </div>
  );
}

export default function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<PropertyDetailsSkeleton />}>
      <PropertyDetailsContent params={params} />
    </Suspense>
  );
}
