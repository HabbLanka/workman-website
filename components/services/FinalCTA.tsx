import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";

export function FinalCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="container-x pt-[46px] pb-[54px]"
    >
      <div className="reveal rounded-3xl border border-brand/60 bg-linear-to-r from-white from-55% to-[#f7edd5] px-5 py-14 text-center shadow-[0_10px_26px_rgb(15_23_42/0.08)] sm:py-16">
        <p className="text-[11px] font-bold tracking-wider text-brand uppercase">
          A Modern Skill Ecosystem
        </p>
        <h2
          id="cta-heading"
          className="mt-5 font-display text-[30px] leading-[1.23] font-extrabold tracking-tight text-balance text-heading sm:text-5xl sm:leading-[59px]"
        >
          Every Skill Has a Place.{" "}
          <span className="block text-brand">Every Need Has a Solution.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[790px] text-base leading-[1.6] text-heading sm:text-lg">
          Whether you need skilled expertise or want to bring your trade to an
          island-wide platform, Workman is building the future of local services.
        </p>
        <ButtonLink href="/#download" size="lg" className="mt-6">
          Discover WorkMan <ArrowRight aria-hidden className="size-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
