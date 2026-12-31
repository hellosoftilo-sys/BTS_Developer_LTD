import { Suspense } from "react";
import Hero from "@/src/components/module/custom/home/Hero";
import LegacyCredentialsStrip from "@/src/components/module/custom/home/LegacyCredentialsStrip";
import PropertiesSection from "@/src/components/module/custom/home/PropertiesSection";
import ArchitecturalStatementBand from "@/src/components/module/custom/home/ArchitecturalStatementBand";
import GlobalInspirationSection from "@/src/components/module/custom/home/GlobalInspirationSection";
import LandownerJvSection from "@/src/components/module/custom/home/LandownerJvSection";
import ClientClaritySection from "@/src/components/module/custom/home/ClientClaritySection";
import ContactSection from "@/src/components/module/custom/home/ContactSection";
import { getHeroBanner } from "@/src/services/custom/content.service";
import { getPropertiesList } from "@/src/services/custom/property.service";

async function HeroSectionLoader() {
  const res = await getHeroBanner();
  const heroBanner = res.success && res.data ? res.data : null;
  return <Hero heroBanner={heroBanner} />;
}

async function PropertiesSectionLoader() {
  const res = await getPropertiesList({ page: 1, limit: 12 });
  const properties = res.success && Array.isArray(res.data) ? res.data : [];
  return <PropertiesSection properties={properties} />;
}

function PropertiesSectionFallback() {
  return (
    <section
      id="residences"
      className="w-full scroll-mt-[64px] bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-12 h-14 w-64 animate-pulse rounded-lg bg-slate-100" />
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="space-y-4">
              <div className="aspect-[16/10] w-full animate-pulse rounded-xl bg-slate-100" />
              <div className="h-4 w-40 animate-pulse rounded bg-slate-100" />
              <div className="h-7 w-64 animate-pulse rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <Suspense fallback={<Hero />}>
        <HeroSectionLoader />
      </Suspense>
      <LegacyCredentialsStrip />
      <Suspense fallback={<PropertiesSectionFallback />}>
        <PropertiesSectionLoader />
      </Suspense>
      <ArchitecturalStatementBand />
      <GlobalInspirationSection />
      <LandownerJvSection />
      <ClientClaritySection />
      <ContactSection />
    </div>
  );
}
