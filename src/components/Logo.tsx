import Image from "next/image";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className = "h-20 w-auto md:h-24", priority = false }: LogoProps) {
  return (
    <Image
      src="/logo.png"
      alt={site.name}
      width={300}
      height={128}
      className={`mix-blend-screen ${className}`}
      priority={priority}
    />
  );
}
