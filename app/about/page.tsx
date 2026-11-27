import { InfoCards } from "@/components/common/InfoCards";
import { PageIntro } from "@/components/common/PageIntro";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AboutSection } from "@/components/home/AboutSection";
import { FinalCTA } from "@/components/services/FinalCTA";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Us",
  "WorkMan bridges the gap between people seeking trusted skilled help and Sri Lanka's dedicated tradespeople.",
  "/about",
);

const values = [
  {
    icon: "certified",
    title: "Trust Through Verification",
    description:
      "Credentials and standards matter, so customers can choose skilled help with confidence.",
  },
  {
    icon: "accountability",
    title: "Direct Accountability",
    description:
      "Clear coordination between customers and specialists, with transparency about the work.",
  },
  {
    icon: "nationwide",
    title: "Opportunity Islandwide",
    description:
      "Digital visibility for tradespeople in urban and regional communities across Sri Lanka.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About WorkMan"
        title="Dignity for Skilled Work."
        accent="Confidence for Every Home."
        description="We are building a platform that turns essential manual work into recognised, formalised professions through verification, technology and trust."
      />
      <AboutSection showLink={false} />
      <section aria-labelledby="values-heading" className="container-x pt-16">
        <SectionHeading
          id="values-heading"
          tone="brand"
          label="What Guides Us"
          title="Our Commitments"
        />
        <InfoCards items={values} />
      </section>
      <FinalCTA />
    </>
  );
}
