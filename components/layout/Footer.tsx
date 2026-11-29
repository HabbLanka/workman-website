import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { footerColumns, site } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white shadow-[0_-8px_34px_rgb(15_23_42/0.1)]">
      <div className="container-x py-8 xl:px-[38px] xl:pt-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-[660px]">
            <Link href="/" className="inline-block">
              <Image
                src="/images/brand/logo-dark.png"
                alt="WorkMan home"
                width={125}
                height={33}
              />
            </Link>
            <p className="mt-4 max-w-[450px] text-[15px] leading-6 text-heading">
              Sri Lanka&apos;s nationwide verified skilled services marketplace.
              Transforming essential manual labor into formalized, dignified
              professions through verification, technology, and trust.
            </p>
            <address className="mt-4 flex items-center gap-4 text-sm leading-5 text-heading not-italic">
              <MapPin aria-hidden className="size-4 shrink-0" />
              <span>{site.address}</span>
            </address>
            <div className="mt-5">
              <SocialLinks />
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-12 lg:pt-14 xl:gap-x-[96px] xl:pr-1">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-[13px] font-bold tracking-wide text-navy uppercase">
                  {column.title}
                </h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-2 text-[13.5px] whitespace-nowrap text-heading transition-colors hover:text-brand"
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

        <div className="mt-7 flex flex-col gap-3 border-t border-slate-300 pt-6 text-[13px] text-heading lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
          <p>
            © {site.copyrightYear} {site.legalName}. All rights reserved.
          </p>
          <Link href="/terms-of-service" className="text-navy hover:text-brand">
            Terms and Conditions
          </Link>
          <Link href="/privacy-policy" className="text-navy hover:text-brand">
            Privacy Policy
          </Link>
          <Link href="/refund-policy" className="text-navy hover:text-brand">
            Refund Policy
          </Link>
          <p className="text-xs text-muted">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
