import { test, expect } from "@playwright/test";

test("la portada muestra fachada interactiva con 4 niveles y cotizador directo", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero.locator("svg.hero-facade-svg")).toBeVisible();
  await expect(hero.locator(".hero-zone-poly")).toHaveCount(4);
  await expect(hero.locator(".hq-row")).toHaveCount(4);

  // Sincronización y apertura del mini cotizador en el Home
  await hero.locator(".hq-row").first().click();
  await expect(hero.locator(".hq-form")).toBeVisible();
  await expect(hero.getByRole("button", { name: /Cotizar por WhatsApp/ })).toBeVisible();
  await hero.getByRole("button", { name: /Cambiar nivel/ }).click();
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
