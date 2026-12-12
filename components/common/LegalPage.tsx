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
        title={doc.title}
        description={doc.summary}
      >
        <p className="text-base font-medium">Last updated {doc.updated}</p>
      </PageIntro>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-24">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <nav aria-label="On this page" className="rounded-[1.5rem] bg-mist p-6">
            <p className="text-lg font-medium">
              On this page
            </p>
            <ol className="mt-3 text-base">
              {sections.map((heading, i) => (
                <li key={heading}>
                  <a
                    href={`#${slug(heading)}`}
                    className="flex gap-2 py-1.5 text-muted underline-offset-4 hover:text-ink hover:underline"
                  >
                    <span className="w-6 shrink-0">
                      {i + 1}.
                    </span>
                    {heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <nav aria-label="Other policies" className="mt-8 hidden lg:block">
            <p className="text-lg font-medium">
              Other policies
            </p>
            <ul className="mt-3 space-y-2 text-base">
              {otherPolicies
                .filter((p) => p.label !== doc.title)
                .map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="font-medium underline underline-offset-4">
                      {p.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </aside>

        <article className="max-w-3xl text-lg leading-8">
          {doc.sections.map((section) => (
            <section
              key={section.heading}
              id={slug(section.heading)}
              className="border-b border-line pb-10 not-first:pt-10"
            >
              <h2 className="text-2xl sm:text-3xl">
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
                          className="mt-3 size-2 shrink-0 rounded-full bg-brand"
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
            <h2 className="text-2xl sm:text-3xl">
              Contact Us
            </h2>
            <div className="on-dark mt-5 rounded-[1.75rem] bg-ink p-7 text-white sm:p-8">
              <p className="text-white/85">
                Questions about this policy? Contact {site.legalName}:
              </p>
              <address className="mt-4 leading-7 not-italic">
                {site.address}
                {site.contactEmail && (
                  <>
                    <br />
                    Email:{" "}
                    <a href={`mailto:${site.contactEmail}`} className="font-medium text-brand underline">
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
                      className="font-medium text-brand underline"
                    >
                      {site.contactPhone}
                    </a>
                  </>
                )}
              </address>
              <ButtonLink href="/contact" variant="brand" className="mt-6">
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
        title={title}
        description="This document is being finalised and will be published soon."
      />
      <div className="container-x py-20">
        <p className="text-lg leading-8 text-muted">
          Have a question in the meantime?
        </p>
        <ButtonLink href="/contact" size="lg" className="mt-6">
          Contact us
        </ButtonLink>
      </div>
    </>
  );
}
