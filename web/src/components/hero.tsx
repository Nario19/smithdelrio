"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, WhatsApp } from "./icons";
import "@/features/hero/hero.css";

type LogoSegment = {
  id: string;
  number: string;
  label: string;
  href: string;
  hint: string;
  color: string;
  className: string;
};

type FacadeZone = {
  id: string;
  number: string;
  level: string;
  title: string;
  tag: string;
  detail: string;
  points: string;
  badgeX: number;
  badgeY: number;
};

const logoSegments: LogoSegment[] = [
  {
    id: "proyectos",
    number: "01",
    label: "Nuestros proyectos",
    href: "/proyectos",
    hint: "Ciudad interactiva con 19 obras reales",
    color: "#d8653c",
    className: "sr-bar sr-bar--1",
  },
  {
    id: "galeria",
    number: "02",
    label: "+Proyectos",
    href: "/galeria",
    hint: "Galería arquitectónica y fichas completas",
    color: "#3b82b6",
    className: "sr-bar sr-bar--2",
  },
  {
    id: "nosotros",
    number: "03",
    label: "Quiénes somos",
    href: "/nosotros",
    hint: "Misión, visión y proceso de trabajo",
    color: "#4f9a78",
    className: "sr-bar sr-bar--3",
  },
  {
    id: "servicios",
    number: "04",
    label: "Servicios",
    href: "/servicios",
    hint: "Arquitectura, interiores, estructuras y obra",
    color: "#d49b38",
    className: "sr-bar sr-bar--4",
  },
  {
    id: "contacto",
    number: "05",
    label: "Contacto",
    href: "/contacto",
    hint: "Cotizador rápido y sedes en Huancayo y Chachapoyas",
    color: "#c9566e",
    className: "sr-bar sr-bar--5",
  },
];

// Coordinates calibrated to /media/images/PROYECTO/2026/local-de-recepciones-huancan/render-03.webp (1440x810)
const facadeZones: FacadeZone[] = [
  {
    id: "azotea",
    number: "01",
    level: "Azotea y pérgola",
    title: "Ampliación y Estructuras",
    tag: "ETABS · Supervisión",
    detail: "Ampliaciones de últimos niveles, terrazas, estructuras sismorresistentes y supervisión.",
    points: "228,88 1324,88 1324,188 228,188",
    badgeX: 244,
    badgeY: 108,
  },
  {
    id: "residencial",
    number: "02",
    level: "Niveles 3 y 4 · Fachada",
    title: "Vivienda Multifamiliar",
    tag: "Diseño + 3D",
    detail: "Edificios residenciales, casas de campo y departamentos con expediente municipal completo.",
    points: "158,188 1330,188 1330,428 158,428",
    badgeX: 176,
    badgeY: 212,
  },
  {
    id: "interiores",
    number: "03",
    level: "Nivel 2 · Galería",
    title: "Diseño de Interiores",
    tag: "Espacios · Luz",
    detail: "Remodelaciones integrales, iluminación arquitectónica, acabados y mobiliario a medida.",
    points: "222,458 1236,458 1236,540 222,540",
    badgeX: 240,
    badgeY: 478,
  },
  {
    id: "comercial",
    number: "04",
    level: "Planta baja · Acceso",
    title: "Local Comercial y Obra",
    tag: "Llave en mano",
    detail: "Locales comerciales, hoteles, salones de recepciones y ejecución integral de obra.",
    points: "222,540 1236,540 1236,682 222,682",
    badgeX: 240,
    badgeY: 562,
  },
];

