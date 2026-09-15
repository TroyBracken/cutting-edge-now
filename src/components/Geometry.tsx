type Tone = "light" | "dark";

export function GeometricField({ tone = "light" }: { tone?: Tone }) {
  const fillA = tone === "light" ? "#2dd4bf" : "#0d9488";
  const fillB = tone === "light" ? "#14b8a6" : "#0c2744";
  const fillC = tone === "light" ? "#0f766e" : "#14b8a6";
  const fillD = tone === "light" ? "#163a5c" : "#061422";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden lg:block ${
        tone === "dark" ? "opacity-80" : ""
      }`}
    >
      <svg
        viewBox="0 0 640 640"
        className="absolute -right-24 -top-24 h-[140%] w-[140%]"
        fill="none"
      >
        <rect
          x="180"
          y="40"
          width="360"
          height="360"
          rx="8"
          transform="rotate(45 360 220)"
          fill={fillA}
          opacity="0.85"
        />
        <rect
          x="280"
          y="80"
          width="300"
          height="300"
          rx="8"
          transform="rotate(45 430 230)"
          fill={fillB}
          opacity="0.9"
        />
        <rect
          x="90"
          y="210"
          width="280"
          height="280"
          rx="8"
          transform="rotate(45 230 350)"
          fill={fillC}
          opacity="0.7"
        />
        <rect
          x="300"
          y="250"
          width="340"
          height="340"
          rx="8"
          transform="rotate(45 470 420)"
          fill={fillD}
          opacity="0.88"
        />
      </svg>
      <div className="dot-grid absolute inset-0 mix-blend-overlay" />
    </div>
  );
}

export function DarkWash({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(20,184,166,0.18),_transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-full w-[42%] bg-gradient-to-l from-teal-600/20 to-transparent"
      />
      <GeometricField tone="dark" />
      {children}
    </div>
  );
}
