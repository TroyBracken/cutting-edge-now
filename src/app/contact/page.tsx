import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with The Cutting Edge Now. Call, email, or send us a message—we're ready to assist.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight md:text-5xl">
            We look forward to helping you
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Reach out anytime. Give us a call or send an email—we&apos;re ready to discuss
            how Cutting Edge Now can support your organization.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-5">
            <div className="space-y-8 lg:col-span-2">
              {[
                {
                  label: "Phone",
                  value: site.phone,
                  href: `tel:${site.phone.replace(/\D/g, "")}`,
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  ),
                },
                {
                  label: "Fax",
                  value: site.fax,
                  href: null,
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  ),
                },
                {
                  label: "Email",
                  value: site.email,
                  href: `mailto:${site.email}`,
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  ),
                },
                {
                  label: "Address",
                  value: `${site.address}\n${site.city}`,
                  href: `https://maps.google.com/?q=${encodeURIComponent(`${site.address}, ${site.city}`)}`,
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-600/10 text-teal-600">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.label === "Address" ? "_blank" : undefined}
                        rel={item.label === "Address" ? "noopener noreferrer" : undefined}
                        className="mt-1 block whitespace-pre-line text-navy-900 transition hover:text-teal-600"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-navy-900">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-serif text-2xl text-navy-900">Send us a message</h2>
              <p className="mt-2 text-sm text-slate-600">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
