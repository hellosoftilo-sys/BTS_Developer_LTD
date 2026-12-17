import Hero from "@/src/components/module/custom/home/Hero";
import Overview from "@/src/components/module/custom/home/Overview";
import Image from "next/image";
import { div } from "three/tsl";

export default function Home() {
  return (
    <div>
      <Hero />
      <Overview />
    </div>
  );
}
