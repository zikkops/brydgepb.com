"use client";

import { useState } from "react";
import { CONTACT } from "@/data/products";
import { whatsappLink } from "@/lib/whatsapp";

// No backend for now: the message opens in WhatsApp, addressed to Brydge,
// for the visitor to send.
export function ContactForm() {
  const [link, setLink] = useState("");

  if (link) {
    return (
      <div role="status" className="py-12 text-center">
        <p className="display text-4xl">Almost sent.</p>
        <p className="mt-3 text-espresso-soft">Your message is ready in WhatsApp. Press send and we&apos;ll get back to you soon.</p>
        <a href={link} target="_blank" rel="noreferrer" className="btn btn-dark mt-8">Open WhatsApp again</a>
        <p className="mt-6 text-sm text-espresso-soft">
          Prefer email? Write to <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-4">{CONTACT.email}</a>.
        </p>
      </div>
    );
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const text = [`Hi Brydge! (${get("subject")})`, "", get("message"), "", `${get("name")}`].join("\n");
    const url = whatsappLink(text);
    window.open(url, "_blank", "noopener");
    setLink(url);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="label">Name</label>
          <input id="c-name" name="name" required autoComplete="name" className="field" maxLength={200} />
        </div>
        <div>
          <label htmlFor="c-subject" className="label">Subject</label>
          <select id="c-subject" name="subject" required className="field" defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>An order</option>
            <option>Bulk / wholesale</option>
            <option>Partnership</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="label">Message</label>
        <textarea id="c-message" name="message" required rows={6} className="field" maxLength={2000} />
      </div>
      <button type="submit" className="btn btn-dark w-full sm:w-auto">Send on WhatsApp</button>
      <p className="text-sm text-espresso-soft">
        Opens WhatsApp with your message ready to send. Prefer email?{" "}
        <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-4">{CONTACT.email}</a>
      </p>
    </form>
  );
}
