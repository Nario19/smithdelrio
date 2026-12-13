import process from 'node:process';
import console from 'node:console';
import { randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, isAbsolute } from "node:path";

const dir = process.env.PANEL_DIR || join(homedir(),".smithdelrio");
if (!isAbsolute(dir)) throw Error("PANEL_DIR debe ser una ruta absoluta.");
mkdirSync(dir,{recursive:true,mode:0o700});
const file = join(dir,"owner.key");
if (existsSync(file) && !process.argv.includes("--rotate")) {
  console.log("El panel ya tiene clave. Para revocarla y crear otra usa npm run panel:setup -- --rotate");
} else {
  const key = randomBytes(32).toString("base64url");
  writeFileSync(file,key,{mode:0o600,flag:existsSync(file)?"w":"wx"});
  console.log("Guarda esta clave en un gestor de contraseñas. Acceso en /panel.\n"+key);
}
