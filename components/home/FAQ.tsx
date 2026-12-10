"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { SectionHeading } from "@/components/common/SectionHeading";
import { faqs } from "@/lib/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="bg-cream">
      <div className="container-x grid gap-12 py-20 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-28 xl:px-14">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="faq-heading"
            label="FAQ"
            title="Everything you need to know."
            description="Can't find what you're looking for? Our team is happy to help."
          />
          <ButtonLink href="/contact" variant="dark" className="mt-8">
            Ask a question
          </ButtonLink>
        </div>
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const expanded = open === i;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${expanded ? "border-brand/50 shadow-[0_16px_40px_-20px_rgb(11_27_48/0.25)]" : "border-line"}`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${i}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-lg font-bold text-heading focus-visible:-outline-offset-4"
                  >
                    {faq.question}
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full transition duration-300 ${expanded ? "rotate-45 bg-brand text-night" : "bg-cream text-navy"}`}
                    >
                      <Plus aria-hidden className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  inert={!expanded}
                  className={`grid transition-[grid-template-rows] duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-7 text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
