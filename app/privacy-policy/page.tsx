import { LegalPage } from "@/components/common/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata("Privacy Policy", "The WorkMan Privacy Policy.", "/privacy-policy"),
  // remove once the real document is published
  robots: { index: false },
};

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" />;
}
