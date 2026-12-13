"use client";

import Image from "next/image";
import { useState } from "react";
import { viewLabels, viewMode } from "@/lib/view-mode";
import { Elevation } from "./elevation";

export function Hero() {
  const [mode, setMode] = useState<keyof typeof viewLabels>("materials");
  return (
    <section className="hero wrap" aria-label="Portada">
      <div className="intro">
        <p className="eyebrow">Arquitectura y estructuras</p>
        <h1>Cada metro<br /> tiene propósito<span>.</span></h1>
        <p>Huancayo · Chachapoyas, Perú</p>
        <a className="cta" href="#proyectos">Ver proyectos&emsp;↗</a>
      </div>
      <figure>
        <div className={`scene ${mode}`}>
          {mode === "plan" ? <Elevation/> : (
            <div className="crop">
              <Image src="/maqueta.png" alt="Maqueta conceptual de fachada con balcones y paños de terracota"
                fill preload sizes="(min-width: 768px) 94vw, 160vw"
                className="object-cover object-[100%_56%]" />
            </div>
          )}
        </div>
        <figcaption>Vista conceptual{mode !== "plan" && " · Medidas ilustrativas"}</figcaption>
      </figure>
      <div className="hero-foot">
        <a href="#proyectos">↓&emsp;Desliza para explorar</a>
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
