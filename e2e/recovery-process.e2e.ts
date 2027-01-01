import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Recovery Process", () => {

  test("displays three recovery steps in the correct order", async ({
    page,
  }) => {
    await page.goto("/");

    const section = page.getByRole("region", {
      name: "How recovery works",
    });

    await expect(section).toBeVisible();

    const list = section.getByRole("list");

    await expect(section.locator("ol")).toHaveCount(1);

    await expect(
      list.getByRole("listitem")
    ).toHaveCount(3);

    await expect(
      list.getByRole("heading", { level: 3 })
    ).toHaveText([
      "Choose a recovery service",
      "Review the service details",
      "Prepare your recovery information",
    ]);
  });

  test("displays recovery steps vertically on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({
      width: 375,
      height: 812,
    });

    await page.goto("/");

    const section = page.getByRole("region", {
      name: "How recovery works",
    });

    const steps = section.getByRole("listitem");

    await expect(steps).toHaveCount(3);

    const first = await steps.nth(0).boundingBox();
    const second = await steps.nth(1).boundingBox();
    const third = await steps.nth(2).boundingBox();

    if (!first || !second || !third) {
      throw new Error("Recovery steps are not visible");
    }

    expect(second.y).toBeGreaterThanOrEqual(
      first.y + first.height - 1
    );

    expect(third.y).toBeGreaterThanOrEqual(
      second.y + second.height - 1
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
      .include("#recovery-process")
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