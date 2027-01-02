import type { ServiceFilters } from "./service-filters";

export function updateServiceFilter<
  K extends keyof ServiceFilters
>(
  filters: Readonly<ServiceFilters>,
  key: K,
  value: ServiceFilters[K]
): ServiceFilters {
  const next: ServiceFilters = {
    ...filters,
  };

  if (value === undefined || value === "") {
    delete next[key];
  } else {
    next[key] = value;
  }

  return next;
}