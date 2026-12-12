import { BellRing, CalendarCheck, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { StoreBadges } from "@/components/common/StoreBadges";

const features = [
  { icon: ShieldCheck, text: "Verified professionals" },
  { icon: CalendarCheck, text: "A time that suits you" },
  { icon: BellRing, text: "Live job updates" },
];

export function DownloadSection() {
  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="panel mt-(--inset) bg-linear-to-br from-[#ffa01f] to-brand"
    >
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="pt-16 lg:flex lg:flex-col lg:justify-between lg:py-20">
          <div>
            <h2 id="download-heading" className="title-xl max-w-2xl">
              Skilled help, one tap away
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-7 sm:text-xl sm:leading-8">
              The WorkMan app puts trusted trades in your pocket, and puts new
              jobs in front of the people who do them best.
            </p>
          </div>
          <div className="mt-8">
            <ul className="mb-8 flex flex-wrap gap-2">
              {features.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex min-h-11 items-center gap-2 rounded-full bg-white/35 pr-5 pl-4 text-base font-medium tracking-tight"
                >
                  <Icon aria-hidden strokeWidth={1.75} className="size-5 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
            <StoreBadges />
          </div>
        </div>

        {/* the app's start screen, cropped by the panel's edge */}
        <div
          role="img"
          aria-label="WorkMan app start screen"
          className="relative mx-auto h-[420px] w-[300px] lg:h-[640px] lg:w-[360px]"
        >
          <div className="rise absolute inset-x-0 top-4 h-[740px] rounded-[3.6rem] bg-linear-to-br from-[#4b5560] via-black to-[#222b33] p-[3px] shadow-[0_50px_90px_-20px_rgb(90_40_0/0.55)] lg:top-20">
            <div className="h-full rounded-[3.45rem] bg-black p-2.5">
              <div className="relative flex h-full flex-col items-center rounded-[2.9rem] bg-ink pt-32 text-white lg:pt-44">
                <span className="absolute top-3.5 h-7 w-24 rounded-full bg-black" />
                <Image src="/images/brand/mark.png" alt="" width={88} height={105} className="h-auto w-[88px]" />
                <p className="mt-6 text-4xl font-semibold tracking-[-0.05em]">
                  Work<span className="text-brand">Man</span>
                </p>
                <p className="mt-2 text-base text-white/80">Skilled help, right at your door</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
