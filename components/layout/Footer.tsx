import Link from "next/link";
import { footerColumns, site } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="panel on-dark mb-(--inset) bg-ink text-white">
      <div className="container-x grid gap-14 pt-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.6fr)] lg:gap-20 lg:pt-24">
        <div>
          <p className="max-w-md text-3xl leading-tight font-medium tracking-[-0.035em] text-balance">
            {site.tagline}
          </p>
          <address className="mt-8 text-base leading-7 text-white/75 not-italic">
            {site.address}
            <br />
            <a
              href={`mailto:${site.contactEmail}`}
              className="inline-block py-2 text-xl font-medium tracking-tight text-white transition-colors hover:text-brand"
            >
              {site.contactEmail}
            </a>
          </address>
          <SocialLinks className="mt-6" />
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-base tracking-tight text-white/60">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-lg font-medium tracking-tight transition-colors hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <p className="container-x pt-16 pb-6 text-sm text-white/70">
        © {site.legalName}. All rights reserved.
      </p>
      {/* oversized wordmark, cropped by the panel edge; flex keeps both halves on one line */}
      <p
        aria-hidden
        className="-mb-[0.2em] flex justify-center text-[23.5vw] leading-[0.9] font-semibold tracking-[-0.07em] select-none"
      >
        Work<span className="text-brand">Man</span>
      </p>
    </footer>
  );
}
