import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";

const trust = [
  {
    icon: "certified",
    title: "Certified Standards",
    text: "Vetted Trade Quality",
  },
  {
    icon: "nationwide",
    title: "Nationwide Skilled Reach",
    text: "Urban & Regional Islandwide",
  },
  {
    icon: "accountability",
    title: "Direct Accountability",
    text: "Transparent Execution",
  },
];

export function ServiceHero() {
  return (
    <section className="container-x pt-6 sm:pt-[50px]">
      <div className="grid items-center gap-10 rounded-lg bg-surface p-5 py-10 shadow-[0_0_18px_rgb(15_23_42/0.07)] sm:p-9 lg:min-h-[606px] lg:grid-cols-[minmax(0,1fr)_minmax(0,42%)] xl:grid-cols-[minmax(0,1fr)_505px]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand bg-brand/5 px-3 py-1.5 text-[11px] font-bold tracking-wide text-navy uppercase">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-brand" />
            Official Service Portfolio • Sri Lanka
          </p>
          <h1 className="mt-9 text-4xl leading-[1.12] font-extrabold tracking-tight text-heading sm:text-5xl">
            Skilled Hands.{" "}
            <span className="block text-brand">Reliable Solutions.</span>
          </h1>
          <p className="mt-9 max-w-[580px] text-base leading-[1.6] text-heading sm:text-lg">
            From everyday home repairs to professional services, discover the
            skills that make life easier with WorkMan.
          </p>
          <ButtonLink href="/services#portfolio" size="lg" className="mt-9">
            Explore Our Services
          </ButtonLink>
          <ul className="mt-9 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:max-w-[660px] xl:grid-cols-3 xl:gap-[34px]">
            {trust.map((item) => (
              <li
                key={item.title}
                className="flex min-h-[86px] items-center gap-2.5 rounded-md border border-outline px-3 py-2"
              >
                <Image
                  src={`/images/icons/${item.icon}.png`}
                  alt=""
                  width={35}
                  height={33}
                  className="h-[33px] w-[35px] object-contain"
                />
                <p className="text-[13px] leading-[18px]">
                  <strong className="block text-heading">{item.title}</strong>
                  <span className="text-muted">{item.text}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex min-h-[420px] w-full max-w-[505px] items-end overflow-hidden rounded-xl p-4 shadow-xl sm:min-h-[460px] sm:p-[21px] sm:pb-[26px]">
          <Image
            src="/images/home/discover-phone.jpg"
            alt="Hand holding a phone that shows a map with location pins"
            fill
            sizes="(min-width: 1024px) 505px, 100vw"
            preload
            className="object-cover object-[50%_56%]"
          />
          <div className="relative w-full rounded-xl bg-white p-4 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold tracking-wide text-brand uppercase">
                Operational Spotlight
              </p>
              <p className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                <span aria-hidden className="size-1.5 rounded-full bg-emerald-600" />
                Islandwide Field Readiness
              </p>
            </div>
            <h2 className="mt-2 text-xl font-bold text-navy">
              Engineered for Reliability
            </h2>
            <p className="mt-1.5 text-[13px] leading-5 text-heading">
              Connecting household demands with certified artisanal expertise
              across Sri Lanka.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
