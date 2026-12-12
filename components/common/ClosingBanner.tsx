import Image from "next/image";
import { inquiryHref, PROVIDER_TOPIC } from "@/lib/content";
import { ButtonLink } from "./ButtonLink";

/** Closing call to action shared by the inner pages. */
export function ClosingBanner() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="panel on-dark drift relative isolate mb-(--inset) flex min-h-[560px] items-end bg-ink text-white lg:min-h-[680px]"
    >
      <Image
        src="/images/scenes/on-the-way.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={90}
        className="-z-20 object-cover object-[30%_40%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/35 to-ink/0" />
      <div className="container-x py-10 sm:py-14">
        <h2 id="closing-heading" className="title-lg max-w-3xl">
          Every skill has a place. Every need has a solution.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contact#inquiry" size="lg" variant="brand">
            Request a workman
          </ButtonLink>
          <ButtonLink href={inquiryHref(PROVIDER_TOPIC)} size="lg" variant="white">
            Join as a workman
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
