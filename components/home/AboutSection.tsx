import { ArrowRight, CircleCheck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";

const stats = [
  { value: "100%", label: "Vetted specialists" },
  { value: "25+", label: "Districts targeted" },
  { value: "NVQ", label: "Aligned standards" },
];

const points = [
  "Every workman's identity and skills are checked",
  "Clear pricing agreed before work begins",
  "Support from our team if anything goes wrong",
];

export function AboutSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-cream">
      <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28 xl:px-14">
        <div className="reveal relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/home/about-team.png"
              alt="WorkMan team members in company shirts discussing work around a laptop"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={85}
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 rounded-2xl bg-night p-5 text-white shadow-2xl sm:left-8 sm:p-6">
            <p className="font-display text-4xl font-extrabold text-brand">
              100%
            </p>
            <p className="mt-1 text-sm text-white/75">Verified professionals</p>
          </div>
        </div>

        <div>
          <SectionHeading
            id="about-heading"
            label="About WorkMan"
            title="Connecting skills. Creating opportunities."
          />
          <p className="mt-6 text-base leading-8 text-ink sm:text-lg">
            Founded in Sri Lanka, <strong>WorkMan</strong> bridges the gap
            between people looking for trustworthy skilled help and the
            dedicated tradespeople whose craft keeps our communities moving.
            We give skilled trades the visibility, verification and dignity they
            deserve.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-ink">
                <CircleCheck
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-brand"
                />
                {point}
              </li>
            ))}
          </ul>
          <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-line pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-xs text-muted sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          {showLink && (
            <ButtonLink href="/about" variant="dark" size="lg" className="mt-9">
              More about us <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
