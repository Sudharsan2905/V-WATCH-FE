import { ECOSYSTEM_HEADER } from "@/constants/products";
import Navbar from "@/components/layout/Navbar";
import ProductsHero from "@/components/products/Hero";
import CapabilityTabs from "@/components/products/CapabilityTabs";
import PlatformCapabilities from "@/components/products/PlatformCapabilities";
import Ecosystem from "@/components/products/Ecosystem";
import Footer from "@/components/layout/Footer";
import SectionHeader from "@/components/common/SectionHeader";
import SeoKeywords from "@/components/common/SeoKeywords";
import JsonLd from "@/components/common/JsonLd";
import productsSchema from "@/data/schema/products.json";
import { buildPageMetadata, type PageSeo } from "@/lib/seo";

// SEO for the "Digital Site Access System" keyword tab (which actually holds
// the facility management / CMMS keywords). Same approach as /home: meta tags
// + JSON-LD + a screen-reader-only keyword list. No visible text on the page
// is changed.
const SEO: PageSeo = {
  path: "/products",
  name: "V-Watch AI",
  title: "VWatch | CMMS Software Platform for Asset & Maintenance Management",
  description:
    "Explore V-Watch AI's CMMS software platform to manage assets, coordinate maintenance workflows and connect operational data across your facilities.",
  heading: "V-Watch AI facility management and CMMS topics",
  keywords: [
    "facility management software",
    "CMMS software",
    "computerized maintenance management system software",
    "maintenance management software",
    "building maintenance software",
    "facility maintenance software",
    "asset management software for facilities",
    "work order management software",
    "preventive maintenance software",
    "maintenance work order software",
    "facility operations software",
    "building operations software",
    "asset maintenance software",
    "facilities management system",
    "CMMS system",
  ],
};

export const metadata = buildPageMetadata(SEO);

export default function ProductsPage() {
  return (
    <div className="relative bg-[#030515]">
      <JsonLd data={productsSchema} />
      <Navbar active="Products" />
      <ProductsHero />
      {/* The page's only SoftwareApplication JSON-LD is the supplied schema
          above, so the keyword component's own JSON-LD is switched off. */}
      <SeoKeywords {...SEO} withJsonLd={false} />
      <CapabilityTabs />
      <PlatformCapabilities />
      <SectionHeader 
        {...ECOSYSTEM_HEADER}
        className="lg:pt-20"
        titleClassName="max-w-[642px]"
        subtitleClassName="max-w-[962px]"
      />
      <Ecosystem />
      <Footer
        ctaTitle="Start with What You Need. Expand as You Grow."
        ctaText="Whether you want to improve asset visibility, coordinate maintenance workflows, connect workforce activity or strengthen operational oversight, V-Watch AI gives you the flexibility to explore capabilities based on your needs."
      />
    </div>
  );
}
