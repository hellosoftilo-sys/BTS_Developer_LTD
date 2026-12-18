import type { Metadata } from "next";
import { Suspense } from "react";
import ContactPageView from "@/src/components/module/custom/contact/ContactPageView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with BTS Developer's LTD in Dhaka for residential apartments, commercial spaces, and joint-venture land development.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactPageView />
    </Suspense>
  );
}
