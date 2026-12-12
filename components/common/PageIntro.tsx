import Image from "next/image";
import type { ReactNode } from "react";

/** Opens every inner page: oversized title, then a wide film still. */
export function PageIntro({
  title,
  description,
  image,
  alt = "",
  position = "50% 50%",
  children,
}: {
  title: string;
  description: string;
  image?: string;
  alt?: string;
  position?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pt-36 sm:pt-44">
      <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h1 className="title-xl max-w-5xl">{title}</h1>
        <div>
          <p className="max-w-md text-lg leading-7 text-muted sm:text-xl sm:leading-8">{description}</p>
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
      {image && (
        <div className="panel drift relative mt-12 h-[62vw] max-h-[720px] min-h-72 sm:mt-16 lg:h-[46vw]">
          <Image
            src={image}
            alt={alt}
            fill
            preload
            sizes="100vw"
            quality={90}
            className="object-cover"
            style={{ objectPosition: position }}
          />
        </div>
      )}
    </section>
  );
}
