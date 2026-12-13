import { expect, test } from "@playwright/test";

test("ciudad, ficha y vistas independientes", async ({ page }) => {
  await page.goto("/#proyectos");
  const city = page.locator("#proyectos");
  const plots = city.locator(".plot");
  const list = city.locator(".city-index button");
  if (!process.env.TEST_DEV) {
    await expect(city).not.toContainText("Torre Jardín");
    await expect(city).not.toContainText("Las Colinas");
    if (await plots.count() === 0) await expect(city.locator("a")).toHaveAttribute("href","#contacto");
    return;
  }
  await expect(plots).toHaveCount(4);
  await expect(list).toHaveCount(4);
  const mobile = (page.viewportSize()?.width ?? 0) < 500;
  if (mobile) await city.locator('.plot[aria-label$="Torre Jardín"]').locator("circle").tap();
  else await city.locator('.plot[aria-label$="Torre Jardín"]').click();
  await expect(city.locator("h3")).toHaveText("Torre Jardín");
  await expect(list.nth(1)).toHaveAttribute("aria-pressed","true");
  for (const name of ["Plano", "Maqueta", "Materiales"]) {
    await city.getByRole("button", { name: new RegExp(name) }).click();
    await expect(city.locator(".modes [aria-pressed=true]")).toContainText(name);
    await expect(city.locator('.plot[aria-label$="Torre Jardín"]')).toHaveAttribute("aria-pressed","true");
    await expect(page.locator(".hero .modes [aria-pressed=true]")).toContainText("Materiales");
  }
  await list.first().click();
  await city.getByRole("button",{name:"Proyecto anterior"}).click();
  await expect(city.locator(".pager span")).toHaveText("04 / 04");
  await city.getByRole("button",{name:"Proyecto siguiente"}).click();
  await expect(city.locator('.plot[aria-label$="Casa Patio"]')).toHaveAttribute("aria-pressed","true");
  await city.locator('.plot[aria-label$="Casa Mirador"]').press("Space");
  await expect(city.locator("h3")).toHaveText("Casa Mirador");
  await city.locator('.plot[aria-label$="Edificio Alameda"]').press("Enter");
  await expect(city.locator(".city-info a")).toHaveAttribute("href","/proyectos/edificio-alameda");
  expect(await page.evaluate(()=>document.body.scrollWidth<=innerWidth)).toBe(true);
});
