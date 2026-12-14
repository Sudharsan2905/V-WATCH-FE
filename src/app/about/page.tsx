import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/about/HeroSection";
import WhatWeSee from "@/components/about/WhatWeSee";
import OurVision from "@/components/about/OurVision";
import OurApproach from "@/components/about/OurApproach";
import VWatchAIPlatform from "@/components/about/VWatchAIPlatform";
import WhyWeBuilt from "@/components/about/WhyWeBuilt";
import WhatMakesUsDifferent from "@/components/about/WhatMakesUsDifferent";
import WorkforceCapabilities from "@/components/about/WorkforceCapabilities";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/common/JsonLd";
import aboutSchema from "@/data/schema/about.json";

export const metadata: Metadata = {
  title: "VWatch | Workforce Management Software for Site Operations",
  description:
    "Discover V-Watch AI workforce management software for better workforce visibility, access coordination and task management across complex site operations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="relative bg-[#F5FBFF] overflow-x-hidden">
      <JsonLd data={aboutSchema} />
      <Navbar active="About Us" />
      <HeroSection />
      <WhatWeSee />
      <OurVision />
      <OurApproach />
      <WorkforceCapabilities />
      <VWatchAIPlatform />
      <WhyWeBuilt />
      <WhatMakesUsDifferent />
      <Footer
        ctaTitle="See How V-Watch AI Can Support Your Workforce Operations"
        ctaText="Discover how a connected platform can improve workforce visibility, strengthen operational control and support better decision-making across your organization."
        ctaVariant="light"
      />
    </div>
  );
}
