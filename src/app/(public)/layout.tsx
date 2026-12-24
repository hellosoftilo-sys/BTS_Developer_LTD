import Footer from "@/src/components/module/custom/common/Footer";
import Navbar from "@/src/components/module/custom/common/Navbar";
import ScrollProgressBar from "@/src/components/module/custom/common/ScrollProgressBar";
import LivingScrollEngine from "@/src/components/module/custom/common/LivingScrollEngine";
import FloatingWhatsAppButton from "@/src/components/module/custom/common/FloatingWhatsAppButton";
import React, { Suspense } from "react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgressBar />
      <Suspense fallback={null}>
        <LivingScrollEngine />
      </Suspense>
      <Suspense
        fallback={
          <header className="sticky top-0 z-40 h-16 w-full border-b border-slate-200/80 bg-white/95" />
        }
      >
        <Navbar />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
