import Image from "next/image";

export function TeamBanner() {
  return (
    <section aria-labelledby="banner-heading" className="container-x pt-16">
      <div className="reveal grid overflow-hidden rounded-[18px] bg-white shadow-[0_2px_22px_rgb(15_23_42/0.16)] lg:grid-cols-[39fr_61fr]">
        <div className="flex flex-col justify-center p-6 sm:p-[34px]">
          <p className="text-[11px] font-bold tracking-wider text-brand uppercase">
            Empowering Local Expertise
          </p>
          <h2
            id="banner-heading"
            className="mt-4 max-w-[420px] text-[28px] leading-tight font-bold tracking-tight text-navy sm:text-4xl sm:leading-[45px]"
          >
            Built on Respect, Mastery, and Shared Success
          </h2>
          <p className="mt-5 text-[15px] leading-6 text-heading">
            WorkMan elevates the technical workforce of Sri Lanka by providing a
            structured framework where quality craft receives the recognition and
            patronage it deserves.
          </p>
        </div>
        <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-[409px]">
          <Image
            src="/images/services/team-meeting.jpg"
            alt="A professional team reviewing documents together"
            fill
            sizes="(min-width: 1440px) 825px, (min-width: 1024px) 61vw, 100vw"
            quality={90}
            className="object-cover object-[50%_25%]"
          />
        </div>
      </div>
    </section>
  );
}
