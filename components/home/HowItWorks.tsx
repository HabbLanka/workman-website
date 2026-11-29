import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";

const steps = [
  {
    title: "Discover",
    description:
      "Browse verified trades and pick the skill you need, wherever you are in Sri Lanka.",
    highlight: "Verified credentials",
    image: "/images/home/discover-phone.jpg",
    alt: "Phone showing a map with location pins",
    position: "50% 40%",
  },
  {
    title: "Connect",
    description:
      "Request the job and agree the details directly with a qualified specialist.",
    highlight: "Direct coordination",
    image: "/images/services/electrical.jpg",
    alt: "Two technicians in hard hats clasping hands",
    position: "50% 35%",
  },
  {
    title: "Get It Done",
    description:
      "Professional work completed safely and transparently, with support if you need it.",
    highlight: "Guaranteed integrity",
    image: "/images/home/get-it-done.png",
    alt: "Technicians in a factory handling a metal part",
    position: "50% 50%",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-heading"
      className="relative isolate overflow-hidden bg-night"
    >
      <div
        aria-hidden
        className="absolute -top-40 -right-40 -z-10 size-[560px] rounded-full bg-brand/15 blur-[140px]"
      />
      <div className="container-x py-20 lg:py-28 xl:px-14">
        <SectionHeading
          id="how-heading"
          theme="dark"
          label="How It Works"
          title="Getting help has never been this simple."
          description="Three easy steps to book skilled local help right at your doorstep."
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="reveal group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-brand/50"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 92vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: step.position }}
                />
                <span
                  aria-hidden
                  className="absolute top-4 left-4 grid size-12 place-items-center rounded-2xl bg-brand font-display text-lg font-extrabold text-night"
                >
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 mb-6 text-[15px] leading-7 text-white/70">
                  {step.description}
                </p>
                <p className="mt-auto flex items-center gap-2 text-sm font-semibold text-brand">
                  <span aria-hidden className="size-1.5 rounded-full bg-brand" />
                  {step.highlight}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
