import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PreConstructionHero from "@/components/pre-construction/Hero";
import SinglePlatform from "@/components/pre-construction/SinglePlatform";
import ConnectedCapabilities from "@/components/pre-construction/ConnectedCapabilities";
import ConnectedCapabilitiesShowcase, {
  AEGIS_MODULES,
} from "@/components/common/ConnectedCapabilitiesShowcase";
import PlatformOverview from "@/components/pre-construction/PlatformOverview";
import ComplexEnvironments from "@/components/pre-construction/ComplexEnvironments";
import PostConstructionTransition from "@/components/pre-construction/PostConstructionTransition";
import PlatformVideo from "@/components/common/PlatformVideo";
import { postConstructionContent } from "@/data/post-construction";
import SeoKeywords from "@/components/common/SeoKeywords";
import OnPageSections, {
  WalkthroughSection,
} from "@/components/common/OnPageSections";
import { AEGIS_SECTIONS, AEGIS_WALKTHROUGH } from "@/data/onpage-optimization";
import { buildPageMetadata, type PageSeo } from "@/lib/seo";

// SEO for the post-construction keywords of the "Construction Site Management"
// tab. Same approach as /home: meta tags + JSON-LD + a screen-reader-only
// keyword list. No visible text on the page is changed.
const SEO: PageSeo = {
  path: "/live-operations",
  name: "V-Watch Aegis",
  // Title + description from the client's on-page optimisation sheet (AEGIS).
  title:
    "VWatch | Construction Site Management Software for Post-Construction Operations",
  description:
    "Explore Aegis construction site management software for post-construction oversight, DLP follow-up, asset records and facility maintenance.",
  heading: "V-Watch Aegis post construction topics",
  keywords: [
    "post construction monitoring",
    // CONFIRM with client: the site mentions the Defects Liability Period but
    // never warranty tracking.
    "construction warranty management software",
    "construction hr software",
  ],
};

export const metadata = buildPageMetadata(SEO);

export default function PostConstructionPage() {
  const {
    hero,
    platformVideo,
    unifiedPlatform,
    connectedCapabilities,
    longTermSecurity,
    criticalEnvironments,
    continuity,
    footer,
  } = postConstructionContent;

  return (
    <div className="relative">
      <Navbar active="Solutions" />
      {/* No "Book a Demo" in the hero; the one at the bottom (footer CTA) goes
          to the homepage lead form. */}
      <PreConstructionHero hero={hero} showBookADemo={false} />
      <SeoKeywords {...SEO} />
      <OnPageSections sections={AEGIS_SECTIONS} />
      <SinglePlatform content={unifiedPlatform} />
      <ConnectedCapabilities content={connectedCapabilities} />
      <ConnectedCapabilitiesShowcase
        modules={AEGIS_MODULES}
        subtitle="A compact capability catalogue for live-facility management and security operations."
      />
      <PlatformVideo content={platformVideo} />
      <PlatformOverview content={longTermSecurity} />
      <ComplexEnvironments content={criticalEnvironments} />
      {/* Same transition section — its CTA detects this route and toggles back
          to pre-construction. */}
      <PostConstructionTransition content={continuity} />
      <WalkthroughSection content={AEGIS_WALKTHROUGH} />
      <Footer
        ctaTitle={footer.ctaTitle}
        ctaText={footer.ctaText}
        demoHref="/#book-demo"
      />
    </div>
  );
}
