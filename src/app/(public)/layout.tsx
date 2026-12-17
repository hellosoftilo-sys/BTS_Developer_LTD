import Footer from "@/src/components/module/custom/common/Footer";
import Navbar from "@/src/components/module/custom/common/Navbar";
import ScrollProgressBar from "@/src/components/module/custom/common/ScrollProgressBar";
import React from "react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
