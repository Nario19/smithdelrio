"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, MouseEvent } from "react";
import { ArrowLeft, ArrowUpRight, Close, Facebook, Instagram, TikTok, WhatsApp } from "./icons";
import "@/features/hero/hero.css";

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
  tagX: number;
  tagY: number;
  zoomTx: string;
  zoomTy: string;
  zoomScale: number;
  mobileTx: string;
  mobileTy: string;
  mobileScale: number;
};

// Calibrated to native 3K cutaway (/media/images/portada/servicios-home-v3.webp, 2720x1530 -> 1440x810 viewBox)
const serviceZones: ServiceZone[] = [
  {
    id: "arquitectura",
    number: "01",
    shortLabel: "Arquitectura",
    title: "Diseño Arquitectónico",
    part: "Taller, planos y maqueta",
    tag: "Planos · 3D",
    detail: "Anteproyectos, maquetas, volumetría 3D y expedientes municipales residenciales y comerciales.",
    points: "208,229 719,229 719,483 208,483",
    accent: "#f6c982",
    tagX: 208,
    tagY: 174,
    zoomTx: "36.5%",
    zoomTy: "12.5%",
    zoomScale: 2.05,
    mobileTx: "26%",
    mobileTy: "8%",
    mobileScale: 1.45,
  },
  {
    id: "interiores",
    number: "02",
    shortLabel: "Interiores",
    title: "Diseño de Interiores",
    part: "Sala, madera y mobiliario",
    tag: "Espacios · Luz",
    detail: "Iluminación arquitectónica, paleta de materiales y mobiliario diseñado a medida.",
    points: "492,485 954,485 954,588 492,588",
    accent: "#ffcf8c",
    tagX: 214,
    tagY: 514,
    zoomTx: "0%",
    zoomTy: "-32.5%",
    zoomScale: 2.0,
    mobileTx: "0%",
    mobileTy: "-20%",
    mobileScale: 1.45,
  },
  {
    id: "obras",
    number: "03",
    shortLabel: "Obras",
    title: "Ejecución de Obras",
    part: "Construcción y acabados",
    tag: "Llave en mano",
    detail: "Construcción integral con control técnico, eficiencia en plazos y acabados de precisión.",
    points: "216,588 1230,588 1230,724 216,724",
    accent: "#f2a979",
    tagX: 34,
    tagY: 530,
    zoomTx: "0%",
    zoomTy: "-15.5%",
    zoomScale: 1.32,
    mobileTx: "12%",
    mobileTy: "-14%",
    mobileScale: 1.3,
  },
  {
    id: "supervision",
    number: "04",
    shortLabel: "Supervisión",
    title: "Supervisión Técnica",
    part: "Azotea · Control en obra",
    tag: "Calidad · RNE",
    detail: "Acompañamiento en obra, verificación de planos, control de calidad y normativa.",
    points: "378,156 1058,156 1058,242 378,242",
    accent: "#8ee3be",
    tagX: 1072,
    tagY: 176,
    zoomTx: "0%",
    zoomTy: "42%",
    zoomScale: 1.85,
    mobileTx: "0%",
    mobileTy: "28%",
    mobileScale: 1.5,
  },
  {
    id: "estructuras",
    number: "05",
    shortLabel: "Estructuras",
    title: "Diseño Estructural y Especialidades",
    part: "Estructura e instalaciones MEP",
    tag: "ETABS · BIM",
    detail: "Ingeniería sismorresistente, vigas, columnas y coordinación integral de especialidades.",
    points: "719,240 1234,240 1234,483 719,483",
    accent: "#90cdff",
    tagX: 820,
    tagY: 184,
    zoomTx: "-36.5%",
    zoomTy: "11%",
    zoomScale: 2.05,
    mobileTx: "-26%",
    mobileTy: "8%",
    mobileScale: 1.45,
  },
];

