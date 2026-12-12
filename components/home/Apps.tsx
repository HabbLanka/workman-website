import { Check } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StoreBadges } from "@/components/common/StoreBadges";
import { inquiryHref } from "@/lib/content";
import { site } from "@/lib/site";
import { CustomerScreen, ProviderScreen } from "./PhoneScreens";

const apps = [
  {
    id: "customer",
    title: "Book a workman you can trust",
    topic: "WorkMan app for customers",
    features: [
      "Find verified tradespeople near you",
      "Describe the job, add photos and pick a time",
      "Agree the price before work begins",
      "Follow the job with live updates",
    ],
    panel: "bg-linear-to-br from-[#ffa01f] to-brand",
    tick: "bg-ink text-white",
    screen: <CustomerScreen />,
  },
  {
    id: "provider",
    title: "Put your skills to work",
    topic: "WorkMan Provider app for tradespeople",
    features: [
      "Show your trade, experience and past work",
      "Choose your service area and when you work",
      "Accept or decline jobs and send quotations",
      "Keep track of your jobs and earnings",
    ],
    panel: "on-dark bg-ink text-white",
    tick: "bg-brand text-ink",
    screen: <ProviderScreen />,
  },
] as const;

/** The heart of the site: one panel per app. */
export function Apps() {
  return (
    <section id="apps" aria-labelledby="apps-heading">
      <div className="container-x">
        <SectionHeading
          id="apps-heading"
          title="One platform, two apps"
          description="Customers and tradespeople each get an app made for them. Both are in development and will be released soon."
        />
      </div>
      <div className="mx-(--inset) mt-14 grid gap-(--inset) lg:grid-cols-2">
        {apps.map(({ id, title, topic, features, panel, tick, screen }) => {
          const { name, audience } = site.apps[id];
          return (
            <article
              key={id}
              id={`${id}-app`}
              aria-labelledby={`${id}-app-heading`}
              className={`flex flex-col overflow-hidden rounded-panel px-6 pt-8 sm:px-10 sm:pt-12 lg:px-12 ${panel}`}
            >
              <p className="text-xl font-medium tracking-tight">
                {name} <span className="font-normal opacity-80">{audience.toLowerCase()}</span>
              </p>
              <h3 id={`${id}-app-heading`} className="title-lg mt-4 max-w-[12ch]">
                {title}
              </h3>
              <ul className="mt-8 mb-8 space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-lg leading-7">
                    <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${tick}`}>
                      <Check aria-hidden strokeWidth={2.25} className="size-4" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <StoreBadges app={id} />
              <Link
                href={inquiryHref(topic)}
                className="mt-4 inline-block self-start py-2 text-lg font-medium underline underline-offset-4"
              >
                Ask us about {name}
              </Link>
              <div className="mt-auto pt-12">{screen}</div>
            </article>
          );
        })}
      </div>
      <p className="container-x mt-4 text-sm text-muted">
        App screens are previews. The finished apps may look different.
      </p>
    </section>
  );
}
