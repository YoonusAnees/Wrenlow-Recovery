import { describe, expect, it } from "vitest";

import type { Service } from "../../lib/data/types/Service";
import { getTrustIndicators } from "./trust-indicators-data";

const baseService: Service = {
  slug: "example-recovery",
  name: "Example Recovery",
  category: "Breakdown",
  vehicles: ["Car", "Van"],
  availability: "24/7",
  priceFromGbp: 50,
  summary: "Example recovery service",
  includes: [],
};

describe("getTrustIndicators", () => {

  it("returns no indicators for an empty catalogue", () => {
    expect(getTrustIndicators([])).toEqual([]);
  });

  it("generates indicators from multiple services", () => {
    const services: Service[] = [
      baseService,
      {
        ...baseService,
        slug: "example-transport",
        vehicles: ["Car", "Motorcycle"],
        availability: "Scheduled",
      },
    ];

    const results = getTrustIndicators(services);

    expect(results.map((item) => item.id)).toEqual([
      "availability",
      "services",
      "vehicles",
      "pricing",
    ]);

    expect(
      results.find((item) => item.id === "services")?.title
    ).toBe("2 recovery services");

    expect(
      results.find((item) => item.id === "vehicles")?.title
    ).toBe("3 vehicle types");

    expect(
      results.find((item) => item.id === "vehicles")
        ?.description
    ).toBe("Car, Van, Motorcycle");
  });

  it("handles singular service and vehicle labels", () => {
    const results = getTrustIndicators([
      {
        ...baseService,
        vehicles: ["Car"],
        availability: "Scheduled",
      },
    ]);

    expect(
      results.find((item) => item.id === "services")?.title
    ).toBe("1 recovery service");

    expect(
      results.find((item) => item.id === "vehicles")?.title
    ).toBe("1 vehicle type");

    expect(
      results.some((item) => item.id === "availability")
    ).toBe(false);
  });

  it("omits the vehicle indicator when no vehicles are listed", () => {
    const results = getTrustIndicators([
      {
        ...baseService,
        vehicles: [],
      },
    ]);

    expect(
      results.some((item) => item.id === "vehicles")
    ).toBe(false);
  });

  it.each([NaN, Infinity, -1])(
    "omits pricing when a starting price is invalid: %s",
    (priceFromGbp) => {
      const results = getTrustIndicators([
        {
          ...baseService,
          priceFromGbp,
        },
      ]);

      expect(
        results.some((item) => item.id === "pricing")
      ).toBe(false);
    }
  );

});