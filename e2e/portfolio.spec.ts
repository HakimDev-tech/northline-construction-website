import { test, expect } from "@playwright/test";
test("project cards open the matching independent concept case study", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Made to feel/ })).toBeVisible();
  await page.getByRole("link", { name: /The Cedar House/ }).click();
  await expect(page).toHaveURL(/\/projects\/cedar-house$/);
  await expect(page.getByRole("heading", { name: /The Cedar House/ })).toBeVisible();
  await expect(page.getByText(/THE BRIEF/)).toBeVisible();
  await expect(page.getByRole("link", { name: /HK Labs/ })).toHaveAttribute("href", "https://hakimtech.vercel.app/");
});
test("homepage has no horizontal overflow from 320px to 1920px", async ({ page }) => {
  for (const width of [320, 360, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `horizontal overflow at ${width}px`).toBe(false);
  }
});