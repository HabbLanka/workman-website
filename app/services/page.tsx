import { ClosingBanner } from "@/components/common/ClosingBanner";
import { PageIntro } from "@/components/common/PageIntro";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Services",
  "The carpentry, plumbing, electrical, painting, maintenance, cleaning, gardening and handyman services coming to the WorkMan app in Sri Lanka.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Eight trades, one app"
        description="From everyday repairs to professional trade work, these are the services you will be able to book in the WorkMan app."
        image="/images/scenes/electrical.jpg"
        alt="An electrician working on a distribution board"
        position="50% 40%"
      />
      <ServiceGrid />
      <HowItWorks />
      <ClosingBanner />
    </>
  );
}
