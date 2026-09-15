import Link from "next/link";
import { Icon, type IconName } from "@/components/Icons";

type ServiceIcon = "users" | "factory";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  icon: ServiceIcon;
  layout?: "row" | "stack" | "feature";
};

function iconFor(icon: ServiceIcon): IconName {
  switch (icon) {
    case "users":
      return "building";
    case "factory":
      return "factory";
    default: {
      const exhaustive: never = icon;
      return exhaustive;
    }
  }
}

function featureVisual(icon: ServiceIcon) {
  switch (icon) {
    case "users":
      return "from-teal-700 via-navy-800 to-navy-950";
    case "factory":
      return "from-navy-800 via-slate-800 to-navy-950";
    default: {
      const exhaustive: never = icon;
      return exhaustive;
    }
  }
}

export function ServiceCard({
  title,
  description,
  href,
  icon,
  layout = "stack",
}: ServiceCardProps) {
  const iconName = iconFor(icon);

  if (layout === "row") {
    return (
      <Link
        href={href}
        className="group flex items-center gap-5 rounded-2xl border border-slate-200 bg-white px-6 py-6 card-shadow transition hover:-translate-y-0.5 hover:border-teal-600/20"
      >
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-600/10 text-teal-700">
          <Icon name={iconName} className="h-7 w-7" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-serif text-xl text-navy-950">{title}</span>
          <span className="mt-1 block text-sm leading-relaxed text-slate-600">
            {description}
          </span>
        </span>
        <Icon
          name="arrow"
          className="h-5 w-5 shrink-0 text-teal-600 transition group-hover:translate-x-0.5"
        />
      </Link>
    );
  }

  if (layout === "feature") {
    return (
      <Link
        href={href}
        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white card-shadow transition hover:-translate-y-0.5"
      >
        <div className={`relative h-40 bg-gradient-to-br ${featureVisual(icon)}`}>
          <div className="dot-grid absolute inset-0 opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
        </div>
        <div className="p-7">
          <h3 className="font-serif text-2xl text-navy-950">{title}</h3>
          <p className="mt-3 leading-relaxed text-slate-600">{description}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition group-hover:gap-3">
            Explore {title}
            <Icon name="arrow" className="h-4 w-4" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-8 card-shadow transition hover:-translate-y-0.5 hover:border-teal-600/20"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600/10 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
        <Icon name={iconName} className="h-7 w-7" />
      </div>
      <h3 className="mt-6 font-serif text-2xl text-navy-950">{title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-slate-600">{description}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition group-hover:gap-3">
        Learn more
        <Icon name="arrow" className="h-4 w-4" />
      </span>
    </Link>
  );
}
