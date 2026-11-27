import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";

const steps = [
  {
    title: "Discover",
    description:
      "Explore verified trades and local skill disciplines tailored to your needs.",
    highlight: "Verified Credentials",
    image: "/images/home/discover-phone.jpg",
    alt: "Phone showing a map with location pins",
    position: "50% 36%",
  },
  {
    title: "Connect",
    description:
      "Request the expertise you require and coordinate directly with qualified specialists.",
    highlight: "Direct Coordination",
    image: "/images/services/electrical.jpg",
    alt: "Two technicians in hard hats clasping hands",
    position: "50% 35%",
  },
  {
    title: "Get It Done",
    description:
      "Professional work completed with safety, transparency, and pride.",
    highlight: "Guaranteed Integrity",
    image: "/images/home/get-it-done.png",
    alt: "Technicians in a factory handling a metal part",
    position: "50% 50%",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="container-x pt-14">
      <SectionHeading
        id="how-heading"
        label="Effortless Flow"
        title="Getting Help Has Never Been This Simple."
        description="Three effortless steps to book skilled local assistance right at your doorstep."
      />
      <ol className="mt-14 grid gap-y-10 pl-5 md:grid-cols-3 md:gap-x-9 xl:gap-x-[53px]">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="reveal relative flex flex-col rounded-[10px] bg-surface p-[18px] pt-[22px] transition duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <span
              aria-hidden
              className="absolute -top-3.5 -left-5 z-10 grid h-[42px] w-[45px] place-items-center rounded-md bg-brand font-display text-xl font-bold text-navy"
            >
              0{i + 1}
            </span>
            <div className="relative aspect-[374/176] overflow-hidden rounded-md">
              <Image
                src={step.image}
                alt={step.alt}
                fill
                sizes="(min-width: 1440px) 374px, (min-width: 768px) 30vw, 90vw"
                className="object-cover"
                style={{ objectPosition: step.position }}
              />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-heading">
              {step.title}
            </h3>
            <p className="mt-2 mb-3.5 text-[15px] leading-6 text-heading">
              {step.description}
            </p>
            <p className="mt-auto flex items-center gap-2 border-t border-slate-300 pt-3.5 text-[13.5px] font-bold text-brand">
              <span aria-hidden className="size-1.5 rounded-full bg-brand" />
              {step.highlight}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
