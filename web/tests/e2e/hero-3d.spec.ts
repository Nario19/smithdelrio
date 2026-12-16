import { test, expect } from "@playwright/test";

test("la portada muestra fachada interactiva con 5 servicios y cotizador directo", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero.locator("svg.hero-facade-svg")).toBeVisible();
  await expect(hero.locator(".hero-zone-poly")).toHaveCount(5);
  await expect(hero.locator(".hq-row")).toHaveCount(5);

  // Sincronización y apertura del mini cotizador en el Home + campo Otra ciudad y correo
  await hero.locator(".hq-row").first().click();
  await expect(hero.locator(".hq-form")).toBeVisible();
  await hero.locator(".hq-form select").selectOption("Otra ciudad");
  await expect(hero.getByPlaceholder(/Lima, Tarma/)).toBeVisible();
  await expect(hero.getByPlaceholder("correo@ejemplo.com")).toBeVisible();
  await expect(hero.getByRole("button", { name: /Cotizar por WhatsApp/ })).toBeVisible();
  await hero.getByRole("button", { name: /Cambiar servicio/ }).click();
  await expect(hero.locator(".hq-list")).toBeVisible();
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
  await page.locator("#nav").getByRole("link", { name: "Nuestros proyectos", exact: true }).click();
  await page.waitForURL("**/proyectos");
  await expect(page.locator("#proyectos")).toBeVisible();
});

test("con movimiento reducido la fachada interactiva sigue operativa", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero svg.hero-facade-svg")).toBeVisible();
  await expect(page.locator(".hero-quote-panel")).toBeVisible();
});
