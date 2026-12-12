import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";
import { inquiryHref, PROVIDER_TOPIC } from "@/lib/content";

const audiences = [
  {
    title: "Need a job done?",
    text: "Verified skills, punctual help and the same standard of service in every region.",
    href: "/contact#inquiry",
    cta: "Request a workman",
    variant: "white",
    image: "/images/scenes/toolbox.jpg",
    position: "55% 50%",
  },
  {
    title: "Have a trade?",
    text: "Get in front of homeowners and businesses, and be recognised for your skill and experience.",
    href: inquiryHref(PROVIDER_TOPIC),
    cta: "Join as a workman",
    variant: "brand",
    image: "/images/scenes/workman.jpg",
    position: "36% 20%",
  },
] as const;

export function AudienceSection() {
  return (
    <div className="on-dark mx-(--inset) grid gap-(--inset) lg:grid-cols-2">
      {audiences.map((a) => (
        <section
          key={a.title}
          aria-label={a.title}
          className="drift relative isolate flex min-h-[560px] items-end overflow-hidden rounded-panel bg-ink text-white lg:min-h-[720px]"
        >
          <Image
            src={a.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={90}
            className="-z-20 object-cover"
            style={{ objectPosition: a.position }}
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 via-45% to-ink/0" />
          <div className="p-6 sm:p-10 lg:p-12">
            <h2 className="title-lg">{a.title}</h2>
            <p className="mt-5 mb-8 max-w-md text-lg leading-7 text-white/90">{a.text}</p>
            <ButtonLink href={a.href} size="lg" variant={a.variant}>
              {a.cta}
            </ButtonLink>
          </div>
        </section>
      ))}
    </div>
  );
}
