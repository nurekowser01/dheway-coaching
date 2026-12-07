"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/content";
import { Button } from "./Button";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      if (formspreeId) {
        const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (!response.ok) throw new Error("Formspree failed");
        setStatus("sent");
        form.reset();
        return;
      }

      const subject = encodeURIComponent(`Coaching inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`,
      );
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-xl border border-ink/10 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(15,28,46,0.45)] md:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-2 block text-sm text-muted">
          Your name
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full rounded-md border border-ink/15 bg-paper px-4 py-3 text-charcoal outline-none transition focus:border-sage"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-muted">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-md border border-ink/15 bg-paper px-4 py-3 text-charcoal outline-none transition focus:border-sage"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full resize-y rounded-md border border-ink/15 bg-paper px-4 py-3 text-charcoal outline-none transition focus:border-sage"
          placeholder="Tell me a little about what you’re looking for…"
        />
      </div>

      <Button type="submit" variant="secondary" className="w-full md:w-auto">
        {status === "sending" ? "Sending…" : "Submit"}
      </Button>

      {status === "sent" ? (
        <p className="text-sm text-sage-deep">
          {formspreeId
            ? "Thank you — your message was sent."
            : "Opening your email app so you can send the message."}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red-700">
          Something went wrong. Please email {site.email} directly.
        </p>
      ) : null}
    </form>
  );
}
