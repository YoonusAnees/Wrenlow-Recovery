import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { ButtonLink } from "@/app/components/ui/ButtonLink";

import { ServiceCard } from "@/app/components/services/ServiceCard";

import { getAllServices } from "@/app/lib/data/services";
import { selectFeaturedServices } from "./featured-services-data";

export function FeaturedServices() {
  const services = selectFeaturedServices(getAllServices());

  return (
    <section
      id="featured-services"
      aria-labelledby="featured-services-heading"
      className="bg-background"
    >
      <Container className="py-16 sm:py-20 lg:py-24">
        <SectionHeading
          as="h2"
          headingId="featured-services-heading"
          title="Our recovery services"
          description="Find the right recovery solution for your vehicle."
          align="center"
          size="lg"
        />

        {/* Featured service cards */}
        <ul
          role="list"
          className="
            mt-10 grid
            grid-cols-1 gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {services.map((service) => (
            <li key={service.slug} className="min-w-0">
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>

        {/* View all services CTA */}
        <div className="mt-10 flex justify-center">
          <ButtonLink
            href="/services"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          >
            View all recovery services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
