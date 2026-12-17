import type { Metadata } from "next";
import PropertiesPageView from "@/src/components/module/custom/properties/PropertiesPageView";

export const metadata: Metadata = {
  title: "Our Properties",
  description:
    "Explore all residential apartments, commercial towers, and land estates by BTS Developer's LTD across Dhaka.",
};

export default function PropertiesPage() {
  return <PropertiesPageView />;
}
