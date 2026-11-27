import { LegalPage } from "@/components/common/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata("Safety Code", "The WorkMan Safety Code.", "/safety-code"),
  // remove once the real document is published
  robots: { index: false },
};

export default function SafetyCodePage() {
  return <LegalPage title="Safety Code" />;
}
