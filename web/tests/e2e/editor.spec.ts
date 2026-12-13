import { expect, test } from "@playwright/test";

test("un visitante no recibe el catálogo interno ni puede guardar",async ({page})=>{
  const panel = await page.goto("/panel");
  if (!process.env.TEST_DEV) expect(panel?.status()).toBe(404);
  await expect(page.locator(".edit-row")).toHaveCount(0);
  const status=await page.evaluate(async()=> (await fetch("/api/panel",{
    method:"POST",headers:{"Content-Type":"application/json","X-Smith-Panel":"1"},
    body:JSON.stringify({action:"save"})
  })).status);
  expect([401,404]).toContain(status);
  if (!process.env.TEST_DEV) {
    expect(status).toBe(404);
    const upload = await page.request.post("/api/panel", {
      headers:{"Content-Type":"image/png","X-Smith-Panel":"1"},data:Buffer.from("test"),
    });
    expect(upload.status()).toBe(404);
    expect((await page.request.get("/proyectos/residencial-las-colinas")).status()).toBe(404);
  }
});
