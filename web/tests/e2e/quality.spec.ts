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

test("todas las páginas son responsive sin desborde horizontal en móvil y tablet", async ({ page }) => {
  const routes = [
    "/",
    "/galeria",
    "/proyectos/casa-de-campo-a-chachapoyas",
    "/nosotros",
    "/equipo",
    "/servicios",
    "/contacto",
  ];
  for (const vp of [{ width: 360, height: 800 }, { width: 768, height: 1024 }]) {
    await page.setViewportSize(vp);
    for (const route of routes) {
      await page.goto(route);
      const overflow = await page.evaluate(() => ({
        docWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.docWidth, `${route} @ ${vp.width}px docWidth`).toBeLessThanOrEqual(overflow.innerWidth);
      expect(overflow.bodyWidth, `${route} @ ${vp.width}px bodyWidth`).toBeLessThanOrEqual(overflow.innerWidth);
      if (route === "/servicios") {
        const box = await page.locator(".service-visual-frame").boundingBox();
        const card = await page.locator(".facade-active-card").boundingBox();
        expect(box && box.x >= 0 && box.x + box.width <= vp.width + 1, `/servicios visual @ ${vp.width}px`).toBe(true);
        expect(card && card.x >= 0 && card.x + card.width <= vp.width + 1, `/servicios card @ ${vp.width}px`).toBe(true);
      }
    }
  }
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
