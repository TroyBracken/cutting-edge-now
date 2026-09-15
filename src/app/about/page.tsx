import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icons";
import { Container, CtaBand, SectionHeading } from "@/components/Ui";
import { businessExpertise, ministryExpertise, profileHighlights } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Fred Adams and The Cutting Edge Now — forty years of leadership development, organizational consulting, and manufacturing expertise.",
};

function highlightIcon(name: (typeof profileHighlights)[number]["icon"]): IconName {
  switch (name) {
    case "graduation":
      return "graduation";
    case "ribbon":
      return "ribbon";
    default: {
      const exhaustive: never = name;
      return exhaustive;
    }
  }
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white md:py-24">
        <Container>
          <p className="text-xs font-semibold tracking-[0.22em] text-teal-400 uppercase">
            About Us
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl tracking-tight md:text-6xl">
            Four decades of servant leadership and organizational excellence
          </h1>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-white/10 bg-navy-900/70 p-8">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-2 border-teal-400/70 bg-navy-950 shadow-[0_0_0_6px_rgba(20,184,166,0.12)]">
                  <span className="font-serif text-4xl text-teal-300">FA</span>
                </div>
                <h2 className="mt-6 text-center font-serif text-3xl">Fred Adams</h2>
                <p className="mt-1 text-center text-sm text-teal-400">
                  CEO & Operating Manager
                </p>
                <ul className="mt-8 space-y-5 border-t border-white/10 pt-6">
                  {profileHighlights.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-0.5 text-teal-400">
                        <Icon name={highlightIcon(item.icon)} className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-sm text-slate-400">
                          {item.detail}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-slate-200 lg:col-span-3 lg:pt-2">
              <p>
                Fred Adams is the Operating Manager and CEO of The Cutting Edge Now, LLC.
                Married for over 40 years with two adult daughters and a grandson, he brings
                a rare combination of Fortune 500 aerospace experience, church leadership,
                and academic credentials to every engagement.
              </p>
              <p>
                After 30 years as an organization development and technical training
                specialist at a Fortune 500 aerospace company, Fred served as Church
                Administrator for seventeen years at The Rock Church and World Outreach
                Center in San Bernardino, CA—including nine years as director and instructor
                at The Rock Bible College.
              </p>
              <p>
                Today, Fred is an adjunct professor at Oak Valley College, teaching Freshman
                Writing Seminar, Business Communication, Organizational Psychology, and
                Ideation Design Thinking. He has also taught at San Bernardino Valley College
                and the University of California Riverside Teaching Extension.
              </p>
              <p>
                After twenty-one years of church service, Fred retired to launch Cutting Edge
                Now—combining his passion for servant leadership with deep manufacturing and
                organizational development expertise.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Core Values"
            title="Rooted in purpose and integrity"
            description="Our work is guided by the belief that transformative change begins when individuals internalize principles that shape their performance behaviors."
          />
          <blockquote className="mt-10 rounded-2xl border-l-4 border-teal-600 bg-white p-8 card-shadow">
            <p className="font-serif text-xl leading-relaxed text-navy-950 italic">
              &ldquo;The word of God is living and active. It is sharper than any sword that
              has two edges. It cuts deep enough to separate soul from spirit.&rdquo;
            </p>
            <footer className="mt-4 text-sm text-slate-500">— Hebrews 4:12 (NIRV)</footer>
          </blockquote>
        </Container>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Expertise"
            title="Breadth of experience across sectors"
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-8 card-shadow">
              <h3 className="font-serif text-xl text-navy-950">Business & Leadership</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {businessExpertise.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 p-8 card-shadow">
              <h3 className="font-serif text-xl text-navy-950">Ministry & Church</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {ministryExpertise.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title="Let's discuss your project today" href="/contact" label="Get in Touch" />
    </>
  );
}
