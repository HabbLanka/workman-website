import { Handshake, MapPinned, ShieldCheck } from "lucide-react";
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
    icon: ShieldCheck,
    title: "Trust through verification",
    description:
      "Credentials and standards matter, so customers can choose skilled help with confidence.",
  },
  {
    icon: Handshake,
    title: "Direct accountability",
    description:
      "Clear coordination between customers and specialists, with transparency about the work.",
  },
  {
    icon: MapPinned,
    title: "Opportunity island-wide",
    description:
      "Digital visibility for tradespeople in urban and regional communities across Sri Lanka.",
  },
];

const milestones = [
  {
    title: "The problem",
    text: "Finding a reliable carpenter, plumber or electrician in Sri Lanka still depends on word of mouth, and skilled workers struggle to be seen.",
  },
  {
    title: "Our answer",
    text: "A platform that verifies skills, makes pricing clear and connects customers directly with the right workman nearby.",
  },
  {
    title: "Our goal",
    text: "Turn essential manual work into recognised, formal professions, with fair income and dignity for every tradesperson.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About WorkMan"
        title="Dignity for skilled work."
        accent="Confidence for every home."
        description="We are building a platform that turns essential manual work into recognised, formal professions through verification, technology and trust."
        image="/images/home/about-meeting.png"
      />
      <AboutSection showLink={false} />

      <section aria-labelledby="story-heading" className="container-x py-20 lg:py-28 xl:px-14">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <SectionHeading
            id="story-heading"
            label="Our Story"
            title="Why we started WorkMan."
          />
          <ol className="space-y-5">
            {milestones.map((item, i) => (
              <li
                key={item.title}
                className="reveal flex gap-6 rounded-3xl border border-line p-7"
              >
                <span className="font-display text-4xl font-extrabold text-brand">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-heading">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="bg-cream">
        <div className="container-x py-20 lg:py-28 xl:px-14">
          <SectionHeading
            id="values-heading"
            label="What Guides Us"
            title="Our commitments."
          />
          <InfoCards items={values} />
        </div>
      </section>

      <div className="pt-20 lg:pt-28">
        <FinalCTA />
      </div>
    </>
  );
}
