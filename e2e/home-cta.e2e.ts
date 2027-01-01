import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Homepage CTA", () => {

  test("displays the final CTA and navigates to services", async ({
    page,
  }) => {
    await page.goto("/");

    const section = page.getByRole("region", {
      name: "Find the right recovery service",
    });

    await expect(section).toBeVisible();

    const link = section.getByRole("link", {
      name: "View all services",
      exact: true,
    });

    await expect(link).toBeVisible();

    await link.click();

    await expect(page).toHaveURL(
      /\/services\/?$/
    );
  });

  test("supports keyboard activation on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({
      width: 375,
      height: 812,
    });

    await page.goto("/");

    const section = page.getByRole("region", {
      name: "Find the right recovery service",
    });

    const link = section.getByRole("link", {
      name: "View all services",
      exact: true,
    });

    await link.focus();

    await expect(link).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(
      /\/services\/?$/
    );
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
      .include("#home-cta")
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