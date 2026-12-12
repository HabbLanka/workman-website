import { Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { PageIntro } from "@/components/common/PageIntro";
import {
  ContactForm,
  PrefilledContactForm,
} from "@/components/contact/ContactForm";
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
        title="Tell us what you need"
        description="Ask about a service, join as a service provider, or send us a general inquiry."
      />
      <div
        id="inquiry"
        className="container-x grid gap-12 py-16 pb-24 sm:py-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20"
      >
        <section aria-labelledby="inquiry-heading">
          <h2 id="inquiry-heading" className="text-3xl sm:text-5xl">
            Send an inquiry
          </h2>
          <p className="mt-3 mb-8 text-lg text-muted">
            We&apos;ll point you to the right workman.
          </p>
          <Suspense fallback={<ContactForm />}>
            <PrefilledContactForm />
          </Suspense>
        </section>
        <section
          aria-labelledby="office-heading"
          className="self-start rounded-panel bg-brand p-7 sm:p-10"
        >
          <h2 id="office-heading" className="text-3xl sm:text-5xl">
            Reach us directly
          </h2>
          <ul className="mt-8 space-y-7">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-6 shrink-0" />
                <div className="min-w-0 text-lg leading-7">
                  <h3 className="text-lg">{label}</h3>
                  {href ? (
                    <a href={href} className="inline-block py-1 break-words underline underline-offset-4">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
