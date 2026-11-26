"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/lib/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="container-x pt-20 pb-14">
      <div className="text-center">
        <p className="text-[11px] font-bold tracking-wider text-navy">
          Common Inquiries
        </p>
        <h2
          id="faq-heading"
          className="mt-3 text-[28px] leading-tight font-bold tracking-tight text-balance text-heading sm:text-4xl"
        >
          Everything You Need to Know About Workman.
        </h2>
        <p className="mt-4 text-base text-heading sm:text-lg">
          Answers to fundamental questions concerning our corporate framework and
          services.
        </p>
      </div>
      <div className="mx-auto mt-9 flex max-w-[833px] flex-col gap-4">
        {faqs.map((faq, i) => {
          const expanded = open === i;
          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-xl border border-outline bg-surface"
            >
              <h3>
                <button
                  type="button"
                  id={`faq-button-${i}`}
                  aria-expanded={expanded}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex min-h-[74px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-lg font-semibold text-heading focus-visible:-outline-offset-4 sm:px-6 sm:text-xl"
                >
                  {faq.question}
                  <ChevronDown
                    aria-hidden
                    className={`size-5 shrink-0 text-navy transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                  />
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
                  <p className="border-t border-white px-5 pt-5 pb-8 text-[15px] leading-6 text-navy sm:px-6">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
