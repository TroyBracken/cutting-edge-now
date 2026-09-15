import type { Metadata } from "next";
import Link from "next/link";
import { DarkWash } from "@/components/Geometry";
import { Icon, type IconName } from "@/components/Icons";
import { ServiceCard } from "@/components/ServiceCard";
import { ButtonLink, Container, SectionHeading } from "@/components/Ui";
import { processSteps, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business and church consulting, leadership development training, and advanced composite manufacturing process consulting.",
};

function stepIcon(name: (typeof processSteps)[number]["icon"]): IconName {
  switch (name) {
    case "search":
      return "search";
    case "pencil":
      return "pencil";
    case "chart":
      return "chart";
    default: {
      const exhaustive: never = name;
      return exhaustive;
    }
  }
}

export default function ServicesPage() {
  return (
    <>
      <DarkWash>
        <Container className="relative py-20 md:py-28">
          <p className="text-xs font-semibold tracking-[0.22em] text-teal-400 uppercase">
            Services
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl tracking-tight md:text-6xl">
            Tailored consulting for organizations that want real results
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Every engagement begins with consultation and analysis. From there, we build
            individualized training and intervention designs matched to your specific needs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {services.map((service) => (
              <ButtonLink key={service.slug} href={service.href} variant="outline" arrow>
                {service.title}
              </ButtonLink>
            ))}
          </div>
        </Container>
      </DarkWash>

      <section className="bg-slate-50 py-16 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.short}
                href={service.href}
                icon={service.icon}
                layout="feature"
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="How We Work With You"
            title="A disciplined process built around your context"
            align="center"
          />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {processSteps.map((item) => (
              <div key={item.step} className="text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-teal-600/25 text-teal-700">
                  <Icon name={stepIcon(item.icon)} className="h-7 w-7" />
                </span>
                <p className="mt-5 text-sm font-semibold tracking-wide text-teal-700">
                  {item.step} {item.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 text-center">
        <Container>
          <p className="text-slate-600">
            Serving government agencies?{" "}
            <Link href="/government" className="font-semibold text-teal-700 hover:text-teal-600">
              View our contracting codes →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
