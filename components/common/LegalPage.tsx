import { FileText } from "lucide-react";
import Link from "next/link";
import type { LegalDocument } from "@/lib/legal";
import { site } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { PageIntro } from "./PageIntro";

const slug = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const otherPolicies = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-of-service" },
  { label: "Refund & Return Policy", href: "/refund-policy" },
];

export function LegalPage({ doc }: { doc: LegalDocument }) {
  const sections = [...doc.sections.map((s) => s.heading), "Contact Us"];

  return (
    <>
      <PageIntro
        label="Legal"
        title={doc.title}
        description={doc.summary}
        image="/images/services/team-meeting.jpg"
        position="50% 30%"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white">
          <FileText aria-hidden strokeWidth={1.75} className="size-4 text-brand" />
          Last updated {doc.updated}
        </p>
      </PageIntro>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-24 xl:px-14">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <nav aria-label="On this page" className="rounded-3xl bg-cream p-6">
            <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">
              On this page
            </p>
            <ol className="mt-4 space-y-1 text-sm">
              {sections.map((heading, i) => (
                <li key={heading}>
                  <a
                    href={`#${slug(heading)}`}
                    className="flex gap-2 rounded-lg px-2 py-1.5 text-muted transition-colors hover:bg-white hover:text-navy"
                  >
                    <span className="w-5 shrink-0 font-semibold text-navy/60">
                      {i + 1}.
                    </span>
                    {heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <nav aria-label="Other policies" className="mt-5 hidden px-2 lg:block">
            <p className="text-xs font-bold tracking-[0.18em] text-muted uppercase">
              Other policies
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {otherPolicies
                .filter((p) => p.label !== doc.title)
                .map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="font-semibold text-navy hover:text-brand">
                      {p.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </aside>

        <article className="max-w-3xl text-base leading-8 text-ink">
          {doc.sections.map((section, i) => (
            <section
              key={section.heading}
              id={slug(section.heading)}
              className="border-b border-line pb-10 not-first:pt-10"
            >
              <h2 className="flex gap-3 text-2xl font-extrabold text-heading">
                <span className="text-brand">{String(i + 1).padStart(2, "0")}</span>
                {section.heading}
              </h2>
              {section.body.map((block, j) =>
                typeof block === "string" ? (
                  <p key={j} className="mt-4">
                    {block}
                  </p>
                ) : (
                  <ul key={j} className="mt-4 space-y-3">
                    {block.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-3 size-1.5 shrink-0 rounded-full bg-brand"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}

          <section id="contact-us" className="pt-10">
            <h2 className="flex gap-3 text-2xl font-extrabold text-heading">
              <span className="text-brand">
                {String(doc.sections.length + 1).padStart(2, "0")}
              </span>
              Contact Us
            </h2>
            <div className="mt-5 rounded-3xl bg-night p-7 text-white sm:p-8">
              <p className="text-white/85">
                Questions about this policy? Contact {site.legalName}:
              </p>
              <address className="mt-4 leading-7 not-italic">
                {site.address}
                {site.contactEmail && (
                  <>
                    <br />
                    Email:{" "}
                    <a href={`mailto:${site.contactEmail}`} className="font-semibold text-brand underline">
                      {site.contactEmail}
                    </a>
                  </>
                )}
                {site.contactPhone && (
                  <>
                    <br />
                    Phone:{" "}
                    <a
                      href={`tel:${site.contactPhone.replace(/\s/g, "")}`}
                      className="font-semibold text-brand underline"
                    >
                      {site.contactPhone}
                    </a>
                  </>
                )}
              </address>
              <ButtonLink href="/contact" className="mt-6">
                Contact page
              </ButtonLink>
            </div>
          </section>
        </article>
      </div>
    </>
  );
}

/** Placeholder for legal documents that have not been written yet. */
export function PendingLegalPage({ title }: { title: string }) {
  return (
    <>
      <PageIntro
        label="Legal"
        title={title}
        description="This document is being finalised and will be published soon."
        image="/images/services/team-meeting.jpg"
        position="50% 30%"
      />
      <div className="container-x py-20 text-center xl:px-14">
        <p className="text-lg leading-8 text-muted">
          Have a question in the meantime?
        </p>
        <ButtonLink href="/contact" variant="dark" size="lg" className="mt-6">
          Contact us
        </ButtonLink>
      </div>
    </>
  );
}
