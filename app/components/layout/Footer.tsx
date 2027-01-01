import Link from "next/link";

import { Logo } from "./Logo";
import { Container } from "@/app/components/ui/Container";

import { navigationItems } from "@/app/lib/config/navigation";
import { getAllServices } from "@/app/lib/data/services";

const footerServiceSlugs: readonly string[] = [
  "roadside-breakdown-recovery",
  "accident-recovery",
  "car-transport",
];

const footerLinkClasses =
  "text-sm text-on-primary/80 transition-colors " +
  "hover:text-accent rounded-sm " +
  "focus-visible:outline-2 " +
  "focus-visible:outline-offset-4 " +
  "focus-visible:outline-accent";

export function Footer() {
  const footerServices = getAllServices().filter((service) =>
    footerServiceSlugs.includes(service.slug),
  );

  return (
    <footer className="mt-auto shrink-0 bg-primary text-on-primary">
      <Container>
        {/* Main footer content */}

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand section */}

          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Logo
              variant="on-dark"
              className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            />

            <p className="max-w-xs text-sm leading-relaxed text-on-primary/80">
              Vehicle recovery and roadside assistance.
            </p>
          </div>

          {/* Main navigation */}

          <nav aria-label="Footer navigation">
            <h2 className="mb-4 text-lg font-semibold">Navigation</h2>

            <ul className="space-y-3">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClasses}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Service navigation */}

          <nav aria-label="Footer services">
            <h2 className="mb-4 text-lg font-semibold">Recovery services</h2>

            <ul className="space-y-3">
              {footerServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={footerLinkClasses}
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom footer */}

        <div className="border-t border-on-primary/20 py-6 text-center">
          <p className="text-sm leading-relaxed text-on-primary/80">
            Wrenlow Recovery is a Familiy Running company created on 2026
          </p>
        </div>
      </Container>
    </footer>
  );
}
