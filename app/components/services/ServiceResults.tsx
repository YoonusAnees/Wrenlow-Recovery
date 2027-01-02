import { ServiceCard } from "./ServiceCard";
import { ServiceEmptyState } from "./ServiceEmptyState";

import { formatServiceResultSummary } from "@/app/lib/data/service-result-summary";

import type { Service } from "@/app/lib/data/types/Service";

interface ServiceResultsProps {
  services: readonly Service[];
  totalCount: number;
  onResetFilters: () => void;
}

export function ServiceResults({
  services,
  totalCount,
  onResetFilters,
}: ServiceResultsProps) {
  const summary = formatServiceResultSummary(services.length, totalCount);

  return (
    <section
      aria-labelledby="service-results-heading"
      className="min-w-0 space-y-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="service-results-heading"
          className="font-heading text-2xl font-bold text-primary sm:text-3xl"
        >
          Available recovery services
        </h2>

        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="text-sm text-muted"
        >
          {summary}
        </p>
      </div>

      {services.length === 0 ? (
        totalCount === 0 ? (
          <ServiceEmptyState reason="empty-catalogue" />
        ) : (
          <ServiceEmptyState reason="no-matches" onReset={onResetFilters} />
        )
      ) : (
        <ul role="list" className="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
