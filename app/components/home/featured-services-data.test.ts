import { describe, expect, it } from "vitest";

import type { Service } from "../../lib/data/types/Service";
import { selectFeaturedServices } from "./featured-services-data";

function createService(slug: string): Service {
  return {
    slug,
    name: slug,
    category: "Breakdown",
    vehicles: ["Car"],
    availability: "24/7",
    priceFromGbp: 50,
    summary: "Example recovery service",
    includes: [],
  };
}

const services: Service[] = [
  createService("car-transport"),
  createService("jump-start"),
  createService("accident-recovery"),
  createService("roadside-breakdown-recovery"),
];

describe("selectFeaturedServices", () => {

  it("returns the default featured services in configured order", () => {
    const results = selectFeaturedServices(services);

    expect(results.map((service) => service.slug)).toEqual([
      "roadside-breakdown-recovery",
      "accident-recovery",
      "car-transport",
    ]);
  });

  it("supports custom featured service selections", () => {
    const results = selectFeaturedServices(services, [
      "jump-start",
      "car-transport",
    ]);

    expect(results.map((service) => service.slug)).toEqual([
      "jump-start",
      "car-transport",
    ]);
  });

  it("removes duplicate featured slugs", () => {
    const results = selectFeaturedServices(services, [
      "jump-start",
      "jump-start",
    ]);

    expect(results).toHaveLength(1);
    expect(results[0].slug).toBe("jump-start");
  });

  it("returns an empty array for an empty selection", () => {
    expect(
      selectFeaturedServices(services, [])
    ).toEqual([]);
  });

  it("throws an error for an unknown featured service", () => {
    expect(() =>
      selectFeaturedServices(services, [
        "unknown-service",
      ])
    ).toThrow(
      "Featured service not found: unknown-service"
    );
  });

});