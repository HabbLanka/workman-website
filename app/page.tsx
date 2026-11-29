import { AboutSection } from "@/components/home/AboutSection";
import { Categories } from "@/components/home/Categories";
import { DownloadSection } from "@/components/home/DownloadSection";
import { FAQ } from "@/components/home/FAQ";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { AudienceSection } from "@/components/services/AudienceSection";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata(site.title, site.description, "/");

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <AboutSection />
      <HowItWorks />
      <AudienceSection />
      <DownloadSection />
      <FAQ />
    </>
  );
}
