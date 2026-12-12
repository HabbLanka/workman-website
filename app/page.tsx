import { ContactForm } from "@/components/contact/ContactForm";
import { ContactSection } from "@/components/contact/ContactSection";
import { About } from "@/components/home/About";
import { Apps } from "@/components/home/Apps";
import { FAQ } from "@/components/home/FAQ";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Statement } from "@/components/home/Statement";
import { Trades } from "@/components/home/Trades";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata(site.title, site.description, "/");

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Apps />
      <HowItWorks />
      <Trades />
      <FAQ />
      <About />
      <ContactSection
        title="Contact us"
        text="Questions about the apps, or want to hear when they are released? Send us a message and our team will reply."
      >
        <ContactForm />
      </ContactSection>
    </>
  );
}
