import { Suspense } from "react";
import type { Metadata } from "next";
import AboutPageView from "@/src/components/module/custom/about/AboutPageView";
import { aboutData } from "@/src/data/aboutData";
import { getAboutContent } from "@/src/services/custom/content.service";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about BTS Developer's Ltd. — started in Feni in 2007 with 19 years of experience in safe, comfortable, and quality housing.",
};

async function AboutPageContent() {
  const res = await getAboutContent();
  const dynamicStats =
    res.success && Array.isArray(res.data?.stats) && res.data.stats.length > 0
      ? res.data.stats
      : aboutData.stats;

  return <AboutPageView stats={dynamicStats} />;
}

export default function AboutPage() {
  return (
    <Suspense fallback={<AboutPageView stats={aboutData.stats} />}>
      <AboutPageContent />
    </Suspense>
  );
}
