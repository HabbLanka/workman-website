"use client";

// Adapted from Lightswind's "cool-slide-gallery": the same 3D slide animation,
// trimmed to image-only cards, with an orange glow on the active card.

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type CoolSlideGallerySlide = { src: string; alt: string };

type Props = {
  slides: CoolSlideGallerySlide[];
  /** Size of the front card, in pixels */
  cardWidth: number;
  cardHeight: number;
  /** Y rotation of the side cards, in degrees */
  tilt?: number;
  /** Z rotation (lean) of the side cards, in degrees */
  sideTilt?: number;
  /** Darkness of the side cards, 0 to 100 */
  dimOpacity?: number;
  /** Seconds between slides */
  autoplayDelay?: number;
  /** Seconds per slide transition */
  animationDuration?: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const DRAG_THRESHOLD = 45;
const MAX_VISIBLE = 2;

const arrowClass =
  "grid size-9 cursor-pointer place-items-center rounded-full text-navy/70 transition hover:bg-brand hover:text-heading";

export default function CoolSlideGallery({
  slides,
  cardWidth,
  cardHeight,
  tilt = 14,
  sideTilt = 3,
  dimOpacity = 45,
  autoplayDelay = 5,
  animationDuration = 0.6,
}: Props) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const locked = useRef(false);
  const dragStart = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "200px" });
  const reducedMotion = useReducedMotion();

  const goTo = useCallback(
    (next: number) => {
      // ignore input until the running transition has finished
      if (locked.current) return;
      locked.current = true;
      window.setTimeout(() => {
        locked.current = false;
      }, animationDuration * 1000);
      setActive(((next % count) + count) % count);
    },
    [animationDuration, count],
  );

  useEffect(() => {
    if (paused || !inView || reducedMotion) return;
    const id = window.setTimeout(() => goTo(active + 1), autoplayDelay * 1000);
    return () => window.clearTimeout(id);
  }, [active, paused, inView, reducedMotion, autoplayDelay, goTo]);

  const transition = {
    type: "tween" as const,
    duration: reducedMotion ? 0 : animationDuration,
    ease: EASE,
  };

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="WorkMan highlights"
      tabIndex={0}
      className="flex cursor-grab touch-pan-y flex-col items-center pt-7 pb-2 select-none active:cursor-grabbing"
      style={{ perspective: 1500 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") goTo(active + 1);
        if (event.key === "ArrowLeft") goTo(active - 1);
      }}
      onPointerDown={(event) => {
        dragStart.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (dragStart.current === null) return;
        const delta = event.clientX - dragStart.current;
        dragStart.current = null;
        if (Math.abs(delta) > DRAG_THRESHOLD) {
          goTo(active + (delta > 0 ? -1 : 1));
        }
      }}
      onPointerCancel={() => {
        dragStart.current = null;
      }}
    >
      <div
        className="relative"
        style={{
          width: cardWidth,
          height: cardHeight,
          transformStyle: "preserve-3d",
        }}
      >
        {slides.map((slide, i) => {
          // shortest way round, so the gallery loops endlessly
          let offset = i - active;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;

          const distance = Math.abs(offset);
          const visible = distance <= MAX_VISIBLE;
          const isActive = offset === 0;

          return (
            <motion.div
              key={slide.src}
              className={`absolute inset-0 overflow-hidden bg-navy ${isActive ? "hero-glow" : "cursor-pointer"}`}
              style={{
                borderRadius: Math.max(10, cardWidth * 0.018),
                pointerEvents: visible ? "auto" : "none",
              }}
              initial={false}
              animate={{
                x: offset * cardWidth * 0.32,
                z: -distance * cardWidth * 0.2,
                rotateY: -offset * tilt,
                rotateZ: offset * sideTilt,
                scale: 1 - distance * 0.15,
                opacity: visible ? 1 : 0,
              }}
              transition={transition}
              onClick={() => {
                if (!isActive) goTo(i);
              }}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.src}
                alt={isActive ? slide.alt : ""}
                fill
                sizes="(min-width: 1024px) 70vw, 90vw"
                quality={90}
                preload={i === 0}
                draggable={false}
                className="pointer-events-none object-cover"
              />
              <motion.div
                className="pointer-events-none absolute inset-0 bg-black"
                initial={false}
                animate={{ opacity: isActive ? 0 : dimOpacity / 100 }}
                transition={transition}
              />
            </motion.div>
          );
        })}
      </div>

      <div
        className="relative mt-5 flex items-center gap-2 rounded-full border border-brand/30 bg-white/90 px-2 py-1 shadow-[0_6px_20px_rgb(255_138_35/0.25)]"
        // the buttons must not start a drag
        onPointerDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => goTo(active - 1)}
          className={arrowClass}
        >
          <ChevronLeft aria-hidden className="size-4" />
        </button>
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show slide ${i + 1} of ${count}`}
            aria-current={i === active}
            onClick={() => goTo(i)}
            className="group grid h-7 cursor-pointer place-items-center"
          >
            <span
              className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-brand" : "w-2 bg-slate-300 group-hover:bg-slate-400"}`}
            />
          </button>
        ))}
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => goTo(active + 1)}
          className={arrowClass}
        >
          <ChevronRight aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
