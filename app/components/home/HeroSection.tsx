import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading">
      <Container className="py-8">
        <SectionHeading
          as="h1"
          headingId="hero-heading"
          title="Vehicle recovery when you need it"
          description="Explore roadside breakdown, accident recovery and vehicle transport services."
        />
      </Container>
    </section>
  );
}
