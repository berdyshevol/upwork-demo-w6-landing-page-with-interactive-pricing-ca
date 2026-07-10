import { test, expect } from "@playwright/test";

/**
 * Acceptance tests for the GymStack pricing landing page demo.
 *
 * Seeded pricing model the expectations below are pinned to:
 *   - Base price: $99/location/mo (tiered volume discount: 1–4 → 0%,
 *     5–14 → 10%, 15–29 → 18%, 30–50 → 25%)
 *   - Members-per-location add-on: <100 → +$0, 100–300 → +$30, 300+ → +$70
 *   - Defaults: 3 locations, 100–300 members, monthly billing
 *     → 3 × (99 + 30) = $387/mo
 *   - Annual billing: pay for 10 months (2 months free)
 */

test.describe("GymStack landing page", () => {
  test("AC1: hero, 3 feature cards, and testimonials are all visible", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const features = page.getByTestId("feature-card");
    await expect(features).toHaveCount(3);
    for (const card of await features.all()) {
      await expect(card).toBeVisible();
    }
    const testimonials = page.getByTestId("testimonial-card");
    await expect(testimonials).toHaveCount(3);
    for (const card of await testimonials.all()) {
      await expect(card).toBeVisible();
    }
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });

  test("AC2: moving the locations slider updates the monthly price in real time", async ({
    page,
  }) => {
    await page.goto("/");
    // Default: 3 locations × $129 (100–300 members band), no volume discount.
    await expect(page.getByTestId("price-value")).toHaveText("$387");

    const slider = page.getByRole("slider", {
      name: "Number of gym locations",
    });
    await slider.focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");

    // 5 locations crosses into the 10% volume tier: 5 × 129 × 0.90 = 580.5 → $581
    await expect(page.getByTestId("locations-value")).toHaveText("5");
    await expect(page.getByTestId("price-value")).toHaveText("$581");
    await expect(page.getByTestId("discount-value")).toHaveText("10%");
  });

  test("AC3: Monthly/Annual toggle applies 2-months-free math", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("price-value")).toHaveText("$387");

    await page.getByRole("button", { name: "Annual" }).click();
    // Annual = 10 × $387 = $3,870/yr → effective $322.50/mo, displayed rounded.
    await expect(page.getByTestId("price-value")).toHaveText("$323");
    await expect(page.getByTestId("annual-note")).toContainText("$3,870");
    await expect(page.getByTestId("annual-note")).toContainText(
      "2 months free"
    );

    await page.getByRole("button", { name: "Monthly" }).click();
    await expect(page.getByTestId("price-value")).toHaveText("$387");
  });

  test("AC4: members-per-location dropdown updates the price and per-location rate", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("per-location-value")).toHaveText("$129");

    await page.getByRole("combobox", { name: "Members per location" }).click();
    await page.getByRole("option", { name: "300+ members" }).click();

    // 3 locations × (99 + 70) = $507, still in the 0% tier.
    await expect(page.getByTestId("per-location-value")).toHaveText("$169");
    await expect(page.getByTestId("price-value")).toHaveText("$507");
    await expect(page.getByTestId("discount-value")).toHaveText("0%");
  });

  test("AC5: page is usable on mobile and desktop viewports", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByTestId("price-value")).toBeVisible();
    await expect(page.getByTestId("feature-card").first()).toBeVisible();
    await expect(page.getByTestId("testimonial-card").first()).toBeVisible();

    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByTestId("price-value")).toBeVisible();
    await expect(page.getByTestId("feature-card").nth(2)).toBeVisible();
  });

  test("Edge: max locations (50) hits the top volume discount tier", async ({
    page,
  }) => {
    await page.goto("/");
    const slider = page.getByRole("slider", {
      name: "Number of gym locations",
    });
    await slider.focus();
    await page.keyboard.press("End");

    // 50 × 129 × 0.75 = 4,837.5 → $4,838 with the 25% tier applied.
    await expect(page.getByTestId("locations-value")).toHaveText("50");
    await expect(page.getByTestId("discount-value")).toHaveText("25%");
    await expect(page.getByTestId("price-value")).toHaveText("$4,838");
  });

  test("Edge: static discount table lists every volume tier", async ({
    page,
  }) => {
    await page.goto("/");
    const table = page.getByTestId("discount-table");
    await expect(table).toBeVisible();
    // Header row + 4 tier rows.
    await expect(table.getByRole("row")).toHaveCount(5);
    await expect(table).toContainText("1–4");
    await expect(table).toContainText("5–14");
    await expect(table).toContainText("15–29");
    await expect(table).toContainText("30–50");
    await expect(table).toContainText("25%");
  });
});
