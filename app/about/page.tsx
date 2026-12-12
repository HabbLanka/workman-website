import { Handshake, MapPin, ShieldCheck } from "lucide-react";
import { ClosingBanner } from "@/components/common/ClosingBanner";
import { PageIntro } from "@/components/common/PageIntro";
import { PointList } from "@/components/common/PointList";
import { SectionHeading } from "@/components/common/SectionHeading";
import { About } from "@/components/home/About";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Us",
  "WorkMan is building two mobile apps that bridge the gap between people seeking trusted skilled help and Sri Lanka's dedicated tradespeople.",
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
    icon: MapPin,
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
    text: "Two mobile apps, one for customers and one for tradespeople, that verify skills, make pricing clear and connect people directly with the right workman nearby.",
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
        title="Dignity for skilled work, confidence for every home"
        description="We are building two mobile apps that turn essential manual work into recognised, formal professions through verification, technology and trust."
        image="/images/scenes/town.jpg"
        alt="A coastal road running between homes and palm trees in Sri Lanka"
        position="55% 60%"
      />
      <div className="pt-[clamp(5rem,10vw,9rem)]">
        <About showLink={false} />
      </div>

      <section aria-labelledby="story-heading" className="panel on-dark bg-ink text-white">
        <div className="container-x section-y">
          <SectionHeading id="story-heading" title="Why we started WorkMan" />
          <ol className="mt-16 grid gap-10 md:grid-cols-3">
            {milestones.map((item) => (
              <li key={item.title} className="border-t border-white/25 pt-6">
                <h3 className="text-3xl text-brand">{item.title}</h3>
                <p className="mt-3 text-lg leading-8 text-white/85">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="container-x section-y">
        <SectionHeading id="values-heading" title="What we promise" />
        <PointList items={values} />
      </section>

      <ClosingBanner />
    </>
  );
}
