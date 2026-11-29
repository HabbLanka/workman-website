import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/common/ButtonLink";

/**
 * Headline on the left, video on the right (stacked on phones). The video
 * has no audio track and is muted so browsers allow it to autoplay.
 */
export function Hero() {
  return (
    <section className="bg-radial from-brand/8 to-transparent to-70%">
      <div className="container-x grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-20 xl:px-14">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand bg-brand/5 px-3 py-1.5 text-[11px] font-bold tracking-wide text-navy uppercase">
            <ShieldCheck aria-hidden className="size-4 text-brand" />
            Verified workmen across Sri Lanka
          </p>
          <h1 className="mt-5 text-4xl leading-[1.1] font-extrabold tracking-tight text-balance text-heading sm:text-5xl xl:text-6xl">
            Trusted hands.{" "}
            <span className="block text-brand">Peace of mind.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-ink sm:text-lg lg:mx-0">
            Find skilled carpenters, plumbers, electricians, painters and
            cleaners near you — checked, reliable and fairly priced.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <ButtonLink href="/services" className="min-h-12 px-6 text-base">
              Explore Services <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-navy px-6 text-base font-semibold text-navy transition hover:bg-navy hover:text-white"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-3 -z-10 rounded-3xl bg-brand/15 blur-2xl"
          />
          <video
            className="aspect-video w-full rounded-2xl bg-navy object-cover shadow-[0_20px_50px_rgb(15_23_42/0.25)]"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/videos/hero-poster.jpg"
            aria-hidden
          >
            <source
              src="/videos/hero-mobile.mp4"
              type="video/mp4"
              media="(max-width: 1023px)"
            />
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
