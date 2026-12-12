"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const PHONE = "(max-width: 767px)";
const SOURCES = {
  phone: "/videos/hero-mobile.mp4",
  wide: "/videos/hero.mp4",
};

/**
 * The film behind the hero: five licensed Pexels clips cut into a seamless loop. The clip is chosen in code because browsers
 * read <source media> only once. Visitors who prefer reduced motion get the
 * still and can press play.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const phone = window.matchMedia(PHONE);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pick = () => {
      const src = phone.matches ? SOURCES.phone : SOURCES.wide;
      if (video.getAttribute("src") === src) return;
      video.src = src;
      video.muted = true; // required for autoplay
      // autoplay can be blocked (e.g. low-power mode): the still stays visible
      if (!still.matches) video.play().catch(() => {});
    };
    pick();
    phone.addEventListener("change", pick);
    return () => phone.removeEventListener("change", pick);
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-x-0 top-0 -z-20 h-[60%] w-full bg-[url(/videos/hero-poster-mobile.jpg)] bg-cover bg-center object-cover md:h-full md:bg-[url(/videos/hero-poster.jpg)]"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        muted
        loop
        playsInline
        preload="auto"
        aria-label="A coastal town in Sri Lanka, then a carpenter, an electrician, a painter and a builder at work"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="glass absolute top-24 right-4 grid size-11 cursor-pointer place-items-center rounded-full text-white transition-colors hover:bg-white hover:text-ink lg:top-28 lg:right-8"
      >
        {playing ? (
          <Pause aria-hidden fill="currentColor" strokeWidth={0} className="size-4" />
        ) : (
          <Play aria-hidden fill="currentColor" strokeWidth={0} className="size-4" />
        )}
      </button>
    </>
  );
}
