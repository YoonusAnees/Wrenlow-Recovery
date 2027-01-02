import { test, expect, type Page } from "@playwright/test";

import AxeBuilder from "@axe-core/playwright";

import serviceData from "../app/lib/data/services.json";

type ServiceRecord = (typeof serviceData)[number];

// Reusable locator helpers

function getFilterPanel(page: Page) {
  return page.getByRole("complementary", {
    name: "Service filters",
  });
}

function getResults(page: Page) {
  return page.getByRole("region", {
    name: "Available recovery services",
  });
}

// Reusable result assertion

async function expectServiceResults(
  page: Page,
  expectedServices: readonly ServiceRecord[]
) {
  const results = getResults(page);

  await expect(
    results.getByRole("article")
  ).toHaveCount(expectedServices.length);

  const totalCount = serviceData.length;
  const serviceLabel = totalCount === 1 ? "service" : "services";

  const resultCount =
    expectedServices.length === totalCount
      ? `${totalCount} ${serviceLabel}`
      : `Showing ${expectedServices.length} of ${totalCount} ${serviceLabel}`;

  const status = results.getByRole("status");

  await expect(status).toHaveCount(1);
  await expect(status).toBeVisible();
  await expect(status).toHaveText(resultCount);
  await expect(status).toHaveAttribute("aria-live", "polite");
  await expect(status).toHaveAttribute("aria-atomic", "true");

  for (const service of expectedServices) {
    await expect(
      results.getByRole("link", {
        name: `View service: ${service.name}`,
        exact: true,
      })
    ).toBeVisible();
  }
}

