import { SectionHeading } from "@/components/common/SectionHeading";
import { services } from "@/lib/content";
import { ServiceCard } from "./ServiceCard";

export function ServiceGrid() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="container-x pt-16"
    >
      <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[640px]">
          <SectionHeading
            id="portfolio-heading"
            tone="brand"
            roomy
            label="Comprehensive Portfolio"
            title="Services That Make Life Easier"
            description="Whatever the task, the right skills can make all the difference. Explore the range of services available through WorkMan."
          />
        </div>
        <p className="max-w-[352px] shrink-0 rounded-lg border border-outline px-2.5 py-3 text-[13px] leading-5 text-muted">
          Proposed service categories subject to WorkMan’s confirmed service
          scope and localized regional rollout schedule.
        </p>
      </div>
      <ul className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:-mx-[11px] xl:gap-x-[53px]">
        {services.map((service) => (
          <li key={service.id}>
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
    </section>
  );
}
