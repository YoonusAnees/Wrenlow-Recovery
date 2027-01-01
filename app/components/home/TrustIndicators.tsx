import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function TrustIndicators() {
  return (
    <section aria-labelledby="trust-heading">
      <Container className="py-8">
        <SectionHeading
          as="h2"
          headingId="trust-heading"
          title="Recovery service information"
        />
      </Container>
    </section>
  );
}
