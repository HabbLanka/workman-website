import type { MetadataRoute } from "next";
import { legalLinks, navLinks, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navLinks, ...legalLinks.map((href) => ({ href }))].map(({ href }) => ({
    url: new URL(href, site.url).toString(),
    priority: href === "/" ? 1 : href === "/services" ? 0.9 : 0.6,
  }));
}
