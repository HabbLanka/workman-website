import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";

const stats = [
  { value: "100%", label: "Vetted Specialists" },
  { value: "25+", label: "Districts Targeted" },
  { value: "NVQ", label: "Aligned Standards" },
];

export function AboutSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section
      aria-labelledby="about-heading"
      className="container-x pt-8 lg:pt-10"
    >
      <div className="reveal grid gap-4 lg:grid-cols-[568fr_767fr]">
        {/* the photo keeps its own shape until the column is wide enough to crop */}
        <div className="relative aspect-[3/2] overflow-hidden rounded-xl lg:self-center xl:aspect-auto xl:min-h-[406px] xl:self-stretch">
          <Image
            src="/images/home/about-team.png"
            alt="WorkMan team members in company shirts discussing work around a laptop"
            fill
            sizes="(min-width: 1440px) 568px, (min-width: 1024px) 42vw, 100vw"
            quality={90}
            className="object-cover"
          />
        </div>
        <div className="flex flex-col rounded-[28px] bg-surface p-6 pb-5">
          <p className="text-[11px] font-bold tracking-wider text-navy uppercase">
            About Us
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-[28px] leading-tight font-bold tracking-tight text-heading sm:text-4xl lg:text-[28px] xl:text-4xl"
          >
            Connecting Skills. Creating Opportunities.
          </h2>
          <p className="mt-5 text-base leading-[1.65] text-heading sm:text-lg lg:text-base xl:text-lg">
            Founded in Sri Lanka, <strong>Workman</strong> was born to bridge the
            gap between people seeking trustworthy skilled expertise and the
            dedicated tradespeople whose craftsmanship keeps our communities
            moving forward. We provide the digital visibility, formal
            verification, and dignity that skilled trades deserve.
          </p>
          {showLink && (
            <div className="mt-5">
              <ButtonLink href="/about">
                Learn More <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            </div>
          )}
          <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-300 pt-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col last:justify-self-end"
              >
                <dt className="order-2 text-xs text-heading sm:text-[13px]">
                  {stat.label}
                </dt>
                <dd className="text-2xl font-bold text-navy">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
