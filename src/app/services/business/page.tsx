import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { businessExpertise, ministryExpertise } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business & Church Consulting",
  description:
    "Leadership development, organizational change consulting, and tailored training for businesses and faith-based organizations.",
};

export default function BusinessServicesPage() {
  return (
    <>
      <section className="bg-navy-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            href="/services"
            className="text-sm text-teal-400 transition hover:text-teal-300"
          >
            ← All Services
          </Link>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl tracking-tight md:text-5xl">
            Business & Church Consulting Services
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Cost-effective intervention designs for leadership development that use
            quantitative and qualitative approaches to drive organizational cultural change.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6 leading-relaxed text-slate-600">
              <p>
                The Cutting Edge Now&apos;s servant leadership approach to leadership
                development has a multifaceted influence on the foundational aspects of
                businesses and churches—helping organizations advance meaningful change
                from the inside out.
              </p>
              <p>
                Our training philosophy guides participants through practical applications
                of communication and organizational development skills that foster cultural
                change, encourage mutual respect, and optimize organizational performance
                goals.
              </p>
              <p>
                Whether you&apos;re a growing business struggling to scale, a church
                navigating organizational transitions, or a team facing communication
                challenges, we develop individualized programs based on your specific needs.
              </p>
            </div>
            <div className="rounded-2xl bg-teal-600 p-10 text-white">
              <h2 className="font-serif text-2xl">Why choose us?</h2>
              <ul className="mt-6 space-y-4">
                {[
                  "Individualized training based on your needs",
                  "40+ years of organizational development experience",
                  "Certified Facilitator of Dialogue & Communication",
                  "Proven servant leadership methodology",
                  "Experience with Fortune 500 and mega-church organizations",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-teal-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Training Areas"
            title="Business & leadership expertise"
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {businessExpertise.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-lg bg-white px-5 py-4 text-sm text-slate-700 shadow-sm"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-teal-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Ministry"
            title="Church & faith-based organization consulting"
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ministryExpertise.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-lg border border-slate-200 px-5 py-4 text-sm text-slate-700"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-gold-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-2xl text-white">
            Ready to transform your organization?
          </h2>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-teal-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
