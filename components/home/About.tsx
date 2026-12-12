import { BadgeCheck, LifeBuoy, ReceiptText } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/common/ButtonLink";

const points = [
  { icon: BadgeCheck, text: "Every workman's identity and skills checked, to NVQ-aligned standards" },
  { icon: ReceiptText, text: "Clear pricing agreed before work begins" },
  { icon: LifeBuoy, text: "Support from our team if anything goes wrong" },
];

export function About({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="about" aria-labelledby="about-heading" className="container-x pb-[clamp(3rem,6vw,6rem)]">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="drift relative aspect-[3/2] overflow-hidden rounded-panel lg:aspect-auto lg:min-h-[33rem]">
          <Image
            src="/images/home/about-team.png"
            alt="WorkMan team members in company shirts discussing work around a laptop"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            quality={90}
            className="object-cover"
          />
        </div>
        <div className="flex flex-col rounded-panel bg-mist p-6 sm:p-10">
          <h2 id="about-heading" className="text-[clamp(2.2rem,3.6vw,3.2rem)] leading-none tracking-[-0.045em]">
            Built in Sri Lanka, for its skilled trades
          </h2>
          <ul className="mt-10 mb-10 space-y-6 lg:mt-auto">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4 text-lg leading-6 font-medium tracking-tight">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand">
                  <Icon aria-hidden strokeWidth={1.5} className="size-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          {showLink && (
            <ButtonLink href="/about" size="lg" className="self-start">
              About WorkMan
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
