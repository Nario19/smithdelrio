import { readFile } from "node:fs/promises";
import { mediaPath, signedIn, snapshot } from "@/lib/panel-store";

export async function GET(_req:Request, {params}:{params:Promise<{name:string}>}) {
  const {name} = await params;
  const missing = () => new Response(null,{status:404});
  try {
    const path = mediaPath(name);
    const published = snapshot().rows.some(p=>p.status==="published" && p.assets.some(a=>a.src==="/media/"+name));
    if(!published && !await signedIn()) return missing();
    return new Response(new Uint8Array(await readFile(path)),{headers:{
      "Content-Type":"image/webp","X-Content-Type-Options":"nosniff","Cache-Control":"private, no-store",
    }});
  } catch {return missing();}
}