test.describe("Service Filters", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/services/");
  });

  test.describe("Desktop filtering", () => {
    test.use({
      viewport: {
        width: 1280,
        height: 800,
      },
    });

    test("displays the desktop filter sidebar", async ({ page }) => {
      const filters = getFilterPanel(page);

      await expect(filters).toBeVisible();

      await expect(
        filters.getByRole("combobox", { name: "Category" })
      ).toBeVisible();

      await expect(
        filters.getByRole("combobox", { name: "Vehicle type" })
      ).toBeVisible();

      await expect(
        filters.getByRole("combobox", { name: "Availability" })
      ).toBeVisible();

      await expect(
        filters.getByRole("button", { name: "Reset filters" })
      ).toBeVisible();

      await expect(
        filters.getByRole("button", {
          name: /^Filters(?: \d+)?$/,
        })
      ).toBeHidden();

      await expectServiceResults(page, serviceData);
    });

    test("filters services by category", async ({ page }) => {
      const filters = getFilterPanel(page);

      await filters
        .getByRole("combobox", { name: "Category" })
        .selectOption("Breakdown");

      const expectedServices = serviceData.filter(
        (service) => service.category === "Breakdown"
      );

      await expectServiceResults(page, expectedServices);
    });

    test("filters services by vehicle type", async ({ page }) => {
      const filters = getFilterPanel(page);

      await filters
        .getByRole("combobox", { name: "Vehicle type" })
        .selectOption("Car");

      const expectedServices = serviceData.filter(
        (service) => service.vehicles.includes("Car")
      );

      await expectServiceResults(page, expectedServices);
    });

    test("filters services by availability", async ({ page }) => {
      const filters = getFilterPanel(page);

      await filters
        .getByRole("combobox", { name: "Availability" })
        .selectOption("24/7");

      const expectedServices = serviceData.filter(
        (service) => service.availability === "24/7"
      );

      await expectServiceResults(page, expectedServices);
    });

    test("combines multiple filters", async ({ page }) => {
      const filters = getFilterPanel(page);

      await filters
        .getByRole("combobox", { name: "Category" })
        .selectOption("Breakdown");

      await filters
        .getByRole("combobox", { name: "Vehicle type" })
        .selectOption("Car");

      await filters
        .getByRole("combobox", { name: "Availability" })
        .selectOption("24/7");

      const expectedServices = serviceData.filter(
        (service) =>
          service.category === "Breakdown" &&
          service.vehicles.includes("Car") &&
          service.availability === "24/7"
      );

      await expectServiceResults(page, expectedServices);
    });

    test("resets all filters and restores services", async ({ page }) => {
      const filters = getFilterPanel(page);

      const category = filters.getByRole("combobox", {
        name: "Category",
      });

      const vehicle = filters.getByRole("combobox", {
        name: "Vehicle type",
      });

      const availability = filters.getByRole("combobox", {
        name: "Availability",
      });

      await category.selectOption("Breakdown");
      await vehicle.selectOption("Car");
      await availability.selectOption("24/7");

      await filters
        .getByRole("button", { name: "Reset filters" })
        .click();

      await expect(category).toHaveValue("");
      await expect(vehicle).toHaveValue("");
      await expect(availability).toHaveValue("");

      await expectServiceResults(page, serviceData);
    });

    test("has no detectable desktop filter accessibility violations", async ({
      page,
    }) => {
      await expect(
        getFilterPanel(page).getByRole("combobox", {
          name: "Category",
        })
      ).toBeVisible();

      const results = await new AxeBuilder({ page })
        .include('aside[aria-label="Service filters"]')
        .withTags([
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
        ])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });

  test.describe("Mobile filtering", () => {
    test.use({
      viewport: {
        width: 375,
        height: 812,
      },
    });

    test("expands and collapses filters while preserving selection", async ({
      page,
    }) => {
      const filters = getFilterPanel(page);

      const toggle = filters.getByRole("button", {
          name: /^Filters(?: \d+)?$/,
      });

      const category = filters.getByRole("combobox", {
        name: "Category",
      });

      await expect(toggle).toBeVisible();

      await expect(toggle).toHaveAttribute(
        "aria-expanded",
        "false"
      );

      await expect(category).toBeHidden();

      // Open the filter panel

      await toggle.click();

      await expect(toggle).toHaveAttribute(
        "aria-expanded",
        "true"
      );

      await expect(category).toBeVisible();

      // Apply a filter

      await category.selectOption("Breakdown");

      const expectedServices = serviceData.filter(
        (service) => service.category === "Breakdown"
      );

      await expectServiceResults(page, expectedServices);

      // Collapse the filter panel

      await toggle.click();

      await expect(toggle).toHaveAttribute(
        "aria-expanded",
        "false"
      );

      await expect(category).toBeHidden();

      // Filtered results should remain unchanged

      await expectServiceResults(page, expectedServices);

      // Reopen the panel

      await toggle.click();

      await expect(category).toHaveValue("Breakdown");
    });

    test("supports keyboard navigation", async ({ page }) => {
      const filters = getFilterPanel(page);

      const toggle = filters.getByRole("button", {
        name: /^Filters(?: \d+)?$/,
      });

      await toggle.focus();

      await expect(toggle).toBeFocused();

      // Expand with Enter

      await page.keyboard.press("Enter");

      await expect(toggle).toHaveAttribute(
        "aria-expanded",
        "true"
      );

      // Navigate between dropdowns using Tab

      await page.keyboard.press("Tab");

      await expect(
        filters.getByRole("combobox", { name: "Category" })
      ).toBeFocused();

      await page.keyboard.press("Tab");

      await expect(
        filters.getByRole("combobox", { name: "Vehicle type" })
      ).toBeFocused();

      await page.keyboard.press("Tab");

      await expect(
        filters.getByRole("combobox", { name: "Availability" })
      ).toBeFocused();

      await page.keyboard.press("Tab");

      await expect(
        filters.getByRole("button", { name: "Reset filters" })
      ).toBeFocused();

      // Collapse using the Space key

      await toggle.focus();

      await page.keyboard.press("Space");

      await expect(toggle).toHaveAttribute(
        "aria-expanded",
        "false"
      );
    });

    test("has no detectable mobile filter accessibility violations", async ({
      page,
    }) => {
      const filters = getFilterPanel(page);

      await filters
        .getByRole("button", {
          name: /^Filters(?: \d+)?$/,
        })
        .click();

      await expect(
        filters.getByRole("combobox", { name: "Category" })
      ).toBeVisible();

      const results = await new AxeBuilder({ page })
        .include('aside[aria-label="Service filters"]')
        .withTags([
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
        ])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });
});

function getSearchInput(page: Page) {
  return page.getByRole("searchbox", {
    name: "Search services",
  });
}

function matchesSearch(
  service: ServiceRecord,
  query: string
): boolean {
  const normalizedQuery = query.trim().toLowerCase();

  const searchableFields = [
    service.name,
    service.summary,
    service.category,
    ...service.vehicles,
    ...service.includes,
  ];

  return searchableFields.some((field) =>
    field.toLowerCase().trim().includes(normalizedQuery)
  );
}


test.describe("Service search", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/services/");
  });

  test.describe("Desktop search", () => {
    test.use({
      viewport: {
        width: 1280,
        height: 800,
      },
    });

    test("updates service results during live search", async ({
      page,
    }) => {
      const search = getSearchInput(page);

      await expect(search).toBeVisible();

      await search.fill("motor");

      await expectServiceResults(
        page,
        serviceData.filter((service) =>
          matchesSearch(service, "motor")
        )
      );

      await search.fill("motorway");

      await expectServiceResults(
        page,
        serviceData.filter((service) =>
          matchesSearch(service, "motorway")
        )
      );
    });

    test("supports case-insensitive search and whitespace normalization", async ({
      page,
    }) => {
      const search = getSearchInput(page);

      const expectedServices = serviceData.filter(
        (service) => matchesSearch(service, "motorway")
      );

      await search.fill("motorway");

      await expectServiceResults(page, expectedServices);

      await search.fill("  MOTORWAY  ");

      await expectServiceResults(page, expectedServices);

      // Preserve the original text entered by the user.
      await expect(search).toHaveValue("  MOTORWAY  ");
    });

    test("returns all services for a whitespace-only search", async ({
      page,
    }) => {
      const search = getSearchInput(page);

      await search.fill("   ");

      await expect(search).toHaveValue("   ");

      await expectServiceResults(page, serviceData);
    });

    test("combines search with category, vehicle and availability filters", async ({
      page,
    }) => {
      const search = getSearchInput(page);
      const filters = getFilterPanel(page);

      await search.fill("recovery");

      await filters
        .getByRole("combobox", { name: "Category" })
        .selectOption("Breakdown");

      await filters
        .getByRole("combobox", { name: "Vehicle type" })
        .selectOption("Car");

      const availability = filters.getByRole("combobox", {
        name: "Availability",
      });

      await availability.selectOption("24/7");

      const expectedEmergencyServices = serviceData.filter(
        (service) =>
          matchesSearch(service, "recovery") &&
          service.category === "Breakdown" &&
          service.vehicles.includes("Car") &&
          service.availability === "24/7"
      );

      await expectServiceResults(
        page,
        expectedEmergencyServices
      );

      // Check the normalized scheduled availability option.

      await availability.selectOption("scheduled");

      const expectedScheduledServices = serviceData.filter(
        (service) =>
          matchesSearch(service, "recovery") &&
          service.category === "Breakdown" &&
          service.vehicles.includes("Car") &&
          service.availability !== "24/7"
      );

      await expectServiceResults(
        page,
        expectedScheduledServices
      );
    });

    test("clears search using the keyboard while preserving filters and focus", async ({
      page,
    }) => {
      const search = getSearchInput(page);
      const filters = getFilterPanel(page);

      const category = filters.getByRole("combobox", {
        name: "Category",
      });

      const vehicle = filters.getByRole("combobox", {
        name: "Vehicle type",
      });

      const availability = filters.getByRole("combobox", {
        name: "Availability",
      });

      await category.selectOption("Breakdown");
      await vehicle.selectOption("Car");
      await availability.selectOption("24/7");

      await search.fill("motorway");

      const clearButton = page.getByRole("button", {
        name: "Clear search",
        exact: true,
      });

      await expect(clearButton).toBeVisible();

      await search.focus();

      await page.keyboard.press("Tab");

      await expect(clearButton).toBeFocused();

      await page.keyboard.press("Enter");

      await expect(search).toHaveValue("");
      await expect(search).toBeFocused();
      await expect(clearButton).toBeHidden();

      await expect(category).toHaveValue("Breakdown");
      await expect(vehicle).toHaveValue("Car");
      await expect(availability).toHaveValue("24/7");

      const expectedServices = serviceData.filter(
        (service) =>
          service.category === "Breakdown" &&
          service.vehicles.includes("Car") &&
          service.availability === "24/7"
      );

      await expectServiceResults(page, expectedServices);
    });

    test("resets search and all selected filters", async ({
      page,
    }) => {
      const search = getSearchInput(page);
      const filters = getFilterPanel(page);

      const category = filters.getByRole("combobox", {
        name: "Category",
      });

      const vehicle = filters.getByRole("combobox", {
        name: "Vehicle type",
      });

      const availability = filters.getByRole("combobox", {
        name: "Availability",
      });

      await search.fill("recovery");

      await category.selectOption("Breakdown");
      await vehicle.selectOption("Car");
      await availability.selectOption("24/7");

      await filters
        .getByRole("button", { name: "Reset filters" })
        .click();

      await expect(search).toHaveValue("");
      await expect(category).toHaveValue("");
      await expect(vehicle).toHaveValue("");
      await expect(availability).toHaveValue("");

      await expectServiceResults(page, serviceData);
    });

    test("displays an empty state when no services match", async ({
      page,
    }) => {
      const search = getSearchInput(page);

      await search.fill("zzz_no_matching_service_123");

      await expectServiceResults(page, []);

      await expect(
        getResults(page).getByRole("heading", {
          name: "No services found",
        })
      ).toBeVisible();

      await expect(
        getResults(page).getByText(
          /Try changing your search term or adjusting your filters/i
        )
      ).toBeVisible();

      // Verify that users can recover from an empty state.

      await page
        .getByRole("button", { name: "Clear search" })
        .click();

      await expectServiceResults(page, serviceData);

      await expect(
        getResults(page).getByRole("heading", {
          name: "No services found",
        })
      ).toBeHidden();
    });

    test("has no detectable desktop search accessibility violations", async ({
      page,
    }) => {
      const search = getSearchInput(page);

      await search.fill("motorway");

      await expect(
        page.getByRole("button", {
          name: "Clear search",
        })
      ).toBeVisible();

      const results = await new AxeBuilder({ page })
        .include("main")
        .withTags([
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
        ])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });

  test.describe("Mobile search", () => {
    test.use({
      viewport: {
        width: 375,
        height: 812,
      },
    });

    test("supports search while the mobile filter panel is collapsed", async ({
      page,
    }) => {
      const search = getSearchInput(page);
      const filters = getFilterPanel(page);

      const toggle = filters.getByRole("button", {
        name: /^Filters(?: \d+)?$/,
      });

      await expect(toggle).toHaveAttribute(
        "aria-expanded",
        "false"
      );

      await expect(search).toBeVisible();

      await search.fill("motorway");

      const expectedServices = serviceData.filter(
        (service) => matchesSearch(service, "motorway")
      );

      await expectServiceResults(page, expectedServices);

      await expect(toggle).toHaveAttribute(
        "aria-expanded",
        "false"
      );

      await page
        .getByRole("button", { name: "Clear search" })
        .click();

      await expect(search).toHaveValue("");
      await expect(search).toBeFocused();

      await expectServiceResults(page, serviceData);
    });

    test("has no detectable mobile search accessibility violations", async ({
      page,
    }) => {
      await getSearchInput(page).fill("motorway");

      await expect(
        page.getByRole("button", {
          name: "Clear search",
        })
      ).toBeVisible();

      const results = await new AxeBuilder({ page })
        .include("main")
        .withTags([
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
        ])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });
});

function getActiveFilterRegion(page: Page) {
  return page.getByRole("region", {
    name: "Active filters",
    exact: true,
  });
}

function getRemoveChip(page: Page, label: string) {
  return getActiveFilterRegion(page).getByRole("button", {
    name: `Remove ${label}`,
    exact: true,
  });
}

async function applyAllChipFilters(
  page: Page,
  query = "motorway",
  availability: "24/7" | "scheduled" = "24/7"
) {
  const filters = getFilterPanel(page);

  await filters
    .getByRole("combobox", { name: "Category" })
    .selectOption("Breakdown");

  await filters
    .getByRole("combobox", { name: "Vehicle type" })
    .selectOption("Car");

  await filters
    .getByRole("combobox", { name: "Availability" })
    .selectOption(availability);

  await getSearchInput(page).fill(query);
}

async function expectActiveFilterCount(
  page: Page,
  count: number
) {
  const region = getActiveFilterRegion(page);

  if (count === 0) {
    await expect(region).toBeHidden();
    return;
  }

  await expect(region).toBeVisible();

  await expect(
    region.getByRole("listitem")
  ).toHaveCount(count);

  await expect(
    region.getByRole("heading")
  ).toHaveText(
    new RegExp(`Active filters\\s*${count}$`)
  );


  
}


test.describe("Active filter chips", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/services/");
  });

  test.describe("Desktop chips", () => {
    test.use({
      viewport: {
        width: 1280,
        height: 800,
      },
    });

    test("does not display chips for inactive filters", async ({ page }) => {
      await expectActiveFilterCount(page, 0);

      await getSearchInput(page).fill("   ");

      await expectActiveFilterCount(page, 0);

      await expectServiceResults(page, serviceData);
    });

    test("displays all active filter chips and the correct count", async ({
      page,
    }) => {
      await applyAllChipFilters(page, "  MOTORWAY  ", "scheduled");

      await expectActiveFilterCount(page, 4);

      await expect(
        getRemoveChip(page, "Category: Breakdown")
      ).toBeVisible();

      await expect(
        getRemoveChip(page, "Vehicle type: Car")
      ).toBeVisible();

      await expect(
        getRemoveChip(page, "Availability: Scheduled")
      ).toBeVisible();

      await expect(
        getRemoveChip(page, "Search: MOTORWAY")
      ).toBeVisible();

      await expect(getSearchInput(page)).toHaveValue("  MOTORWAY  ");
    });

    test("removes the category filter while preserving other filters", async ({
      page,
    }) => {
      await applyAllChipFilters(page);

      const filters = getFilterPanel(page);

      await getRemoveChip(page, "Category: Breakdown").click();

      await expect(
        filters.getByRole("combobox", {
          name: "Category",
        })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", {
          name: "Vehicle type",
        })
      ).toHaveValue("Car");

      await expect(
        filters.getByRole("combobox", {
          name: "Availability",
        })
      ).toHaveValue("24/7");

      await expect(getSearchInput(page)).toHaveValue("motorway");

      await expectActiveFilterCount(page, 3);

      await expect(
        getRemoveChip(page, "Category: Breakdown")
      ).toBeHidden();

      const expectedServices = serviceData.filter(
        (service) =>
          service.vehicles.includes("Car") &&
          service.availability === "24/7" &&
          matchesSearch(service, "motorway")
      );

      await expectServiceResults(page, expectedServices);
    });

    test("removes the vehicle filter while preserving other filters", async ({
      page,
    }) => {
      await applyAllChipFilters(page);

      const filters = getFilterPanel(page);

      await getRemoveChip(page, "Vehicle type: Car").click();

      await expect(
        filters.getByRole("combobox", {
          name: "Vehicle type",
        })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", {
          name: "Category",
        })
      ).toHaveValue("Breakdown");

      await expect(
        filters.getByRole("combobox", {
          name: "Availability",
        })
      ).toHaveValue("24/7");

      await expect(getSearchInput(page)).toHaveValue("motorway");

      await expectActiveFilterCount(page, 3);

      await expect(
        getRemoveChip(page, "Vehicle type: Car")
      ).toBeHidden();

      const expectedServices = serviceData.filter(
        (service) =>
          service.category === "Breakdown" &&
          service.availability === "24/7" &&
          matchesSearch(service, "motorway")
      );

      await expectServiceResults(page, expectedServices);
    });

    test("removes the availability filter while preserving other filters", async ({
      page,
    }) => {
      await applyAllChipFilters(page);

      const filters = getFilterPanel(page);

      await getRemoveChip(page, "Availability: 24/7").click();

      await expect(
        filters.getByRole("combobox", {
          name: "Availability",
        })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", {
          name: "Category",
        })
      ).toHaveValue("Breakdown");

      await expect(
        filters.getByRole("combobox", {
          name: "Vehicle type",
        })
      ).toHaveValue("Car");

      await expect(getSearchInput(page)).toHaveValue("motorway");

      await expectActiveFilterCount(page, 3);

      await expect(
        getRemoveChip(page, "Availability: 24/7")
      ).toBeHidden();

      const expectedServices = serviceData.filter(
        (service) =>
          service.category === "Breakdown" &&
          service.vehicles.includes("Car") &&
          matchesSearch(service, "motorway")
      );

      await expectServiceResults(page, expectedServices);
    });

    test("removes the search chip while preserving dropdown filters", async ({
      page,
    }) => {
      await applyAllChipFilters(page);

      const filters = getFilterPanel(page);

      await getRemoveChip(page, "Search: motorway").click();

      await expect(getSearchInput(page)).toHaveValue("");

      await expect(
        filters.getByRole("combobox", {
          name: "Category",
        })
      ).toHaveValue("Breakdown");

      await expect(
        filters.getByRole("combobox", {
          name: "Vehicle type",
        })
      ).toHaveValue("Car");

      await expect(
        filters.getByRole("combobox", {
          name: "Availability",
        })
      ).toHaveValue("24/7");

      await expectActiveFilterCount(page, 3);

      await expect(
        getRemoveChip(page, "Search: motorway")
      ).toBeHidden();

      const expectedServices = serviceData.filter(
        (service) =>
          service.category === "Breakdown" &&
          service.vehicles.includes("Car") &&
          service.availability === "24/7"
      );

      await expectServiceResults(page, expectedServices);
    });

    test("clears all active filters and restores all services", async ({
      page,
    }) => {
      await applyAllChipFilters(page);

      const filters = getFilterPanel(page);

      await getActiveFilterRegion(page)
        .getByRole("button", {
          name: "Clear all active filters",
          exact: true,
        })
        .click();

      await expect(getSearchInput(page)).toHaveValue("");

      await expect(
        filters.getByRole("combobox", {
          name: "Category",
        })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", {
          name: "Vehicle type",
        })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", {
          name: "Availability",
        })
      ).toHaveValue("");

      await expectActiveFilterCount(page, 0);

      await expect(getSearchInput(page)).toBeFocused();

      await expectServiceResults(page, serviceData);
    });

    test("preserves keyboard focus when removing filter chips", async ({
      page,
    }) => {
      const filters = getFilterPanel(page);

      await filters
        .getByRole("combobox", { name: "Category" })
        .selectOption("Breakdown");

      await filters
        .getByRole("combobox", { name: "Vehicle type" })
        .selectOption("Car");

      await filters
        .getByRole("combobox", { name: "Availability" })
        .selectOption("24/7");

      await expectActiveFilterCount(page, 3);

      const vehicleChip = getRemoveChip(page, "Vehicle type: Car");
      const availabilityChip = getRemoveChip(page, "Availability: 24/7");
      const categoryChip = getRemoveChip(page, "Category: Breakdown");

      // Remove the middle chip.
      await vehicleChip.focus();
      await page.keyboard.press("Enter");

      await expect(vehicleChip).toBeHidden();
      await expect(availabilityChip).toBeFocused();
      await expectActiveFilterCount(page, 2);

      // Remove the last chip. Focus moves backwards.
      await page.keyboard.press("Enter");

      await expect(availabilityChip).toBeHidden();
      await expect(categoryChip).toBeFocused();
      await expectActiveFilterCount(page, 1);

      // Remove the only remaining chip.
      await page.keyboard.press("Enter");

      await expectActiveFilterCount(page, 0);
      await expect(getSearchInput(page)).toBeFocused();
      await expectServiceResults(page, serviceData);
    });

    test("has no detectable desktop active filter accessibility violations", async ({
      page,
    }) => {
      await applyAllChipFilters(page);

      await expectActiveFilterCount(page, 4);

      const results = await new AxeBuilder({ page })
        .include("main")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });

  test.describe("Mobile chips", () => {
    test.use({
      viewport: {
        width: 375,
        height: 812,
      },
    });

    test("updates the mobile filter count while preserving search independently", async ({
      page,
    }) => {
      const filters = getFilterPanel(page);

      const toggle = filters.getByRole("button", {
        name: /^Filters(?: \d+)?$/,
      });

      await expect(toggle).toHaveAccessibleDescription(
        "0 active dropdown filters"
      );

      await toggle.click();

      await filters
        .getByRole("combobox", { name: "Category" })
        .selectOption("Breakdown");

      await filters
        .getByRole("combobox", { name: "Vehicle type" })
        .selectOption("Car");

      await expect(toggle).toHaveAccessibleDescription(
        "2 active dropdown filters"
      );

      await expect(toggle.getByText("2", { exact: true })).toBeVisible();

      // Collapse the filter panel.
      await toggle.click();

      await expect(toggle).toHaveAttribute("aria-expanded", "false");

      // Search must not increase the dropdown count.
      await getSearchInput(page).fill("motorway");

      await expectActiveFilterCount(page, 3);

      await expect(toggle).toHaveAccessibleDescription(
        "2 active dropdown filters"
      );

      // Remove a category chip outside the collapsed panel.
      await getRemoveChip(page, "Category: Breakdown").click();

      await expect(toggle).toHaveAccessibleDescription(
        "1 active dropdown filter"
      );

      await expect(toggle.getByText("1", { exact: true })).toBeVisible();

      await expectActiveFilterCount(page, 2);

      // Remove the remaining dropdown filter.
      await getRemoveChip(page, "Vehicle type: Car").click();

      await expect(toggle).toHaveAccessibleDescription(
        "0 active dropdown filters"
      );

      await expect(toggle.getByText("1", { exact: true })).toBeHidden();
      await expect(toggle.getByText("0", { exact: true })).toBeHidden();

      // The search condition must remain active.
      await expectActiveFilterCount(page, 1);

      await expect(getSearchInput(page)).toHaveValue("motorway");

      await expectServiceResults(
        page,
        serviceData.filter((service) => matchesSearch(service, "motorway"))
      );

      await expect(toggle).toHaveAttribute("aria-expanded", "false");
    });

    test("handles long search chips without horizontal overflow", async ({
      page,
    }) => {
      const longQuery = "x".repeat(180);

      await getSearchInput(page).fill(longQuery);

      await expectActiveFilterCount(page, 1);

      await expect(
        getRemoveChip(page, `Search: ${longQuery}`)
      ).toBeVisible();

      await expect
        .poll(async () => {
          return page.evaluate(() => {
            const root = document.documentElement;
            return root.scrollWidth <= root.clientWidth;
          });
        })
        .toBe(true);
    });

 test("has no detectable mobile active filter accessibility violations", async ({
  page,
}) => {
  const filters = getFilterPanel(page);

  const toggle = filters.getByRole("button", {
    name: /^Filters(?: \d+)?$/,
  });

  await toggle.click();

  await applyAllChipFilters(page);

  await toggle.click();

  await expectActiveFilterCount(page, 4);

  await expect(toggle).toHaveAccessibleName("Filters 3");

  await expect(toggle).toHaveAccessibleDescription(
    "3 active dropdown filters"
  );

  const results = await new AxeBuilder({ page })
    .include("main")
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
    ])
    .analyze();

  expect(results.violations).toEqual([]);
});
  });
});

