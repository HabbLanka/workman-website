import { AudienceSection } from "@/components/services/AudienceSection";
import { FinalCTA } from "@/components/services/FinalCTA";
import { ProcessSection } from "@/components/services/ProcessSection";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { ServiceHero } from "@/components/services/ServiceHero";
import { TeamBanner } from "@/components/services/TeamBanner";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Services",
  "Explore home repairs, carpentry, electrical, plumbing, painting and cleaning services available through WorkMan in Sri Lanka.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <ServiceHero />
      <ServiceGrid />
      <ProcessSection />
      <TeamBanner />
      <AudienceSection />
      <FinalCTA />
    </>
  );
}
