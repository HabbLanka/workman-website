import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { services } from "@/lib/content";

/** Mosaic position for each trade; trades with a film still use it full-bleed. */
const tiles: Record<string, { span: string; photo?: string; position?: string }> = {
  handyman: { span: "col-span-2 lg:row-span-2" },
  electrical: { span: "col-span-2", photo: "/images/scenes/electrical.jpg", position: "50% 42%" },
  carpentry: { span: "" },
  painting: { span: "" },
  cleaning: { span: "" },
  gardening: { span: "" },
  plumbing: { span: "col-span-2", photo: "/images/scenes/plumbing.jpg", position: "50% 55%" },
};

export function Trades() {
  return (
    <section id="trades" aria-labelledby="trades-heading" className="container-x">
      <SectionHeading
        id="trades-heading"
        title="What do you need help with?"
        description="Vetted trade specialists for the jobs around your home and business. Not sure who you need? Describe the job and we'll point you to the right workman."
      >
        <ButtonLink href="/services">All services</ButtonLink>
      </SectionHeading>

      <ul className="mt-14 grid auto-rows-[13.5rem] grid-cols-2 gap-3 sm:auto-rows-[18rem] sm:gap-4 lg:grid-cols-4">
        {Object.entries(tiles).map(([id, { span, photo, position }]) => {
          const service = services.find((s) => s.id === id);
          if (!service) return null;
          const large = id === "handyman";
          return (
            <li key={id} className={`rise ${span}`}>
              <Link
                href={`/services#${id}`}
                className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] p-5 sm:p-6 ${photo ? "bg-ink text-white" : service.tint}`}
              >
                {photo ? (
                  <>
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 48vw, 96vw"
                      quality={90}
                      className="-z-20 object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                      style={{ objectPosition: position }}
                    />
                    <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink/75 to-ink/0" />
                  </>
                ) : (
                  <Image
                    src={service.image}
                    alt=""
                    width={900}
                    height={900}
                    sizes={large ? "(min-width: 1024px) 45vw, 60vw" : "(min-width: 1024px) 22vw, 45vw"}
                    quality={90}
                    className={`on-tint absolute -z-10 transition-transform duration-700 ease-out-soft group-hover:-translate-y-2 group-hover:scale-105 ${
                      large
                        ? "right-[-6%] bottom-[-18%] w-[62%] sm:right-0 sm:bottom-[-12%] sm:w-[44%] lg:right-[-4%] lg:bottom-[-6%] lg:w-[88%]"
                        : "right-[-8%] bottom-[-14%] w-[88%] sm:bottom-[-20%]"
                    }`}
                  />
                )}
                <span className="flex items-start justify-between gap-3">
                  <h3 className={large ? "max-w-[10ch] text-3xl sm:text-5xl" : "text-xl sm:text-2xl"}>
                    {large ? service.title : service.short}
                  </h3>
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-7"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
