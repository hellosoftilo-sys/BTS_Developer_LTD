import type { Metadata } from "next";
import PropertiesPageView from "@/src/components/module/custom/properties/PropertiesPageView";

export const metadata: Metadata = {
  title: "Our Properties",
  description:
    "Explore our residential and housing projects in Feni by BTS Developers Ltd. — Home Garden, Shopno Bilash, and BTS Tower.",
};

export default function PropertiesPage() {
  return <PropertiesPageView />;
}
