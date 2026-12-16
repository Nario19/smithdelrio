import { test, expect } from "@playwright/test";

test("la portada muestra recorrido 3D de 5 servicios y cotizador directo responsive", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero.locator("#hero-scene")).toBeVisible();
  await expect(hero.locator(".stage-slide")).toHaveCount(5);
  await expect(hero.locator(".stage-tour-title")).toHaveText("Diseño Arquitectónico");

  // Avanzar en el recorrido 3D al segundo servicio (Diseño de Interiores)
  await hero.getByRole("button", { name: "Siguiente servicio" }).click();
  await expect(hero.locator(".stage-tour-title")).toHaveText("Diseño de Interiores");

  // Abrir el cotizador (desktop: lista de servicios; móvil: botón Cotizar)
  const mobile = (page.viewportSize()?.width ?? 1280) <= 960;
  if (mobile) {
    await hero.locator(".hq-mobile-cta .hq-submit").click();
  } else {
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
  await expect(page.locator("#hero-scene")).toBeVisible();
  await page.locator(".menu").click();
  await page.locator("#nav").getByRole("link", { name: "Nuestros proyectos", exact: true }).click();
  await page.waitForURL("**/proyectos");
  await expect(page.locator("#proyectos")).toBeVisible();
});

test("con movimiento reducido el recorrido de servicios sigue operativo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#hero-scene")).toBeVisible();
  await expect(page.locator(".hero-quote-panel")).toBeVisible();
});
