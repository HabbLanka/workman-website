import { Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { PageIntro } from "@/components/common/PageIntro";
import {
  ContactForm,
  PrefilledContactForm,
} from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Contact WorkMan about skilled services, becoming a service provider or general inquiries.",
  "/contact",
);

export default function ContactPage() {
  const details = [
    { icon: MapPin, label: "Office", value: site.address },
    site.contactPhone && {
      icon: Phone,
      label: "Phone",
      value: site.contactPhone,
      href: `tel:${site.contactPhone.replace(/\s/g, "")}`,
    },
    site.contactEmail && {
      icon: Mail,
      label: "Email",
      value: site.contactEmail,
      href: `mailto:${site.contactEmail}`,
    },
  ].filter(Boolean) as {
    icon: typeof MapPin;
    label: string;
    value: string;
    href?: string;
  }[];

  return (
    <>
      <PageIntro
        label="Contact"
        title="Let's talk about"
        accent="what you need."
        description="Ask about a service, join as a service provider, or send us a general inquiry."
        image="/images/services/handyman.jpg"
      />
      <div
        id="inquiry"
        className="container-x grid gap-6 py-20 lg:grid-cols-[2fr_3fr] lg:py-28 xl:px-14"
      >
        <section
          aria-labelledby="office-heading"
          className="relative isolate overflow-hidden rounded-[2rem] bg-night p-8 text-white sm:p-10"
        >
          <div
            aria-hidden
            className="absolute -right-24 -bottom-24 -z-10 size-80 rounded-full bg-brand/20 blur-[100px]"
          />
          <h2 id="office-heading" className="text-3xl font-extrabold text-white">
            Get in touch
          </h2>
          <p className="mt-3 text-white/80">
            Questions about a service or joining as a workman? We&apos;re here
            to help.
          </p>
          <ul className="mt-9 space-y-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-brand">
                  <Icon aria-hidden strokeWidth={1.75} className="size-5" />
                </span>
                <div className="text-[15px] leading-6">
                  <p className="text-xs font-bold tracking-[0.16em] text-white/70 uppercase">
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="mt-1 block text-white hover:text-brand">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-white">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10 border-t border-white/15 pt-8">
            <p className="mb-4 text-xs font-bold tracking-[0.16em] text-white/70 uppercase">
              Follow us
            </p>
            <SocialLinks />
          </div>
        </section>
        <section
          aria-labelledby="inquiry-heading"
          className="rounded-[2rem] border border-line bg-white p-7 sm:p-10"
        >
          <h2 id="inquiry-heading" className="text-3xl font-extrabold text-heading">
            Send an inquiry
          </h2>
          <p className="mt-3 mb-8 text-muted">
            Tell us what you need and we&apos;ll point you to the right workman.
          </p>
          <Suspense fallback={<ContactForm />}>
            <PrefilledContactForm />
          </Suspense>
        </section>
      </div>
    </>
  );
}
