"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject") || "Website Inquiry";
    const message = data.get("message");

    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      String(subject)
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    window.location.href = mailto;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-teal-500/30 bg-teal-50 p-8 text-center">
        <p className="font-serif text-xl text-navy-950">Thank you for reaching out!</p>
        <p className="mt-2 text-slate-600">
          Your email client should open shortly. If it doesn&apos;t, email us directly at{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-teal-700">
            {site.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">
            Your Name <span className="text-red-500">*</span>
          </label>
          <input id="name" name="name" type="text" required className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Your Email <span className="text-red-500">*</span>
          </label>
          <input id="email" name="email" type="email" required className={fieldClass} />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
          Subject
        </label>
        <input id="subject" name="subject" type="text" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700">
          Your Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={`${fieldClass} resize-y`}
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-500"
      >
        Send Message
        <Icon name="arrow" className="h-4 w-4" />
      </button>
    </form>
  );
}
