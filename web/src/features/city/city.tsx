"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/catalog";
import { viewLabels, viewMode } from "@/lib/view-mode";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { cityLayout, numberLabel, selectionIndex } from "./geometry";
import { Building, Parcel } from "./building";
import "./city.css";

export function City({projects,previewId}:{projects:Project[];previewId?:string}) {
  const [selected,setSelected] = useState(previewId || projects[0]?.id);
  const [mode,setMode] = useState<keyof typeof viewLabels>("materials");
  const viewport = useRef<HTMLDivElement>(null);
  const index = selectionIndex(projects, selected);
  const layout = cityLayout(projects);
  const target = layout?.buildings.find(b => b.index === index);
  const centerX = layout && target ? (target.x-layout.left)/layout.width : 0;
  const centerY = layout && target ? (target.y-layout.top-80-target.levels*10)/layout.width : 0;

  useEffect(() => {
    const frame = viewport.current;
    if (!frame) return;
    const center = () => frame.scrollTo({
      left: centerX*frame.scrollWidth-frame.clientWidth/2,
      top: centerY*frame.scrollWidth-frame.clientHeight/2,
    });
    const observer = new ResizeObserver(center);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [centerX,centerY]);

  if (!layout) return <a className="contact" href="#contacto">Solicita nuestro portafolio <ArrowUpRight size={15} /></a>;
  const {buildings,left,top,width,height} = layout;
  const current = projects[index];

  function select(next:number) {
    const i = (next + projects.length) % projects.length;
    setSelected(projects[i].id);
  }

  return <>
    <div className="city-tools">
      <p>Elige un edificio para explorar el proyecto.</p>
      <div role="group" aria-label="Vista de ciudad" className="modes">
        {viewMode.options.map((key,i)=>
          <button key={key} aria-pressed={mode===key} onClick={()=>setMode(key)}>
            <small>{numberLabel(i+1)}</small> {viewLabels[key]}
          </button>)}
      </div>
    </div>
    <div className="city-grid">
      <div className="map-scroll" ref={viewport}>
        <svg className={`city-map ${mode}`} viewBox={`${left} ${top} ${width} ${height}`}
          style={{minWidth: width>710 ? width*.76 : undefined}}
          role="group" aria-label="Ciudad de proyectos">
          {buildings.map(b=><g key={b.project.id} transform={`translate(${b.x} ${b.y})`}><Parcel/></g>)}
          {buildings.map(({project:p,index:i,x,y,levels})=>
            <g key={p.id} className="plot" transform={`translate(${x} ${y})`}
              tabIndex={0} role="button" aria-pressed={p.id===current.id} aria-label={numberLabel(i+1)+" "+p.title}
              onClick={()=>select(i)} onKeyDown={e=>{
                if (e.key==="Enter" || e.key===" ") {e.preventDefault();select(i);}
              }}>
              <g className="tower">
                <Building levels={levels} color={p.color}/>
                <g transform={`translate(0 ${-102-levels*20})`}>
                  <path d="M0 0v26" stroke="currentColor" strokeWidth="2"/>
                  <circle r="20"/>
                  <text y="6" textAnchor="middle">{numberLabel(i+1)}</text>
                </g>
              </g>
            </g>)}
        </svg>
      </div>
      <div className="city-info">
        <div aria-live="polite" aria-atomic="true">
          <small>{current.status==="demo" ? "Ejemplo conceptual" : current.status==="draft" ? "Borrador" : "Proyecto del estudio"}</small>
          <h3>{current.title}</h3>
          <p>{current.text}</p>
          {previewId !== undefined ? <small>Parcela ({current.plot.x}, {current.plot.y})</small> : <Link href={`/proyectos/${current.slug}`} className="contact" aria-label={`Ver ficha de ${current.title}`}>Ver ficha <ArrowUpRight size={15} /></Link>}
        </div>
        {projects.length>1 && <div className="pager">
          <button aria-label="Proyecto anterior" onClick={()=>select(index-1)}><ArrowLeft size={17} /></button>
          <span>{numberLabel(index+1)} / {numberLabel(projects.length)}</span>
          <button aria-label="Proyecto siguiente" onClick={()=>select(index+1)}><ArrowRight size={17} /></button>
        </div>}
      </div>
    </div>
    {previewId !== undefined && current.assets.length>0 && <div className="gallery">
      {current.assets.map(a=><Image unoptimized key={a.src} {...a} alt={a.alt}/>)}
    </div>}
    <div className="city-index" role="group" aria-label="Índice de proyectos">
      {projects.map((p,i)=>
        <button key={p.id} aria-pressed={current.id===p.id} onClick={()=>select(i)}>
          <small>{numberLabel(i+1)}</small> {p.title}
        </button>)}
    </div>
  </>;
}
