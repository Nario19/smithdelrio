import { catalog, nextPlot, type Project } from "./catalog";

export function slugify(title:string) {
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
    .replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}

export function newDraft(rows:Project[]):Project {
  let n = 1;
  while (rows.some(p => p.id === `sdr-${String(n).padStart(3,"0")}`)) n++;
  return {
    id: `sdr-${String(n).padStart(3,"0")}`, slug:"", title:"", text:"",
    floors:1, color:"#bb6049", plot:nextPlot(rows), status:"draft", assets:[],
  };
}

export function editCatalog(rows:Project[], item:Project) {
  const existing = rows.find(p => p.id===item.id);
  const updated = existing
    ? rows.map(p => p.id===item.id ? {...item, plot:p.plot, slug:p.slug} : p)
    : [...rows,{...item,slug:slugify(item.title),plot:nextPlot(rows)}];
  return catalog.safeParse(updated);
}

export function readCatalog(text:string) {
  const data = catalog.parse(JSON.parse(text.replace(/^\uFEFF/,"")));
  if (data.some(p => p.status==="demo")) throw new Error("Usa el catálogo de obras, sin ejemplos.");
  return data;
}
