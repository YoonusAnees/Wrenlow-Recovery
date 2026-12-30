import { describe, it, expect } from "vitest";

import { filterServices } from "./service-filters";
import { testServices } from "./service-fixtures";

describe("filterServices", () => {

 describe("Default behaviour", () => {

  it("returns all services when filters are omitted", () => {
    const results = filterServices(testServices);

    expect(results).toEqual(testServices);
  });

  it("returns all services when filters are empty", () => {
    const results = filterServices(testServices, {});

    expect(results).toEqual(testServices);
  });

});


describe("Category filtering", () => {

  it("returns Breakdown services", () => {
    const results = filterServices(testServices, {
      category: "Breakdown",
    });

    expect(results.map(service => service.slug)).toEqual([
      "roadside-recovery",
      "jump-start",
      "battery-replacement",
    ]);
  });

  it("returns Accident services", () => {
    const results = filterServices(testServices, {
      category: "Accident",
    });

    expect(results.map(service => service.slug)).toEqual([
      "accident-storage",
    ]);
  });

  it("returns Transport services", () => {
    const results = filterServices(testServices, {
      category: "Transport",
    });

    expect(results.map(service => service.slug)).toEqual([
      "car-transport",
    ]);
  });

  it("returns Commercial services", () => {
    const results = filterServices(testServices, {
      category: "Commercial",
    });

    expect(results.map(service => service.slug)).toEqual([
      "commercial-recovery",
    ]);
  });

});


describe("Vehicle filtering", () => {

  it("returns services that support cars", () => {
    const results = filterServices(testServices, {
      vehicle: "Car",
    });

    expect(results.map(service => service.slug)).toEqual([
      "roadside-recovery",
      "jump-start",
      "battery-replacement",
      "accident-storage",
      "car-transport",
    ]);
  });

  it("returns services that support vans", () => {
    const results = filterServices(testServices, {
      vehicle: "Van",
    });

    expect(results.map(service => service.slug)).toEqual([
      "roadside-recovery",
      "jump-start",
      "battery-replacement",
      "commercial-recovery",
    ]);
  });

  it("returns services that support motorcycles", () => {
    const results = filterServices(testServices, {
      vehicle: "Motorcycle",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
      "accident-storage",
    ]);
  });

});

describe("Text search", () => {

  it("searches by service name", () => {
    const results = filterServices(testServices, {
      query: "Jump start",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
    ]);
  });

  it("searches by service summary", () => {
    const results = filterServices(testServices, {
      query: "emergency roadside assistance",
    });

    expect(results.map(service => service.slug)).toEqual([
      "roadside-recovery",
    ]);
  });

  it("searches by category", () => {
    const results = filterServices(testServices, {
      query: "Breakdown",
    });

    expect(results.map(service => service.slug)).toEqual([
      "roadside-recovery",
      "jump-start",
      "battery-replacement",
    ]);
  });

  it("searches by vehicle type", () => {
    const results = filterServices(testServices, {
      query: "Motorcycle",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
      "accident-storage",
    ]);
  });

  it("searches included service items", () => {
    const results = filterServices(testServices, {
      query: "charging test",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
    ]);
  });

  it("supports partial text matching", () => {
    const results = filterServices(testServices, {
      query: "jump",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
    ]);
  });

});

describe("String normalization", () => {

  it("performs case-insensitive searches", () => {
    const results = filterServices(testServices, {
      query: "JUMP START",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
    ]);
  });

  it("removes leading and trailing whitespace", () => {
    const results = filterServices(testServices, {
      query: "   jump start   ",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
    ]);
  });

  it("handles mixed case and whitespace together", () => {
    const results = filterServices(testServices, {
      query: "   BaTtErY   ",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
      "battery-replacement",
    ]);
  });

  it("returns all services for an empty search", () => {
    const results = filterServices(testServices, {
      query: "",
    });

    expect(results).toEqual(testServices);
  });

  it("returns all services for whitespace-only searches", () => {
    const results = filterServices(testServices, {
      query: "     ",
    });

    expect(results).toEqual(testServices);
  });

});

describe("Availability filtering", () => {

  it("returns only 24/7 services", () => {
    const results = filterServices(testServices, {
      availability: "24/7",
    });

    expect(results.map(service => service.slug)).toEqual([
      "roadside-recovery",
      "jump-start",
      "commercial-recovery",
    ]);
  });

  it("returns only scheduled services", () => {
    const results = filterServices(testServices, {
      availability: "scheduled",
    });

    expect(results.map(service => service.slug)).toEqual([
      "battery-replacement",
      "accident-storage",
      "car-transport",
    ]);
  });

});

describe("Combined filtering", () => {

  it("combines category and vehicle filters", () => {
    const results = filterServices(testServices, {
      category: "Breakdown",
      vehicle: "Motorcycle",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
    ]);
  });

  it("combines category and availability filters", () => {
    const results = filterServices(testServices, {
      category: "Breakdown",
      availability: "scheduled",
    });

    expect(results.map(service => service.slug)).toEqual([
      "battery-replacement",
    ]);
  });

  it("combines all four filters using AND logic", () => {
    const results = filterServices(testServices, {
      category: "Breakdown",
      vehicle: "Motorcycle",
      query: "BATTERY",
      availability: "24/7",
    });

    expect(results.map(service => service.slug)).toEqual([
      "jump-start",
    ]);
  });

  it("returns no results when combined filters conflict", () => {
    const results = filterServices(testServices, {
      category: "Transport",
      vehicle: "Van",
    });

    expect(results).toEqual([]);
  });

});

describe("Edge cases", () => {

  it("returns an empty array when search finds no match", () => {
    const results = filterServices(testServices, {
      query: "airplane",
    });

    expect(results).toEqual([]);
  });

  it("handles an empty service array", () => {
    const results = filterServices([], {});

    expect(results).toEqual([]);
  });

  it("handles an empty service array with active filters", () => {
    const results = filterServices([], {
      category: "Breakdown",
      vehicle: "Car",
    });

    expect(results).toEqual([]);
  });

  it("returns all services after filters are reset", () => {
    const filteredResults = filterServices(testServices, {
      category: "Accident",
    });

    expect(filteredResults).toHaveLength(1);

    const resetResults = filterServices(testServices, {});

    expect(resetResults).toEqual(testServices);
  });

});

describe("Data immutability", () => {

  it("does not modify the original service data", () => {
    const services = structuredClone(testServices);
    const original = structuredClone(services);

    filterServices(services, {
      category: "Breakdown",
      vehicle: "Car",
    });

    expect(services).toEqual(original);
  });

  it("returns a new array rather than the original array", () => {
    const results = filterServices(testServices, {});

    expect(results).not.toBe(testServices);
    expect(results).toEqual(testServices);
  });

});

});