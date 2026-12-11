import { BellRing, CalendarCheck, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { StoreBadges } from "@/components/common/StoreBadges";

const features = [
  { icon: ShieldCheck, text: "Book only verified professionals" },
  { icon: CalendarCheck, text: "Pick a time that suits you" },
  { icon: BellRing, text: "Live updates on every job" },
];

export function DownloadSection() {
  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="container-x pb-20 lg:pb-28 xl:px-14"
    >
      <div className="reveal relative isolate grid items-center gap-12 overflow-hidden rounded-[2rem] bg-linear-to-br from-brand to-[#e67300] px-6 py-14 text-night sm:px-12 lg:grid-cols-[1fr_auto] lg:px-16 lg:py-16">
        <div
          aria-hidden
          className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full bg-white/25 blur-3xl"
        />
        <div>
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase">
            <span aria-hidden className="h-0.5 w-8 rounded-full bg-night" />
            Get the App
          </p>
          <h2
            id="download-heading"
            className="mt-4 max-w-xl text-3xl leading-[1.1] font-extrabold text-balance text-night sm:text-4xl lg:text-5xl"
          >
            Skilled help, one tap away.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-night/90 sm:text-lg">
            Whether you need skilled expertise or want to bring your trade to
            an island-wide platform, the WorkMan app puts it in your pocket.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {features.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 rounded-2xl bg-white/30 px-4 py-3 text-sm font-semibold backdrop-blur"
              >
                <Icon aria-hidden strokeWidth={1.75} className="size-5 shrink-0" />
                {text}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <StoreBadges />
          </div>
        </div>
        <div className="justify-self-center lg:mr-6">
          <div className="rotate-3 rounded-[2.2rem] bg-night p-2 shadow-[0_40px_80px_-20px_rgb(11_27_48/0.55)] transition duration-500 hover:rotate-0">
            <Image
              src="/images/home/app-mockup.png"
              alt="WorkMan mobile app start screen"
              width={150}
              height={326}
              quality={90}
              className="rounded-[1.8rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
