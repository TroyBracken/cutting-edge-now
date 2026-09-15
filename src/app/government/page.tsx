import type { Metadata } from "next";
import { DarkWash } from "@/components/Geometry";
import { Icon } from "@/components/Icons";
import { CodeTable, Container, CtaBand } from "@/components/Ui";
import { governmentCodes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Government Contracting",
  description:
    "CAGE code, DUNS, NAICS, and PSC codes for The Cutting Edge Now, LLC government contracting.",
};

export default function GovernmentPage() {
  return (
    <>
      <DarkWash>
        <Container className="relative pt-20 pb-28 md:pt-28 md:pb-36">
          <p className="text-xs font-semibold tracking-[0.22em] text-teal-400 uppercase">
            Government
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl tracking-tight md:text-6xl">
            Contracting information for government agencies
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            The Cutting Edge Now provides professional management development training,
            manufacturing consulting, and organizational leadership services to government
            agencies.
          </p>
        </Container>
      </DarkWash>

      <section className="relative z-10 -mt-16 pb-8">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-6 card-shadow">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white">
                <Icon name="shield" className="h-7 w-7" />
              </span>
              <div>
                <p className="font-serif text-3xl text-navy-950">{governmentCodes.cage}</p>
                <p className="text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  CAGE Code
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Commercial and Government Entity Code verifying our facility and
                  capabilities to do business with the U.S. Government.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-6 card-shadow">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white">
                <Icon name="globe" className="h-7 w-7" />
              </span>
              <div>
                <p className="font-serif text-3xl text-navy-950">{governmentCodes.duns}</p>
                <p className="text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  DUNS Number
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Unique identifier assigned by Dun & Bradstreet, confirming our business
                  identity and financial stability.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="font-serif text-3xl text-navy-950">NAICS Codes</h2>
              <p className="mt-3 mb-6 text-sm text-slate-600">
                North American Industry Classification System (NAICS) codes describing our
                primary lines of business.
              </p>
              <CodeTable rows={governmentCodes.naics} headerTone="light" />
            </div>
            <div>
              <h2 className="font-serif text-3xl text-navy-950">PSC Codes</h2>
              <p className="mt-3 mb-6 text-sm text-slate-600">
                Product Service Codes (PSC) identifying the products and services we provide
                to support federal missions.
              </p>
              <CodeTable rows={governmentCodes.psc} headerTone="navy" />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        variant="teal"
        title="Interested in working with us?"
        href="/contact"
        label="Contact Us"
      />
    </>
  );
}
