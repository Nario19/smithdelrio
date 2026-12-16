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

type ServiceZone = {
  id: "arquitectura" | "interiores" | "obras" | "supervision" | "estructuras";
  number: string;
  title: string;
  level: string;
  tag: string;
  detail: string;
  points: string;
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

// 5 official services from BROCHURE SMITH DEL RIO mapped to render-03.webp (1440x810)
const serviceZones: ServiceZone[] = [
  {
    id: "arquitectura",
    number: "01",
    title: "Diseño Arquitectónico",
    level: "Fachada y volúmenes",
    tag: "Anteproyecto · 3D",
    detail: "Anteproyectos, proyectos integrales residenciales, comerciales y urbanos.",
    points: "158,188 1330,188 1330,428 158,428",
  },
  {
    id: "interiores",
    number: "02",
    title: "Diseño de Interiores",
    level: "Galería acristalada · Nivel 2",
    tag: "Espacios · Luz",
    detail: "Espacios funcionales con identidad material, iluminación y mobiliario a medida.",
    points: "222,458 1236,458 1236,540 222,540",
  },
  {
    id: "obras",
    number: "03",
    title: "Ejecución de Obras",
    level: "Planta baja · Acabados",
    tag: "Llave en mano",
    detail: "Construcción con control técnico, eficiencia en plazos y acabados de precisión.",
    points: "222,540 1236,540 1236,682 222,682",
  },
  {
    id: "supervision",
    number: "04",
    title: "Supervisión Técnica",
    level: "Azotea y control de obra",
    tag: "Calidad · Norma",
    detail: "Acompañamiento en obra, control de calidad y cumplimiento normativo.",
    points: "228,104 1324,104 1324,188 228,188",
  },
  {
    id: "estructuras",
    number: "05",
    title: "Diseño Estructural y Especialidades",
    level: "Viga cabezal y ejes",
    tag: "ETABS · BIM",
    detail: "Ingeniería sismorresistente y coordinación integral de especialidades técnicas.",
    points: "142,428 1352,428 1352,458 142,458",
  },
];

export function Hero() {
  const [settled, setSettled] = useState(false);
  const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);
  const [activeZoneId, setActiveZoneId] = useState<ServiceZone["id"]>("arquitectura");
  const [quotingZoneId, setQuotingZoneId] = useState<ServiceZone["id"] | null>(null);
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
    const timer = window.setTimeout(() => setSettled(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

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
      className={`hero${settled ? " is-settled" : " is-intro"}`}
      aria-label="Portada"
      onKeyDown={e => {
        if (e.key === "Escape" && quotingZoneId) setQuotingZoneId(null);
      }}
    >
      <h1 className="sr-only">Cada metro tiene propósito.</h1>

      {/* Architectural elevation positioned safely below the top navbar */}
      <div className="hero-backdrop">
        <div id="hero-scene" className="scene">
          <svg
            className="hero-facade-svg"
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
            role="group"
            aria-label="Fachada arquitectónica interactiva de Smithdelrio con cinco servicios cotizables"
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

            <rect x="0" y="0" width="1440" height="810" fill="rgba(10, 10, 12, 0.28)" pointerEvents="none" />

            {/* Service-specific animated architectural overlays */}
            {currentZoneId === "arquitectura" && (
              <g className="anim-layer anim-blueprint" pointerEvents="none" aria-hidden="true">
                <line x1="120" y1="188" x2="1368" y2="188" />
                <line x1="120" y1="308" x2="1368" y2="308" strokeDasharray="8 6" />
                <line x1="120" y1="428" x2="1368" y2="428" />
                <line x1="158" y1="164" x2="158" y2="452" />
                <line x1="1330" y1="164" x2="1330" y2="452" />
              </g>
            )}

            {currentZoneId === "interiores" && (
              <g className="anim-layer anim-interiors" pointerEvents="none" aria-hidden="true">
                <rect x="228" y="462" width="1002" height="74" />
              </g>
            )}

            {currentZoneId === "obras" && (
              <g className="anim-layer anim-obras" pointerEvents="none" aria-hidden="true">
                <line x1="200" y1="682" x2="1260" y2="682" />
                <line x1="222" y1="540" x2="222" y2="696" />
                <line x1="1236" y1="540" x2="1236" y2="696" />
              </g>
            )}

            {currentZoneId === "supervision" && (
              <g className="anim-layer anim-supervision" pointerEvents="none" aria-hidden="true">
                <line className="laser-line" x1="228" y1="146" x2="1324" y2="146" />
                <circle cx="228" cy="146" r="5" />
                <circle cx="776" cy="146" r="5" />
                <circle cx="1324" cy="146" r="5" />
              </g>
            )}

            {currentZoneId === "estructuras" && (
              <g className="anim-layer anim-estructuras" pointerEvents="none" aria-hidden="true">
                <line x1="260" y1="104" x2="260" y2="690" />
                <line x1="510" y1="104" x2="510" y2="690" />
                <line x1="760" y1="104" x2="760" y2="690" />
                <line x1="1010" y1="104" x2="1010" y2="690" />
                <line x1="1220" y1="104" x2="1220" y2="690" />
              </g>
            )}

            {serviceZones.map(zone => {
              const isCurrent = currentZoneId === zone.id;
              return (
                <polygon
                  key={zone.id}
                  points={zone.points}
                  className={`hero-zone-poly hero-zone-poly--${zone.id}${isCurrent ? " is-active" : ""}`}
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

        {/* Right: Synchronized 5-service brochure quote panel */}
        <aside className="hero-quote-panel" aria-label="Cotizador interactivo de servicios del estudio">
          {!quotingZone ? (
            <>
              <div className="hq-head">
                <span className="hq-kicker">Servicios · Huancayo y Chachapoyas</span>
                <h2 className="hq-title">Cotiza tu proyecto</h2>
                <p className="hq-sub">
                  Pasa el cursor por el edificio o elige un servicio del estudio para cotizar al instante.
                </p>
              </div>

              <div className="hq-list" role="group" aria-label="Servicios oficiales de Smithdelrio">
                {serviceZones.map(zone => {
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
                <ArrowLeft size={14} /> Cambiar servicio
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
