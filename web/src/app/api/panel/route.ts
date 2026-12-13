import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { writeFile } from "node:fs/promises";
import sharp from "sharp";
import { enabled, login, signedIn, commitItem, snapshot, mediaPath, sessionName } from "@/lib/panel-store";

function reply(data:object,status=200) {
  return NextResponse.json(data,{status,headers:{"Cache-Control":"private, no-store"}});
}

export async function POST(req:Request) {
  if (!enabled()) return reply({error:"Panel sin configurar."},404);
  const origin = req.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host!==req.headers.get("host") || req.headers.get("x-smith-panel")!=="1")
    return reply({error:"Origen inválido."},403);
  const size = Number(req.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size<=0 || size>8*1024*1024) return reply({error:"Máximo 8 MB por imagen."},413);
  try {
    const type = req.headers.get("content-type");
    if (type==="application/json") {
      if(size>256*1024) return reply({error:"Ficha demasiado grande."},413);
      const data = await req.json();
      if(data.action==="logout") {
        const result = reply({});
        result.cookies.delete(sessionName);
        return result;
      }
      if(data.action==="login") {
        const token = typeof data.key==="string" && login(data.key);
        if(!token) return reply({error:"Clave incorrecta."},401);
        const result = reply(snapshot());
        result.cookies.set(sessionName,token,{httpOnly:true,sameSite:"strict",secure:origin.startsWith("https:"),path:"/",maxAge:28800});
        return result;
      }
      if(!await signedIn()) return reply({error:"Inicia sesión de nuevo."},401);
      if(data.action==="save") {
        const result = commitItem(data.item,data.revision);
        return result ? reply(result) : reply({error:"El catálogo cambió. Recarga y revisa la ficha antes de guardar."},409);
      }
    }
    if(!await signedIn()) return reply({error:"Inicia sesión de nuevo."},401);
    if(!["image/jpeg","image/png","image/webp","image/avif"].includes(type ?? "")) return reply({error:"Usa JPG, PNG, WebP o AVIF."},415);
    const bytes = Buffer.from(await req.arrayBuffer());
    if(bytes.length!==size) return reply({error:"Carga incompleta."},400);
    const input = sharp(bytes,{limitInputPixels:32000000});
    const meta = await input.metadata();
    if(!["jpeg","png","webp","heif"].includes(meta.format ?? "") || (meta.pages ?? 1)>1) return reply({error:"Formato no admitido."},415);
    const { data,info } = await input.rotate().resize({width:2400,height:2400,fit:"inside",withoutEnlargement:true}).webp({quality:86}).toBuffer({resolveWithObject:true});
    const name = randomUUID()+".webp";
    await writeFile(mediaPath(name),data,{flag:"wx",mode:0o600});
    return reply({src:"/media/"+name,width:info.width,height:info.height,alt:""});
  } catch {return reply({error:"No se pudo procesar la ficha o imagen. Revisa los datos y el almacenamiento."},400);}
}
