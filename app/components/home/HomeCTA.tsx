import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { ButtonLink } from "@/app/components/ui/ButtonLink";

export function HomeCTA() {
  return (
    <section aria-labelledby="home-cta-heading">
      <Container className="space-y-4 py-8">
        <SectionHeading
          as="h2"
          headingId="home-cta-heading"
          title="Find the right recovery service"
        />

        <ButtonLink href="/services">View all services</ButtonLink>
      </Container>
    </section>
  );
}
