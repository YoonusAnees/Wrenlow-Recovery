import { describe, it, expect } from "vitest";

import { navigationItems } from "./navigation";
import { getNavigationState } from "./navigation-match";

const [home, services] = navigationItems;

describe("getNavigationState", () => {

  it("matches the homepage exactly", () => {
    expect(getNavigationState("/", home))
      .toBe("page");
  });

  it("does not activate Home on other routes", () => {
    expect(getNavigationState("/services", home))
      .toBe("inactive");
  });

  it("does not activate Services on the homepage", () => {
    expect(getNavigationState("/", services))
      .toBe("inactive");
  });

  it("matches the services page exactly", () => {
    expect(getNavigationState("/services", services))
      .toBe("page");
  });

  it("handles trailing slashes", () => {
    expect(getNavigationState("/services/", services))
      .toBe("page");
  });

  it("matches nested service detail routes", () => {
    expect(
      getNavigationState(
        "/services/jump-start",
        services
      )
    ).toBe("section");
  });

  it("handles trailing slashes on nested routes", () => {
    expect(
      getNavigationState(
        "/services/jump-start/",
        services
      )
    ).toBe("section");
  });

  it("rejects unrelated routes with similar prefixes", () => {
    expect(
      getNavigationState("/services-extra", services)
    ).toBe("inactive");
  });

  it("does not treat the root route as a catch-all section", () => {
    expect(
      getNavigationState("/services", {
        label: "Home",
        href: "/",
        match: "section",
      })
    ).toBe("inactive");
  });

});