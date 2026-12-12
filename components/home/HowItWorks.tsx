import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";

const steps = [
  {
    title: "Discover",
    text: "Browse the trades and pick the skill you need, wherever you are in Sri Lanka.",
    image: "/images/film/request.jpg",
    alt: "A woman at home looking for help on her phone",
    position: "95% 50%",
    tone: "bg-sky",
  },
  {
    title: "Connect",
    text: "Request the job and agree the details directly with a qualified specialist.",
    image: "/images/film/arrival.jpg",
    alt: "A homeowner opening the door to a workman carrying his tools",
    position: "80% 50%",
    tone: "bg-butter",
  },
  {
    title: "Get it done",
    text: "The work is completed safely and transparently, with support if you need it.",
    image: "/images/film/done.jpg",
    alt: "A homeowner and workman smiling after the job is finished",
    position: "90% 50%",
    tone: "bg-brand",
  },
];

/** Panels pin under the menu and stack over each other while scrolling. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="container-x section-y">
      <SectionHeading
        id="how-heading"
        title="From a leaking tap to a job well done"
        description="Three steps to skilled local help at your doorstep."
      />
      <ol className="mt-14 space-y-4">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`grid overflow-hidden rounded-panel md:sticky md:min-h-[min(34rem,70svh)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] ${step.tone}`}
            style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}
          >
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-10">
              <h3 className="text-[clamp(2.4rem,4.6vw,4rem)] leading-none tracking-[-0.045em]">
                {step.title}
              </h3>
              <p className="max-w-sm text-lg leading-7 sm:text-xl sm:leading-8">{step.text}</p>
            </div>
            <div className="relative aspect-[4/3] md:aspect-auto">
              <Image
                src={step.image}
                alt={step.alt}
                fill
                sizes="(min-width: 768px) 60vw, 94vw"
                quality={90}
                className="object-cover"
                style={{ objectPosition: step.position }}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
