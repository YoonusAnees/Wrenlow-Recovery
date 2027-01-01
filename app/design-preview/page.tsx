// Server Component

import Link from "next/link";

import { navigationItems } from "@/app/lib/config/navigation";
import { Container } from "@/app/components/ui/Container";

export default function DesignPreviewPage() {
  return (
    <Container className="py-12 space-y-6">
      <h1 className="text-3xl">Navigation Configuration</h1>

      <nav aria-label="Primary navigation">
        <ul className="flex flex-wrap gap-6">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-semibold text-primary hover:text-muted"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
