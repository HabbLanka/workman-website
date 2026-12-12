import Image from "next/image";
import { type AppId, site } from "@/lib/site";

const stores = [
  { id: "googlePlay", name: "Google Play", badge: "/images/badges/google-play.png", alt: "Get it on Google Play" },
  { id: "appStore", name: "App Store", badge: "/images/badges/app-store.png", alt: "Download on the App Store" },
] as const;

/** One entry per store: a "Coming soon" label until its URL is set in lib/site.ts. */
export function StoreBadges({ app }: { app: AppId }) {
  const { name, stores: urls } = site.apps[app];
  return (
    <ul className="flex flex-wrap gap-2" aria-label={`Where to get ${name}`}>
      {stores.map((store) => (
        <li key={store.id}>
          {urls[store.id] ? (
            <a href={urls[store.id]} target="_blank" rel="noopener noreferrer" className="block">
              <Image src={store.badge} alt={`${store.alt}: ${name}`} width={174} height={58} />
            </a>
          ) : (
            <p className="rounded-2xl border border-current/25 px-5 py-2.5 leading-tight">
              <span className="block text-sm opacity-80">Coming soon to</span>
              <span className="block text-lg font-medium tracking-tight">{store.name}</span>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
