import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

const details = [
  { icon: MapPin, label: "Office", value: site.address, href: "" },
  { icon: Phone, label: "Phone", value: site.contactPhone, href: `tel:${site.contactPhone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: site.contactEmail, href: `mailto:${site.contactEmail}` },
].filter(({ value }) => value);

/** Contact form beside the office details; used on the home and contact pages. */
export function ContactSection({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div
      id="inquiry"
      className="container-x grid gap-12 py-16 pb-24 sm:py-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20"
    >
      <section aria-labelledby="inquiry-heading">
        <h2 id="inquiry-heading" className="title-lg">
          {title}
        </h2>
        <p className="mt-4 mb-10 max-w-xl text-lg leading-7 text-muted">{text}</p>
        {children}
      </section>
      <section aria-labelledby="office-heading" className="self-start rounded-panel bg-brand p-7 sm:p-10">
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
  );
}
