import type { Metadata } from "next";
import Link from "next/link";
import { DarkWash } from "@/components/Geometry";
import { Icon } from "@/components/Icons";
import { Container, CtaBand, SectionHeading } from "@/components/Ui";
import { businessExpertise, businessReasons, ministryExpertise } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business & Church Consulting",
  description:
    "Leadership development, organizational change consulting, and tailored training for businesses and faith-based organizations.",
};

export default function BusinessServicesPage() {
  return (
    <>
      <DarkWash>
        <Container className="relative py-20 md:py-28">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-teal-400 transition hover:text-teal-300"
          >
            ← All Services
          </Link>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl tracking-tight md:text-6xl">
            Business & Church Consulting Services
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Cost-effective intervention designs for leadership development that use
            quantitative and qualitative approaches to drive organizational cultural change.
          </p>
        </Container>
      </DarkWash>

      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2">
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
            <div className="rounded-2xl bg-teal-700 p-8 text-white md:p-10">
              <h2 className="font-serif text-2xl">Why choose us?</h2>
              <ul className="mt-6 divide-y divide-white/15">
                {businessReasons.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3 text-sm first:pt-0 last:pb-0">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal-100" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Our Areas of Expertise" title="Business & leadership" />
          <ul className="mt-8 flex flex-wrap gap-3">
            {businessExpertise.map((item) => (
              <li
                key={item}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-navy-950"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Ministry"
            title="Church & faith-based organization consulting"
          />
          <ul className="mt-8 flex flex-wrap gap-3">
            {ministryExpertise.map((item) => (
              <li
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-navy-950"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title="Ready to transform your organization?"
        href="/contact"
        label="Schedule a Consultation"
      />
    </>
  );
}
