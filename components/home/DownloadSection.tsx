import Image from "next/image";
import { StoreBadges } from "@/components/common/StoreBadges";

export function DownloadSection() {
  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="container-x pt-[70px] xl:px-9"
    >
      <div className="reveal grid items-center gap-10 rounded-3xl border border-outline bg-linear-to-r from-white from-55% to-[#d6e3f6] px-6 py-10 shadow-[0_14px_28px_rgb(15_23_42/0.12)] sm:px-10 md:grid-cols-[1fr_auto] lg:min-h-[365px] lg:px-16">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-navy uppercase">
            Join the Movement
          </p>
          <h2
            id="download-heading"
            className="mt-4 text-[28px] leading-tight font-bold tracking-tight text-balance text-heading sm:text-4xl"
          >
            Let&apos;s Connect Skills with Opportunities.
          </h2>
          <p className="mt-5 max-w-[780px] text-base leading-[1.65] text-muted sm:text-lg">
            Whether you need skilled expertise or want to bring your trade to an
            island-wide platform, Workman is building the future of local
            services.
          </p>
          <div className="mt-6">
            <StoreBadges />
          </div>
        </div>
        <div className="relative justify-self-center md:mr-4 lg:mr-28">
          <span
            aria-hidden
            className="absolute -right-8 bottom-0 h-5 w-24 rounded-full bg-black/40 blur-lg"
          />
          <div className="relative rounded-[22px] bg-[#1b1b1b] p-[5px] shadow-xl ring-1 ring-[#8d7a55]">
            <Image
              src="/images/home/app-mockup.png"
              alt="WorkMan mobile app start screen"
              width={122}
              height={265}
              quality={90}
              className="rounded-[17px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
