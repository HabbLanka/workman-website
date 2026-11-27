import type { Metadata } from "next";
import { site } from "./site";

const ogImage = {
  url: "/images/home/hero-team.png",
  width: 1376,
  height: 768,
  alt: "The WorkMan team of skilled service professionals",
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_LK",
      type: "website",
      images: [ogImage],
    },
  };
}
