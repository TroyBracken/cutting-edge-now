import type { Metadata } from "next";
import Link from "next/link";
import { DarkWash } from "@/components/Geometry";
import { Icon, type IconName } from "@/components/Icons";
import { Container, CtaBand, SectionHeading } from "@/components/Ui";
import { manufacturingExpertise, manufacturingSectors } from "@/lib/site";

export const metadata: Metadata = {
  title: "Manufacturing Consulting",
  description:
    "Advanced composite and adhesive bond training for aerospace, marine surface, and underwater vessel manufacturing and repair.",
};

function sectorIcon(name: (typeof manufacturingSectors)[number]["icon"]): IconName {
  switch (name) {
    case "plane":
      return "plane";
    case "ship":
      return "ship";
    case "submarine":
      return "submarine";
    default: {
      const exhaustive: never = name;
      return exhaustive;
    }
  }
}

export default function ManufacturingServicesPage() {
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
          <h1 className="mt-4 max-w-3xl font-serif text-4xl tracking-tight md:text-6xl">
            Manufacturing Consulting
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Technical training and course development for advanced composite and adhesive
            bond manufacturing—specializing in aerospace and marine applications.
          </p>
        </Container>
      </DarkWash>

      <section className="bg-navy-975 py-16 text-white md:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {manufacturingSectors.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-white/10 bg-navy-900/70 p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600/15 text-teal-300">
                  <Icon name={sectorIcon(item.icon)} className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-serif text-2xl">{item.label}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container>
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
            <div>
              <SectionHeading
                eyebrow="Technical Expertise"
                title="Manufacturing & repair capabilities"
              />
              <ul className="mt-8 grid gap-3">
                {manufacturingExpertise.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700"
                  >
                    <Icon name="check" className="h-5 w-5 shrink-0 text-teal-700" />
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
          <SectionHeading
            eyebrow="Approach"
            title="Instructional design meets shop-floor expertise"
            description="We don't just teach procedures—we design training that changes how your team performs under real-world conditions."
          />
        </Container>
      </section>

      <CtaBand
        title="Need manufacturing process consulting?"
        href="/contact"
        label="Contact Us Today"
      />
    </>
  );
}
