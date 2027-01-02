"use client";

import { useState } from "react";

import { Container } from "@/app/components/ui/Container";

import { ServiceFilterControls } from "./ServiceFilterControls";
import { ServiceResults } from "./ServiceResults";
import { ServiceSearch } from "./ServiceSearch";

import {
  filterServices,
  type ServiceFilters,
} from "@/app/lib/data/service-filters";

import type { AvailabilityFilter, Service } from "@/app/lib/data/types/Service";

interface ServicesExplorerProps {
  services: readonly Service[];
}

export function ServicesExplorer({ services }: ServicesExplorerProps) {
  const [filters, setFilters] = useState<ServiceFilters>({});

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

  return (
    <div className="bg-surface">
      <Container className="py-12 sm:py-16 lg:py-20">
        {/* Search input */}

        <ServiceSearch
          value={filters.query ?? ""}
          onChange={(query) => {
            setFilters((previous) => ({
              ...previous,
              query,
            }));
          }}
        />

        <div
          className="
            grid
            grid-cols-1
            items-start
            gap-8
            lg:grid-cols-[16rem_minmax(0,1fr)]
            xl:grid-cols-[18rem_minmax(0,1fr)]
            py-4 sm:py-5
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
            onCategoryChange={(category) => {
              setFilters((previous) => ({
                ...previous,
                category,
              }));
            }}
            onVehicleChange={(vehicle) => {
              setFilters((previous) => ({
                ...previous,
                vehicle,
              }));
            }}
            onAvailabilityChange={(availability) => {
              setFilters((previous) => ({
                ...previous,
                availability,
              }));
            }}
            onReset={() => setFilters({})}
          />

          <ServiceResults services={results} />
        </div>
      </Container>
    </div>
  );
}
