import { LegalPage } from "@/components/common/LegalPage";
import { privacyPolicy } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(privacyPolicy.title, privacyPolicy.summary, "/privacy-policy");

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacyPolicy} />;
}
