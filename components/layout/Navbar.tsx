"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { navLinks } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const links = (mobile: boolean) =>
    navLinks.map(({ label, href }) => {
      const active = pathname === href;
      return (
        <li key={href}>
          <Link
            href={href}
            onClick={close}
            aria-current={active ? "page" : undefined}
            className={`block rounded-full text-[15px] font-semibold transition-colors ${
              mobile ? "px-5 py-3" : "px-3.5 py-2 xl:px-5"
            } ${active ? "bg-brand text-heading" : "text-white hover:bg-white/10"}`}
          >
            {label}
          </Link>
        </li>
      );
    });

  return (
    <header
      className="sticky top-0 z-50 bg-navy"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <nav
        aria-label="Main"
        className="container-x flex h-[72px] items-center justify-between lg:h-[88px] xl:px-14"
      >
        <Link href="/" onClick={close} className="shrink-0">
          <Image
            src="/images/brand/logo-light.png"
            alt="WorkMan home"
            width={125}
            height={33}
            loading="eager"
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
          {links(false)}
        </ul>

        <ButtonLink href="/contact" className="max-lg:!hidden">
          Get in Touch <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 cursor-pointer place-items-center rounded-md text-white hover:bg-white/10 lg:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-navy shadow-xl lg:hidden"
      >
        <div className="container-x pt-2 pb-6">
          <ul className="space-y-1">{links(true)}</ul>
          <ButtonLink href="/contact" onClick={close} className="mt-4 w-full">
            Get in Touch <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
