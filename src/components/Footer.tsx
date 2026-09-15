import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icons";
import { nav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const footerNav = nav.filter((item) => item.href !== "/contact");

  return (
    <footer className="bg-navy-950 text-slate-400">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-block">
              <Logo className="h-24 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.tagline}</p>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-teal-400 transition hover:text-teal-300"
            >
              <Icon name="linkedin" className="h-5 w-5" />
              LinkedIn
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${site.phone.replace(/\D/g, "")}`}
                  className="transition hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition hover:text-white">
                  {site.email}
                </a>
              </li>
              <li>
                {site.address}
                <br />
                {site.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm">
          © {year} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
