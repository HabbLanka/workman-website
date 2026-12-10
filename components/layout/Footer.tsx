import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/common/ButtonLink";
import { footerColumns, site } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-night text-white">
      <div
        aria-hidden
        className="absolute -bottom-48 -left-32 -z-10 size-[480px] rounded-full bg-brand/10 blur-[120px]"
      />
      <div className="container-x xl:px-14">
        <div className="flex flex-col gap-6 border-b border-white/10 py-12 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-display text-2xl leading-tight font-extrabold sm:text-3xl">
            Need a hand at home?{" "}
            <span className="text-brand">We&apos;ll find the right workman.</span>
          </p>
          <ButtonLink href="/contact" size="lg" className="shrink-0 self-start md:self-auto">
            Get in Touch <ArrowRight aria-hidden className="size-5" />
          </ButtonLink>
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Link href="/" className="inline-block">
              <Image
                src="/images/brand/logo.png"
                alt="WorkMan home"
                width={170}
                height={47}
                quality={95}
              />
            </Link>
            <p className="mt-5 text-[15px] leading-7 text-white/80">
              Sri Lanka&apos;s nationwide verified skilled services
              marketplace — turning essential manual work into recognised,
              dignified professions.
            </p>
            <address className="mt-6 flex items-start gap-3 text-sm leading-6 text-white/80 not-italic">
              <MapPin aria-hidden strokeWidth={2} className="mt-0.5 size-4 shrink-0 text-brand" />
              <span>{site.address}</span>
            </address>
            <div className="mt-7">
              <SocialLinks />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-xs font-bold tracking-[0.18em] text-brand uppercase">
                  {column.title}
                </h2>
                <ul className="mt-5 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-1.5 text-[15px] text-white/80 transition-colors hover:text-white"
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

        <div className="flex flex-col gap-3 border-t border-white/15 py-7 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.copyrightYear} {site.legalName}. All rights reserved.
          </p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
