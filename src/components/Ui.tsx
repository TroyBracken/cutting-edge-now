import Link from "next/link";
import { Icon } from "@/components/Icons";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>
  );
}

export type ButtonVariant = "primary" | "secondary" | "outline" | "light";

function buttonClasses(variant: ButtonVariant, className: string) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500";

  switch (variant) {
    case "primary":
      return `${base} bg-teal-600 text-white hover:bg-teal-500 ${className}`;
    case "secondary":
      return `${base} border border-navy-900/15 bg-white text-navy-900 hover:border-navy-900/30 hover:bg-slate-50 ${className}`;
    case "outline":
      return `${base} border border-white/25 text-white hover:border-white/45 hover:bg-white/10 ${className}`;
    case "light":
      return `${base} bg-white text-teal-800 hover:bg-teal-50 ${className}`;
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = false,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
}) {
  const classes = buttonClasses(variant, className);
  const content = (
    <>
      {children}
      {arrow ? <Icon name="arrow" className="h-4 w-4" /> : null}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p
          className={`text-xs font-semibold tracking-[0.22em] uppercase ${
            light ? "text-teal-400" : "text-teal-600"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-2 font-serif text-3xl tracking-tight md:text-4xl ${
          light ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function CtaBand({
  title,
  description,
  href,
  label,
  variant = "navy",
  extra,
}: {
  title: string;
  description?: string;
  href: string;
  label: string;
  variant?: "navy" | "teal";
  extra?: React.ReactNode;
}) {
  const isTeal = variant === "teal";

  return (
    <section className={isTeal ? "bg-teal-600 py-16 md:py-20" : "bg-navy-950 py-16 md:py-20"}>
      <Container className="text-center">
        <h2 className="font-serif text-3xl tracking-tight text-white md:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className={`mx-auto mt-4 max-w-2xl text-lg ${isTeal ? "text-teal-50" : "text-slate-300"}`}>
            {description}
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href={href} variant={isTeal ? "light" : "primary"} arrow>
            {label}
          </ButtonLink>
          {extra}
        </div>
      </Container>
    </section>
  );
}

export function QuoteBar({ quote, attribution }: { quote: string; attribution?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/80 bg-white py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-teal-500/10 to-transparent"
      />
      <Container className="relative flex max-w-4xl flex-col items-center text-center">
        <Icon name="quote" className="h-8 w-8 text-teal-600/70" />
        <blockquote className="mt-4 font-serif text-xl leading-relaxed text-navy-950 md:text-2xl">
          “{quote}”
        </blockquote>
        {attribution ? (
          <p className="mt-4 text-sm font-semibold text-slate-500">{attribution}</p>
        ) : (
          <span className="mt-5 h-1 w-16 rounded-full bg-teal-600" />
        )}
      </Container>
    </section>
  );
}

export function CodeTable({
  caption,
  rows,
  headerTone = "light",
}: {
  caption?: string;
  rows: readonly { code: string; label: string }[];
  headerTone?: "light" | "navy";
}) {
  const headClass =
    headerTone === "navy"
      ? "bg-navy-950 text-white"
      : "bg-slate-50 text-navy-950";

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-shadow">
      {caption ? (
        <p className="border-b border-slate-200 px-6 py-4 text-sm text-slate-600">{caption}</p>
      ) : null}
      <table className="w-full text-left text-sm">
        <thead>
          <tr className={`border-b border-slate-200 ${headClass}`}>
            <th className="px-6 py-4 font-semibold">Code</th>
            <th className="px-6 py-4 font-semibold">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item, index) => (
            <tr
              key={item.code}
              className={index % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
            >
              <td className="px-6 py-4 font-mono font-medium text-teal-700">{item.code}</td>
              <td className="px-6 py-4 text-slate-600">{item.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
