"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Close, WhatsApp } from "./icons";
import "@/features/hero/hero.css";

type HeroHotspot = {
  id: string;
  number: string;
  part: string;
  service: string;
  summary: string;
  x: number;
  y: number;
};

const hotspots: HeroHotspot[] = [
  {
    id: "supervision",
    number: "05",
    part: "Azotea y pérgola",
    service: "Supervisión Técnica",
    summary: "Control de calidad en obra, cumplimiento normativo y acompañamiento permanente.",
    x: 36,
    y: 19,
  },
  {
    id: "arquitectura",
    number: "01",
    part: "Fachada y volúmenes",
    service: "Diseño Arquitectónico",
    summary: "Anteproyectos, planos municipales y modelado 3D optimizando cada metro cuadrado.",
    x: 61,
    y: 42,
  },
  {
    id: "interiores",
    number: "02",
    part: "Ambientes interiores",
    service: "Diseño de Interiores",
    summary: "Iluminación cálida, materialidad contemporánea y mobiliario diseñado a medida.",
    x: 45,
    y: 52,
  },
  {
    id: "estructuras",
    number: "03",
    part: "Núcleo estructural",
    service: "Diseño Estructural y Especialidades",
    summary: "Cálculo sismorresistente (ETABS / SAP2000) e instalaciones coordinadas.",
    x: 56,
    y: 66,
  },
  {
    id: "ejecucion",
    number: "04",
    part: "Planta baja y acabados",
    service: "Ejecución de Obras",
    summary: "Construcción llave en mano con precisión técnica, control de costos y plazos.",
    x: 78,
    y: 68,
  },
];

export function Hero() {
  const [reduced, setReduced] = useState(false);
  const [settled, setSettled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const active = hotspots.find(h => h.id === activeId) ?? null;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      if (media.matches) {
        setSettled(true);
        videoRef.current?.pause();
      } else {
        void videoRef.current?.play().catch(() => {});
      }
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
    <section
      id="portada"
      className={`hero${settled ? " is-settled" : " is-intro"}`}
      aria-label="Portada"
      onKeyDown={e => {
        if (e.key === "Escape" && activeId) setActiveId(null);
      }}
    >
      <div className="hero-backdrop">
        <div id="hero-scene" className="scene">
          <video
            ref={videoRef}
            className="hero-video"
            src="/media/videos/portada/hero.mp4"
            poster="/media/images/brochure/the-slope.webp"
            autoPlay={!reduced}
            muted
            loop
            playsInline
            disablePictureInPicture
            controlsList="nodownload noplaybackrate noremoteplayback"
            preload="metadata"
            aria-label="Video arquitectónico de portada de Smithdelrio"
          />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      {/* Puntos interactivos directos sobre la arquitectura del Home */}
      <div className="hero-hotspots" role="group" aria-label="Explorar servicios sobre la fachada">
        {hotspots.map(spot => {
          const isCurrent = activeId === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              className={`hero-spot${isCurrent ? " is-active" : ""}`}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              aria-label={`${spot.part}: ${spot.service}`}
              aria-expanded={isCurrent}
              onMouseEnter={() => setActiveId(spot.id)}
              onFocus={() => setActiveId(spot.id)}
              onClick={() => setActiveId(prev => (prev === spot.id ? null : spot.id))}
            >
              <span className="hero-spot-ring" aria-hidden="true" />
              <span className="hero-spot-core" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className="hero-overlay">
        <div className="hero-copy">
          <h1 className="hero-title">Cada metro<br /> tiene propósito<span>.</span></h1>
          <p className="hero-sub">
            Diseñamos arquitectura contemporánea, estructuras, interiores y proyectos urbanos en Huancayo y Chachapoyas.
          </p>
        </div>

        {active && (
          <div className="hero-spot-card" role="region" aria-label={active.service}>
            <div className="hero-spot-top">
              <span className="hero-spot-kicker">{active.number} · {active.part}</span>
              <button
                type="button"
                className="hero-spot-close"
                aria-label="Cerrar detalle"
                onClick={() => setActiveId(null)}
              >
                <Close size={15} />
              </button>
            </div>
            <h2>{active.service}</h2>
            <p>{active.summary}</p>
            <a
              className="hero-spot-cta"
              href={`https://wa.me/51999999159?text=${encodeURIComponent(
                `Hola Smithdelrio, seleccioné "${active.part}" (${active.service}) en su portada y quisiera cotizar.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={15} /> Cotizar este servicio <ArrowUpRight size={14} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
