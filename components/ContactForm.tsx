"use client";

import { FormEvent, useState } from "react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "failed";

const MESSAGES: Record<Status, string> = {
  idle: "",
  sending: "",
  sent: "Message sent. Thank you, I'll reply soon.",
  failed: `That didn't send. Please try again, or email ${site.email}.`,
};

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`Contact form: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="grid gap-1.5 rounded-xl border border-border bg-card p-5 md:p-6"
    >
      <label htmlFor="name" className="text-sm font-medium">
        Your name
      </label>
      <input
        id="name"
        name="name"
        autoComplete="name"
        maxLength={100}
        required
        className="field"
      />
      <label htmlFor="email" className="text-sm font-medium">
        Your email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={200}
        required
        className="field"
      />
      <label htmlFor="message" className="text-sm font-medium">
        Your message
      </label>
      <textarea
        id="message"
        name="message"
        rows={5}
        maxLength={5000}
        required
        className="field resize-y"
      />
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="button-primary disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" className="mt-1.5 min-h-[1.6em] text-sm">
        {MESSAGES[status]}
      </p>
    </form>
  );
}
