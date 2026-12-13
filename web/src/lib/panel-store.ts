import "server-only";
import { repositoryOnly } from "./site-mode";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";
import { homedir } from "node:os";
import { cookies } from "next/headers";
import initial from "@/data/projects.json";
import { catalog, type Project } from "./catalog";
import { readCatalog, editCatalog } from "./editor";

const dir = process.env.PANEL_DIR || (process.env.NODE_ENV==="development" ? join(homedir(),".smithdelrio") : "");
const keyFile = join(dir,"owner.key");
const dataFile = join(dir,"projects.json");
export const sessionName = "smith-owner";
export function enabled() {
  return !repositoryOnly() && isAbsolute(dir) && existsSync(keyFile);
}

function sign(text:string) {
  const key = readFileSync(keyFile,"utf8").trim();
  if(key.length<40) throw Error("Clave de panel inválida.");
  return createHmac("sha256",key).update(text).digest("hex");
}

function equal(a:string,b:string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length===y.length && timingSafeEqual(x,y);
}

export function login(key:string) {
  if(!enabled() || !equal(sign(key),sign(readFileSync(keyFile,"utf8").trim()))) return null;
  const expires = String(Date.now()+8*3600000);
  return expires+"."+sign("session:"+expires);
}

export async function signedIn() {
  if (!enabled()) return false;
  const [expires,proof] = (await cookies()).get(sessionName)?.value.split(".") ?? [];
  return !!proof && Number(expires)>Date.now() && equal(proof,sign("session:"+expires));
}

export function snapshot() {
  const rows = enabled() && existsSync(dataFile) ? readCatalog(readFileSync(dataFile,"utf8")) : catalog.parse(initial);
  return {rows, revision:enabled() ? sign(JSON.stringify(rows)) : ""};
}

export function mediaPath(name:string) {
  if(!/^[a-f0-9-]{36}\.webp$/.test(name) || !enabled()) throw Error("Imagen inválida");
  return join(dir,name);
}

export function commitItem(input:unknown,revision:string) {
  const current = snapshot();
  if (!enabled() || current.revision!==revision) return null;
  const [item] = catalog.parse([input]);
  if(item.status==="demo") throw Error("Solo obras");
  for(const asset of item.assets) {
    if(asset.src.startsWith("/media/")) {
      if(!existsSync(mediaPath(asset.src.slice(7)))) throw Error("Falta una imagen");
    } else if(!current.rows.some(row=>row.id===item.id && row.assets.some(a=>a.src===asset.src))) {
      throw Error("Usa la carga del panel");
    }
  }
  const result = editCatalog(current.rows,item);
  if(!result.success) throw Error("Ficha inválida");
  const save = (path:string,rows:Project[])=>writeFileSync(path,JSON.stringify(rows,null,2)+"\n",{flag:"wx",mode:0o600});
  const id = randomUUID();
  save(join(dir,`backup-${Date.now()}-${id}.json`),current.rows);
  const temp = join(dir,id+".tmp");
  save(temp,result.data);
  renameSync(temp,dataFile);
  return snapshot();
}
