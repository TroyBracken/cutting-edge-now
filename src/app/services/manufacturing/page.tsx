import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { manufacturingExpertise } from "@/lib/site";

export const metadata: Metadata = {
  title: "Manufacturing Consulting",
  description:
    "Advanced composite and adhesive bond training for aerospace, marine surface, and underwater vessel manufacturing and repair.",
};

export default function ManufacturingServicesPage() {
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
            Manufacturing Process Consulting
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Technical training and course development for advanced composite and adhesive
            bond manufacturing—specializing in aerospace and marine applications.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6 leading-relaxed text-slate-600">
              <p>
                With 30 years of experience as an organization development and technical
                training specialist at a Fortune 500 aerospace company, Fred Adams brings
                unmatched hands-on expertise in advanced composite manufacturing and repair.
              </p>
              <p>
                Cutting Edge Now develops course design and technical training for aerospace
                advanced composite manufacturing and repair of jet aircraft, as well as
                surface and underwater marine vessels.
              </p>
              <p>
                Our intervention designs combine instructional design best practices with
                deep technical knowledge—ensuring your workforce not only learns procedures
                but internalizes the skills needed for consistent, high-quality performance.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Aerospace", detail: "Jet aircraft composites & adhesive bonds" },
                { label: "Marine Surface", detail: "Boat building & repair" },
                { label: "Underwater", detail: "Submarine vessel composites" },
                { label: "Repair", detail: "Advanced composite repair specialization" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 p-6 transition hover:border-teal-500/30 hover:shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-600">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Technical Expertise"
            title="Manufacturing & repair capabilities"
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {manufacturingExpertise.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-lg bg-white px-5 py-4 text-sm text-slate-700 shadow-sm"
              >
                <svg className="h-5 w-5 shrink-0 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Approach"
            title="Instructional design meets shop-floor expertise"
            description="We don't just teach procedures—we design training that changes how your team performs under real-world conditions."
          />
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-2xl text-white">
            Need manufacturing process consulting?
          </h2>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-teal-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
