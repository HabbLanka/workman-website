"use client";

import { useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import { buttonClass } from "@/components/common/ButtonLink";
import { inquiryTopics } from "@/lib/content";
import { site } from "@/lib/site";

const field =
  "mt-2 w-full rounded-md border border-slate-300 bg-white px-3.5 py-3 text-[15px] font-normal text-ink focus:border-brand";

/** Reads ?service= so "Learn More" links arrive with the topic selected. */
export function PrefilledContactForm() {
  const requested = useSearchParams().get("service");
  const topic = inquiryTopics.find((t) => t === requested);
  return <ContactForm key={topic} defaultTopic={topic} />;
}

export function ContactForm({
  defaultTopic = inquiryTopics[0],
}: {
  defaultTopic?: string;
}) {
  // no backend exists yet: the form hands off to the visitor's email app
  const enabled = Boolean(site.contactEmail);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled) return;
    const data = new FormData(event.currentTarget);
    const subject = `${data.get("topic")} – ${data.get("name")}`;
    const body = `${data.get("message")}\n\nName: ${data.get("name")}\nContact: ${data.get("contact")}`;
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-semibold text-heading">
        Full name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-semibold text-heading">
        Phone or email
        <input name="contact" required className={field} />
      </label>
      <label className="text-sm font-semibold text-heading sm:col-span-2">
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
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={!enabled}
          className={`${buttonClass("lg")} cursor-pointer disabled:pointer-events-none disabled:opacity-50`}
        >
          {enabled ? "Compose Email" : "Send Inquiry"}
        </button>
        {!enabled && (
          <p className="mt-3 text-sm text-muted">
            Online inquiries are not open yet. Please check back soon.
          </p>
        )}
      </div>
    </form>
  );
}
