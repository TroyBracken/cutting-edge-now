"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icons";
import { nav, services } from "@/lib/site";

function linkClass(active: boolean) {
  return `relative pb-1 text-sm font-medium transition ${
    active
      ? "text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-teal-400"
      : "text-slate-300 hover:text-white"
  }`;
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const servicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo preload />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            if (item.href === "/services") {
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href="/services"
                    className={linkClass(servicesActive)}
                    aria-current={servicesActive ? "page" : undefined}
                  >
                    Services
                  </Link>
                  <div className="pointer-events-none absolute right-0 top-full z-50 pt-3 opacity-0 transition group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                    <div
                      className="min-w-72 overflow-hidden rounded-xl border border-white/10 bg-navy-900 shadow-xl"
                      role="menu"
                    >
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={service.href}
                          className={`block px-4 py-3 text-sm transition hover:bg-white/5 ${
                            pathname === service.href
                              ? "text-teal-400"
                              : "text-slate-200"
                          }`}
                          role="menuitem"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={linkClass(active)}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-500"
          >
            Get in Touch
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <nav className="border-t border-white/10 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {nav.map((item) => {
              if (item.href === "/services") {
                return (
                  <div key={item.href} className="flex flex-col gap-2">
                    <Link
                      href="/services"
                      className="text-base font-medium text-slate-200"
                      onClick={() => setOpen(false)}
                    >
                      Services
                    </Link>
                    <div className="ml-3 flex flex-col gap-2 border-l border-white/10 pl-4">
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={service.href}
                          className="text-sm text-slate-300"
                          onClick={() => setOpen(false)}
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-base font-medium text-slate-200"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="rounded-full bg-teal-600 px-5 py-2.5 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Get in Touch
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
