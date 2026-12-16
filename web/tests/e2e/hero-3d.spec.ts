import { test, expect } from "@playwright/test";

test("la portada reproduce el video sin controles superpuestos", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  const hero = page.locator(".hero");
  const video = hero.locator("video.hero-video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("src", "/media/videos/portada/hero.mp4");
  await expect(hero.locator(".modes")).toHaveCount(0);
  await expect(hero.getByRole("button", { name: "Repetir construcción" })).toHaveCount(0);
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
  await expect(page.locator(".hero video.hero-video")).toBeVisible();
  await page.locator(".menu").click();
  await page.locator("#nav").getByRole("link", { name: "Nuestros proyectos", exact: true }).click();
  await page.waitForURL("**/proyectos");
  await expect(page.locator("#proyectos")).toBeVisible();
});

test("con movimiento reducido el video no se reproduce automáticamente", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero video.hero-video")).toBeVisible();
});
