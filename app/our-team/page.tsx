import { BadgeCheck, HardHat, Headset } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { PageIntro } from "@/components/common/PageIntro";
import { PointList } from "@/components/common/PointList";
import { SectionHeading } from "@/components/common/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Our Team",
  "The people and skills behind WorkMan, from trade specialists to the teams that support them.",
  "/our-team",
);

const teams = [
  {
    icon: HardHat,
    title: "Trade specialists",
    description:
      "Carpenters, plumbers, electricians, painters and more who bring practical skill to every job.",
  },
  {
    icon: BadgeCheck,
    title: "Verification & standards",
    description:
      "Checking trade credentials and keeping service standards consistent everywhere.",
  },
  {
    icon: Headset,
    title: "Customer & provider support",
    description:
      "Helping households, businesses and service providers connect smoothly.",
  },
];

export default function OurTeamPage() {
  return (
    <>
      <PageIntro
        title="The people behind every job well done"
        description="WorkMan brings together skilled tradespeople and the teams that help them reach the customers who need them."
        image="/images/home/hero-team.png"
        alt="WorkMan tradespeople in uniform in a workshop"
        position="36% 60%"
      />

      <section aria-labelledby="teams-heading" className="container-x section-y">
        <SectionHeading
          id="teams-heading"
          title="Skills that work together"
          description="Behind every booking is a team making sure the right person arrives, does great work and gets paid fairly."
        />
        <PointList items={teams} />
      </section>

      <section id="leadership" aria-labelledby="leadership-heading" className="panel mb-(--inset) bg-linear-to-br from-[#ffa01f] to-brand">
        <div className="container-x section-y">
          <SectionHeading
            id="leadership-heading"
            title="Leadership profiles are coming soon"
            description="We will introduce our leadership team here shortly. Until then, we'd love to hear from you."
          />
          <ButtonLink href="/contact#inquiry" size="lg" className="mt-8">
            Get in touch
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
