import { Plus } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { faqs } from "@/lib/content";

export function FAQ() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="container-x section-y grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20"
    >
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 id="faq-heading" className="title-lg">
          Questions, answered
        </h2>
        <p className="mt-5 mb-8 max-w-sm text-lg leading-7 text-muted">
          Can&apos;t find what you&apos;re looking for? Our team is happy to help.
        </p>
        <ButtonLink href="/contact#inquiry" size="lg">
          Ask a question
        </ButtonLink>
      </div>
      <div className="space-y-2">
        {faqs.map((faq, i) => (
          <details
            key={faq.question}
            name="faq"
            open={i === 0}
            className="group rounded-[1.5rem] bg-mist transition-colors open:bg-peach"
          >
            <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 rounded-[1.5rem] px-6 py-5 sm:px-8 [&::-webkit-details-marker]:hidden">
              <h3 className="text-xl sm:text-2xl">{faq.question}</h3>
              <Plus
                aria-hidden
                strokeWidth={1.5}
                className="size-7 shrink-0 transition-transform duration-300 group-open:rotate-45"
              />
            </summary>
            <p className="max-w-2xl px-6 pb-7 text-lg leading-7 sm:px-8">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
