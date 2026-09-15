import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { DarkWash } from "@/components/Geometry";
import { Icon, type IconName } from "@/components/Icons";
import { Container } from "@/components/Ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with The Cutting Edge Now. Call, email, or send us a message—we're ready to assist.",
};

const contactItems = [
  {
    label: "Phone",
    value: site.phone,
    href: `tel:${site.phone.replace(/\D/g, "")}`,
    icon: "phone" as const,
  },
  {
    label: "Fax",
    value: site.fax,
    href: null,
    icon: "fax" as const,
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: "mail" as const,
  },
  {
    label: "Address",
    value: `${site.address}\n${site.city}`,
    href: `https://maps.google.com/?q=${encodeURIComponent(`${site.address}, ${site.city}`)}`,
    icon: "pin" as const,
  },
];

function contactIcon(name: (typeof contactItems)[number]["icon"]): IconName {
  switch (name) {
    case "phone":
      return "phone";
    case "fax":
      return "fax";
    case "mail":
      return "mail";
    case "pin":
      return "pin";
    default: {
      const exhaustive: never = name;
      return exhaustive;
    }
  }
}

export default function ContactPage() {
  return (
    <>
      <DarkWash>
        <Container className="relative py-20 md:py-28">
          <p className="text-xs font-semibold tracking-[0.22em] text-teal-400 uppercase">
            Contact
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl tracking-tight md:text-6xl">
            We look forward to helping you
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Reach out anytime. Give us a call or send an email—we&apos;re ready to discuss
            how Cutting Edge Now can support your organization.
          </p>
        </Container>
      </DarkWash>

      <section className="bg-slate-50 py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl text-navy-950">Contact Information</h2>
              <span className="mt-3 mb-6 block h-1 w-12 rounded-full bg-teal-600" />
              <div className="space-y-4">
                {contactItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 card-shadow"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white">
                      <Icon name={contactIcon(item.icon)} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy-950">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.label === "Address" ? "_blank" : undefined}
                          rel={item.label === "Address" ? "noopener noreferrer" : undefined}
                          className="mt-0.5 block whitespace-pre-line text-sm text-slate-600 transition hover:text-teal-700"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm text-slate-600">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 card-shadow md:p-8">
              <h2 className="font-serif text-2xl text-navy-950">Send Us a Message</h2>
              <p className="mt-2 mb-6 text-sm text-slate-600">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
