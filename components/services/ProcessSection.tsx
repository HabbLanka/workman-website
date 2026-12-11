import { CircleCheckBig, Handshake, Search } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const steps = [
  {
    title: "Discover",
    icon: Search,
    summary: "Explore services that match your needs.",
    detail:
      "Browse confirmed skills across electrical, carpentry, maintenance and other trades.",
  },
  {
    title: "Connect",
    icon: Handshake,
    summary: "Connect with skilled professionals.",
    detail:
      "Work with certified local specialists whose credentials meet WorkMan standards.",
  },
  {
    title: "Get It Done",
    icon: CircleCheckBig,
    summary: "Move forward with the service you need.",
    detail:
      "Prompt, professional work backed by integrity and dedicated support.",
  },
];

export function ProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="bg-cream">
      <div className="container-x py-20 lg:py-28 xl:px-14">
        <SectionHeading
          id="process-heading"
          align="center"
          label="How It Works"
          title="Simple connections. Meaningful results."
          description="Connecting verified skilled trades with household and business needs in three steps."
        />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
          <span
            aria-hidden
            className="absolute top-14 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand/30 md:block"
          />
          {steps.map(({ icon: Icon, ...step }, i) => (
            <li
              key={step.title}
              className="reveal relative rounded-3xl bg-white p-8 text-center shadow-[0_16px_40px_-24px_rgb(11_27_48/0.3)]"
            >
              <span className="relative mx-auto grid size-20 place-items-center rounded-full bg-night ring-8 ring-cream">
                <Icon aria-hidden strokeWidth={1.75} className="size-8 text-brand" />
                <span
                  aria-hidden
                  className="absolute -top-1 -right-1 grid size-8 place-items-center rounded-full bg-brand font-display text-sm font-extrabold text-night"
                >
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-2xl font-bold text-heading">{step.title}</h3>
              <p className="mt-3 font-semibold text-ink">{step.summary}</p>
              <p className="mt-3 text-[15px] leading-7 text-muted">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
