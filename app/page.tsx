import { About } from "@/components/home/About";
import { Statement } from "@/components/home/Statement";
import { Trades } from "@/components/home/Trades";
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
      <Statement />
      <Trades />
      <HowItWorks />
      <About />
      <AudienceSection />
      <DownloadSection />
      <FAQ />
    </>
  );
}
