import Image from "next/image";
import { Eyebrow } from "@/components/common/SectionHeading";

export function TeamBanner() {
  return (
    <section aria-labelledby="banner-heading" className="container-x pt-20 lg:pt-28 xl:px-14">
      <div className="reveal relative isolate overflow-hidden rounded-[2rem] bg-night">
        <Image
          src="/images/services/team-meeting.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={85}
          className="-z-20 object-cover object-[50%_25%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-r from-night via-night/85 to-night/20"
        />
        <div className="max-w-xl px-7 py-16 sm:px-12 lg:py-24">
          <Eyebrow>Empowering Local Expertise</Eyebrow>
          <h2
            id="banner-heading"
            className="mt-5 text-3xl leading-[1.1] font-extrabold text-balance text-white sm:text-5xl"
          >
            Built on respect, mastery and shared success.
          </h2>
          <p className="mt-6 text-base leading-7 text-white/85 sm:text-lg">
            WorkMan lifts Sri Lanka&apos;s skilled workforce with a structured
            framework where quality craft gets the recognition and customers it
            deserves.
          </p>
        </div>
      </div>
    </section>
  );
}