export function Hero() {
  const [settled, setSettled] = useState(false);
  const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);
  const [activeZoneId, setActiveZoneId] = useState<string>("residencial");
  const [quotingZoneId, setQuotingZoneId] = useState<string | null>(null);
  const [area, setArea] = useState("250");
  const [city, setCity] = useState("Huancayo");
  const [clientName, setClientName] = useState("");

  const activeSegment = logoSegments.find(seg => seg.id === hoveredBarId) ?? null;
  const activeZone = facadeZones.find(z => z.id === activeZoneId) ?? facadeZones[0];
  const quotingZone = facadeZones.find(z => z.id === quotingZoneId) ?? null;

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("sr-nav-preview", {
        detail: activeSegment
          ? { href: activeSegment.href, color: activeSegment.color }
          : { href: null, color: null },
      })
    );
    return () => {
      window.dispatchEvent(
        new CustomEvent("sr-nav-preview", {
          detail: { href: null, color: null },
        })
      );
    };
  }, [activeSegment]);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      const immediate = window.setTimeout(() => setSettled(true), 0);
      return () => window.clearTimeout(immediate);
    }
    const timer = window.setTimeout(() => setSettled(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  function handleQuoteSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!quotingZone) return;
    const areaText = area.trim() ? `${area.trim()} m²` : "por definir";
    const who = clientName.trim() ? `Soy ${clientName.trim()}. ` : "";
    const msg = `${who}Hola Smithdelrio, seleccioné "${quotingZone.title}" (${quotingZone.level}) en su portada. Área aproximada: ${areaText}, ubicación: ${city}. Quisiera solicitar una cotización.`;
    window.open(
      `https://wa.me/51999999159?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section
      id="portada"
      className={`hero${settled ? " is-settled" : " is-intro"}`}
      aria-label="Portada"
      onKeyDown={e => {
        if (e.key === "Escape" && quotingZoneId) setQuotingZoneId(null);
      }}
    >
      <h1 className="sr-only">Cada metro tiene propósito.</h1>

      {/* Fullscreen architectural elevation with pixel-locked perspective SVG contours */}
      <div className="hero-backdrop">
        <div id="hero-scene" className="scene">
          <svg
            className="hero-facade-svg"
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
            role="group"
            aria-label="Fachada arquitectónica interactiva de Smithdelrio con cuatro niveles cotizables"
          >
            <defs>
              <filter id="zoneGlow" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <image
              href="/media/images/PROYECTO/2026/local-de-recepciones-huancan/render-03.webp"
              x="0"
              y="0"
              width="1440"
              height="810"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Subtle dark architectural veil so illuminated contour stands out crisply */}
            <rect x="0" y="0" width="1440" height="810" fill="rgba(10, 10, 12, 0.28)" pointerEvents="none" />

            {facadeZones.map(zone => {
              const isCurrent = (quotingZoneId ?? activeZoneId) === zone.id;
              return (
                <polygon
                  key={zone.id}
                  points={zone.points}
                  className={`hero-zone-poly${isCurrent ? " is-active" : ""}`}
                  filter={isCurrent ? "url(#zoneGlow)" : undefined}
                  role="button"
                  tabIndex={0}
                  aria-label={`${zone.title} (${zone.level}) — Clic para cotizar`}
                  aria-pressed={isCurrent}
                  onMouseEnter={() => setActiveZoneId(zone.id)}
                  onFocus={() => setActiveZoneId(zone.id)}
                  onClick={() => {
                    setActiveZoneId(zone.id);
                    setQuotingZoneId(zone.id);
                  }}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveZoneId(zone.id);
                      setQuotingZoneId(zone.id);
                    }
                  }}
                />
              );
            })}
          </svg>
        </div>
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="hero-overlay">
        {/* Bottom-left: Interactive 5-bar SR logo synced with top navbar */}
        <div
          className={`hero-logo-nav${activeSegment ? " has-active" : ""}`}
          role="navigation"
          aria-label="Logo interactivo de Smithdelrio"
          onMouseLeave={() => setHoveredBarId(null)}
        >
          <div className="sr-monogram">
            {logoSegments.map(seg => {
              const isCurrent = hoveredBarId === seg.id;
              return (
                <Link
                  key={seg.id}
                  href={seg.href}
                  className={`${seg.className}${isCurrent ? " is-active" : ""}`}
                  style={{ "--bar-color": seg.color } as CSSProperties}
                  aria-label={`Ir a ${seg.label}`}
                  title={`${seg.label} — ${seg.hint}`}
                  onMouseEnter={() => setHoveredBarId(seg.id)}
                  onFocus={() => setHoveredBarId(seg.id)}
                  onBlur={() => setHoveredBarId(prev => (prev === seg.id ? null : prev))}
                />
              );
            })}
          </div>

          <div className="sr-wordmark" aria-hidden="true">
            {"SMITHDELRIO".split("").map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </div>

          <div
            className="sr-readout"
            style={
              activeSegment
                ? ({ "--bar-color": activeSegment.color } as CSSProperties)
                : undefined
            }
            aria-live="polite"
          >
            {activeSegment ? (
              <>
                <span className="sr-readout-swatch" aria-hidden="true" />
                <span className="sr-readout-num">{activeSegment.number}</span>
                <span className="sr-readout-label">{activeSegment.label}</span>
                <ArrowUpRight size={14} className="sr-readout-arrow" />
                <span className="sr-readout-hint">{activeSegment.hint}</span>
              </>
            ) : (
              <span className="sr-readout-idle">
                Haz clic en cada bloque del logo para explorar el estudio
              </span>
            )}
          </div>
        </div>

        {/* Right: Casa Glicina-inspired synchronized quote panel */}
        <aside className="hero-quote-panel" aria-label="Cotizador interactivo por nivel del edificio">
          {!quotingZone ? (
            <>
              <div className="hq-head">
                <span className="hq-kicker">Cotización directa · Huancayo y Chachapoyas</span>
                <h2 className="hq-title">Elige tu proyecto</h2>
                <p className="hq-sub">
                  Pasa el cursor por el edificio o la lista y haz clic para cotizar al instante.
                </p>
              </div>

              <div className="hq-list" role="group" aria-label="Tipos de proyecto en fachada">
                {facadeZones.map(zone => {
                  const isCurrent = activeZone.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      className={`hq-row${isCurrent ? " is-active" : ""}`}
                      aria-pressed={isCurrent}
                      onMouseEnter={() => setActiveZoneId(zone.id)}
                      onFocus={() => setActiveZoneId(zone.id)}
                      onClick={() => {
                        setActiveZoneId(zone.id);
                        setQuotingZoneId(zone.id);
                      }}
                    >
                      <span className="hq-row-main">
                        <span className="hq-row-title">{zone.title}</span>
                        <span className="hq-row-level">{zone.level}</span>
                      </span>
                      <span className="hq-row-meta">
                        <span className="hq-row-tag">{zone.tag}</span>
                        <ArrowUpRight size={14} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <form className="hq-form" onSubmit={handleQuoteSubmit}>
              <button
                type="button"
                className="hq-back"
                onClick={() => setQuotingZoneId(null)}
              >
                <ArrowLeft size={14} /> Cambiar nivel
              </button>

              <div className="hq-selected">
                <span className="hq-kicker">{quotingZone.number} · {quotingZone.level}</span>
                <h2 className="hq-title">{quotingZone.title}</h2>
                <p className="hq-sub">{quotingZone.detail}</p>
              </div>

              <div className="hq-fields">
                <label className="hq-field">
                  <span>Área aprox. (m²)</span>
                  <input
                    type="number"
                    min={20}
                    max={50000}
                    value={area}
                    onChange={e => setArea(e.target.value)}
                    placeholder="250"
                  />
                </label>

                <label className="hq-field">
                  <span>Ubicación</span>
                  <select value={city} onChange={e => setCity(e.target.value)}>
                    <option value="Huancayo">Huancayo</option>
                    <option value="El Tambo">El Tambo</option>
                    <option value="Chilca">Chilca</option>
                    <option value="Chachapoyas">Chachapoyas</option>
                    <option value="Otra ciudad">Otra ciudad</option>
                  </select>
                </label>
              </div>

              <label className="hq-field">
                <span>Tu nombre (opcional)</span>
                <input
                  type="text"
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                />
              </label>

              <button type="submit" className="hq-submit">
                <WhatsApp size={16} /> Cotizar por WhatsApp <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </aside>
      </div>
    </section>
  );
}
