import type { ServiceFilters } from "./service-filters";

export type ActiveFilterKey = keyof ServiceFilters;

export interface ActiveServiceFilter {
  key: ActiveFilterKey;
  label: string;
  value: string;
}

export function getActiveServiceFilters(
  filters: Readonly<ServiceFilters>
): readonly ActiveServiceFilter[] {
  const activeFilters: ActiveServiceFilter[] = [];

  if (filters.category !== undefined) {
    activeFilters.push({
      key: "category",
      label: "Category",
      value: filters.category,
    });
  }

  if (filters.vehicle !== undefined) {
    activeFilters.push({
      key: "vehicle",
      label: "Vehicle type",
      value: filters.vehicle,
    });
  }

  if (filters.availability !== undefined) {
    activeFilters.push({
      key: "availability",
      label: "Availability",
      value:
        filters.availability === "24/7"
          ? "24/7"
          : "Scheduled",
    });
  }

  const query = filters.query?.trim() ?? "";

  if (query !== "") {
    activeFilters.push({
      key: "query",
      label: "Search",
      value: query,
    });
  }

  return activeFilters;
}