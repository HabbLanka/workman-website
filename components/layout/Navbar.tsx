"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { navLinks } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // on the home page the bar floats over the hero video until you scroll
  const overVideo = pathname === "/" && !scrolled && !open;

  const links = (mobile: boolean) =>
    navLinks.map(({ label, href }) => {
      const active = pathname === href;
      return (
        <li key={href}>
          <Link
            href={href}
            onClick={close}
            aria-current={active ? "page" : undefined}
            className={`relative block font-semibold transition-colors ${
              mobile
                ? `rounded-xl px-4 py-3.5 text-lg ${active ? "bg-white/10 text-brand" : "text-white hover:bg-white/5 hover:text-brand"}`
                : `px-3.5 py-2 text-[15px] xl:px-4 ${active ? "text-brand" : "text-white hover:text-brand"}`
            }`}
          >
            {label}
            {!mobile && active && (
              <span
                aria-hidden
                className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand xl:inset-x-4"
              />
            )}
          </Link>
        </li>
      );
    });

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        overVideo
          ? "bg-night/90 backdrop-blur-md"
          : "bg-night/95 shadow-[0_8px_30px_rgb(11_27_48/0.25)] backdrop-blur-lg"
      }`}
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <nav
        aria-label="Main"
        className="container-x flex h-(--nav-height) items-center justify-between xl:px-14"
      >
        <Link href="/" onClick={close} className="shrink-0">
          <Image
            src="/images/brand/logo.png"
            alt="WorkMan home"
            width={152}
            height={42}
            quality={95}
            loading="eager"
          />
        </Link>

        <ul className="hidden items-center lg:flex">{links(false)}</ul>

        <ButtonLink href="/contact" className="max-lg:!hidden">
          Get in Touch <ArrowRight aria-hidden strokeWidth={2} className="size-4" />
        </ButtonLink>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 text-white hover:bg-white/10 lg:hidden"
        >
          {open ? <X aria-hidden strokeWidth={2} className="size-5" /> : <Menu aria-hidden strokeWidth={2} className="size-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-height))] overflow-y-auto border-t border-white/10 bg-night lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col pt-4 pb-8">
          <ul className="space-y-1">{links(true)}</ul>
          <ButtonLink
            href="/contact"
            onClick={close}
            size="lg"
            className="mt-auto w-full"
          >
            Get in Touch <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
