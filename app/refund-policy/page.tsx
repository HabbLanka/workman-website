import { LegalPage } from "@/components/common/LegalPage";
import { refundPolicy } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(refundPolicy.title, refundPolicy.summary, "/refund-policy");

export default function RefundPolicyPage() {
  return <LegalPage doc={refundPolicy} />;
}
