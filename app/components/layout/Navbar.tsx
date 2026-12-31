import Link from "next/link";

import { Logo } from "./Logo";
import { Container } from "@/app/components/ui/Container";
import { ButtonLink } from "@/app/components/ui/ButtonLink";
import { navigationItems } from "@/app/lib/config/navigation";

export function Navbar() {
  return (
    <header className="shrink-0 border-b border-mist bg-background">
      <Container className="flex min-h-20 items-center justify-between gap-4">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-sans font-semibold text-primary transition-colors hover:text-muted"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Temporary mobile navigation */}
        <nav aria-label="Primary navigation" className="md:hidden">
          <ButtonLink href="/services" size="sm">
            View services
          </ButtonLink>
        </nav>
      </Container>
    </header>
  );
}
