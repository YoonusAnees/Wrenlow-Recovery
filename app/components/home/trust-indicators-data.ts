import type { Service } from "../../lib/data/types/Service";

export type TrustIndicatorId =
  | "availability"
  | "services"
  | "vehicles"
  | "pricing";

export interface TrustIndicator {
  readonly id: TrustIndicatorId;
  readonly title: string;
  readonly description: string;
}

export function getTrustIndicators(
  services: readonly Service[]
): TrustIndicator[] {

  if (services.length === 0) {
    return [];
  }

  const indicators: TrustIndicator[] = [];

  const has24HourAvailability = services.some(
    (service) => service.availability === "24/7"
  );

  if (has24HourAvailability) {
    indicators.push({
      id: "availability",
      title: "24/7 options",
      description:
        "Selected services available around the clock",
    });
  }

  indicators.push({
    id: "services",
    title: `${services.length} recovery ${
      services.length === 1 ? "service" : "services"
    }`,
    description: "Explore our recovery options",
  });

  const vehicleTypes = [
    ...new Set(
      services.flatMap((service) => service.vehicles)
    ),
  ];

  if (vehicleTypes.length > 0) {
    indicators.push({
      id: "vehicles",
      title: `${vehicleTypes.length} vehicle ${
        vehicleTypes.length === 1 ? "type" : "types"
      }`,
      description: vehicleTypes.join(", "),
    });
  }

  const hasValidStartingPrices = services.every(
    (service) =>
      Number.isFinite(service.priceFromGbp) &&
      service.priceFromGbp >= 0
  );

  if (hasValidStartingPrices) {
    indicators.push({
      id: "pricing",
      title: "Starting prices",
      description: "Published service pricing information",
    });
  }

  return indicators;
}