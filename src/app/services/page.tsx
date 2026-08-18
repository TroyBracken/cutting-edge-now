import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business and church consulting, leadership development training, and advanced composite manufacturing process consulting.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight md:text-5xl">
            Tailored consulting for organizations that want real results
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Every engagement begins with consultation and analysis. From there, we build
            individualized training and intervention designs matched to your specific needs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-teal-400/50 hover:bg-white/5"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.short}
                href={service.href}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Our Process"
            title="How we work with you"
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Consult & Analyze",
                description:
                  "We start with a thorough consultation to understand your organization's challenges, culture, and goals.",
              },
              {
                step: "02",
                title: "Design & Develop",
                description:
                  "Based on our analysis, we create individualized training and intervention designs tailored to your needs.",
              },
              {
                step: "03",
                title: "Deliver & Transform",
                description:
                  "We guide participants through practical applications that foster internalized change and improved performance.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <p className="font-serif text-4xl text-teal-600/30">{item.step}</p>
                <h3 className="mt-2 font-serif text-xl text-navy-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <p className="text-slate-600">
            Serving government agencies?{" "}
            <Link href="/government" className="font-semibold text-teal-600 hover:text-teal-500">
              View our contracting codes →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
