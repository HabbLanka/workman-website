import Image from "next/image";

const steps = [
  {
    title: "Discover",
    icon: "discover",
    summary: "Explore services that match your needs.",
    detail:
      "Browse confirmed capabilities across electrical, carpentry, maintenance, and trade solutions.",
  },
  {
    title: "Connect",
    icon: "connect",
    summary: "Connect with skilled professionals.",
    detail:
      "Engage certified local specialists whose credentials and standards meet WorkMan criteria.",
  },
  {
    title: "Get It Done",
    icon: "done",
    summary: "Move forward with the service you need.",
    detail:
      "Experience prompt resolution backed by professional integrity and dedicated service delivery.",
  },
];

export function ProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="container-x pt-16">
      <div className="mx-auto max-w-[640px] text-center">
        <p className="text-[11px] font-bold tracking-wider text-brand uppercase">
          Streamlined Flow
        </p>
        <h2
          id="process-heading"
          className="mt-3 text-[28px] leading-[1.22] font-bold tracking-tight text-heading sm:text-4xl"
        >
          Simple Connections. Meaningful Results.
        </h2>
        <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
          Connecting verified skilled trades with household and commercial needs
          through three deliberate steps.
        </p>
      </div>
      <ol className="mt-11 grid gap-6 md:grid-cols-3 xl:gap-x-[101px] xl:px-[3px]">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="reveal min-h-[261px] rounded-xl border border-outline p-5 transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-lg"
          >
            <div className="flex items-center justify-between xl:pr-5">
              <span aria-hidden className="text-5xl font-extrabold text-slate-300">
                0{i + 1}
              </span>
              <Image
                src={`/images/icons/${step.icon}.png`}
                alt=""
                width={45}
                height={42}
              />
            </div>
            <h3 className="mt-5 text-xl font-bold text-heading">{step.title}</h3>
            <p className="mt-2.5 text-[15px] leading-6 font-medium text-ink">
              {step.summary}
            </p>
            <p className="mt-4 text-[13px] leading-6 text-muted">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
