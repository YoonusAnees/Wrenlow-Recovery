import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function ServicesHero() {
  return (
    <section
      aria-labelledby="services-heading"
      className="bg-primary text-on-primary"
    >
      <Container className="space-y-6 py-12 sm:py-16 lg:py-20">
        {/* Breadcrumb navigation */}
        <nav aria-label="Breadcrumb">
          <ol
            className="
              flex flex-wrap items-center
              gap-2 text-sm text-on-primary/80
            "
          >
            <li>
              <Link
                href="/"
                className="
                  rounded-sm underline-offset-4
                  transition-colors
                  hover:text-accent
                  hover:underline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-accent
                "
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true" className="flex items-center">
              <ChevronRight size={16} />
            </li>

            <li>
              <span aria-current="page" className="font-semibold text-accent">
                Services
              </span>
            </li>
          </ol>
        </nav>

        {/* Page introduction */}
        <SectionHeading
          as="h1"
          headingId="services-heading"
          title="Our recovery services"
          description="Find the right recovery solution for your vehicle. Explore our breakdown, accident recovery and transport services."
          tone="inverse"
          size="lg"
          align="left"
        />
      </Container>
    </section>
  );
}
