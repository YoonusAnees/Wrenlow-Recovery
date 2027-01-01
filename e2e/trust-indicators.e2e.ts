import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Trust Indicators", () => {

  test("displays the service catalogue indicators", async ({
    page,
  }) => {
    await page.goto("/");

    const section = page.getByRole("region", {
      name: "Recovery service information",
    });

    await expect(section).toBeVisible();

    await expect(
      section.getByRole("listitem")
    ).toHaveCount(4);

    await expect(
      section.getByText("24/7 options", { exact: true })
    ).toBeVisible();

    await expect(
      section.getByText("12 recovery services", { exact: true })
    ).toBeVisible();

    await expect(
      section.getByText("3 vehicle types", { exact: true })
    ).toBeVisible();

    await expect(
      section.getByText("Starting prices", { exact: true })
    ).toBeVisible();
  });

  test("has no detectable mobile accessibility violations", async ({
    page,
  }) => {
    await page.setViewportSize({
      width: 375,
      height: 812,
    });

    await page.goto("/");

    const results = await new AxeBuilder({ page })
      .include("#trust-indicators")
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