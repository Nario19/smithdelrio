import { expect, test } from "@playwright/test";

test("portada en español con imagen y contacto", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es-PE");
  await expect(page.getByRole("heading")).toHaveText("Cada metro tiene propósito.");
  await expect(page.getByRole("link", { name: /Contacto/ })).toHaveAttribute("href", "mailto:smithdelrio@gmail.com");
  await expect.poll(() => page.getByRole("img", { name: /Maqueta conceptual/ }).evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
});

