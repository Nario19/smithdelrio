"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent, MouseEvent } from "react";
import { ArrowLeft, ArrowUpRight, Close, WhatsApp } from "./icons";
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

type ServiceZone = {
  id: "arquitectura" | "interiores" | "obras" | "supervision" | "estructuras";
  number: string;
  shortLabel: string;
  title: string;
  part: string;
  tag: string;
  detail: string;
  points: string;
  accent: string;
  zoomTx: string;
  zoomTy: string;
  zoomScale: number;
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

// Single unified architectural cutaway (/media/images/portada/servicios-home.webp, 1440x810)
const serviceZones: ServiceZone[] = [
  {
    id: "arquitectura",
    number: "01",
    shortLabel: "Arquitectura",
    title: "Diseño Arquitectónico",
    part: "Fachada y volumetría",
    tag: "Planos · 3D",
    detail: "Anteproyectos, volumetría 3D y expedientes municipales residenciales y comerciales.",
    points: "88,184 720,184 720,476 88,476",
    accent: "#f6c982",
    zoomTx: "38.5%",
    zoomTy: "18%",
    zoomScale: 1.95,
  },
  {
    id: "interiores",
    number: "02",
    shortLabel: "Interiores",
    title: "Diseño de Interiores",
    part: "Sala, madera y luz",
    tag: "Espacios · Luz",
    detail: "Iluminación arquitectónica, paleta de materiales y mobiliario diseñado a medida.",
    points: "94,476 1142,476 1142,592 94,592",
    accent: "#ffcf8c",
    zoomTx: "9%",
    zoomTy: "-12.5%",
    zoomScale: 1.26,
  },
  {
    id: "obras",
    number: "03",
    shortLabel: "Obras",
    title: "Ejecución de Obras",
    part: "Planta baja en obra",
    tag: "Llave en mano",
    detail: "Construcción integral con control técnico, eficiencia en plazos y acabados de precisión.",
    points: "94,592 1354,592 1354,736 94,736",
    accent: "#f2a979",
    zoomTx: "0%",
    zoomTy: "-4.8%",
    zoomScale: 1.1,
  },
  {
    id: "supervision",
    number: "04",
    shortLabel: "Supervisión",
    title: "Supervisión Técnica",
    part: "Azotea · Revisión en obra",
    tag: "Calidad · RNE",
    detail: "Acompañamiento en obra, verificación de planos, control de calidad y normativa.",
    points: "298,94 1142,94 1142,196 298,196",
    accent: "#8ee3be",
    zoomTx: "0%",
    zoomTy: "24%",
    zoomScale: 1.5,
  },
  {
    id: "estructuras",
    number: "05",
    shortLabel: "Estructuras",
    title: "Diseño Estructural y Especialidades",
    part: "Corte estructural y MEP",
    tag: "ETABS · BIM",
    detail: "Ingeniería sismorresistente, vigas, columnas y coordinación integral de especialidades.",
    points: "720,196 1358,196 1358,476 720,476",
    accent: "#90cdff",
    zoomTx: "-44%",
    zoomTy: "16%",
    zoomScale: 1.9,
  },
];

export function Hero() {
  const [settled, setSettled] = useState(false);
  const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);
  const [activeZoneId, setActiveZoneId] = useState<ServiceZone["id"]>("arquitectura");
  const [quotingZoneId, setQuotingZoneId] = useState<ServiceZone["id"] | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [area, setArea] = useState("250");
  const [city, setCity] = useState("Huancayo");
  const [customCity, setCustomCity] = useState("");
  const [email, setEmail] = useState("");
  const [clientName, setClientName] = useState("");

  const activeSegment = logoSegments.find(seg => seg.id === hoveredBarId) ?? null;
  const currentZoneId = quotingZoneId ?? activeZoneId;
  const activeZone = serviceZones.find(z => z.id === currentZoneId) ?? serviceZones[0];
  const quotingZone = serviceZones.find(z => z.id === quotingZoneId) ?? null;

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
    const timer = window.setTimeout(() => setSettled(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  function handleSceneMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 2.2, ry: nx * 2.8 });
  }

  function handleQuoteSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!quotingZone) return;
    const areaText = area.trim() ? `${area.trim()} m²` : "por definir";
    const resolvedCity = city === "Otra ciudad" ? customCity.trim() || "Otra ciudad" : city;
    const lines = [
      `Hola Smithdelrio, quisiera cotizar el servicio de ${quotingZone.title}:`,
      clientName.trim() ? `- Nombre: ${clientName.trim()}` : null,
      email.trim() ? `- Correo: ${email.trim()}` : null,
      `- Ciudad: ${resolvedCity}`,
      `- Área aproximada: ${areaText}`,
    ].filter(Boolean);

    window.open(
      `https://wa.me/51999999159?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section
      id="portada"
      className={`hero${settled ? " is-settled" : " is-intro"}${quotingZone ? " is-quoting" : ""}`}
      aria-label="Portada"
      onMouseMove={handleSceneMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      onKeyDown={e => {
        if (e.key === "Escape" && quotingZoneId) setQuotingZoneId(null);
      }}
    >
      <h1 className="sr-only">Cada metro tiene propósito.</h1>

      {/* Single unified, subtly animated realistic building strictly below the top navbar */}
      <div
        className={`hero-stage-wrap${quotingZone ? " is-zoomed" : ""}`}
        onClick={() => {
          if (quotingZone) setQuotingZoneId(null);
        }}
      >
        <div
          id="hero-scene"
          className={`hero-stage${quotingZone ? " is-zoomed" : ""}`}
          style={
            {
              "--rx": quotingZone ? "0deg" : `${tilt.rx.toFixed(2)}deg`,
              "--ry": quotingZone ? "0deg" : `${tilt.ry.toFixed(2)}deg`,
              "--zone-accent": activeZone.accent,
              "--zoom-tx": quotingZone ? quotingZone.zoomTx : "0%",
              "--zoom-ty": quotingZone ? quotingZone.zoomTy : "0%",
              "--zoom-scale": quotingZone ? String(quotingZone.zoomScale) : "1.02",
            } as CSSProperties
          }
        >
          <svg
            className="hero-facade-svg"
            viewBox="-140 -60 1720 870"
            preserveAspectRatio="xMidYMin slice"
            role="group"
            aria-label="Edificio interactivo de Smithdelrio con cinco servicios cotizables"
          >
            <defs>
              <filter id="softGlow" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="skyExtend" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#868f99" />
                <stop offset="48%" stopColor="#a4a8ac" />
                <stop offset="100%" stopColor="#b8b0a7" />
              </linearGradient>
              <linearGradient id="groundExtend" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#26282c" />
                <stop offset="100%" stopColor="#1b1c1f" />
              </linearGradient>
              <linearGradient id="leftEdgeBlend" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#868f99" stopOpacity="1" />
                <stop offset="68%" stopColor="#868f99" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#868f99" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="rightEdgeBlend" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#b8b0a7" stopOpacity="0" />
                <stop offset="32%" stopColor="#b8b0a7" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#b8b0a7" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="skyFeather" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(164,168,172,0.92)" />
                <stop offset="55%" stopColor="rgba(164,168,172,0.32)" />
                <stop offset="100%" stopColor="rgba(164,168,172,0)" />
              </linearGradient>
              <linearGradient id="ambientSweep" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,236,204,0.12)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>

            {/* Seamless sky & ground backdrop so the building steps back cleanly below the navbar */}
            <rect x="-140" y="-60" width="1720" height="650" fill="url(#skyExtend)" pointerEvents="none" />
            <rect x="-140" y="590" width="1720" height="220" fill="url(#groundExtend)" pointerEvents="none" />

            <image
              href="/media/images/portada/servicios-home.webp"
              x="0"
              y="0"
              width="1440"
              height="810"
              preserveAspectRatio="xMidYMid slice"
              className="facade-photo"
            />

            {/* Soft edge feathers blending the photo seamlessly into extended sky/sides */}
            <rect x="0" y="-6" width="1440" height="36" fill="url(#skyFeather)" pointerEvents="none" />
            <rect x="-140" y="0" width="176" height="590" fill="url(#leftEdgeBlend)" pointerEvents="none" />
            <rect x="1404" y="0" width="176" height="590" fill="url(#rightEdgeBlend)" pointerEvents="none" />

            {/* Subtle living ambient sunlight drift across the building */}
            <rect
              className="ambient-light-sweep"
              x="-420"
              y="0"
              width="520"
              height="810"
              fill="url(#ambientSweep)"
              pointerEvents="none"
            />

            {/* Ultra-subtle architectural contrast balance without muddying QHD clarity */}
            <rect x="0" y="0" width="1440" height="810" fill="rgba(10, 11, 13, 0.04)" pointerEvents="none" />

            {/* Minimalist realistic cues calibrated to each real cutaway zone */}
            {currentZoneId === "arquitectura" && (
              <g className="cue-layer cue-arquitectura" pointerEvents="none" aria-hidden="true">
                <line x1="72" y1="184" x2="736" y2="184" />
                <line x1="72" y1="476" x2="736" y2="476" />
                <line x1="88" y1="168" x2="88" y2="492" />
                <line x1="720" y1="168" x2="720" y2="492" />
              </g>
            )}

            {currentZoneId === "interiores" && (
              <g className="cue-layer cue-interiores" pointerEvents="none" aria-hidden="true">
                <rect x="98" y="480" width="1040" height="108" />
              </g>
            )}

            {currentZoneId === "obras" && (
              <g className="cue-layer cue-obras" pointerEvents="none" aria-hidden="true">
                <line x1="80" y1="736" x2="1368" y2="736" />
              </g>
            )}

            {currentZoneId === "supervision" && (
              <g className="cue-layer cue-supervision" pointerEvents="none" aria-hidden="true">
                <line className="level-line" x1="298" y1="146" x2="1142" y2="146" />
                <circle cx="298" cy="146" r="4" />
                <circle cx="836" cy="146" r="4" />
                <circle cx="1142" cy="146" r="4" />
              </g>
            )}

            {currentZoneId === "estructuras" && (
              <g className="cue-layer cue-estructuras" pointerEvents="none" aria-hidden="true">
                <line x1="724" y1="196" x2="724" y2="476" />
                <line x1="1020" y1="196" x2="1020" y2="476" />
                <line x1="1296" y1="196" x2="1296" y2="476" />
                <line x1="720" y1="336" x2="1358" y2="336" />
              </g>
            )}

            {/* 5 real architectural polygons: hover illuminates, click opens direct quote */}
            {serviceZones.map(zone => {
              const isCurrent = currentZoneId === zone.id;
              return (
                <polygon
                  key={zone.id}
                  points={zone.points}
                  className={`hero-zone-poly${isCurrent ? " is-active" : ""}`}
                  style={{ "--zone-accent": zone.accent } as CSSProperties}
                  filter={isCurrent ? "url(#softGlow)" : undefined}
                  role="button"
                  tabIndex={0}
                  aria-label={`${zone.title} (${zone.part}) — Clic para cotizar`}
                  aria-pressed={isCurrent}
                  onMouseEnter={() => setActiveZoneId(zone.id)}
                  onFocus={() => setActiveZoneId(zone.id)}
                  onClick={e => {
                    e.stopPropagation();
                    if (quotingZoneId === zone.id) {
                      setQuotingZoneId(null);
                    } else {
                      setActiveZoneId(zone.id);
                      setQuotingZoneId(zone.id);
                    }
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

          <div className="hero-scrim" aria-hidden="true" />
        </div>

        {quotingZone && (
          <button
            type="button"
            className="hero-zoom-reset"
            onClick={e => {
              e.stopPropagation();
              setQuotingZoneId(null);
            }}
          >
            <ArrowLeft size={14} /> Ver edificio completo
          </button>
        )}
      </div>

      {/* Desktop overlay + Mobile clean bottom dock (never covers the building on mobile) */}
      <div className="hero-overlay">
        {/* Bottom-left (desktop): Interactive 5-bar SR logo synced with top navbar */}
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

        {/* Right (desktop) / Bottom dock (mobile): Minimalist Casa Glicina quote panel */}
        <aside className="hero-quote-panel" aria-label="Cotizador interactivo de servicios">
          {!quotingZone ? (
            <>
              <div className="hq-head">
                <span className="hq-kicker">Huancayo y Chachapoyas</span>
                <h2 className="hq-title">Cotiza tu proyecto</h2>
                <p className="hq-sub">
                  Pasa el cursor por el edificio o elige un servicio y haz clic para cotizar.
                </p>
              </div>

              {/* Mobile horizontal pills so the building stays 100% visible above */}
              <div className="hq-pills" role="tablist" aria-label="Servicios en móvil">
                {serviceZones.map(zone => {
                  const isCurrent = activeZone.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      className={`hq-pill${isCurrent ? " is-active" : ""}`}
                      style={{ "--zone-accent": zone.accent } as CSSProperties}
                      onClick={() => setActiveZoneId(zone.id)}
                    >
                      <span>{zone.number}</span> {zone.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="hq-mobile-cta">
                <div className="hq-mobile-info">
                  <strong>{activeZone.title}</strong>
                  <p>{activeZone.detail}</p>
                </div>
                <button
                  type="button"
                  className="hq-submit"
                  onClick={() => setQuotingZoneId(activeZone.id)}
                >
                  <WhatsApp size={15} /> Cotizar {activeZone.shortLabel} <ArrowUpRight size={14} />
                </button>
              </div>

              {/* Desktop clean 5-service list synced with the single building */}
              <div className="hq-list" role="group" aria-label="Servicios oficiales de Smithdelrio">
                {serviceZones.map(zone => {
                  const isCurrent = activeZone.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      className={`hq-row${isCurrent ? " is-active" : ""}`}
                      style={{ "--zone-accent": zone.accent } as CSSProperties}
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
                        <span className="hq-row-level">{zone.part}</span>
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
              <div className="hq-form-bar">
                <button
                  type="button"
                  className="hq-back"
                  onClick={() => setQuotingZoneId(null)}
                >
                  <ArrowLeft size={14} /> Cambiar servicio
                </button>
                <button
                  type="button"
                  className="hq-close-btn"
                  aria-label="Cerrar cotizador"
                  onClick={() => setQuotingZoneId(null)}
                >
                  <Close size={15} />
                </button>
              </div>

              <div className="hq-selected">
                <span className="hq-kicker">{quotingZone.number} · {quotingZone.part}</span>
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

              {city === "Otra ciudad" && (
                <label className="hq-field">
                  <span>Escribe el nombre de tu ciudad</span>
                  <input
                    type="text"
                    required
                    value={customCity}
                    onChange={e => setCustomCity(e.target.value)}
                    placeholder="Ej. Lima, Tarma, Jauja"
                  />
                </label>
              )}

              <div className="hq-fields">
                <label className="hq-field">
                  <span>Tu nombre</span>
                  <input
                    type="text"
                    value={clientName}
                    onChange={e => setClientName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                  />
                </label>

                <label className="hq-field">
                  <span>Correo electrónico</span>
                  <input
                    type="email"
                    required={city === "Otra ciudad"}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="correo@ejemplo.com"
                  />
                </label>
              </div>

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