export function Hero() {
  const [activeZoneId, setActiveZoneId] = useState<ServiceZone["id"]>("arquitectura");
  const [quotingZoneId, setQuotingZoneId] = useState<ServiceZone["id"] | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [mobileFocused, setMobileFocused] = useState(false);
  const [userInteracting, setUserInteracting] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [area, setArea] = useState("250");
  const [city, setCity] = useState("Huancayo");
  const [customCity, setCustomCity] = useState("");
  const [email, setEmail] = useState("");
  const [clientName, setClientName] = useState("");
  const idleTimerRef = useRef<number | null>(null);

  const currentZoneId = quotingZoneId ?? activeZoneId;
  const activeZone = serviceZones.find(z => z.id === currentZoneId) ?? serviceZones[0];
  const quotingZone = serviceZones.find(z => z.id === quotingZoneId) ?? null;

  // Pause auto-cycling during pointer/touch interaction and resume automatically after inactivity
  function markInteractive(zoneId?: ServiceZone["id"]) {
    if (zoneId) setActiveZoneId(zoneId);
    setUserInteracting(true);
    if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      setUserInteracting(false);
    }, 5200);
  }

  useEffect(() => {
    return () => {
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const zoomed = quotingZoneId !== null;
    window.dispatchEvent(new CustomEvent("sr-hero-zoom", { detail: { zoomed } }));
    return () => {
      window.dispatchEvent(new CustomEvent("sr-hero-zoom", { detail: { zoomed: false } }));
    };
  }, [quotingZoneId]);

  // Automatic showcase cycle across the 5 services when idle
  useEffect(() => {
    if (userInteracting || quotingZoneId !== null || panelOpen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setActiveZoneId(prev => {
        const idx = serviceZones.findIndex(z => z.id === prev);
        const next = serviceZones[(idx + 1) % serviceZones.length];
        return next.id;
      });
    }, 3200);

    return () => window.clearInterval(interval);
  }, [userInteracting, quotingZoneId, panelOpen]);

  function handleSceneMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 2.0, ry: nx * 2.4 });
  }

  function openZoneQuote(zoneId: ServiceZone["id"]) {
    setActiveZoneId(zoneId);
    setQuotingZoneId(zoneId);
    setPanelOpen(true);
    setMobileFocused(true);
  }

  function resetView() {
    setQuotingZoneId(null);
    setMobileFocused(false);
    setPanelOpen(false);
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
      className={`hero${quotingZone ? " is-quoting" : ""}${!panelOpen && !quotingZone ? " is-panel-hidden" : ""}`}
      aria-label="Portada"
      onMouseMove={handleSceneMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      onKeyDown={e => {
        if (e.key === "Escape" && (quotingZoneId || panelOpen)) resetView();
      }}
    >
      <h1 className="sr-only">Cada metro tiene propósito.</h1>

      {/* Full-bleed native 3K architectural cutaway */}
      <div
        className={`hero-stage-wrap${quotingZone ? " is-zoomed" : ""}`}
        onClick={() => {
          if (quotingZone || mobileFocused) resetView();
        }}
      >
        <div
          id="hero-scene"
          className={`hero-stage${quotingZone ? " is-zoomed" : ""}${mobileFocused ? " is-mobile-focused" : ""}`}
          style={
            {
              "--rx": quotingZone ? "0deg" : `${tilt.rx.toFixed(2)}deg`,
              "--ry": quotingZone ? "0deg" : `${tilt.ry.toFixed(2)}deg`,
              "--zone-accent": activeZone.accent,
              "--zoom-tx": quotingZone ? quotingZone.zoomTx : "0%",
              "--zoom-ty": quotingZone ? quotingZone.zoomTy : "0%",
              "--zoom-scale": quotingZone ? String(quotingZone.zoomScale) : "1.015",
              "--m-tx": mobileFocused || quotingZone ? activeZone.mobileTx : "0%",
              "--m-ty": mobileFocused || quotingZone ? activeZone.mobileTy : "0%",
              "--m-scale": mobileFocused || quotingZone ? String(activeZone.mobileScale) : "1",
            } as CSSProperties
          }
        >
          {/* Native HTML 3K img decodes at full 2720x1530 resolution even at 2x zoom (no SVG bitmap blur) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/images/portada/servicios-home-v3.webp"
            alt="Corte arquitectónico interactivo de los cinco servicios de Smithdelrio"
            width={2720}
            height={1530}
            decoding="async"
            fetchPriority="high"
            className="facade-photo-img"
          />

          <svg
            className="hero-facade-svg"
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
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
              <linearGradient id="ambientSweep" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,236,204,0.12)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>

            <rect
              className="ambient-light-sweep"
              x="-420"
              y="0"
              width="520"
              height="810"
              fill="url(#ambientSweep)"
              pointerEvents="none"
            />

            {currentZoneId === "arquitectura" && (
              <g className="cue-layer cue-arquitectura" pointerEvents="none" aria-hidden="true">
                <line x1="194" y1="229" x2="733" y2="229" />
                <line x1="194" y1="483" x2="733" y2="483" />
                <line x1="208" y1="215" x2="208" y2="497" />
                <line x1="719" y1="215" x2="719" y2="497" />
              </g>
            )}

            {currentZoneId === "interiores" && (
              <g className="cue-layer cue-interiores" pointerEvents="none" aria-hidden="true">
                <rect x="496" y="489" width="454" height="95" />
              </g>
            )}

            {currentZoneId === "obras" && (
              <g className="cue-layer cue-obras" pointerEvents="none" aria-hidden="true">
                <line x1="204" y1="724" x2="1242" y2="724" />
              </g>
            )}

            {currentZoneId === "supervision" && (
              <g className="cue-layer cue-supervision" pointerEvents="none" aria-hidden="true">
                <line className="level-line" x1="378" y1="200" x2="1058" y2="200" />
                <circle cx="378" cy="200" r="4" />
                <circle cx="812" cy="200" r="4" />
                <circle cx="1058" cy="200" r="4" />
              </g>
            )}

            {currentZoneId === "estructuras" && (
              <g className="cue-layer cue-estructuras" pointerEvents="none" aria-hidden="true">
                <line x1="722" y1="240" x2="722" y2="483" />
                <line x1="958" y1="240" x2="958" y2="483" />
                <line x1="1192" y1="240" x2="1192" y2="483" />
                <line x1="719" y1="362" x2="1234" y2="362" />
              </g>
            )}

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
                  onMouseEnter={() => markInteractive(zone.id)}
                  onPointerDown={() => markInteractive(zone.id)}
                  onFocus={() => markInteractive(zone.id)}
                  onClick={e => {
                    e.stopPropagation();
                    if (quotingZoneId === zone.id) {
                      resetView();
                    } else {
                      openZoneQuote(zone.id);
                    }
                  }}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openZoneQuote(zone.id);
                    }
                  }}
                />
              );
            })}

            {/* Auto-fit HTML pill inside foreignObject so text NEVER overflows its frame */}
            {!quotingZone && (
              <foreignObject
                key={activeZone.id}
                x={activeZone.tagX}
                y={activeZone.tagY}
                width="520"
                height="56"
                className="zone-svg-label"
                pointerEvents="none"
                aria-hidden="true"
              >
                <div
                  className="zone-callout-pill"
                  style={{ "--zone-accent": activeZone.accent } as CSSProperties}
                >
                  <span className="zone-callout-dot" />
                  <span className="zone-callout-text">
                    {activeZone.number} · {activeZone.title}
                  </span>
                </div>
              </foreignObject>
            )}
          </svg>

          <div className="hero-scrim" aria-hidden="true" />
        </div>

        {(quotingZone || mobileFocused) && (
          <button
            type="button"
            className="hero-zoom-reset"
            onClick={e => {
              e.stopPropagation();
              resetView();
            }}
          >
            <ArrowLeft size={14} /> Ver edificio completo
          </button>
        )}
      </div>

      {/* Unified single WhatsApp + Cotizador control (collapsed by default on desktop so building shines) */}
      <div className="hero-overlay">
        <div className="hero-socials" aria-label="Redes sociales de Smithdelrio">
          <a
            href="https://www.facebook.com/smithdelrio/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook @smithdelrio"
            title="Facebook @smithdelrio"
          >
            <Facebook size={17} />
          </a>
          <a
            href="https://www.instagram.com/smithdelrio/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @smithdelrio"
            title="Instagram @smithdelrio"
          >
            <Instagram size={17} />
          </a>
          <a
            href="https://www.tiktok.com/@smithdelrio"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok @smithdelrio"
            title="TikTok @smithdelrio"
          >
            <TikTok size={17} />
          </a>
        </div>

        {!panelOpen && !quotingZone && (
          <button
            type="button"
            className="hq-wa-launcher"
            onClick={() => setPanelOpen(true)}
          >
            <span className="hq-wa-launcher-text">Cotiza por WhatsApp</span>
            <span className="hq-wa-launcher-circle" aria-hidden="true">
              <WhatsApp size={22} />
            </span>
          </button>
        )}

        <aside
          className={`hero-quote-panel${!panelOpen && !quotingZone ? " is-collapsed-desktop" : ""}`}
          aria-label="Cotizador unificado por WhatsApp"
        >
          {!quotingZone ? (
            <>
              <div className="hq-head">
                <div className="hq-head-row">
                  <span className="hq-kicker">
                    <WhatsApp size={13} /> Cotizador directo · WhatsApp
                  </span>
                  <button
                    type="button"
                    className="hq-hide-btn"
                    aria-label="Ocultar cotizador"
                    title="Ocultar"
                    onClick={() => setPanelOpen(false)}
                  >
                    <Close size={14} />
                  </button>
                </div>
                <h2 className="hq-title">Cotiza tu proyecto</h2>
                <p className="hq-sub">
                  Pasa el cursor o haz clic en un servicio para cotizar directo por WhatsApp.
                </p>
              </div>

              {/* Mobile horizontal pills — tapping selects, pauses auto-cycle & centers that zone */}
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
                      onClick={() => {
                        markInteractive(zone.id);
                        setMobileFocused(true);
                      }}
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
                  className="hq-submit hq-submit--wa"
                  onClick={() => openZoneQuote(activeZone.id)}
                >
                  <WhatsApp size={16} /> Cotizar {activeZone.shortLabel} por WhatsApp <ArrowUpRight size={14} />
                </button>
              </div>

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
                      onMouseEnter={() => markInteractive(zone.id)}
                      onFocus={() => markInteractive(zone.id)}
                      onClick={() => openZoneQuote(zone.id)}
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
                  onClick={resetView}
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

              <button type="submit" className="hq-submit hq-submit--wa">
                <WhatsApp size={16} /> Cotizar por WhatsApp <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </aside>
      </div>
    </section>
  );
}
