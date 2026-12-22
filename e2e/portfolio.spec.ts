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
test("homepage remains within a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Made to feel/ })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
});