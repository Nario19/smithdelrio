"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties, FormEvent, MouseEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close, WhatsApp } from "./icons";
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

type ServiceStage = {
  id: "arquitectura" | "interiores" | "obras" | "supervision" | "estructuras";
  number: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  tag: string;
  deliverables: string;
  detail: string;
  image: string;
  projectCredit: string;
  accent: string;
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

// 5 official services from BROCHURE SMITH DEL RIO with real studio renders & 3D stage effects
const serviceStages: ServiceStage[] = [
  {
    id: "arquitectura",
    number: "01",
    shortLabel: "Arquitectura",
    title: "Diseño Arquitectónico",
    subtitle: "Anteproyecto, volumetría 3D y planos municipales",
    tag: "Anteproyecto · 3D",
    deliverables: "Zonificación · Planos municipales · Renders fotorrealistas 3D",
    detail: "Diseñamos proyectos residenciales, comerciales y urbanos optimizando cada metro cuadrado.",
    image: "/media/images/PROYECTO/2026/local-de-recepciones-huancan/render-02.webp",
    projectCredit: "Local de Recepciones Huancán · 2026",
    accent: "#f6c982",
  },
  {
    id: "interiores",
    number: "02",
    shortLabel: "Interiores",
    title: "Diseño de Interiores",
    subtitle: "Iluminación, materialidad y mobiliario a medida",
    tag: "Espacios · Luz",
    deliverables: "Paleta de materiales · Iluminación cálida · Mobiliario a medida",
    detail: "Transformamos ambientes interiores en espacios funcionales, cálidos y con identidad propia.",
    image: "/media/images/PROYECTO/2026/casa-de-campo-a-chachapoyas/render-07.webp",
    projectCredit: "Casa de Campo A Chachapoyas · 2026",
    accent: "#f0b775",
  },
  {
    id: "obras",
    number: "03",
    shortLabel: "Obras",
    title: "Ejecución de Obras",
    subtitle: "Construcción llave en mano y acabados de precisión",
    tag: "Llave en mano",
    deliverables: "Obra gruesa · Acabados arquitectónicos · Control de plazos y presupuesto",
    detail: "Ejecutamos tu proyecto de principio a fin con control técnico riguroso y acabados finos.",
    image: "/media/images/PROYECTO/2026/local-de-recepciones-huancan/render-03.webp",
    projectCredit: "Elevación construida · Huancayo",
    accent: "#e58a5c",
  },
  {
    id: "supervision",
    number: "04",
    shortLabel: "Supervisión",
    title: "Supervisión Técnica",
    subtitle: "Control de calidad en campo y cumplimiento normativo",
    tag: "Calidad · Norma",
    deliverables: "Verificación de plomos y niveles · Normativa RNE · Valorizaciones",
    detail: "Acompañamos la obra en campo garantizando fidelidad a planos, seguridad y calidad constructiva.",
    image: "/media/images/PROYECTO/2024/black-box/render-01.webp",
    projectCredit: "Edificio Residencial Black Box · 2024",
    accent: "#6ee0b0",
  },
  {
    id: "estructuras",
    number: "05",
    shortLabel: "Estructuras",
    title: "Diseño Estructural y Especialidades",
    subtitle: "Ingeniería sismorresistente y coordinación BIM",
    tag: "ETABS · BIM",
    deliverables: "Cálculo sismorresistente (ETABS/SAP2000) · Sanitarias · Eléctricas",
    detail: "Desarrollamos el cálculo estructural y todas las especialidades técnicas coordinadas en BIM.",
    image: "/media/images/PROYECTO/2025/double-block/render-01.webp",
    projectCredit: "Vivienda Multifamiliar Double Block · 2025",
    accent: "#7ac4ff",
  },
];

export function Hero() {
  const [settled, setSettled] = useState(false);
  const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [quotingId, setQuotingId] = useState<ServiceStage["id"] | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [area, setArea] = useState("250");
  const [city, setCity] = useState("Huancayo");
  const [customCity, setCustomCity] = useState("");
  const [email, setEmail] = useState("");
  const [clientName, setClientName] = useState("");

  const activeSegment = logoSegments.find(seg => seg.id === hoveredBarId) ?? null;
  const activeStage = serviceStages[activeIndex];
  const quotingStage = serviceStages.find(s => s.id === quotingId) ?? null;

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
    setTilt({ rx: -ny * 3.4, ry: nx * 4.2 });
  }

  function stepStage(delta: number) {
    setActiveIndex(prev => (prev + delta + serviceStages.length) % serviceStages.length);
  }

  function handleQuoteSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!quotingStage) return;
    const areaText = area.trim() ? `${area.trim()} m²` : "por definir";
    const resolvedCity = city === "Otra ciudad" ? customCity.trim() || "Otra ciudad" : city;
    const lines = [
      `Hola Smithdelrio, quisiera cotizar el servicio de ${quotingStage.title}:`,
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
      className={`hero${settled ? " is-settled" : " is-intro"}${quotingStage ? " is-quoting" : ""}`}
      aria-label="Portada"
      onMouseMove={handleSceneMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      onKeyDown={e => {
        if (e.key === "Escape" && quotingId) setQuotingId(null);
      }}
    >
      <h1 className="sr-only">Cada metro tiene propósito.</h1>

      {/* 3D Interactive Architectural Service Stage (cleanly below top navbar) */}
      <div className="hero-stage-wrap">
        <div
          id="hero-scene"
          className={`hero-stage stage--${activeStage.id}`}
          style={
            {
              "--rx": `${tilt.rx.toFixed(2)}deg`,
              "--ry": `${tilt.ry.toFixed(2)}deg`,
              "--stage-accent": activeStage.accent,
            } as CSSProperties
          }
        >
          {serviceStages.map((stage, idx) => (
            <div
              key={stage.id}
              className={`stage-slide${idx === activeIndex ? " is-current" : ""}`}
              aria-hidden={idx !== activeIndex}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={stage.image}
                alt={`${stage.title} — ${stage.projectCredit}`}
                className={`stage-img stage-img--${stage.id}`}
              />
            </div>
          ))}

          {/* Service-specific 3D technical architectural overlay */}
          <svg
            className="stage-hud-svg"
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {activeStage.id === "arquitectura" && (
              <g className="hud-anim hud-arquitectura">
                <line x1="120" y1="180" x2="1320" y2="180" strokeDasharray="8 6" />
                <line x1="120" y1="620" x2="1320" y2="620" />
                <line x1="260" y1="90" x2="260" y2="710" strokeDasharray="6 6" />
                <line x1="1180" y1="90" x2="1180" y2="710" strokeDasharray="6 6" />
                <polygon points="260,180 760,100 1180,180 1180,620 260,620" fill="rgba(246, 201, 130, 0.08)" />
              </g>
            )}

            {activeStage.id === "interiores" && (
              <g className="hud-anim hud-interiores">
                <circle cx="520" cy="240" r="140" className="warm-orb" />
                <circle cx="940" cy="420" r="170" className="warm-orb" />
                <rect x="240" y="130" width="960" height="550" fill="none" strokeDasharray="4 8" />
              </g>
            )}

            {activeStage.id === "obras" && (
              <g className="hud-anim hud-obras">
                <rect className="build-band" x="150" y="520" width="1140" height="170" />
                <line x1="150" y1="520" x2="1290" y2="520" />
                <line x1="150" y1="360" x2="1290" y2="360" strokeDasharray="10 6" />
                <line x1="150" y1="200" x2="1290" y2="200" strokeDasharray="10 6" />
              </g>
            )}

            {activeStage.id === "supervision" && (
              <g className="hud-anim hud-supervision">
                <line className="scan-beam" x1="160" y1="260" x2="1280" y2="260" />
                <line x1="720" y1="80" x2="720" y2="730" strokeDasharray="5 7" />
                <circle cx="360" cy="260" r="7" />
                <circle cx="720" cy="260" r="7" />
                <circle cx="1080" cy="260" r="7" />
              </g>
            )}

            {activeStage.id === "estructuras" && (
              <g className="hud-anim hud-estructuras">
                <line x1="280" y1="100" x2="280" y2="720" />
                <line x1="500" y1="100" x2="500" y2="720" />
                <line x1="720" y1="100" x2="720" y2="720" />
                <line x1="940" y1="100" x2="940" y2="720" />
                <line x1="1160" y1="100" x2="1160" y2="720" />
                <line x1="240" y1="220" x2="1200" y2="220" />
                <line x1="240" y1="380" x2="1200" y2="380" />
                <line x1="240" y1="540" x2="1200" y2="540" />
                <circle cx="280" cy="220" r="5" />
                <circle cx="500" cy="220" r="5" />
                <circle cx="720" cy="220" r="5" />
                <circle cx="940" cy="220" r="5" />
                <circle cx="1160" cy="220" r="5" />
                <circle cx="500" cy="380" r="5" />
                <circle cx="720" cy="380" r="5" />
                <circle cx="940" cy="380" r="5" />
              </g>
            )}
          </svg>

          <div className="hero-scrim" aria-hidden="true" />

          {/* Floating live tour badge inside the stage (always visible & unobstructed on mobile & desktop) */}
          <div className="stage-tour-bar" style={{ "--stage-accent": activeStage.accent } as CSSProperties}>
            <div className="stage-tour-copy">
              <span className="stage-tour-step">
                <span className="stage-dot" aria-hidden="true" />
                {activeStage.number} / 05 · {activeStage.projectCredit}
              </span>
              <strong className="stage-tour-title">{activeStage.title}</strong>
              <span className="stage-tour-deliverables">{activeStage.deliverables}</span>
            </div>
            <div className="stage-tour-arrows">
              <button
                type="button"
                className="stage-arrow-btn"
                aria-label="Servicio anterior"
                onClick={() => stepStage(-1)}
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                className="stage-arrow-btn"
                aria-label="Siguiente servicio"
                onClick={() => stepStage(1)}
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop overlay + Mobile bottom control dock (never covers the 3D stage on mobile) */}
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

        {/* Right (desktop) / Bottom dock (mobile): 5-service tour selector + direct quoter */}
        <aside className="hero-quote-panel" aria-label="Recorrido de servicios y cotizador directo">
          {!quotingStage ? (
            <>
              <div className="hq-head">
                <span className="hq-kicker">Recorrido de servicios · Huancayo y Chachapoyas</span>
                <h2 className="hq-title">Cotiza tu proyecto</h2>
                <p className="hq-sub">
                  Recorre lo que hacemos en cada especialidad y haz clic para cotizar directo.
                </p>
              </div>

              {/* Mobile horizontal pills so users see the 3D scene above while switching services */}
              <div className="hq-pills" role="tablist" aria-label="Explorar servicios en móvil">
                {serviceStages.map((stage, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      className={`hq-pill${isCurrent ? " is-active" : ""}`}
                      style={{ "--stage-accent": stage.accent } as CSSProperties}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <span>{stage.number}</span> {stage.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Mobile active summary + CTA */}
              <div className="hq-mobile-cta">
                <p>{activeStage.detail}</p>
                <button
                  type="button"
                  className="hq-submit"
                  onClick={() => setQuotingId(activeStage.id)}
                >
                  <WhatsApp size={15} /> Cotizar {activeStage.shortLabel} <ArrowUpRight size={14} />
                </button>
              </div>

              {/* Desktop full 5-service synchronized list */}
              <div className="hq-list" role="group" aria-label="Servicios oficiales de Smithdelrio">
                {serviceStages.map((stage, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      className={`hq-row${isCurrent ? " is-active" : ""}`}
                      style={{ "--stage-accent": stage.accent } as CSSProperties}
                      aria-pressed={isCurrent}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={() => {
                        setActiveIndex(idx);
                        setQuotingId(stage.id);
                      }}
                    >
                      <span className="hq-row-main">
                        <span className="hq-row-title">{stage.title}</span>
                        <span className="hq-row-level">{stage.subtitle}</span>
                      </span>
                      <span className="hq-row-meta">
                        <span className="hq-row-tag">{stage.tag}</span>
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
                  onClick={() => setQuotingId(null)}
                >
                  <ArrowLeft size={14} /> Cambiar servicio
                </button>
                <button
                  type="button"
                  className="hq-close-btn"
                  aria-label="Cerrar cotizador"
                  onClick={() => setQuotingId(null)}
                >
                  <Close size={15} />
                </button>
              </div>

              <div className="hq-selected">
                <span className="hq-kicker">{quotingStage.number} · {quotingStage.tag}</span>
                <h2 className="hq-title">{quotingStage.title}</h2>
                <p className="hq-sub">{quotingStage.detail}</p>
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
