"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";

const journeys = {
  customer: {
    label: "For customers",
    steps: [
      {
        title: "Discover",
        text: "Open the WorkMan app, browse verified trades and pick the skill you need.",
        image: "/images/scenes/request.jpg",
        alt: "A woman on her sofa looking for help on her phone",
        position: "60% 40%",
      },
      {
        title: "Connect",
        text: "Describe the job, choose a time and agree the details with a qualified specialist.",
        image: "/images/scenes/arrival.jpg",
        alt: "A tradesperson going over the job with a homeowner",
        position: "30% 35%",
      },
      {
        title: "Get it done",
        text: "The work is completed safely and transparently, with support if you need it.",
        image: "/images/scenes/done.jpg",
        alt: "A couple relaxing at home once the work is finished",
        position: "65% 50%",
      },
    ],
  },
  provider: {
    label: "For tradespeople",
    steps: [
      {
        title: "Get verified",
        text: "Register in the WorkMan Provider app with your trade, experience, service area and documents.",
        image: "/images/scenes/workman.jpg",
        alt: "A carpenter holding a wooden frame in his workshop",
        position: "40% 20%",
      },
      {
        title: "Take jobs",
        text: "See requests in your area, accept the ones that suit you and send your quotation.",
        image: "/images/scenes/toolbox.jpg",
        alt: "A handyman opening his toolbox",
        position: "55% 50%",
      },
      {
        title: "Grow",
        text: "Complete the work, keep track of your earnings and build your ratings with every job.",
        image: "/images/scenes/electrical.jpg",
        alt: "An electrician working on a distribution board",
        position: "50% 40%",
      },
    ],
  },
};

type Journey = keyof typeof journeys;
const tones = ["bg-sky", "bg-butter", "bg-brand"];

/** Panels pin under the menu and stack over each other while scrolling. */
export function HowItWorks() {
  const [journey, setJourney] = useState<Journey>("customer");

  return (
    <section aria-labelledby="how-heading" className="container-x section-y">
      <SectionHeading
        id="how-heading"
        title="How the apps will work"
        description="Three simple steps, whichever side of the job you are on."
      >
        <div role="group" aria-label="Show the steps for" className="inline-flex rounded-full bg-mist p-1">
          {(Object.keys(journeys) as Journey[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={journey === key}
              onClick={() => setJourney(key)}
              className="min-h-11 cursor-pointer rounded-full px-4 text-base font-medium tracking-tight transition-colors hover:text-ember aria-pressed:bg-ink aria-pressed:text-white sm:px-5"
            >
              {journeys[key].label}
            </button>
          ))}
        </div>
      </SectionHeading>
      <ol className="mt-14 space-y-4">
        {journeys[journey].steps.map((step, i) => (
          <li
            key={step.title}
            className={`grid overflow-hidden rounded-panel md:sticky md:min-h-[min(34rem,70svh)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] ${tones[i]}`}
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
