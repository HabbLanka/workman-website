import { ArrowRight, Award, ChevronDown, MapPin, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { HeroVideo } from "./HeroVideo";

const trust = [
  { icon: ShieldCheck, label: "Verified workmen" },
  { icon: MapPin, label: "Across Sri Lanka" },
  { icon: Award, label: "NVQ-aligned standards" },
];

/**
 * Full-screen video behind a transparent navbar (the section pulls itself up
 * by the navbar's height). Phones get a portrait crop so the video stays
 * sharp. The clips have no audio track and are muted so browsers autoplay
 * them. Heights divide by --zoom because desktop renders the page at 90%.
 */
export function Hero() {
  return (
    <section className="relative isolate -mt-(--nav-height) flex h-[calc(100svh/var(--zoom))] min-h-[600px] items-end overflow-hidden bg-night bg-[url(/videos/hero-poster-mobile.jpg)] bg-cover bg-center md:bg-[url(/videos/hero-poster.jpg)]">
      <HeroVideo />

      {/* darkens the top for the navbar and the lower left for the text */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-b from-night/75 from-0% via-transparent via-35% to-night/90"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-night/45 md:bg-transparent md:bg-linear-to-r md:from-night/80 md:via-night/25 md:to-transparent"
      />

      <div className="container-x w-full pb-12 sm:pb-28 xl:px-14">
        <div className="max-w-3xl text-white">
          <p className="flex items-center gap-3 text-[13px] font-medium text-white sm:text-base">
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-brand sm:w-8" />
            Skilled services across Sri Lanka
          </p>
          <h1 className="mt-4 text-[2.15rem] leading-[1.06] font-extrabold text-balance text-white sm:mt-6 sm:text-6xl sm:leading-[1.02] lg:text-7xl">
            Skilled hands for{" "}
            <span className="text-brand">every home</span> in Sri Lanka.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-6 text-white sm:mt-6 sm:text-lg sm:leading-7">
            Book verified carpenters, plumbers, electricians, painters and
            cleaners near you — trusted, on time and fairly priced.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-9 sm:flex sm:gap-3">
            <ButtonLink
              href="/services"
              size="lg"
              className="max-sm:min-h-12 max-sm:px-2 max-sm:text-sm whitespace-nowrap"
            >
              Explore Services{" "}
              <ArrowRight aria-hidden strokeWidth={2} className="hidden size-5 sm:block" />
            </ButtonLink>
            <ButtonLink
              href="/contact?service=Become%20a%20service%20provider#inquiry"
              size="lg"
              variant="light"
              className="max-sm:min-h-12 max-sm:px-2 max-sm:text-sm whitespace-nowrap"
            >
              Become a Workman
            </ButtonLink>
          </div>
          <ul className="mt-10 hidden flex-wrap gap-x-7 gap-y-3 border-t border-white/25 pt-6 text-sm text-white sm:flex">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon aria-hidden strokeWidth={2} className="size-4 shrink-0 text-brand" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href="#categories"
        aria-label="Scroll to services"
        className="absolute right-6 bottom-8 hidden size-12 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-night motion-safe:animate-bounce md:grid xl:right-14"
      >
        <ChevronDown aria-hidden strokeWidth={2} className="size-5" />
      </a>
    </section>
  );
}
