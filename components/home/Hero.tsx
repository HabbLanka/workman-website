import { ArrowUpRight } from "lucide-react";
import { buttonClass } from "@/components/common/ButtonLink";
import { services } from "@/lib/content";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  return (
    <section className="panel on-dark relative isolate mt-(--inset) flex min-h-[calc(100svh-2*var(--inset))] flex-col justify-end bg-ink text-white">
      <HeroVideo />
      {/* phones: film on top, fading to solid ink behind the text; wider screens: full-bleed */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink from-42% via-ink/60 via-66% to-ink/0 to-82% md:from-ink/95 md:from-0% md:via-ink/35 md:via-55% md:to-ink/10 md:to-100%"
      />

      <div className="container-x grid gap-8 pt-40 pb-5 sm:pb-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-end lg:gap-16 lg:pb-12">
        <div>
          <h1 className="title-xl">Skilled hands for every home in Sri Lanka</h1>
          <p className="mt-5 max-w-lg text-lg leading-7 text-white/90 sm:mt-7 sm:text-xl sm:leading-8">
            Verified carpenters, plumbers, electricians, painters and cleaners
            near you. Trusted, on time and fairly priced.
          </p>
        </div>

        {/* plain GET form: works without JavaScript and opens the contact form on the chosen trade */}
        <form action="/contact#inquiry" className="glass rounded-[1.75rem] p-4 sm:p-5">
          <fieldset>
            <legend className="float-left mb-3 w-full text-lg font-medium tracking-tight">
              What needs doing?
            </legend>
            <div className="clear-both flex flex-wrap gap-2">
              {services.map(({ id, title, short }, i) => (
                <label
                  key={id}
                  className="flex min-h-11 cursor-pointer items-center rounded-full bg-white/15 px-4 text-base font-medium tracking-tight transition-colors hover:bg-white/30 has-checked:bg-white has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
                >
                  <input
                    type="radio"
                    name="service"
                    value={title}
                    defaultChecked={i === 0}
                    className="sr-only"
                  />
                  {short}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="submit"
            className={`${buttonClass("lg", "brand")} mt-4 w-full cursor-pointer`}
          >
            Request a workman
            <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-5" />
          </button>
        </form>
      </div>
    </section>
  );
}
