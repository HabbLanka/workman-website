import Link from "next/link";
import { PageIntro } from "./PageIntro";

export function LegalPage({ title }: { title: string }) {
  return (
    <>
      <PageIntro
        label="Legal"
        title={title}
        description="This document is being finalised and has not been published yet."
      />
      <p className="container-x py-14 text-center leading-7 text-muted">
        If you have a question in the meantime, please visit our{" "}
        <Link href="/contact" className="font-semibold text-navy underline">
          contact page
        </Link>
        .
      </p>
    </>
  );
}
