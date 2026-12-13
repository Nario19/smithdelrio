"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useState, type ReactNode } from "react";
import { viewLabels, viewMode } from "@/lib/view-mode";
import { ArrowDown, ArrowUpRight, RefreshCw, RotateCcw, RotateCw } from "./icons";
import { Elevation } from "./elevation";
import "@/features/hero/hero.css";

const Scene = dynamic(()=>import("@/features/hero/scene"),{ssr:false});

class SceneBoundary extends Component<{children:ReactNode;onFailure:()=>void}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  componentDidCatch(){this.props.onFailure();}
  render(){return this.state.failed ? null : this.props.children;}
}

export function Hero() {
  const [mode, setMode] = useState<keyof typeof viewLabels>("materials");
  const [state,setState] = useState<"off"|"loading"|"ready"|"failed">("off");
  const [replay,setReplay] = useState(0);
  const [reduced,setReduced] = useState(false);
  const [angle,setAngle] = useState(0);
  const fail = useCallback(()=>setState("failed"),[]);
  const ready = useCallback(()=>setState(s=>s==="loading"?"ready":s),[]);
  const active = state==="ready" || state==="loading";

  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>setReduced(media.matches);
    update();
    media.addEventListener("change",update);
    return ()=>media.removeEventListener("change",update);
  },[]);

  useEffect(()=>{
    const context = document.createElement("canvas").getContext("webgl2");
    if(!context){
      const id = requestAnimationFrame(fail);
      return ()=>cancelAnimationFrame(id);
    }
    context.getExtension("WEBGL_lose_context")?.loseContext();
    const id = requestAnimationFrame(()=>setState("loading"));
    return ()=>cancelAnimationFrame(id);
  },[fail]);

  return (
    <section className="hero wrap" aria-label="Portada">
      <div className="intro">
        <p className="eyebrow">Arquitectura y estructuras</p>
        <h1>Cada metro<br /> tiene propósito<span>.</span></h1>
        <p className="location">Huancayo · Chachapoyas, Perú</p>
        <div className="hero-actions">
          <a className="cta" href="#proyectos">Ver proyectos <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <figure>
        <div id="hero-scene" className={`scene ${mode}`}>
          {state!=="ready" && (mode==="plan" ? <Elevation/> : (
            <div className="crop">
              <Image src="/maqueta.png" alt="Maqueta conceptual de fachada con balcones y paños de terracota"
                fill preload sizes="(min-width: 768px) 94vw, 160vw"
                className="object-cover object-[100%_56%]" />
            </div>
          ))}
          {active && <div className="model-stage" role="img" aria-label="Edificio conceptual interactivo de seis niveles">
            <SceneBoundary onFailure={fail}>
              <Scene mode={mode} angle={angle} replay={replay} reduced={reduced} onReady={ready} onFailure={fail}/>
            </SceneBoundary>
          </div>}
        </div>
        <figcaption aria-live="polite">
          {state==="loading" ? "Cargando modelo…" : state==="failed" ? "3D no disponible. Puedes usar las tres vistas estáticas." :
          active ? "Modelo aproximado · Arrastra para girar" : "Vista conceptual"+(mode!=="plan"?" · Medidas ilustrativas":"")}
        </figcaption>
        {state==="ready" && <div className="model-actions">
          <button aria-label="Girar a la izquierda" onClick={()=>setAngle(a=>a-.28)}><RotateCcw size={17} /></button>
          {!reduced && <button onClick={()=>setReplay(r=>r+1)}><RefreshCw size={14} /> Repetir construcción</button>}
          <button aria-label="Girar a la derecha" onClick={()=>setAngle(a=>a+.28)}><RotateCw size={17} /></button>
        </div>}
      </figure>
      <div className="hero-foot">
        <a className="inline-link" href="#proyectos"><ArrowDown size={15} /> Desliza para explorar</a>
        <div className="modes" role="group" aria-label="Vista de portada">
          {viewMode.options.map((key,i) => (
            <button key={key} aria-pressed={mode===key} onClick={()=>setMode(key)}>
              <small>0{i+1}</small> {viewLabels[key]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
