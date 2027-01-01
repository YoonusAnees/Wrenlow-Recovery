import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Why Choose Wrenlow Recovery", () => {

  test("displays all three recovery benefits", async ({
    page,
  }) => {
    await page.goto("/");

    const section = page.getByRole("region", {
      name: "Why choose Wrenlow Recovery?",
    });

    await expect(section).toBeVisible();

    await expect(
      section.getByRole("listitem")
    ).toHaveCount(3);

    await expect(
      section.getByRole("heading", { level: 3 })
    ).toHaveText([
      "Know what's included",
      "Find the right fit for your vehicle",
      "Plan with clear information",
    ]);
  });

  test("displays the benefits without horizontal overflow on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({
      width: 320,
      height: 568,
    });

    await page.goto("/");

    const section = page.getByRole("region", {
      name: "Why choose Wrenlow Recovery?",
    });

    await expect(section).toBeVisible();

    await expect(
      section.getByRole("listitem")
    ).toHaveCount(3);

    await expect.poll(async () =>
      section.evaluate(
        (element) =>
          element.scrollWidth <= element.clientWidth
      )
    ).toBe(true);
  });

  test("has no detectable accessibility violations", async ({
    page,
  }) => {
    await page.goto("/");

    const results = await new AxeBuilder({ page })
      .include("#why-choose-us")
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