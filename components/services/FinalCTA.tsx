import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Eyebrow } from "@/components/common/SectionHeading";

/** Closing call to action shared by several pages. */
export function FinalCTA() {
  return (
    <section aria-labelledby="cta-heading" className="container-x pb-20 lg:pb-28">
      <div className="reveal relative isolate overflow-hidden rounded-[2rem] bg-night px-6 py-16 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden
          className="absolute -top-32 left-1/2 -z-10 size-[520px] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px]"
        />
        <Eyebrow center>A Modern Skill Ecosystem</Eyebrow>
        <h2
          id="cta-heading"
          className="mx-auto mt-5 max-w-3xl text-3xl leading-[1.1] font-extrabold text-balance text-white sm:text-5xl"
        >
          Every skill has a place.{" "}
          <span className="text-brand">Every need has a solution.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
          Whether you need skilled help at home or want to bring your trade to
          an island-wide platform, WorkMan is building the future of local
          services.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/#download" size="lg">
            Get the App <ArrowRight aria-hidden className="size-5" />
          </ButtonLink>
          <ButtonLink
            href="/contact?service=Become%20a%20service%20provider#inquiry"
            size="lg"
            variant="light"
          >
            Join as a Service Provider
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
