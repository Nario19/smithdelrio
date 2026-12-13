import { defineConfig } from "@playwright/test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { randomBytes } from "node:crypto";

if (!process.env.TEST_PANEL_DIR) {
  const dir = mkdtempSync(join(tmpdir(),"smith-panel-"));
  writeFileSync(join(dir,"owner.key"),randomBytes(32).toString("hex"),{mode:0o600});
  process.env.TEST_PANEL_DIR = dir;
}
const baseURL = "http://127.0.0.1:3198";
export default defineConfig({
  testDir:"./tests/panel",
  use:{baseURL},
  webServer:{
    command:"npm run start -- --hostname 127.0.0.1 --port 3198",
    url:baseURL,env:{ENABLE_OWNER_PANEL:"true",RENDER:"false",PANEL_DIR:process.env.TEST_PANEL_DIR,SITE_URL:"https://estudio.example",INDEX_PUBLIC_SITE:"true"},
  },
});
