import { ButtonLink } from "@/components/common/ButtonLink";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  return (
    <section className="panel on-dark relative isolate mt-(--inset) flex min-h-[calc(100svh-2*var(--inset))] flex-col justify-end bg-ink text-white">
      <HeroVideo />
      {/* phones: film on top, fading to solid ink behind the text; wider screens: full-bleed */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink from-26% via-ink/45 via-48% to-ink/0 to-68% md:from-ink/85 md:from-0% md:via-ink/50 md:via-34% md:to-ink/0 md:to-75%"
      />
      <div className="container-x pt-72 pb-9 sm:pb-12 lg:pb-16">
        <h1 className="title-lg">Skilled hands for every job</h1>
        <p className="mt-4 max-w-md text-lg leading-7 text-white/90">
          Book a trusted workman, or find work as one. Two mobile apps for Sri
          Lanka, coming soon.
        </p>
        <ButtonLink href="#apps" size="lg" variant="white" className="mt-7">
          See the apps
        </ButtonLink>
      </div>
    </section>
  );
}
