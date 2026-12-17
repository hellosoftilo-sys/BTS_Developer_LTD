import Hero from "@/src/components/module/custom/home/Hero";
import PropertiesSection from "@/src/components/module/custom/home/PropertiesSection";
import GlobalInspirationSection from "@/src/components/module/custom/home/GlobalInspirationSection";
import AboutGroupSection from "@/src/components/module/custom/home/AboutGroupSection";
import ProcessSection from "@/src/components/module/custom/home/ProcessSection";
import ContactSection from "@/src/components/module/custom/home/ContactSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <PropertiesSection />
      <GlobalInspirationSection />
      <AboutGroupSection />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}
