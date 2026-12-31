import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

import { Container } from "@/app/components/ui/Container";
import { ButtonLink } from "@/app/components/ui/ButtonLink";

export function Navbar() {
  return (
    <header className="shrink-0 border-b border-mist bg-background">
      <Container className="flex min-h-20 items-center justify-between gap-4">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <NavLinks />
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
