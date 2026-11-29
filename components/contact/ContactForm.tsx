"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { type FormEvent, useState } from "react";
import { buttonClass } from "@/components/common/ButtonLink";
import { inquiryTopics } from "@/lib/content";
import { site } from "@/lib/site";

const field =
  "mt-2 w-full rounded-xl border border-line bg-cream/60 px-4 py-3.5 text-[15px] font-normal text-ink transition focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/15";

type Status = "idle" | "sending" | "sent" | "error";

/** Reads ?service= so "Learn More" links arrive with the topic selected. */
export function PrefilledContactForm() {
  const requested = useSearchParams().get("service");
  const topic = inquiryTopics.find((t) => t === requested);
  return <ContactForm key={topic} defaultTopic={topic} />;
}

/** Sends inquiries to the WorkMan inbox through Web3Forms. */
export function ContactForm({
  defaultTopic = inquiryTopics[0],
}: {
  defaultTopic?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    fields.append("subject", `WorkMan inquiry: ${fields.get("topic")} – ${fields.get("name")}`);
    fields.append("from_name", "WorkMan website");

    // one submission per access key, so every inbox gets its own copy
    const sendTo = async (key: string) => {
      const body = new FormData();
      fields.forEach((value, name) => body.append(name, value));
      body.append("access_key", key);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
    };

    setStatus("sending");
    setError("");
    const results = await Promise.allSettled(site.web3formsKeys.map(sendTo));
    // the visitor's message is delivered if at least one inbox received it
    if (results.some((r) => r.status === "fulfilled")) {
      form.reset();
      setStatus("sent");
    } else {
      const failure = results.find((r) => r.status === "rejected");
      const reason = failure?.status === "rejected" ? failure.reason : null;
      setError(reason instanceof Error ? reason.message : "");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl bg-cream p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand text-night">
          <CircleCheck aria-hidden className="size-7" />
        </span>
        <h3 className="mt-5 text-2xl font-extrabold text-heading">
          Thank you — your inquiry is on its way.
        </h3>
        <p className="mt-3 text-muted">
          Our team will get back to you as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={`${buttonClass("md", "outline")} mt-6 cursor-pointer`}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      {/* honeypot: real visitors never see or tick this, bots do */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      <label className="text-sm font-semibold text-heading">
        Full name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-semibold text-heading">
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={field}
        />
      </label>
      <label className="text-sm font-semibold text-heading">
        Phone <span className="font-normal text-muted">(optional)</span>
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="text-sm font-semibold text-heading">
        Topic
        <select name="topic" defaultValue={defaultTopic} className={field}>
          {inquiryTopics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-semibold text-heading sm:col-span-2">
        Message
        <textarea name="message" required rows={5} className={field} />
      </label>

      {status === "error" && (
        <p
          role="alert"
          className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm leading-6 text-red-800 sm:col-span-2"
        >
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          <span>
            Sorry, your inquiry couldn&apos;t be sent{error ? ` (${error})` : ""}.
            Please try again, or email us at{" "}
            <a href={`mailto:${site.contactEmail}`} className="font-semibold underline">
              {site.contactEmail}
            </a>
            .
          </span>
        </p>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className={`${buttonClass("lg", "dark")} w-full cursor-pointer disabled:cursor-wait disabled:opacity-70 sm:w-auto`}
        >
          {sending ? (
            <>
              <LoaderCircle aria-hidden className="size-5 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send Inquiry <Send aria-hidden className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
