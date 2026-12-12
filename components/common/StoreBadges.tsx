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
].filter((badge) => badge.href);

/** Badges appear as soon as a store URL is set in lib/site.ts. */
export function StoreBadges() {
  if (!badges.length) {
    return (
      <p className="inline-block rounded-full bg-ink px-6 py-4 text-base font-medium text-white">
        Coming soon to Google Play and the App Store
      </p>
    );
  }
  return (
    <ul className="flex flex-wrap gap-4">
      {badges.map(({ href, src, alt }) => (
        <li key={src}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="block">
            <Image src={src} alt={alt} width={174} height={58} />
          </a>
        </li>
      ))}
    </ul>
  );
}
