import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-us-heading">
      <Container className="py-8">
        <SectionHeading
          as="h2"
          headingId="why-choose-us-heading"
          title="Why choose Wrenlow Recovery?"
        />
      </Container>
    </section>
  );
}
