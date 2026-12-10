import { ArrowRight, CircleCheck, HardHat, House } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";

const audiences = [
  {
    title: "For Customers",
    icon: House,
    href: "/#download",
    cta: "Get the App",
    dark: false,
    description:
      "Find the right skills for your everyday needs. WorkMan connects you with trusted local professionals.",
    benefits: [
      "Verified trade credentials and skills",
      "Punctual, professional household support",
      "Consistent service standards across regions",
    ],
  },
  {
    title: "For Service Providers",
    icon: HardHat,
    href: "/contact?service=Become%20a%20service%20provider#inquiry",
    cta: "Join as a Workman",
    dark: true,
    description:
      "Put your skills to work, showcase your experience and discover new opportunities near you.",
    benefits: [
      "Direct exposure to homeowners and businesses",
      "Recognition for proven skills and experience",
      "A supportive, verified professional network",
    ],
  },
];

export function AudienceSection() {
  return (
    <section aria-labelledby="audience-heading" className="container-x py-20 lg:py-28 xl:px-14">
      <SectionHeading
        id="audience-heading"
        align="center"
        label="Who It's For"
        title="Built for both sides of the job."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {audiences.map(({ icon: Icon, ...audience }) => (
          <article
            key={audience.title}
            className={`reveal flex flex-col items-start rounded-[2rem] p-8 sm:p-10 ${audience.dark ? "bg-night text-white" : "bg-cream"}`}
          >
            <span
              className={`grid size-16 place-items-center rounded-2xl ${audience.dark ? "bg-brand" : "bg-white shadow-sm"}`}
            >
              <Icon
                aria-hidden
                strokeWidth={1.75}
                className={`size-8 ${audience.dark ? "text-night" : "text-brand"}`}
              />
            </span>
            <h3 className={`mt-7 text-3xl font-extrabold ${audience.dark ? "text-white" : "text-heading"}`}>
              {audience.title}
            </h3>
            <p className={`mt-4 max-w-md text-base leading-7 sm:text-lg ${audience.dark ? "text-white/80" : "text-muted"}`}>
              {audience.description}
            </p>
            <ul className="mt-7 mb-9 space-y-3">
              {audience.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-[15px] leading-6">
                  <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
                  {benefit}
                </li>
              ))}
            </ul>
            <ButtonLink
              href={audience.href}
              size="lg"
              variant={audience.dark ? "primary" : "dark"}
              className="mt-auto"
            >
              {audience.cta} <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
          </article>
        ))}
      </div>
    </section>
  );
}
