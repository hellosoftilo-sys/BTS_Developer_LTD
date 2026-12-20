import type { Metadata } from "next";
import CareersPageView from "@/src/components/module/custom/careers/CareersPageView";

export const metadata: Metadata = {
  title: {
    absolute: "Careers | BTS Developer's LTD",
  },
  description:
    "Explore career opportunities at BTS Developer's LTD in Feni, Bangladesh. Join our civil engineering, architecture, sales, and operations teams.",
};

export default function CareersPage() {
  return <CareersPageView />;
}