// Dynamic results and empty-state recovery helpers

const EMPTY_RESULT_QUERY = "zzz_no_matching_service_123";

function getResultStatus(page: Page) {
  return getResults(page).getByRole("status");
}

function getEmptyStateReset(page: Page) {
  return getResults(page).getByRole("button", {
    name: "Reset all filters",
    exact: true,
  });
}

function getEmptyStateHeading(page: Page) {
  return getResults(page).getByRole("heading", {
    name: "No services found",
    exact: true,
  });
}

test.describe("Dynamic results and empty-state recovery", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/services/");
  });

  test.describe("Desktop results", () => {
    test.use({
      viewport: {
        width: 1280,
        height: 800,
      },
    });

    test("displays the initial result summary and accessible live region", async ({
      page,
    }) => {
      const status = getResultStatus(page);

      await expect(status).toHaveCount(1);
      await expect(status).toBeVisible();
      await expect(status).toHaveText(`${serviceData.length} services`);
      await expect(status).toHaveAttribute("aria-live", "polite");
      await expect(status).toHaveAttribute("aria-atomic", "true");

      await expect(getEmptyStateHeading(page)).toBeHidden();
      await expect(getEmptyStateReset(page)).toBeHidden();
      await expectServiceResults(page, serviceData);
    });

    test("updates the live result summary without moving search focus", async ({
      page,
    }) => {
      const search = getSearchInput(page);
      const status = getResultStatus(page);

      await search.fill("motorway");

      const expectedServices = serviceData.filter((service) =>
        matchesSearch(service, "motorway")
      );

      expect(expectedServices.length).toBeGreaterThan(0);
      expect(expectedServices.length).toBeLessThan(serviceData.length);

      await expectServiceResults(page, expectedServices);
      await expect(status).toHaveText(
        `Showing ${expectedServices.length} of ${serviceData.length} services`
      );
      await expect(search).toBeFocused();

      // Produce an empty result.
      await search.fill(EMPTY_RESULT_QUERY);

      await expectServiceResults(page, []);
      await expect(status).toHaveText(
        `Showing 0 of ${serviceData.length} services`
      );
      await expect(search).toBeFocused();

      // Restore the original results.
      await search.fill("");

      await expectServiceResults(page, serviceData);
      await expect(status).toHaveText(`${serviceData.length} services`);
      await expect(search).toBeFocused();
      await expect(status).toHaveCount(1);
    });

    test("displays a helpful empty state and reset action", async ({ page }) => {
      await getSearchInput(page).fill(EMPTY_RESULT_QUERY);

      await expectServiceResults(page, []);
      await expect(getEmptyStateHeading(page)).toBeVisible();

      await expect(
        getResults(page).getByText(
          /Try changing your search term or adjusting your filters/i
        )
      ).toBeVisible();

      await expect(getEmptyStateReset(page)).toBeVisible();
      await expect(getEmptyStateReset(page)).toBeEnabled();
    });

    test("restores all services and clears every filter using the empty-state reset", async ({
      page,
    }) => {
      await applyAllChipFilters(page, EMPTY_RESULT_QUERY);
      await expectActiveFilterCount(page, 4);
      await expectServiceResults(page, []);

      await getEmptyStateReset(page).click();

      const filters = getFilterPanel(page);

      await expect(getSearchInput(page)).toHaveValue("");

      await expect(
        filters.getByRole("combobox", { name: "Category" })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", { name: "Vehicle type" })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", { name: "Availability" })
      ).toHaveValue("");

      await expectActiveFilterCount(page, 0);
      await expectServiceResults(page, serviceData);
      await expect(getEmptyStateHeading(page)).toBeHidden();
      await expect(getEmptyStateReset(page)).toBeHidden();
      await expect(getSearchInput(page)).toBeFocused();
    });

    test("supports activating the empty-state reset using Enter", async ({
      page,
    }) => {
      const search = getSearchInput(page);
      await search.fill(EMPTY_RESULT_QUERY);

      const reset = getEmptyStateReset(page);
      await expect(reset).toBeVisible();
      await reset.focus();
      await expect(reset).toBeFocused();

      await page.keyboard.press("Enter");

      await expect(search).toHaveValue("");
      await expect(search).toBeFocused();
      await expect(reset).toBeHidden();
      await expectServiceResults(page, serviceData);
    });

    test("supports activating the empty-state reset using Space", async ({
      page,
    }) => {
      const search = getSearchInput(page);
      await search.fill(EMPTY_RESULT_QUERY);

      const reset = getEmptyStateReset(page);
      await expect(reset).toBeVisible();
      await reset.focus();
      await expect(reset).toBeFocused();

      await page.keyboard.press("Space");

      await expect(search).toHaveValue("");
      await expect(search).toBeFocused();
      await expect(reset).toBeHidden();
      await expectServiceResults(page, serviceData);
    });

    test("has no detectable desktop empty-state accessibility violations", async ({
      page,
    }) => {
      await applyAllChipFilters(page, EMPTY_RESULT_QUERY);

      await expect(getEmptyStateHeading(page)).toBeVisible();
      await expect(getEmptyStateReset(page)).toBeVisible();

      const results = await new AxeBuilder({ page })
        .include("main")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });

  test.describe("Mobile results", () => {
    test.use({
      viewport: {
        width: 375,
        height: 812,
      },
    });

    test("recovers from an empty state while the mobile filters are collapsed", async ({
      page,
    }) => {
      const filters = getFilterPanel(page);

      const toggle = filters.getByRole("button", {
        name: /^Filters(?: \d+)?$/,
      });

      await toggle.click();
      await applyAllChipFilters(page, EMPTY_RESULT_QUERY);

      await expect(toggle).toHaveAccessibleName("Filters 3");

      await expect(toggle).toHaveAccessibleDescription(
        "3 active dropdown filters"
      );

      // Collapse the filter panel.
      await toggle.click();

      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expectActiveFilterCount(page, 4);
      await expectServiceResults(page, []);

      // Recover without reopening the sidebar.
      await getEmptyStateReset(page).click();

      await expect(getSearchInput(page)).toHaveValue("");
      await expect(getSearchInput(page)).toBeFocused();
      await expectActiveFilterCount(page, 0);

      await expect(toggle).toHaveAccessibleName("Filters");

      await expect(toggle).toHaveAccessibleDescription(
        "0 active dropdown filters"
      );

      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      await expectServiceResults(page, serviceData);

      // Reopen and confirm the dropdowns were reset.
      await toggle.click();

      await expect(
        filters.getByRole("combobox", { name: "Category" })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", { name: "Vehicle type" })
      ).toHaveValue("");

      await expect(
        filters.getByRole("combobox", { name: "Availability" })
      ).toHaveValue("");
    });

    test("displays the empty state without horizontal overflow", async ({
      page,
    }) => {
      const search = getSearchInput(page);

      await search.fill("x".repeat(180));

      await expect(getEmptyStateHeading(page)).toBeVisible();

      const reset = getEmptyStateReset(page);

      await expect(reset).toBeVisible();

      const buttonBounds = await reset.boundingBox();

      expect(buttonBounds).not.toBeNull();

      if (buttonBounds) {
        expect(buttonBounds.x).toBeGreaterThanOrEqual(0);
        expect(buttonBounds.x + buttonBounds.width).toBeLessThanOrEqual(375);
      }

      await expect.poll(async () => {
        return page.evaluate(() => {
          const root = document.documentElement;

          return root.scrollWidth <= root.clientWidth;
        });
      }).toBe(true);
    });

    test("has no detectable mobile empty-state accessibility violations", async ({
      page,
    }) => {
      const filters = getFilterPanel(page);

      const toggle = filters.getByRole("button", {
        name: /^Filters(?: \d+)?$/,
      });

      await toggle.click();
      await applyAllChipFilters(page, EMPTY_RESULT_QUERY);
      await toggle.click();

      await expect(getEmptyStateHeading(page)).toBeVisible();
      await expect(getEmptyStateReset(page)).toBeVisible();
      await expect(toggle).toHaveAccessibleName("Filters 3");

      const results = await new AxeBuilder({ page })
        .include("main")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  });
});
