import { describe, expect, it } from "vitest";

import {
  formatServiceResultSummary,
} from "./service-result-summary";

describe("formatServiceResultSummary", () => {
  it("formats the complete service catalogue", () => {
    expect(
      formatServiceResultSummary(12, 12)
    ).toBe("12 services");
  });

  it("formats partial results", () => {
    expect(
      formatServiceResultSummary(3, 12)
    ).toBe("Showing 3 of 12 services");
  });

  it("formats a single matching service", () => {
    expect(
      formatServiceResultSummary(1, 12)
    ).toBe("Showing 1 of 12 services");
  });

  it("formats zero matching services", () => {
    expect(
      formatServiceResultSummary(0, 12)
    ).toBe("Showing 0 of 12 services");
  });

  it("uses singular wording for a single-service catalogue", () => {
    expect(
      formatServiceResultSummary(1, 1)
    ).toBe("1 service");
  });

  it("handles no matches in a single-service catalogue", () => {
    expect(
      formatServiceResultSummary(0, 1)
    ).toBe("Showing 0 of 1 service");
  });

  it("handles an empty catalogue", () => {
    expect(
      formatServiceResultSummary(0, 0)
    ).toBe("0 services");
  });
});