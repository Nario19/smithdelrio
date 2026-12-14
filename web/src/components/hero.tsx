"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { viewLabels, viewMode } from "@/lib/view-mode";
import { RefreshCw } from "./icons";
import "@/features/hero/hero.css";

function SlopeBlueprint() {
  return (
    <svg
      className="slope-blueprint"
      viewBox="0 0 1200 785"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Plano arquitectónico de The Slope · Pichanaki"
    >
      <g className="bp-grid" stroke="currentColor" strokeWidth="0.7" opacity="0.22" fill="none">
        <path d="M0 142H1200 M0 258H1200 M0 422H1200 M0 576H1200" strokeDasharray="6 8" />
        <path d="M30 0V785 M392 0V785 M732 0V785 M1168 0V785" strokeDasharray="6 8" />
      </g>
      <g className="bp-lines" stroke="currentColor" strokeWidth="2.1" fill="none" strokeLinecap="square" strokeLinejoin="miter">
        {/* Base / fundación */}
        <path d="M24 576H1174" />
        {/* Cubierta asimétrica principal (The Slope) */}
        <path d="M30 576V422L732 142L1168 258V576" />
        <path d="M46 576V432L732 162L1148 272V576" strokeWidth="1.4" />
        {/* Volumen lateral izquierdo acristalado */}
        <path d="M168 576V384 M236 576V356 M312 576V326 M392 576V294 M466 576V266 M502 576V250" strokeWidth="1.5" />
        <path d="M168 468H392 M392 436H502" strokeWidth="1.3" />
        {/* Volumen central de piedra y acceso */}
        <path d="M566 576V422H620V576" />
        <path d="M642 292H706V322H642Z M642 426H706V470H642Z" strokeWidth="1.3" />
        {/* Cuerpo derecho: doble altura y dos balcones en voladizo */}
        <path d="M712 576V172 M792 576V192 M932 576V228 M1024 576V252 M1112 576V274" strokeWidth="1.5" />
        {/* Balcón 1 */}
        <path d="M704 408H828V430H704Z" />
        <path d="M710 408V346H822V408" strokeWidth="1.3" />
        {/* Balcón 2 */}
        <path d="M906 408H1074V430H906Z" />
        <path d="M912 408V346H1068V408" strokeWidth="1.3" />
        {/* Ventanales y celosías derechas */}
        <path d="M840 278H904V312H840Z M840 428H904V474H840Z" strokeWidth="1.3" />
      </g>
    </svg>
  );
}

export function Hero() {
  const [mode, setMode] = useState<keyof typeof viewLabels>("materials");
  const [replay, setReplay] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      if (media.matches) setSettled(true);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setSettled(true), 1150);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <section id="portada" className={`hero${settled ? " is-settled" : " is-intro"}`} aria-label="Portada">
      <div className="hero-backdrop">
        <div key={replay} id="hero-scene" className={`scene slope-stage mode-${mode}${reduced ? " is-reduced" : ""}`}>
          {/* Capa fotográfica real de The Slope · Pichanaki con animación de construcción */}
          <div className="slope-photo">
            <Image
              src="/brochure/the-slope.webp"
              alt="The Slope · Pichanaki — vivienda contemporánea de cubierta inclinada por Smithdelrio"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Línea luminosa de barrido ascendente durante la construcción */}
          {!reduced && <div className="slope-scanline" aria-hidden="true" />}

          {/* Trazo arquitectónico (blueprint) alineado a la geometría de The Slope */}
          <div className="slope-wireframe" aria-hidden={mode !== "plan"}>
            <SlopeBlueprint />
          </div>
        </div>
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="hero-overlay">
        <div className="hero-copy">
          <h1 className="hero-title">Cada metro<br /> tiene propósito<span>.</span></h1>
          <p className="hero-sub">
            Diseñamos arquitectura contemporánea, estructuras, interiores y proyectos urbanos en Huancayo y Chachapoyas.
          </p>
        </div>

        <figcaption className="sr-only" aria-live="polite">
          The Slope · Pichanaki — vista {viewLabels[mode]}
        </figcaption>

        <div className="hero-controls">
          {!reduced && (
            <div className="model-actions">
              <button type="button" onClick={() => setReplay(r => r + 1)}>
                <RefreshCw size={13} /> Repetir construcción
              </button>
            </div>
          )}
          <div className="modes modes--hero" role="group" aria-label="Vista de portada">
            {viewMode.options.map((key, i) => (
              <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)}>
                <small>0{i + 1}</small> {viewLabels[key]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
