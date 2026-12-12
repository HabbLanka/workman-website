import { Suspense } from "react";
import { PageIntro } from "@/components/common/PageIntro";
import { ContactForm, PrefilledContactForm } from "@/components/contact/ContactForm";
import { ContactSection } from "@/components/contact/ContactSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact",
  "Contact WorkMan about the customer app, the provider app for tradespeople, partnerships or general inquiries.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        title="Talk to the WorkMan team"
        description="Ask about either app, tell us about your trade, or get in touch about working together."
      />
      <ContactSection
        title="Send us a message"
        text="Bookings will be made in the WorkMan app once it is released, so please don't send job requests here."
      >
        <Suspense fallback={<ContactForm />}>
          <PrefilledContactForm />
        </Suspense>
      </ContactSection>
    </>
  );
}
