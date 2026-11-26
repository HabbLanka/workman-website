"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// The banners carry their own headline and logo, so the alt text repeats it.
const slides = [
  {
    src: "/images/hero/trusted-hands.png",
    alt: "WorkMan: Trusted hands. Peace of mind. Verified professionals, safe and reliable, quality service.",
  },
  {
    src: "/images/hero/skilled-solution.png",
    alt: "WorkMan: Every problem has a skilled solution. Plumbing, electrical, carpentry, painting, cleaning and mechanic services.",
  },
  {
    src: "/images/hero/one-tap-away.png",
    alt: "WorkMan: Your home services, just one tap away. Verified professionals, quick booking, affordable price.",
  },
  {
    src: "/images/hero/real-skills.png",
    alt: "WorkMan: Real skills. Real people. Reliable work. Verified workmen, quick service, affordable price.",
  },
  {
    src: "/images/hero/trusted-platform.png",
    alt: "WorkMan: Sri Lanka's trusted platform for skilled workers. Verified workmen, fast and reliable service across Sri Lanka.",
  },
];

const INTERVAL_MS = 6000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const advance = window.setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL_MS,
    );
    return () => window.clearTimeout(advance);
  }, [index, paused]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="WorkMan highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[1753/897] overflow-hidden">
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={i === index ? slide.alt : ""}
            aria-hidden={i !== index}
            fill
            sizes="100vw"
            quality={90}
            preload={i === 0}
            className={`object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div
        role="group"
        aria-label="Choose slide"
        className="mt-3 flex justify-center"
      >
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1} of ${slides.length}`}
            aria-current={i === index}
            className="group grid h-7 w-7 cursor-pointer place-items-center"
          >
            <span
              className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2 bg-slate-300 group-hover:bg-slate-400"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
