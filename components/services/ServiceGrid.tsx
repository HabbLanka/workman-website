import { Info } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { services } from "@/lib/content";
import { ServiceCard } from "./ServiceCard";

export function ServiceGrid() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="container-x py-20 lg:py-28 xl:px-14"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="portfolio-heading"
          label="Service Portfolio"
          title="Services that make life easier."
          description="Whatever the task, the right skills make all the difference. Explore what's available through WorkMan."
        />
        <p className="flex max-w-sm shrink-0 items-start gap-3 rounded-2xl bg-cream p-4 text-sm leading-6 text-muted">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
          Service categories depend on WorkMan&apos;s confirmed service scope
          and regional rollout.
        </p>
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.id}>
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
    </section>
  );
}
