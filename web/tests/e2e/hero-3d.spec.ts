import { test, expect } from "@playwright/test";

test("la portada muestra un único edificio animado con 5 servicios y cotizador directo responsive", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero.locator("svg.hero-facade-svg")).toBeVisible();
  await expect(hero.locator(".hero-zone-poly")).toHaveCount(5);

  // Abrir el cotizador (desktop: launcher unificado -> lista; móvil: botón Cotizar)
  const mobile = (page.viewportSize()?.width ?? 1280) <= 960;
  if (mobile) {
    await hero.locator(".hq-pill").nth(1).click();
    await hero.locator(".hq-mobile-cta .hq-submit").click();
  } else {
    await hero.locator(".hq-wa-launcher").click();
    await hero.locator(".hq-row").nth(1).click();
  }

  await expect(hero.locator(".hq-form")).toBeVisible();
  await hero.locator(".hq-form select").selectOption("Otra ciudad");
  await expect(hero.getByPlaceholder(/Lima, Tarma/)).toBeVisible();
  await expect(hero.getByPlaceholder("correo@ejemplo.com")).toBeVisible();
  await expect(hero.getByRole("button", { name: /Cotizar por WhatsApp/ })).toBeVisible();
  await hero.getByRole("button", { name: /Cambiar servicio/ }).click();
  await expect(hero.locator(".hq-form")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("sin WebGL se conserva la portada y la navegación a proyectos", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type === "webgl2" ? null : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto("/");
  await expect(page.locator(".hero svg.hero-facade-svg")).toBeVisible();
  await page.locator(".menu").click();
  await page.locator("#nav").getByRole("link", { name: "+Proyectos", exact: true }).click();
  await page.waitForURL("**/galeria");
  await expect(page.locator("#galeria-proyectos")).toBeVisible();
});

test("con movimiento reducido el edificio interactivo sigue operativo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero svg.hero-facade-svg")).toBeVisible();
  await expect(page.locator(".hero-zone-poly")).toHaveCount(5);
});
