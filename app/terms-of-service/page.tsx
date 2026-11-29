import { LegalPage } from "@/components/common/LegalPage";
import { termsOfService } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(termsOfService.title, termsOfService.summary, "/terms-of-service");

export default function TermsOfServicePage() {
  return <LegalPage doc={termsOfService} />;
}
