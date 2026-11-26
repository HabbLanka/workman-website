import type { MetadataRoute } from "next";
import { navLinks, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map(({ href }) => ({
    url: new URL(href, site.url).toString(),
    priority: href === "/" ? 1 : href === "/services" ? 0.9 : 0.6,
  }));
}
