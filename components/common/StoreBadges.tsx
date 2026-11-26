import Image from "next/image";
import { site } from "@/lib/site";

const badges = [
  {
    href: site.stores.googlePlay,
    src: "/images/badges/google-play.png",
    alt: "Get it on Google Play",
  },
  {
    href: site.stores.appStore,
    src: "/images/badges/app-store.png",
    alt: "Download on the App Store",
  },
];

/** Badges become links as soon as a store URL is set in lib/site.ts. */
export function StoreBadges() {
  return (
    <ul className="flex flex-wrap gap-4 sm:gap-6">
      {badges.map(({ href, src, alt }) => {
        const badge = <Image src={src} alt={alt} width={145} height={48} />;
        return (
          <li key={src}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-md transition hover:-translate-y-0.5"
              >
                {badge}
              </a>
            ) : (
              <span title="Store link coming soon">{badge}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
