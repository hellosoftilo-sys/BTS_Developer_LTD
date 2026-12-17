import Hero from "@/src/components/module/custom/home/Hero";
import PropertiesSection from "@/src/components/module/custom/home/PropertiesSection";
import GlobalInspirationSection from "@/src/components/module/custom/home/GlobalInspirationSection";
import ContactSection from "@/src/components/module/custom/home/ContactSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <PropertiesSection />
      <GlobalInspirationSection />
      <ContactSection />
    </div>
  );
}
