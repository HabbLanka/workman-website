import Image from "next/image";
import type { ReactNode } from "react";
import { Eyebrow } from "./SectionHeading";

/** Dark photo banner that opens every inner page. */
export function PageIntro({
  label,
  title,
  accent,
  description,
  image = "/images/home/hero-team.png",
  position = "50% 40%",
  children,
}: {
  label: string;
  title: string;
  accent?: string;
  description: string;
  image?: string;
  position?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-night">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        quality={80}
        className="-z-20 object-cover opacity-45"
        style={{ objectPosition: position }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-r from-night via-night/85 to-night/30"
      />
      <div className="container-x py-20 sm:py-24 lg:py-28 xl:px-14">
        <div className="max-w-3xl">
          <Eyebrow>{label}</Eyebrow>
          <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold text-balance text-white sm:text-5xl lg:text-6xl">
            {title}
            {accent && (
              <>
                {" "}
                <span className="text-brand">{accent}</span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
