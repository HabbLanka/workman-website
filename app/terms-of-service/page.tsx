import { LegalPage } from "@/components/common/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata("Terms of Service", "The WorkMan Terms of Service.", "/terms-of-service"),
  // remove once the real document is published
  robots: { index: false },
};

export default function TermsOfServicePage() {
  return <LegalPage title="Terms of Service" />;
}
