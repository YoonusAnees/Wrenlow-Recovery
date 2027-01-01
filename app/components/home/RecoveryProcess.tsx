import { Container } from "@/app/components/ui/Container";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function RecoveryProcess() {
  return (
    <section aria-labelledby="recovery-process-heading">
      <Container className="py-8">
        <SectionHeading
          as="h2"
          headingId="recovery-process-heading"
          title="How recovery works"
        />
      </Container>
    </section>
  );
}
