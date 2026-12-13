"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useState, type ReactNode } from "react";
import { viewLabels, viewMode } from "@/lib/view-mode";
import { ArrowUpRight, RefreshCw, RotateCcw, RotateCw } from "./icons";
import { Elevation } from "./elevation";
import "@/features/hero/hero.css";

const Scene = dynamic(() => import("@/features/hero/scene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function Hero() {
  const [mode, setMode] = useState<keyof typeof viewLabels>("materials");
  const [state, setState] = useState<"off" | "loading" | "ready" | "failed">("off");
  const [replay, setReplay] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [angle, setAngle] = useState(0);
  const [settled, setSettled] = useState(false);
  const fail = useCallback(() => setState("failed"), []);
  const ready = useCallback(() => setState(s => s === "loading" ? "ready" : s), []);
  const active = state === "ready" || state === "loading";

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
    const timer = window.setTimeout(() => setSettled(true), 1000);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  useEffect(() => {
    const context = document.createElement("canvas").getContext("webgl2");
    if (!context) {
      const id = requestAnimationFrame(fail);
      return () => cancelAnimationFrame(id);
    }
    context.getExtension("WEBGL_lose_context")?.loseContext();
    const id = requestAnimationFrame(() => setState("loading"));
    return () => cancelAnimationFrame(id);
  }, [fail]);

  return (
    <section id="portada" className={`hero${settled ? " is-settled" : " is-intro"}`} aria-label="Portada">
      <div className="hero-backdrop">
        <div id="hero-scene" className={`scene ${mode}`}>
          {state !== "ready" && (mode === "plan" ? <Elevation /> : (
            <div className="crop">
              <Image
                src="/maqueta.png"
                alt="Maqueta conceptual de fachada con balcones y paños de terracota"
                fill
                preload
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          ))}
          {active && (
            <div className="model-stage" role="img" aria-label="Edificio conceptual interactivo de seis niveles">
              <SceneBoundary onFailure={fail}>
                <Scene mode={mode} angle={angle} replay={replay} reduced={reduced} onReady={ready} onFailure={fail} />
              </SceneBoundary>
            </div>
          )}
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

        <div className="hero-bar">
          <div className="hero-links">
            <a className="hero-link" href="#proyectos">Ver proyectos <ArrowUpRight size={15} /></a>
            <figcaption className="hero-caption" aria-live="polite">
              {state === "loading"
                ? "Cargando modelo…"
                : state === "failed"
                  ? "3D no disponible. Puedes usar las tres vistas estáticas."
                  : active
                    ? "Modelo interactivo · Arrastra para girar"
                    : "Vista conceptual"}
            </figcaption>
          </div>

          <div className="hero-controls">
            {state === "ready" && (
              <div className="model-actions">
                <button type="button" aria-label="Girar a la izquierda" onClick={() => setAngle(a => a - 0.28)}><RotateCcw size={15} /></button>
                {!reduced && <button type="button" onClick={() => setReplay(r => r + 1)}><RefreshCw size={13} /> Repetir construcción</button>}
                <button type="button" aria-label="Girar a la derecha" onClick={() => setAngle(a => a + 0.28)}><RotateCw size={15} /></button>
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
      </div>
    </section>
  );
}
