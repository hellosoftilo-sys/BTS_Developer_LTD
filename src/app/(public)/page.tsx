import Hero from "@/src/components/module/custom/home/Hero";
import PropertiesSection from "@/src/components/module/custom/home/PropertiesSection";
import ArchitecturalStatementBand from "@/src/components/module/custom/home/ArchitecturalStatementBand";
import GlobalInspirationSection from "@/src/components/module/custom/home/GlobalInspirationSection";
import ContactSection from "@/src/components/module/custom/home/ContactSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <PropertiesSection />
      <ArchitecturalStatementBand />
      <GlobalInspirationSection />
      <ContactSection />
    </div>
  );
}
