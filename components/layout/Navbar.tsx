"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { navLinks } from "@/lib/site";

/** Floating glass bar; on phones it opens downwards into a card. */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="fixed inset-x-0 top-[calc(var(--inset)+0.5rem)] z-50 px-[calc(var(--inset)+0.5rem)]"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <nav
        aria-label="Main"
        className={`mx-auto max-w-[1280px] rounded-[2rem] border border-white/60 p-2 shadow-[0_8px_40px_rgb(16_32_47/0.12)] backdrop-blur-2xl backdrop-saturate-150 transition-colors ${open ? "bg-white lg:bg-white/80" : "bg-white/80"}`}
      >
        <div className="flex h-12 items-center justify-between gap-4 pl-3">
          <Link href="/" onClick={close} className="shrink-0">
            <Image
              src="/images/brand/logo-dark.png"
              alt="WorkMan home"
              width={138}
              height={38}
              quality={90}
              loading="eager"
            />
          </Link>

          <ul className="hidden items-center lg:flex">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="flex h-11 items-center rounded-full px-4 text-base font-medium tracking-tight text-ink/75 transition-colors hover:text-ink aria-[current=page]:bg-ink/8 aria-[current=page]:text-ink"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <ButtonLink href="/contact#inquiry" className="max-lg:hidden">
            Request a workman
          </ButtonLink>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-12 cursor-pointer place-items-center rounded-full bg-ink text-white lg:hidden"
          >
            {open ? (
              <X aria-hidden strokeWidth={1.75} className="size-5" />
            ) : (
              <Menu aria-hidden strokeWidth={1.75} className="size-5" />
            )}
          </button>
        </div>

        <div id="mobile-menu" hidden={!open} className="px-3 pt-6 pb-2 lg:hidden">
          <ul>
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={close}
                  aria-current={pathname === href ? "page" : undefined}
                  className="block py-2 text-4xl font-medium tracking-[-0.04em] aria-[current=page]:text-ember"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink
            href="/contact#inquiry"
            onClick={close}
            size="lg"
            variant="brand"
            className="mt-6 w-full"
          >
            Request a workman
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}
