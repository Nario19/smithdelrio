import { expect, test } from "@playwright/test";

test("ciudad real ordenada por años, filtro, ficha y vistas independientes", async ({ page }) => {
  await page.goto("/#proyectos");
  const city = page.locator("#proyectos");
  const plots = city.locator(".plot");
  const list = city.locator(".city-index button");

  await expect(city).not.toContainText("Casa Patio");
  await expect(city).not.toContainText("Torre Jardín");
  await expect(plots).toHaveCount(24);
  await expect(list).toHaveCount(24);
  await expect(city.locator(".city-preview img")).toBeVisible();

  // Filtrado por año 2025 (5 obras reales)
  const yearGroup = city.getByRole("group", { name: "Filtrar ciudad por año" });
  await yearGroup.getByRole("button", { name: "2025" }).click();
  await expect(plots).toHaveCount(5);
  await expect(list).toHaveCount(5);
  await expect(city.locator("h3")).toHaveText("Double Block");

  // Seleccionar una obra en el mapa y cambiar modos de vista independientes
  const mobile = (page.viewportSize()?.width ?? 0) < 500;
  if (mobile) await city.locator('.plot[aria-label$="Royal House"]').locator("circle").tap();
  else await city.locator('.plot[aria-label$="Royal House"]').click();
  await expect(city.locator("h3")).toHaveText("Royal House");
  await expect(list.nth(1)).toHaveAttribute("aria-pressed", "true");

  const viewGroup = city.getByRole("group", { name: "Vista de ciudad" });
  for (const name of ["Plano", "Maqueta", "Materiales"]) {
    await viewGroup.getByRole("button", { name: new RegExp(name) }).click();
    await expect(viewGroup.locator("[aria-pressed=true]")).toContainText(name);
    await expect(city.locator('.plot[aria-label$="Royal House"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".hero .modes [aria-pressed=true]")).toContainText("Materiales");
  }

  await list.first().click();
  await city.getByRole("button", { name: "Proyecto anterior" }).click();
  await expect(city.locator(".pager span")).toHaveText("05 / 05");
  await city.getByRole("button", { name: "Proyecto siguiente" }).click();
  await expect(city.locator('.plot[aria-label$="Double Block"]')).toHaveAttribute("aria-pressed", "true");
  await city.locator('.plot[aria-label$="Multifamiliar Valle"]').press("Space");
  await expect(city.locator("h3")).toHaveText("Multifamiliar Valle");
  await city.locator('.plot[aria-label$="Sandoval"]').press("Enter");
  await expect(city.locator(".city-info a")).toHaveAttribute("href", "/proyectos/sandoval");

  // Volver a Todos
  await yearGroup.getByRole("button", { name: /Todos/ }).click();
  await expect(plots).toHaveCount(24);
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
});
