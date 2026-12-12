import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { inquiryHref, services } from "@/lib/content";

export function ServiceGrid() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="container-x pt-[clamp(5rem,10vw,9rem)]">
      <SectionHeading
        id="portfolio-heading"
        title="Pick the trade, we'll find the hands"
        description="Availability depends on WorkMan's confirmed service scope and regional rollout."
      />
      <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {services.map((service, i) => {
          // one wide card, then rows of three
          const span = i === 0 ? "md:col-span-2 lg:col-span-6" : "lg:col-span-2";
          const wide = i === 0;
          return (
            <li key={service.id} className={`rise ${span}`}>
              <article
                id={service.id}
                className={`group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-panel p-6 outline-offset-4 outline-ink target:outline-2 sm:p-8 ${service.tint} ${wide ? "min-h-[30rem]" : "min-h-[34rem]"}`}
              >
                <Image
                  src={service.image}
                  alt=""
                  width={1000}
                  height={1000}
                  sizes={wide ? "(min-width: 768px) 45vw, 90vw" : "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"}
                  quality={90}
                  className={`on-tint absolute -z-10 transition-transform duration-700 ease-out-soft group-hover:scale-105 ${
                    wide
                      ? "top-16 left-1/2 w-[76%] -translate-x-1/2 md:top-1/2 md:right-0 md:left-auto md:w-[min(50%,40rem)] md:translate-x-0 md:-translate-y-1/2"
                      : "top-14 left-1/2 w-[86%] max-w-[21rem] -translate-x-1/2"
                  }`}
                />
                <h3 className={wide ? "max-w-[11ch] text-4xl tracking-[-0.045em] sm:text-6xl" : "text-3xl"}>
                  {service.title}
                </h3>
                <div className={wide ? "md:max-w-sm" : ""}>
                  <p className="mb-5 max-w-sm text-base leading-6 sm:text-lg sm:leading-7">
                    {service.description}
                  </p>
                  <ButtonLink href={inquiryHref(service.title)}>
                    Request<span className="sr-only"> {service.title}</span>
                  </ButtonLink>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
