import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { businessExpertise, ministryExpertise } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Fred Adams and The Cutting Edge Now — forty years of leadership development, organizational consulting, and manufacturing expertise.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            About Us
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight md:text-5xl">
            Four decades of servant leadership and organizational excellence
          </h1>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="sticky top-28 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-10 text-white">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-600/20 text-3xl font-serif text-teal-400">
                  FA
                </div>
                <h2 className="mt-6 font-serif text-2xl">Fred Adams</h2>
                <p className="mt-1 text-sm text-teal-400">CEO & Operating Manager</p>
                <ul className="mt-6 space-y-2 text-sm text-slate-300">
                  <li>MBA, Consulting & Organizational Leadership — Regent University</li>
                  <li>BS, Business Administration — California Baptist University</li>
                  <li>Honorary Doctorate, Biblical Studies — The Rock Bible College</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6 leading-relaxed text-slate-600 lg:col-span-3">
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
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Core Values"
            title="Rooted in purpose and integrity"
            description="Our work is guided by the belief that transformative change begins when individuals internalize principles that shape their performance behaviors."
          />
          <blockquote className="mt-10 rounded-2xl border-l-4 border-teal-600 bg-white p-8 shadow-sm">
            <p className="font-serif text-xl italic leading-relaxed text-navy-900">
              &ldquo;The word of God is living and active. It is sharper than any sword that
              has two edges. It cuts deep enough to separate soul from spirit.&rdquo;
            </p>
            <footer className="mt-4 text-sm text-slate-500">— Hebrews 4:12 (NIRV)</footer>
          </blockquote>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Expertise"
            title="Breadth of experience across sectors"
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-8">
              <h3 className="font-serif text-xl text-navy-900">Business & Leadership</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {businessExpertise.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 p-8">
              <h3 className="font-serif text-xl text-navy-900">Ministry & Church</h3>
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
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-2xl text-white md:text-3xl">
            Let&apos;s discuss your project today
          </h2>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-teal-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
