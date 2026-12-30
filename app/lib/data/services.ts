import data from "./services.json";

import type {
  Service,
  ServiceCategory,
  VehicleType,
} from "./types/Service";

function isServiceCategory(
  value: string
): value is ServiceCategory {
  return (
    value === "Breakdown" ||
    value === "Accident" ||
    value === "Transport" ||
    value === "Commercial"
  );
}

function isVehicleType(
  value: string
): value is VehicleType {
  return (
    value === "Car" ||
    value === "Van" ||
    value === "Motorcycle"
  );
}

export const services: Service[] = data.map((service) => {
  const { category, vehicles } = service;

  if (!isServiceCategory(category)) {
    throw new Error(`Invalid category: ${category}`);
  }

  if (!vehicles.every(isVehicleType)) {
    throw new Error(`Invalid vehicles for ${service.name}`);
  }

  return {
    ...service,
    category,
    vehicles,
  };
});


export function getAllServices(): readonly Service[] {
    return services;
}

export function getServiceBySlug(
  slug: string
): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}

