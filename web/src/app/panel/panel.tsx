"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Plus } from "@/components/icons";
import { City } from "@/features/city/city";
import { publishedProjects, type Project } from "@/lib/catalog";
import { editCatalog, newDraft, slugify } from "@/lib/editor";
import "./editor.css";

const states = {draft:"Borrador",published:"Publicada",demo:"Ejemplo"};
type Snapshot = {rows:Project[];revision:string};

async function request<T>(body:object):Promise<T> {
  const file = body instanceof File;
  const response = await fetch("/api/panel",{
    method:"POST",
    headers:{"Content-Type":file ? body.type : "application/json","X-Smith-Panel":"1"},
    body:file ? body : JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error);
  return result;
}

export function Panel({initial}:{initial:Snapshot|null}) {
  const [data,setData] = useState(initial);
  const [item,setItem] = useState<Project|null>(null);
  const [message,setMessage] = useState("");
  const [onlyPublic,setOnlyPublic] = useState(false);
  const [busy,setBusy] = useState(false);
  const rows = data?.rows ?? [];
  const result = item ? editCatalog(rows,item) : null;
  const parsed = result?.success ? result.data : null;
  const preview = parsed ?? rows;
  const visible = onlyPublic ? publishedProjects(preview) : preview;
  const slug = item && (item.slug || slugify(item.title));

  useEffect(()=>{
    if (!item) return;
    const warn = (e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true;};
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[item]);

  async function run(task:()=>Promise<void>) {
    setBusy(true);
    setMessage("");
    try { await task(); }
    catch(error) {setMessage(error instanceof Error ? error.message : "Inténtalo otra vez.");}
    finally {setBusy(false);}
  }

  function change(update:Partial<Project>) {
    if(item) setItem({...item,...update});
    setMessage("");
  }

  function attach(file:File) {
    if(!item) return;
    if(file.size>8388608) return setMessage("La imagen supera los 8 MB.");
    return run(async()=>{
      const asset = await request<Project["assets"][number]>(file);
      change({assets:[...item.assets,asset]});
    });
  }

  function save(row:Project) {
    const previous = rows.find(p=>p.id===row.id);
    if(row.status==="published" && !confirm("¿Publicar esta ficha y sus imágenes en la web?")) return;
    if(previous?.status==="published" && row.status==="draft" && !confirm("¿Retirar esta obra de la web y conservarla como borrador?")) return;
    return run(async()=>{
      setData(await request<Snapshot>({action:"save",item:row,revision:data?.revision}));
      setItem(null);
      setOnlyPublic(false);
      setMessage(row.status==="published" ? "Ficha publicada en este sitio." : "Borrador guardado.");
    });
  }

  if (!data) return <main id="contenido" tabIndex={-1} className="editor wrap">
    <p className="eyebrow">Acceso privado</p>
    <h1>Panel del estudio<span>.</span></h1>
    <form onSubmit={e=>{
      e.preventDefault();
      const key = new FormData(e.currentTarget).get("key");
      void run(async()=>setData(await request<Snapshot>({action:"login",key})));
    }}>
      <label>Clave de acceso<input type="password" name="key" autoComplete="current-password" required/></label>
      <button disabled={busy} className="cta">Entrar</button>
    </form>
    <p role="status">{message}</p>
  </main>;

  return <main id="contenido" tabIndex={-1} className="editor wrap">
    <p className="eyebrow">Panel del estudio</p>
    <h1>Obras<span>.</span></h1>
    <fieldset disabled={busy}>
      {!item ? <>
        <div className="editor-actions">
          <button className="cta" onClick={()=>{setItem(newDraft(rows));setOnlyPublic(false);setMessage("");}}>Nueva obra <Plus size={16} /></button>
          <a className="inline-link" href="/#proyectos" target="_blank" rel="noopener">Ver sitio <ArrowUpRight size={14} /></a>
          <button onClick={()=>void run(async()=>{await request({action:"logout"});window.location.replace("/panel");})}>Cerrar sesión</button>
        </div>
          {rows.map(row=><button key={row.id} className="edit-row" onClick={()=>{setOnlyPublic(false);setItem(row);setMessage("");}}>
            <strong>{row.title}</strong><span className="inline-link">{states[row.status]} · Editar <ArrowUpRight size={14} /></span>
          </button>)}
        </> : <form onSubmit={event=>{
          event.preventDefault();
          if(parsed) void save(parsed.find(row=>row.id===item.id)!);
        }}>
          <small>{item.id} · Parcela ({item.plot.x}, {item.plot.y}) · /proyectos/{slug}</small>
          <label>Nombre de la obra<input required value={item.title} onChange={e=>change({title:e.target.value})}/></label>
          <label>Descripción<textarea required value={item.text} onChange={e=>change({text:e.target.value})}/></label>
          <div className="editor-actions">
            <label>Niveles<input type="number" min="1" required value={item.floors || ""} onChange={e=>change({floors:Number(e.target.value)})}/></label>
            <label>Fachada<input type="color" value={item.color} onChange={e=>change({color:e.target.value})}/></label>
            <label>Estado<select value={item.status} onChange={e=>change({status:e.target.value==="published"?"published":"draft"})}>
              <option value="draft">Borrador</option><option value="published">Publicar en la web</option>
            </select></label>
          </div>
          <p>Sube imágenes autorizadas en JPG, PNG, WebP o AVIF. Máximo 8 MB por archivo.</p>
          <label>Añadir imagen<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>{
            const file=e.target.files?.[0]; if(file) void attach(file); e.target.value="";
          }}/></label>
          {item.assets.map((asset,i)=><div key={asset.src}>
            <label>Texto alternativo · {asset.src}<input required value={asset.alt} onChange={e=>change({
              assets:item.assets.map((a,n)=>n===i?{...a,alt:e.target.value}:a)
            })}/></label>
            <button type="button" onClick={()=>change({assets:item.assets.filter((_,n)=>n!==i)})}>Quitar de la ficha</button>
          </div>)}
          {result && !result.success && <p role="status">{!item.title.trim() || !item.text.trim() ? "Completa el nombre y la descripción." : result.error.issues[0].message}</p>}
          <div className="editor-actions">
            <button className="cta" disabled={!parsed}>{item.status==="published" ? "Guardar y publicar" : rows.some(row=>row.id===item.id && row.status==="published") ? "Retirar de la web" : "Guardar borrador"}</button>
            <button type="button" onClick={()=>{setItem(null);setMessage("");}}>Cancelar</button>
          </div>
        </form>}
      </fieldset>
    <p role="status">{message}</p>
    {rows && <section>
      <h2>Vista previa<span>.</span></h2>
      <label><input type="checkbox" checked={onlyPublic} onChange={e=>setOnlyPublic(e.target.checked)}/> Simular web pública</label>
      {visible.length ? <City key={item?.id ?? "overview"} projects={visible} previewId={item?.id ?? ""}/> : <p>Sin obras para mostrar.</p>}
    </section>}
  </main>;
}
