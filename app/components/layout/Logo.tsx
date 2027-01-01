import Image from "next/image";
import Link from "next/link";

type LogoVariant = "on-light" | "on-dark";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  eager?: boolean;
}

const logoSources: Record<LogoVariant, string> = {
  "on-light": "/brand/logo-light.svg",
  "on-dark": "/brand/logo-dark.svg",
};

export function Logo({
  variant = "on-light",
  className = "",
  eager = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Wrenlow Recovery home"
      className={`relative block h-10 w-36 shrink-0 sm:h-12 sm:w-44 ${className}`}
    >
      <Image
        src={logoSources[variant]}
        alt="Wrenlow Recovery"
        fill
        unoptimized
        loading={eager ? "eager" : "lazy"}
        className="object-contain object-left"
      />
    </Link>
  );
}
