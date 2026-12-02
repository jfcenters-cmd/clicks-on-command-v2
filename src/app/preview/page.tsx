import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { DocuMarketing } from "@/components/sections/DocuMarketing";
import {
  PreviewHero,
  PreviewIncludes,
  PreviewSteps,
  PreviewPricing,
  PreviewResults,
} from "@/components/preview/PreviewSections";

export const metadata: Metadata = {
  title: "Homepage preview",
  robots: { index: false, follow: false },
};

/** Hidden preview of a possible new homepage layout. Not linked from the site. */
export default function PreviewPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <PreviewHero />
        <PreviewIncludes />
        <PreviewSteps />
        <DocuMarketing />
        <PreviewResults />
        <PreviewPricing />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
