"use client";

import { useRef, useState } from "react";

import { Container } from "@/app/components/ui/Container";

import { ServiceFilterControls } from "./ServiceFilterControls";
import { ServiceResults } from "./ServiceResults";
import { ServiceSearch } from "./ServiceSearch";
import { ActiveFilterChips } from "./ActiveFilterChips";

import {
  filterServices,
  type ServiceFilters,
} from "@/app/lib/data/service-filters";

import type { AvailabilityFilter, Service } from "@/app/lib/data/types/Service";

import {
  getActiveServiceFilters,
  type ActiveFilterKey,
} from "@/app/lib/data/active-service-filters";

import { updateServiceFilter } from "@/app/lib/data/service-filter-state";

interface ServicesExplorerProps {
  services: readonly Service[];
}

export function ServicesExplorer({ services }: ServicesExplorerProps) {
  const [filters, setFilters] = useState<ServiceFilters>({});

  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = Array.from(
    new Set(services.map((service) => service.category)),
  );

  const vehicles = Array.from(
    new Set(services.flatMap((service) => service.vehicles)),
  );

  const availabilities = Array.from(
    new Set(
      services.map(
        (service): AvailabilityFilter =>
          service.availability === "24/7" ? "24/7" : "scheduled",
      ),
    ),
  );

  const results = filterServices(services, filters);

  const activeFilters = getActiveServiceFilters(filters);

  const activeDropdownFilterCount = activeFilters.filter(
    (filter) => filter.key !== "query",
  ).length;

  function handleRemoveFilter(key: ActiveFilterKey) {
    updateFilter(key, undefined);
  }

  function handleResetFilters() {
    setFilters({});
  }

  function focusSearchInput() {
    searchInputRef.current?.focus();
  }

  function updateFilter<K extends keyof ServiceFilters>(
    key: K,
    value: ServiceFilters[K],
  ) {
    setFilters((previous) => updateServiceFilter(previous, key, value));
  }

  function handleEmptyStateReset() {
    focusSearchInput();

    handleResetFilters();
  }

  return (
    <div className="bg-surface">
      <Container className="py-12 sm:py-16 lg:py-20">
        {/* Search input */}

        <ServiceSearch
          inputRef={searchInputRef}
          value={filters.query ?? ""}
          onChange={(query) => updateFilter("query", query)}
        />

        <ActiveFilterChips
          filters={activeFilters}
          onRemove={handleRemoveFilter}
          onClearAll={handleResetFilters}
          onFocusFallback={focusSearchInput}
        />

        <div
          className="
            grid
            grid-cols-1
            items-start
            gap-8
            lg:grid-cols-[16rem_minmax(0,1fr)]
            xl:grid-cols-[18rem_minmax(0,1fr)]
            lg:py-10
          "
        >
          <ServiceFilterControls
            categories={categories}
            vehicles={vehicles}
            availabilities={availabilities}
            category={filters.category}
            vehicle={filters.vehicle}
            availability={filters.availability}
            activeFilterCount={activeDropdownFilterCount}
            onCategoryChange={(category) => updateFilter("category", category)}
            onVehicleChange={(vehicle) => updateFilter("vehicle", vehicle)}
            onAvailabilityChange={(availability) =>
              updateFilter("availability", availability)
            }
            onReset={handleResetFilters}
          />

          <ServiceResults
            services={results}
            totalCount={services.length}
            onResetFilters={handleEmptyStateReset}
        />
        </div>
      </Container>
    </div>
  );
}
