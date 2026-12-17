import { expect, test } from "@playwright/test";

test("portada sin scroll, navegación a páginas y contacto", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es-PE");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cada metro tiene propósito.");
  await expect(page.locator(".hero svg.hero-facade-svg")).toBeVisible();
  await expect(page.locator(".hero-zone-poly")).toHaveCount(5);
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 2)).toBe(true);

  if (await page.locator(".menu").isVisible()) {
    await page.locator(".menu").click();
    await page.keyboard.press("Escape");
    await expect(page.locator(".menu")).toBeFocused();
    await page.locator(".menu").click();
  }
  await page.locator("#nav").getByRole("link", { name: "Servicios", exact: true }).click();
  await page.waitForURL("**/servicios");
  await expect(page.locator("#servicios")).toBeVisible();
  await expect(page.locator(".facade-list .service-btn")).toHaveCount(5);
  await page.locator(".facade-list").getByRole("button", { name: /Supervisión Técnica/ }).click();
  await expect(page.locator(".service-visual-img.is-active")).toHaveAttribute(
    "src",
    "/media/images/servicios/supervision-tecnica.webp"
  );

  await page.locator(".menu").click();
  await page.locator("#nav").getByRole("link", { name: "Contacto", exact: true }).click();
  await page.waitForURL("**/contacto");
  await expect(page.locator("footer")).toBeVisible();
  await expect(page.locator("footer a").first()).toHaveAttribute("href", "mailto:smithdelrio@gmail.com");
  await expect(page.locator("a[href^='tel:']")).toHaveAttribute("href", "tel:+51999999159");
});

test("galería y acceso directo a fichas", async ({ page }) => {
  await page.goto("/");
  await page.locator(".menu").click();
  await page.locator("#nav").getByRole("link", { name: "+Proyectos", exact: true }).click();
  await page.waitForURL("**/galeria");
  await expect(page.locator("#galeria-proyectos")).toBeVisible();

  await page.getByRole("button", { name: /Casa de Campo A Chachapoyas/ }).click();
  await page.locator(".proj-modal-sheet .proj-permalink").click();
  await page.waitForURL("**/proyectos/casa-de-campo-a-chachapoyas");
  await page.reload();
  await expect(page.locator("h1")).toContainText("Casa de Campo A Chachapoyas");
  await page.getByRole("link", { name: /Volver a proyectos/ }).click();
  await page.waitForURL("**/galeria");
  await expect(page.locator("#galeria-proyectos")).toBeVisible();

  const result = await page.goto("/proyectos/obra-inexistente");
  expect(result?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("Página no encontrada");
});
