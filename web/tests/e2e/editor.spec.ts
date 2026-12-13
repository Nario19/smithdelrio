import { expect, test } from "@playwright/test";

test("un visitante no recibe el catálogo interno ni puede guardar",async ({page})=>{
  await page.goto("/panel");
  await expect(page.locator(".edit-row")).toHaveCount(0);
  const status=await page.evaluate(async()=> (await fetch("/api/panel",{
    method:"POST",headers:{"Content-Type":"application/json","X-Smith-Panel":"1"},
    body:JSON.stringify({action:"save"})
  })).status);
  expect([401,404]).toContain(status);
});
