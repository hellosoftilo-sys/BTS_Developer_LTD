import type { Metadata } from "next";
import AboutPageView from "@/src/components/module/custom/about/AboutPageView";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about BTS Developer's LTD and Zenki Developer Limited Group — our engineering standards, leadership, mission, vision, and commitment to quality real estate in Bangladesh.",
};

export default function AboutPage() {
  return <AboutPageView />;
}
