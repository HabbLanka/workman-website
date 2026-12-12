import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";
import { services } from "@/lib/content";

export function ServiceGrid() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="container-x pt-[clamp(5rem,10vw,9rem)]">
      <SectionHeading
        id="portfolio-heading"
        title="Find the skill you need"
        description="WorkMan will open region by region, so the services on offer will depend on your area."
      />
      <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {services.map((service, i) => {
          const wide = i < 2; // two large cards, then rows of three
          return (
            <li key={service.id} className={`rise ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <article
                id={service.id}
                className={`group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-panel p-6 outline-offset-4 outline-ink target:outline-2 sm:p-8 ${service.tint} ${wide ? "min-h-[30rem] lg:min-h-[36rem]" : "min-h-[30rem]"}`}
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
                      ? "top-16 left-1/2 w-[80%] max-w-[26rem] -translate-x-1/2 lg:top-20"
                      : "top-14 left-1/2 w-[86%] max-w-[21rem] -translate-x-1/2"
                  }`}
                />
                <h3 className={wide ? "text-3xl lg:text-5xl" : "text-3xl"}>
                  {service.title}
                </h3>
                <p className="max-w-sm text-base leading-6 sm:text-lg sm:leading-7">
                  {service.description}
                </p>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
