import { expect, test } from "@playwright/test";

test("galería real ordenada por años, filtro por año y ficha modal sin sección /proyectos", async ({ page }) => {
  const removed = await page.goto("/proyectos");
  expect(removed?.status()).toBe(404);

  await page.goto("/galeria");
  const gallery = page.locator("#galeria-proyectos");
  const tiles = gallery.locator(".mosaic-tile");

  await expect(gallery).not.toContainText("Casa Patio");
  await expect(gallery).not.toContainText("Torre Jardín");
  await expect(tiles).toHaveCount(19);

  // Filtrado por año 2025 (4 obras reales)
  const yearGroup = gallery.getByRole("group", { name: "Filtrar galería por año" });
  await yearGroup.getByRole("button", { name: "2025" }).click();
  await expect(tiles).toHaveCount(4);

  // Abrir detalle modal de Royal House
  await gallery.getByRole("button", { name: /Royal House/ }).click();
  await expect(page.locator(".proj-modal-sheet")).toBeVisible();
  await expect(page.locator(".proj-modal-sheet")).toContainText("Royal House");
  await page.keyboard.press("Escape");
  await expect(page.locator(".proj-modal-sheet")).toHaveCount(0);

  // Volver a Todos
  await yearGroup.getByRole("button", { name: /Todos/ }).click();
  await expect(tiles).toHaveCount(19);
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
});
