import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { governmentCodes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Government Contracting",
  description:
    "CAGE code, DUNS, NAICS, and PSC codes for The Cutting Edge Now, LLC government contracting.",
};

export default function GovernmentPage() {
  return (
    <>
      <section className="bg-navy-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            Government
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight md:text-5xl">
            Contracting information for government agencies
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            The Cutting Edge Now provides professional management development training,
            manufacturing consulting, and organizational leadership services to government
            agencies.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border-2 border-teal-600/20 bg-teal-50 p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-600">
                CAGE Code
              </p>
              <p className="mt-2 font-serif text-4xl text-navy-900">{governmentCodes.cage}</p>
            </div>
            <div className="rounded-2xl border-2 border-teal-600/20 bg-teal-50 p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-600">
                DUNS
              </p>
              <p className="mt-2 font-serif text-4xl text-navy-900">{governmentCodes.duns}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="NAICS Codes" title="North American Industry Classification" />
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-4 font-semibold text-navy-900">Code</th>
                  <th className="px-6 py-4 font-semibold text-navy-900">Description</th>
                </tr>
              </thead>
              <tbody>
                {governmentCodes.naics.map((item, i) => (
                  <tr
                    key={item.code}
                    className={i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}
                  >
                    <td className="px-6 py-4 font-mono font-medium text-teal-700">
                      {item.code}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{item.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="PSC Codes"
            title="Product and Service Codes"
          />
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-navy-900">
                  <th className="px-6 py-4 font-semibold text-white">Code</th>
                  <th className="px-6 py-4 font-semibold text-white">Description</th>
                </tr>
              </thead>
              <tbody>
                {governmentCodes.psc.map((item, i) => (
                  <tr
                    key={item.code}
                    className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}
                  >
                    <td className="px-6 py-4 font-mono font-medium text-teal-700">
                      {item.code}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{item.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-teal-600 py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-2xl text-white">
            Interested in working with us?
          </h2>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
