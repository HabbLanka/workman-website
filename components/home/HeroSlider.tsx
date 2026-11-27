"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import CoolSlideGallery from "@/components/lightswind/cool-slide-gallery";

// The banners carry their own headline and logo, so the alt text repeats it.
const slides = [
  {
    src: "/images/hero/trusted-platform.png",
    alt: "WorkMan: Sri Lanka's trusted platform for skilled workers. Verified workmen, fast and reliable service across Sri Lanka.",
  },
  {
    src: "/images/hero/trusted-hands.png",
    alt: "WorkMan: Trusted hands. Peace of mind. Verified professionals, safe and reliable, quality service.",
  },
  {
    src: "/images/hero/skilled-solution-v2.png",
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
];

const RATIO = 1753 / 897;
// glow padding and the controls below the front card
const SURROUNDINGS = 100;

export function HeroSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState(0);

  // the gallery needs pixel sizes: fit the front card to the width and height
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const styles = getComputedStyle(element);
      const zoom = parseFloat(styles.getPropertyValue("--zoom")) || 1;
      const nav = parseFloat(styles.getPropertyValue("--nav-height")) || 0;
      const width = element.clientWidth;
      const maxHeight = Math.max(
        180,
        window.innerHeight / zoom - nav - SURROUNDINGS,
      );
      setCardWidth(
        Math.round(
          Math.min(width * (width < 640 ? 0.84 : 0.67), maxHeight * RATIO),
        ),
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={ref} className="overflow-hidden">
      {cardWidth ? (
        <CoolSlideGallery
          slides={slides}
          autoplayDelay={5} // seconds each banner stays in front
          cardWidth={cardWidth}
          cardHeight={Math.round(cardWidth / RATIO)}
        />
      ) : (
        // shown until the screen has been measured
        <div className="relative mx-auto mt-7 mb-[72px] aspect-[1753/897] w-[84%] sm:w-[67%]">
          <Image
            src={slides[0].src}
            alt={slides[0].alt}
            fill
            sizes="(min-width: 1024px) 70vw, 90vw"
            quality={90}
            preload
            className="rounded-xl object-cover"
          />
        </div>
      )}
    </div>
  );
}
