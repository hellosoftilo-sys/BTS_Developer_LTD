import type { Metadata } from "next";
import AboutPageView from "@/src/components/module/custom/about/AboutPageView";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about BTS Developers Ltd. — started in Feni in 2007 with 19 years of experience in safe, comfortable, and quality housing.",
};

export default function AboutPage() {
  return <AboutPageView />;
}
