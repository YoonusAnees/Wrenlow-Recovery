import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { MobileNav } from "./MobileNav";

import { Container } from "@/app/components/ui/Container";

export function Navbar() {
  return (
    <header className="relative z-30 shrink-0 border-b border-mist bg-background">
      <Container className="flex min-h-20 items-center justify-between gap-4">
        <Logo eager />

        {/* Desktop navigation */}

        <nav aria-label="Primary navigation" className="hidden md:block">
          <NavLinks layout="desktop" />
        </nav>

        {/* Mobile navigation */}

        <MobileNav />
      </Container>
    </header>
  );
}
