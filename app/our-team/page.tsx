import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";
import { InfoCards } from "@/components/common/InfoCards";
import { PageIntro } from "@/components/common/PageIntro";
import { SectionHeading } from "@/components/common/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Our Team",
  "The people and skills behind WorkMan, from trade specialists to the teams that support them.",
  "/our-team",
);

const teams = [
  {
    icon: "handyman",
    title: "Trade Specialists",
    description:
      "Carpenters, plumbers, electricians, painters and more who bring practical skill to every job.",
  },
  {
    icon: "certified",
    title: "Verification & Standards",
    description:
      "Focused on trade credentials and consistent service benchmarks.",
  },
  {
    icon: "connect",
    title: "Customer & Provider Support",
    description:
      "Helping households, businesses and service providers connect smoothly.",
  },
];

export default function OurTeamPage() {
  return (
    <>
      <PageIntro
        label="Our Team"
        title="The People Behind"
        accent="Every Job Well Done."
        description="WorkMan brings together skilled tradespeople and the teams that help them reach the customers who need them."
      />
      <div className="container-x pt-10">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[18px] shadow-xl lg:aspect-[1352/620]">
          <Image
            src="/images/home/hero-team.png"
            alt="The WorkMan team of skilled professionals in a workshop"
            fill
            preload
            sizes="(min-width: 1440px) 1352px, 100vw"
            quality={90}
            className="object-cover object-[50%_60%]"
          />
        </div>
      </div>
      <section aria-labelledby="teams-heading" className="container-x pt-16">
        <SectionHeading
          id="teams-heading"
          tone="brand"
          label="How We Work"
          title="Skills That Work Together"
        />
        <InfoCards items={teams} />
      </section>
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="container-x py-16"
      >
        <div className="rounded-3xl bg-surface px-5 py-12 text-center">
          <SectionHeading
            id="leadership-heading"
            align="center"
            tone="brand"
            label="Leadership"
            title="Leadership Profiles Coming Soon"
            description="We will introduce our leadership team here shortly."
          />
          <ButtonLink href="/contact#inquiry" className="mt-7">
            Get in Touch
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
