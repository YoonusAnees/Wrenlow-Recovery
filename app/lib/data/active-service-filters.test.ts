import { describe, expect, it } from "vitest";

import { getActiveServiceFilters } from "./active-service-filters";

import type { ServiceFilters } from "./service-filters";

describe("getActiveServiceFilters", () => {
  it("returns an empty array when no filters are active", () => {
    expect(getActiveServiceFilters({})).toEqual([]);
  });

  it("ignores empty and whitespace-only queries", () => {
    expect(
      getActiveServiceFilters({ query: "" })
    ).toEqual([]);

    expect(
      getActiveServiceFilters({ query: "   " })
    ).toEqual([]);
  });

  it("returns an active category descriptor", () => {
    expect(
      getActiveServiceFilters({
        category: "Breakdown",
      })
    ).toEqual([
      {
        key: "category",
        label: "Category",
        value: "Breakdown",
      },
    ]);
  });

  it("returns an active vehicle descriptor", () => {
    expect(
      getActiveServiceFilters({
        vehicle: "Car",
      })
    ).toEqual([
      {
        key: "vehicle",
        label: "Vehicle type",
        value: "Car",
      },
    ]);
  });

  it("returns a 24/7 availability descriptor", () => {
    expect(
      getActiveServiceFilters({
        availability: "24/7",
      })
    ).toEqual([
      {
        key: "availability",
        label: "Availability",
        value: "24/7",
      },
    ]);
  });

  it("formats scheduled availability for display", () => {
    expect(
      getActiveServiceFilters({
        availability: "scheduled",
      })
    ).toEqual([
      {
        key: "availability",
        label: "Availability",
        value: "Scheduled",
      },
    ]);
  });

  it("trims search text while preserving capitalization", () => {
    expect(
      getActiveServiceFilters({
        query: "  Motorway  ",
      })
    ).toEqual([
      {
        key: "query",
        label: "Search",
        value: "Motorway",
      },
    ]);
  });

  it("returns all active filters in a predictable order", () => {
    const filters: ServiceFilters = {
      category: "Breakdown",
      vehicle: "Car",
      availability: "24/7",
      query: "recovery",
    };

    const result = getActiveServiceFilters(filters);

    expect(result).toHaveLength(4);

    expect(result.map((filter) => filter.key)).toEqual([
      "category",
      "vehicle",
      "availability",
      "query",
    ]);
  });

  it("does not modify the original filter state", () => {
    const filters: ServiceFilters = {
      category: "Breakdown",
      query: "  Motorway  ",
    };

    const originalFilters = { ...filters };

    getActiveServiceFilters(filters);

    expect(filters).toEqual(originalFilters);
  });
});