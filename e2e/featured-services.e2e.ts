import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Featured Recovery Services", () => {

  test("displays three featured service cards in order", async ({
    page,
  }) => {
    await page.goto("/");

    const section = page.getByRole("region", {
      name: "Our recovery services",
    });

    const cards = section.getByRole("article");

    await expect(cards).toHaveCount(3);

    const expectedSlugs = [
      "roadside-breakdown-recovery",
      "accident-recovery",
      "car-transport",
    ];

    for (const [index, slug] of expectedSlugs.entries()) {
      const card = cards.nth(index);

      await expect(
        card.getByRole("heading", { level: 3 })
      ).toBeVisible();

      await expect(
        card.getByText(/^£\d[\d,.]*$/)
      ).toBeVisible();

      await expect(
        card.getByRole("link", {
          name: /^View service:/,
        })
      ).toHaveAttribute(
        "href",
        new RegExp(`^/services/${slug}/?$`)
      );
    }
  });

  test("navigates to a featured service detail page", async ({
    page,
  }) => {
    await page.goto("/");

    const section = page.getByRole("region", {
      name: "Our recovery services",
    });

    await section.getByRole("link", {
      name: /^View service: Roadside breakdown recovery$/i,
    }).click();

    await expect(page).toHaveURL(
      /\/services\/roadside-breakdown-recovery\/?$/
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
      .include("#featured-services")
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