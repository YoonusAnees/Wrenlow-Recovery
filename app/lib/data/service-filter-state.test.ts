import { describe, expect, it } from "vitest";

import { updateServiceFilter } from "./service-filter-state";

import type { ServiceFilters } from "./service-filters";

describe("updateServiceFilter", () => {
  it("adds a new filter", () => {
    expect(
      updateServiceFilter({}, "category", "Breakdown")
    ).toEqual({
      category: "Breakdown",
    });
  });

  it("updates an existing filter while preserving others", () => {
    const filters: ServiceFilters = {
      category: "Breakdown",
      vehicle: "Car",
    };

    expect(
      updateServiceFilter(filters, "category", "Accident")
    ).toEqual({
      category: "Accident",
      vehicle: "Car",
    });
  });

  it("removes a filter when its value is undefined", () => {
    const filters: ServiceFilters = {
      category: "Breakdown",
      vehicle: "Car",
    };

    expect(
      updateServiceFilter(filters, "vehicle", undefined)
    ).toEqual({
      category: "Breakdown",
    });
  });

  it("removes a query when the search is cleared", () => {
    const filters: ServiceFilters = {
      category: "Breakdown",
      query: "motorway",
    };

    expect(
      updateServiceFilter(filters, "query", "")
    ).toEqual({
      category: "Breakdown",
    });
  });

  it("preserves whitespace-only search input", () => {
    expect(
      updateServiceFilter({}, "query", "   ")
    ).toEqual({
      query: "   ",
    });
  });

  it("preserves the original search text", () => {
    expect(
      updateServiceFilter({}, "query", "  MOTORWAY  ")
    ).toEqual({
      query: "  MOTORWAY  ",
    });
  });

  it("returns a new object without modifying the original state", () => {
    const filters: ServiceFilters = {
      category: "Breakdown",
      availability: "24/7",
    };

    const original = { ...filters };

    const result = updateServiceFilter(
      filters,
      "availability",
      "scheduled"
    );

    expect(filters).toEqual(original);

    expect(result).not.toBe(filters);

    expect(result.availability).toBe("scheduled");
  });
});