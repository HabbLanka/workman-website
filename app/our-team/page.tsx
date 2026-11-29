import { ArrowRight, BadgeCheck, HardHat, Headset, Users } from "lucide-react";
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
        label="Our Team"
        title="The people behind"
        accent="every job well done."
        description="WorkMan brings together skilled tradespeople and the teams that help them reach the customers who need them."
        image="/images/home/hero-team.png"
        position="50% 60%"
      />

      <section aria-labelledby="teams-heading" className="container-x py-20 lg:py-28 xl:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/home/hero-team.png"
              alt="The WorkMan team of skilled professionals"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={85}
              className="object-cover object-[50%_60%]"
            />
          </div>
          <SectionHeading
            id="teams-heading"
            label="How We Work"
            title="Skills that work together."
            description="Behind every booking is a team making sure the right person arrives, does great work and gets paid fairly."
          />
        </div>
        <InfoCards items={teams} />
      </section>

      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="container-x pb-20 lg:pb-28 xl:px-14"
      >
        <div className="reveal relative isolate overflow-hidden rounded-[2rem] bg-night px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden
            className="absolute -top-32 left-1/2 -z-10 size-[460px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]"
          />
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-brand text-night">
            <Users aria-hidden className="size-7" />
          </span>
          <div className="mt-7">
            <SectionHeading
              id="leadership-heading"
              align="center"
              theme="dark"
              label="Leadership"
              title="Leadership profiles coming soon."
              description="We will introduce our leadership team here shortly. Until then, we'd love to hear from you."
            />
          </div>
          <ButtonLink href="/contact#inquiry" size="lg" className="mt-9">
            Get in Touch <ArrowRight aria-hidden className="size-5" />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
