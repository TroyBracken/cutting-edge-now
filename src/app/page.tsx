import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { credentials, services, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-600/20 via-transparent to-transparent" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-gold-500/5 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
              {site.tagline}
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Leadership development that drives{" "}
              <span className="text-teal-400">lasting change</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              We design cost-effective, individualized training and consulting for
              organizations ready to transform performance—from boardrooms and
              churches to aerospace manufacturing floors.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-teal-600 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-500"
              >
                Schedule a Consultation
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {[
              { stat: "40+", label: "Years of Experience" },
              { stat: "2", label: "Core Practice Areas" },
              { stat: "100%", label: "Tailored Approach" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-sm"
              >
                <p className="font-serif text-3xl text-gold-400">{item.stat}</p>
                <p className="mt-1 text-sm text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <SectionHeading
              eyebrow="Who We Are"
              title="Servant leadership meets practical expertise"
              description="The Cutting Edge Now develops cost-effective intervention designs for leadership development and manufacturing process consulting—using both qualitative and quantitative approaches to understand what drives real organizational change."
            />
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Our servant leadership approach has a multifaceted influence on the
                foundational aspects of organizations—from businesses and churches to
                government contractors—helping them advance meaningful, sustainable change.
              </p>
              <p>
                Whether you need leadership training, organizational development, or
                advanced composite manufacturing expertise, we build individualized
                programs based on your specific needs—not one-size-fits-all templates.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-semibold text-teal-600 transition hover:gap-3"
              >
                Meet Fred Adams
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Our Services"
            title="Two areas of deep expertise"
            description="From leadership development to advanced manufacturing, we bring decades of hands-on experience to every engagement."
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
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
          <p className="mt-10 text-center">
            <Link
              href="/government"
              className="text-sm font-semibold text-teal-600 transition hover:text-teal-500"
            >
              Government contracting information →
            </Link>
          </p>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <svg className="mx-auto h-10 w-10 text-teal-600/30" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="mt-6 font-serif text-2xl leading-relaxed text-navy-900 md:text-3xl">
            The impact of Cutting Edge Now&apos;s servant leadership approach has a
            multifaceted influence on the foundational aspects of an organization for
            advancing change.
          </blockquote>
          <p className="mt-6 text-sm font-semibold text-slate-500">— Fred Adams, CEO</p>
        </div>
      </section>

      {/* Differentiator */}
      <section className="bg-navy-900 py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <SectionHeading
              eyebrow="What Makes Us Different"
              title="Training that changes behavior, not just knowledge"
              light
            />
            <div className="space-y-6 text-slate-300 leading-relaxed">
              <p>
                After an initial consultation and analysis, we develop individualized
                training in the areas of greatest need—based on the principle that
                consistent, transformative change only happens when individuals are
                consciously impacted and internalize what they learn.
              </p>
              <p>
                Our philosophy guides participants through practical applications of
                communication and organizational development skills that foster mutual
                respect and optimize organizational capacity and performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Credentials"
            title="Qualified, certified, and experienced"
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {credentials.map((cred) => (
              <div
                key={cred.title}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-500/10">
                  <svg className="h-5 w-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="mt-5 font-serif text-xl text-navy-900">{cred.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cred.description}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{cred.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-600 py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-3xl text-white md:text-4xl">
            Ready to advance change in your organization?
          </h2>
          <p className="mt-4 text-lg text-teal-100">
            Let&apos;s discuss your project. We&apos;re available 24/7 to assist.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
            >
              Contact Us Today
            </Link>
            <a
              href={`tel:${site.phone.replace(/\D/g, "")}`}
              className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
