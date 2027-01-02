import { Container } from "@/app/components/ui/Container";
import { ServiceResults } from "./ServiceResults";

import type { Service } from "@/app/lib/data/types/Service";

interface ServicesExplorerProps {
  services: readonly Service[];
}

export function ServicesExplorer({ services }: ServicesExplorerProps) {
  return (
    <div className="bg-surface">
      <Container className="py-12 sm:py-16 lg:py-20">
        <ServiceResults services={services} />
      </Container>
    </div>
  );
}
