import { ClosingBanner } from "@/components/common/ClosingBanner";
import { PageIntro } from "@/components/common/PageIntro";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Services",
  "Explore home repairs, carpentry, electrical, plumbing, painting, cleaning and gardening services available through WorkMan in Sri Lanka.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Skilled hands, reliable solutions"
        description="From everyday home repairs to professional trade work, find the skills that make life easier."
        image="/images/film/electrical.jpg"
        alt="An electrician wiring a fuse box"
        position="72% 50%"
      />
      <ServiceGrid />
      <HowItWorks />
      <ClosingBanner />
    </>
  );
}
