import Hero from "@/src/components/module/custom/home/Hero";
import LegacyCredentialsStrip from "@/src/components/module/custom/home/LegacyCredentialsStrip";
import PropertiesSection from "@/src/components/module/custom/home/PropertiesSection";
import ArchitecturalStatementBand from "@/src/components/module/custom/home/ArchitecturalStatementBand";
import GlobalInspirationSection from "@/src/components/module/custom/home/GlobalInspirationSection";
import LandownerJvSection from "@/src/components/module/custom/home/LandownerJvSection";
import ClientClaritySection from "@/src/components/module/custom/home/ClientClaritySection";
import ContactSection from "@/src/components/module/custom/home/ContactSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <LegacyCredentialsStrip />
      <PropertiesSection />
      <ArchitecturalStatementBand />
      <GlobalInspirationSection />
      <LandownerJvSection />
      <ClientClaritySection />
      <ContactSection />
    </div>
  );
}
