import { AgentsSpotlight } from "@/components/sections/agents-spotlight";
import { AudiencesSection } from "@/components/sections/audiences-section";
import { CredibilityStrip } from "@/components/sections/credibility-strip";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesBento } from "@/components/sections/services-bento";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <ServicesBento />
      <AgentsSpotlight />
      <AudiencesSection />
      <ProcessSection />
      <PrinciplesSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
