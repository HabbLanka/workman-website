import Link from "next/link";
import type { LegalDocument } from "@/lib/legal";
import { site } from "@/lib/site";
import { PageIntro } from "./PageIntro";

export function LegalPage({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <PageIntro label="Legal" title={doc.title} description={doc.summary} />
      <article className="container-x py-14">
        <div className="mx-auto max-w-3xl text-[15px] leading-7 text-ink">
          <p className="text-sm text-muted">
            Last updated: {doc.updated}
          </p>
          {doc.sections.map((section, i) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-xl font-bold text-heading">
                {i + 1}. {section.heading}
              </h2>
              {section.body.map((block, j) =>
                typeof block === "string" ? (
                  <p key={j} className="mt-3">
                    {block}
                  </p>
                ) : (
                  <ul key={j} className="mt-3 list-disc space-y-2 pl-6">
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}

          <section className="mt-10">
            <h2 className="text-xl font-bold text-heading">
              {doc.sections.length + 1}. Contact Us
            </h2>
            <p className="mt-3">
              If you have any questions about this policy, please contact{" "}
              {site.legalName}:
            </p>
            <address className="mt-3 not-italic">
              {site.address}
              {site.contactEmail && (
                <>
                  <br />
                  Email:{" "}
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="font-semibold text-navy underline"
                  >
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
                    className="font-semibold text-navy underline"
                  >
                    {site.contactPhone}
                  </a>
                </>
              )}
            </address>
            <p className="mt-3">
              You can also reach us through our{" "}
              <Link href="/contact" className="font-semibold text-navy underline">
                contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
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
        description="This document is being finalised and has not been published yet."
      />
      <p className="container-x py-14 text-center leading-7 text-muted">
        If you have a question in the meantime, please visit our{" "}
        <Link href="/contact" className="font-semibold text-navy underline">
          contact page
        </Link>
        .
      </p>
    </>
  );
}
