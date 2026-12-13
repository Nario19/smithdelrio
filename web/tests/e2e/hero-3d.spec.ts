import { test, expect } from "@playwright/test";

test("el 3D se carga al pedirlo y se puede cerrar y repetir",async({page})=>{
  const errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero.locator("canvas")).toHaveCount(0);
  await hero.getByRole("button",{name:"Explorar 3D"}).click();
  const replay=hero.getByRole("button",{name:"Repetir construcción"});
  await expect(replay).toBeVisible({timeout:20000});
  await expect(hero.locator("canvas")).toBeVisible();
  await replay.click();
  await hero.getByRole("button",{name:"Girar a la derecha"}).press("Enter");
  for(const name of ["Plano","Maqueta","Materiales"]) {
    const button=hero.getByRole("button",{name:new RegExp(name)});
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed","true");
    await expect(hero.locator("canvas")).toBeVisible();
  }
  await hero.getByRole("button",{name:"Volver a imagen"}).click();
  await expect(hero.locator("canvas")).toHaveCount(0);
  await expect(hero.locator("img")).toBeVisible();
  expect(errors).toEqual([]);
});

test("sin WebGL se conserva la portada y el enlace al portafolio",async({page})=>{
  await page.addInitScript(()=>{
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype,"getContext",{
      value:function(type:string,...args:unknown[]){
        return type==="webgl2" ? null : Reflect.apply(original,this,[type,...args]);
      }
    });
  });
  await page.goto("/");
  await page.getByRole("button",{name:"Explorar 3D"}).click();
  await expect(page.locator("figcaption")).toContainText("3D no disponible");
  await page.locator(".hero .modes button").first().click();
  await expect(page.locator(".hero .elevation")).toBeVisible();
  await page.getByRole("link",{name:/Ver proyectos/}).click();
  await expect(page.locator("#proyectos")).toBeInViewport();
});

test("con movimiento reducido no se anima y se recupera de una pérdida de contexto",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  await page.getByRole("button",{name:"Explorar 3D"}).click();
  await expect(page.locator(".model-actions")).toBeVisible({timeout:20000});
  await expect(page.getByText("Repetir construcción")).toHaveCount(0);
  await page.locator(".hero canvas").dispatchEvent("webglcontextlost");
  await expect(page.locator("figcaption")).toContainText("3D no disponible");
  await expect(page.locator(".hero img")).toBeVisible();
});
