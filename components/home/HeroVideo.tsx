"use client";

import { useEffect, useRef } from "react";

const PHONE = "(max-width: 767px)";
const SOURCES = {
  phone: "/videos/hero-mobile.mp4", // portrait crop, sharp on tall screens
  wide: "/videos/hero.mp4", // full 16:9 clip
};

/**
 * Picks the clip for the current screen width and swaps it when the width
 * crosses the phone breakpoint. Choosing in code (rather than <source media>)
 * matters: browsers only read <source> once, and some ignore `media` and play
 * the first source, which put the portrait clip on wide screens.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia(PHONE);
    const pick = () => {
      const src = query.matches ? SOURCES.phone : SOURCES.wide;
      if (video.getAttribute("src") === src) return;
      video.src = src;
      video.muted = true; // required for autoplay
      video.play().catch(() => {
        // autoplay blocked (e.g. low-power mode): the poster stays visible
      });
    };
    pick();
    // both, because some browsers are slow to fire the media-query change
    query.addEventListener("change", pick);
    window.addEventListener("resize", pick);
    return () => {
      query.removeEventListener("change", pick);
      window.removeEventListener("resize", pick);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
    />
  );
}
