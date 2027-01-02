import { ServiceCard } from "./ServiceCard";
import { ServiceEmptyState } from "./ServiceEmptyState";

import type { Service } from "@/app/lib/data/types/Service";

interface ServiceResultsProps {
  services: readonly Service[];
}

export function ServiceResults({ services }: ServiceResultsProps) {
  return (
    <section
      aria-labelledby="service-results-heading"
      className="min-w-0 space-y-6"
    >
      {/* Results heading and count */}
      <div
        className="
          flex flex-col gap-2
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <h2
          id="service-results-heading"
          className="
            font-heading text-2xl
            font-bold text-primary
            sm:text-3xl
          "
        >
          Available recovery services
        </h2>

        <p className="text-sm text-muted">
          {services.length} {services.length === 1 ? "service" : "services"}
        </p>
      </div>

      {/* Results grid or empty state */}
      {services.length === 0 ? (
        <ServiceEmptyState />
      ) : (
        <ul
          role="list"
          className="
            grid grid-cols-1 gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {services.map((service) => (
            <li key={service.slug} className="min-w-0">
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
