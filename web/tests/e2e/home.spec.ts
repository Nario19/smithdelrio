import { expect, test } from "@playwright/test";

test("portada, modos, navegación y contacto", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es-PE");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cada metro tiene propósito.");
  const image = page.getByRole("img", { name: /Maqueta conceptual/ });
  await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
  for (const name of ["Plano", "Maqueta", "Materiales"]) {
    const button = page.locator(".hero").getByRole("button", { name: new RegExp(name) });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".hero [aria-pressed=true]")).toHaveCount(1);
    if (name === "Plano") await expect(page.locator(".hero").getByRole("img", { name: /Alzado/ })).toBeVisible();
  }
  if (await page.locator(".menu").isVisible()) {
    await page.locator(".menu").click();
    await page.keyboard.press("Escape");
    await expect(page.locator(".menu")).toBeFocused();
    await page.locator(".menu").click();
  }
  await page.getByRole("link", { name: "Servicios" }).click();
  await expect(page.locator("#servicios")).toBeInViewport();
  await page.getByRole("link", { name: /Contacto/ }).click();
  await expect(page.locator("footer")).toBeInViewport();
  await expect(page.locator("footer a").first()).toHaveAttribute("href", "mailto:smithdelrio@gmail.com");
  await expect(page.locator("a[href^='tel:']")).toHaveAttribute("href","tel:+51999999159");
});

test("índice y acceso directo a fichas", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Ver proyectos/ }).click();
  await expect(page.locator("#proyectos")).toBeInViewport();
  if (process.env.TEST_DEV) {
    await page.getByRole("link", { name: /Casa Patio/ }).click();
    await page.waitForURL("**/proyectos/casa-patio"); await page.reload();
    await expect(page.locator("h1")).toContainText("Casa Patio");
    await page.getByRole("link", { name: /Volver a proyectos/ }).click();
    await expect(page.locator("#proyectos")).toBeInViewport();
  } else {
    await expect(page.locator("#proyectos")).not.toContainText("Casa Patio");
  }
  const result = await page.goto("/proyectos/obra-inexistente"); expect(result?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("Página no encontrada");
});
