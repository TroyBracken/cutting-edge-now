import { GeometricField } from "@/components/Geometry";
import { Icon, type IconName } from "@/components/Icons";
import { ServiceCard } from "@/components/ServiceCard";
import { ButtonLink, Container, CtaBand, QuoteBar, SectionHeading } from "@/components/Ui";
import { credentials, homeStats, services, site } from "@/lib/site";

function statIcon(name: (typeof homeStats)[number]["icon"]): IconName {
  switch (name) {
    case "chart":
      return "chart";
    case "target":
      return "target";
    case "person":
      return "person";
    default: {
      const exhaustive: never = name;
      return exhaustive;
    }
  }
}

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-50">
        <GeometricField tone="light" />
        <Container className="relative py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl leading-[1.1] tracking-tight text-navy-950 md:text-6xl">
              Leadership development that drives lasting change
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              We design cost-effective, individualized training and consulting for
              organizations ready to transform performance—from boardrooms and churches to
              aerospace manufacturing floors.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/contact" arrow>
                Get started
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Our services
              </ButtonLink>
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {homeStats.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-6 card-shadow"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-teal-600/20 text-teal-700">
                  <Icon name={statIcon(item.icon)} className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-serif text-3xl text-teal-700">
                    {item.stat}{" "}
                    <span className="text-2xl text-navy-950">{item.title}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-20">
        <Container>
          <h2 className="font-serif text-3xl tracking-tight text-navy-950">Our services</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.short}
                href={service.href}
                icon={service.icon}
                layout="row"
              />
            ))}
          </div>
        </Container>
      </section>

      <QuoteBar quote="The impact of Cutting Edge Now's servant leadership approach has a multifaceted influence on the foundational aspects of an organization for advancing change." />

      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <SectionHeading
              eyebrow="Who We Are"
              title="Servant leadership meets practical expertise"
              description="The Cutting Edge Now develops cost-effective intervention designs for leadership development and manufacturing process consulting—using both qualitative and quantitative approaches to understand what drives real organizational change."
            />
            <div className="space-y-4 leading-relaxed text-slate-600">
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
              <ButtonLink href="/about" variant="secondary" arrow>
                Meet Fred Adams
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-20 text-white md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <SectionHeading
              eyebrow="What Makes Us Different"
              title="Training that changes behavior, not just knowledge"
              light
            />
            <div className="space-y-6 leading-relaxed text-slate-300">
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
        </Container>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Credentials"
            title="Qualified, certified, and experienced"
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {credentials.map((cred) => (
              <div
                key={cred.title}
                className="rounded-2xl border border-slate-200 bg-white p-8 card-shadow"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600/10 text-teal-700">
                  <Icon name="ribbon" className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-xl text-navy-950">{cred.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {cred.description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{cred.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        variant="teal"
        title="Ready to advance change in your organization?"
        description="Let's discuss your project. We're available 24/7 to assist."
        href="/contact"
        label="Contact Us Today"
        extra={
          <ButtonLink
            href={`tel:${site.phone.replace(/\D/g, "")}`}
            variant="outline"
            external
          >
            {site.phone}
          </ButtonLink>
        }
      />
    </>
  );
}
