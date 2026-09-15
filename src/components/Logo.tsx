import Image from "next/image";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
  preload?: boolean;
};

export function Logo({
  className = "h-[4.35rem] w-auto md:h-[5.35rem]",
  preload = false,
}: LogoProps) {
  return (
    <Image
      src="/logo.png"
      alt={site.name}
      width={300}
      height={128}
      className={`h-auto max-h-none object-contain object-left ${className}`}
      sizes="(max-width: 768px) 200px, 260px"
      preload={preload}
    />
  );
}
