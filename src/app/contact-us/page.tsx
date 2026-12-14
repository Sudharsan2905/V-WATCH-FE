import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import PageHero from "@/components/common/PageHero";
import HelpCards from "@/components/contact/HelpCards";
import DirectContact from "@/components/contact/DirectContact";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/common/JsonLd";
import contactSchema from "@/data/schema/contact-us.json";

export const metadata: Metadata = {
  title: "VWatch | Site Safety for Infrastructure Projects",
  description:
    "Discuss site safety for infrastructure projects with V-Watch AI. Contact our team about workforce visibility, site access, compliance and operational oversight.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  return (
    <div className="relative bg-[#F2F8FE]">
      <JsonLd data={contactSchema} />
      <Navbar active="Contact Us" />
      <PageHero
        bgImage="/contact/Subtract.png"
        heading="Discuss Site Safety for Your Infrastructure Project"
        description="Connect with V-Watch AI to discuss site safety and operational visibility across infrastructure projects. Tell us about your project, workforce and site requirements so our team can help you explore the relevant solutions."
      />
      <HelpCards />
      <DirectContact />
      <Footer
        ctaTitle="Explore Site Safety Solutions for Infrastructure"
        ctaText="If you are evaluating solutions or planning an implementation, book a walkthrough with the V-Watch AI team to discuss your infrastructure environment and operational requirements."
        ctaVariant="light"
      />
    </div>
  );
}
