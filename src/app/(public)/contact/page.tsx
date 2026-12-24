import type { Metadata } from "next";
import { Suspense } from "react";
import ContactPageView from "@/src/components/module/custom/contact/ContactPageView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with BTS Developer's Ltd. in Feni for residential buildings, modern flat sales, and planned housing development.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactPageView />
    </Suspense>
  );
}
