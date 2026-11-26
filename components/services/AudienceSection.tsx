import { ArrowRight, CircleCheck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";

const audiences = [
  {
    title: "For Customers",
    icon: "customer",
    href: "/#download",
    description:
      "Find the right skills for your everyday needs. WorkMan helps connect you with local service professionals.",
    benefits: [
      "Verified trade credentials and skills",
      "Punctual, professional household support",
      "Consistent service benchmarks across regions",
    ],
  },
  {
    title: "For Service Providers",
    icon: "provider",
    href: "/contact?service=Become%20a%20service%20provider#inquiry",
    description:
      "Put your skills to work, showcase your experience and discover new opportunities.",
    benefits: [
      "Direct exposure to homeowners and businesses",
      "Recognition for proven artisanal competency",
      "Supportive community and verified network status",
    ],
  },
];

export function AudienceSection() {
  return (
    <section aria-label="Who WorkMan is for" className="mt-16 bg-surface">
      <div className="container-x grid gap-6 py-10 md:grid-cols-2 xl:gap-[37px] xl:px-14">
        {audiences.map((audience) => (
          <article
            key={audience.title}
            className="reveal flex flex-col items-start rounded-[20px] bg-white p-5 pb-8 shadow-[0_2px_22px_rgb(15_23_42/0.1)] transition duration-200 hover:-translate-y-1 hover:shadow-xl"
          >
            <Image
              src={`/images/icons/${audience.icon}.png`}
              alt=""
              width={48}
              height={48}
            />
            <h2 className="mt-5 text-[28px] font-bold tracking-tight text-heading sm:text-4xl">
              {audience.title}
            </h2>
            <p className="mt-6 max-w-[600px] text-base leading-7 text-heading sm:text-lg">
              {audience.description}
            </p>
            <ul className="mt-5 mb-6 space-y-3">
              {audience.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-[15px] leading-6 text-heading"
                >
                  <CircleCheck
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-brand"
                  />
                  {benefit}
                </li>
              ))}
            </ul>
            <ButtonLink href={audience.href} size="lg" className="mt-auto">
              Discover WorkMan <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
          </article>
        ))}
      </div>
    </section>
  );
}
