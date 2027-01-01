import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function FeaturedServices() {
  return (
    <section aria-labelledby="featured-services-heading">
      <Container className="py-8">
        <SectionHeading
          as="h2"
          headingId="featured-services-heading"
          title="Our recovery services"
        />
      </Container>
    </section>
  );
}
