import { test, expect } from "@playwright/test";

test("la portada construye The Slope al cargar y permite repetir y cambiar de vista", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  const hero = page.locator(".hero");
  const img = hero.locator(".slope-photo img");
  await expect(img).toBeVisible();
  await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);

  const replay = hero.getByRole("button", { name: "Repetir construcción" });
  await expect(replay).toBeVisible();
  await replay.click();

  for (const name of ["Plano", "Maqueta", "Materiales"]) {
    const button = hero.getByRole("button", { name: new RegExp(name) });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    if (name === "Plano") await expect(hero.locator(".slope-blueprint")).toBeVisible();
  }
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
  await expect(page.locator(".hero .slope-photo img")).toBeVisible();
  await page.locator(".hero .modes button").first().click();
  await expect(page.locator(".hero .slope-blueprint")).toBeVisible();
  await page.locator(".menu").click();
  await page.locator("#nav").getByRole("link", { name: "Nuestros proyectos", exact: true }).click();
  await expect(page.locator("#proyectos")).toBeInViewport();
});

test("con movimiento reducido no se anima la construcción", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero .slope-photo img")).toBeVisible();
  await expect(page.getByRole("button", { name: "Repetir construcción" })).toHaveCount(0);
});
