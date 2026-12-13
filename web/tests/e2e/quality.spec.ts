import { test,expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("accesibilidad de portada y acceso al panel",async({page})=>{
  for(const route of ["/","/panel"]) {
    await page.goto(route);
    const {violations}=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
    expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
    await page.keyboard.press("Tab");
    await expect(page.getByText("Saltar al contenido")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  }
});

test("tablet y texto ampliado",async({page})=>{
  await page.setViewportSize({width:768,height:1024});
  await page.goto("/");
  await page.addStyleTag({content:"html {font-size:200%}"});
  expect(await page.evaluate(()=>document.body.scrollWidth <= innerWidth)).toBe(true);
});

test("metadatos y exclusión de vistas previas",async({page,request})=>{
  const response = await page.goto("/");
  expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response?.headers()["x-frame-options"]).toBe("DENY");
  await expect(page).toHaveTitle(/Smithdelrio/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/noindex/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  const sitemap=await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain("<loc>");
  const social=await request.get("/social");
  expect(social.headers()["content-type"]).toContain("image/png");
});
