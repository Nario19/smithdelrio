"use client";

import { useState } from "react";
import { ArrowUpRight, WhatsApp } from "./icons";

type ZoneId = "arquitectura" | "interiores" | "estructuras" | "ejecucion" | "supervision";

type ServiceZone = {
  id: ZoneId;
  number: string;
  title: string;
  partLabel: string;
  detail: string;
  deliverables: string;
  pin: { x: number; y: number };
};

const zones: ServiceZone[] = [
  {
    id: "arquitectura",
    number: "01",
    title: "Diseño Arquitectónico",
    partLabel: "Fachada, volúmenes y balcones",
    detail: "Anteproyectos y proyectos integrales residenciales, comerciales y urbanos optimizando cada metro cuadrado.",
    deliverables: "Anteproyecto · Planos municipales · Modelado 3D y renders",
    pin: { x: 162, y: 185 },
  },
  {
    id: "interiores",
    number: "02",
    title: "Diseño de Interiores",
    partLabel: "Ambientes, iluminación y mobiliario",
    detail: "Espacios funcionales con identidad material, iluminación arquitectónica y mobiliario diseñado a medida.",
    deliverables: "Distribución interior · Materiales · Iluminación y carpintería",
    pin: { x: 356, y: 242 },
  },
  {
    id: "estructuras",
    number: "03",
    title: "Diseño Estructural y Especialidades",
    partLabel: "Cimentación, columnas y vigas",
    detail: "Ingeniería sismorresistente (ETABS / SAP2000) y coordinación integral de instalaciones sanitarias y eléctricas.",
    deliverables: "Cálculo sismorresistente · Planos estructurales · Especialidades",
    pin: { x: 260, y: 394 },
  },
  {
    id: "ejecucion",
    number: "04",
    title: "Ejecución de Obras",
    partLabel: "Construcción integral y acabados",
    detail: "Construcción llave en mano con control técnico, eficiencia en plazos y acabados arquitectónicos de precisión.",
    deliverables: "Presupuesto y cronograma · Dirección de obra · Acabados",
    pin: { x: 158, y: 318 },
  },
  {
    id: "supervision",
    number: "05",
    title: "Supervisión Técnica",
    partLabel: "Cubierta, control de calidad y norma",
    detail: "Acompañamiento permanente en obra, verificación estructural y cumplimiento estricto de normativa vigente.",
    deliverables: "Visitas técnicas · Control de calidad · Informes de avance",
    pin: { x: 342, y: 108 },
  },
];

export function InteractiveFacade() {
  const [activeId, setActiveId] = useState<ZoneId>("arquitectura");
  const active = zones.find(z => z.id === activeId) ?? zones[0];

  const waHref = `https://wa.me/51999999159?text=${encodeURIComponent(
    `Hola Smithdelrio, exploré la fachada interactiva en su web y quiero cotizar el servicio de ${active.title}.`
  )}`;

  const zoneClass = (id: ZoneId) => `facade-zone${activeId === id ? " is-active" : ""}`;

  return (
    <div className="facade-explorer">
      <div className="facade-canvas-wrap">
        <p className="facade-instruction">Pasa el cursor o haz clic en cada zona del edificio para explorar el servicio</p>
        <svg
          className="facade-svg"
          viewBox="0 0 520 440"
          role="group"
          aria-label="Corte arquitectónico interactivo de servicios de Smithdelrio"
        >
          {/* Retícula técnica de fondo */}
          <g className="facade-grid" stroke="#000000" strokeOpacity="0.08" strokeWidth="1" fill="none">
            <path d="M24 72H496 M24 146H496 M24 220H496 M24 294H496 M24 368H496" strokeDasharray="4 6" />
            <path d="M88 32V420 M260 32V420 M432 32V420" strokeDasharray="4 6" />
          </g>

          {/* Línea de terreno natural */}
          <path d="M28 368H492" stroke="#000000" strokeWidth="2" />

          {/* ZONA 03: CIMENTACIÓN Y ESTRUCTURA SISMORRESISTENTE */}
          <g
            className={zoneClass("estructuras")}
            tabIndex={0}
            role="button"
            aria-label="03 Diseño Estructural y Especialidades: cimentación, columnas y vigas"
            aria-pressed={activeId === "estructuras"}
            onMouseEnter={() => setActiveId("estructuras")}
            onFocus={() => setActiveId("estructuras")}
            onClick={() => setActiveId("estructuras")}
            onKeyDown={e => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveId("estructuras");
              }
            }}
          >
            {/* Terreno excavado / subsuelo */}
            <rect x="64" y="368" width="392" height="52" className="zone-fill-subtle" />
            {/* Zapatas aisladas y viga de cimentación */}
            <rect x="86" y="388" width="54" height="20" className="zone-fill" />
            <rect x="233" y="388" width="54" height="20" className="zone-fill" />
            <rect x="380" y="388" width="54" height="20" className="zone-fill" />
            <rect x="108" y="374" width="304" height="10" className="zone-fill" />
            {/* Columnas estructurales continuas */}
            <rect x="106" y="146" width="12" height="242" className="zone-stroke-only" />
            <rect x="254" y="146" width="12" height="242" className="zone-stroke-only" />
            <rect x="402" y="146" width="12" height="242" className="zone-stroke-only" />
          </g>

          {/* ZONA 05: CUBIERTA, PÉRGOLA Y SUPERVISIÓN TÉCNICA */}
          <g
            className={zoneClass("supervision")}
            tabIndex={0}
            role="button"
            aria-label="05 Supervisión Técnica: cubierta, control de calidad y normativa"
            aria-pressed={activeId === "supervision"}
            onMouseEnter={() => setActiveId("supervision")}
            onFocus={() => setActiveId("supervision")}
            onClick={() => setActiveId("supervision")}
            onKeyDown={e => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveId("supervision");
              }
            }}
          >
            {/* Parapeto y terraza superior */}
            <rect x="88" y="128" width="344" height="18" className="zone-fill" />
            {/* Pérgola arquitectónica en azotea */}
            <path d="M254 128V82H420V128" className="zone-frame" fill="none" strokeWidth="3" />
            <path d="M276 82V94 M302 82V94 M328 82V94 M354 82V94 M380 82V94 M404 82V94" className="zone-frame" strokeWidth="2" />
            {/* Cota de altura / verificación técnica */}
            <path d="M452 82V368 M446 82H458 M446 368H458" className="zone-frame" strokeWidth="1.4" />
          </g>
          <text x="464" y="114" className={`zone-tag${activeId === "supervision" ? " is-active" : ""}`} aria-hidden="true">+12.80</text>

          {/* ZONA 01: DISEÑO ARQUITECTÓNICO (FACHADA Y VOLÚMENES IZQUIERDA) */}
          <g
            className={zoneClass("arquitectura")}
            tabIndex={0}
            role="button"
            aria-label="01 Diseño Arquitectónico: fachada, volúmenes y balcones"
            aria-pressed={activeId === "arquitectura"}
            onMouseEnter={() => setActiveId("arquitectura")}
            onFocus={() => setActiveId("arquitectura")}
            onClick={() => setActiveId("arquitectura")}
            onKeyDown={e => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveId("arquitectura");
              }
            }}
          >
            {/* Volumen principal de fachada con balcones en voladizo */}
            <rect x="88" y="146" width="166" height="148" className="zone-fill" />
            {/* Marco oscuro y balcones */}
            <rect x="98" y="156" width="146" height="58" className="zone-window" />
            <path d="M146 156V214 M194 156V214" className="zone-frame" strokeWidth="1.8" />
            <rect x="92" y="200" width="158" height="14" className="zone-accent-bar" />
            <rect x="98" y="226" width="146" height="58" className="zone-window" />
            <path d="M146 226V284 M194 226V284" className="zone-frame" strokeWidth="1.8" />
            <rect x="92" y="270" width="158" height="14" className="zone-accent-bar" />
          </g>

          {/* ZONA 02: DISEÑO DE INTERIORES (CORTE ABIERTO DERECHA) */}
          <g
            className={zoneClass("interiores")}
            tabIndex={0}
            role="button"
            aria-label="02 Diseño de Interiores: ambientes, iluminación y mobiliario"
            aria-pressed={activeId === "interiores"}
            onMouseEnter={() => setActiveId("interiores")}
            onFocus={() => setActiveId("interiores")}
            onClick={() => setActiveId("interiores")}
            onKeyDown={e => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveId("interiores");
              }
            }}
          >
            {/* Corte interior de 2 niveles */}
            <rect x="266" y="146" width="166" height="148" className="zone-fill" />
            {/* Losa intermedia */}
            <line x1="266" y1="220" x2="432" y2="220" className="zone-frame" strokeWidth="3" />
            {/* Escalera interior y luminarias */}
            <path d="M280 294 L302 294 L302 276 L320 276 L320 258 L338 258 L338 240 L356 240 L356 220" fill="none" className="zone-frame" strokeWidth="2" />
            {/* Mobiliario minimalista (sofá, mesa y lámpara colgante) */}
            <line x1="378" y1="146" x2="378" y2="168" className="zone-frame" strokeWidth="1.6" />
            <circle cx="378" cy="172" r="5" className="zone-accent-bar" />
            <rect x="348" y="198" width="60" height="14" className="zone-window" />
            <rect x="364" y="274" width="46" height="14" className="zone-window" />
            <line x1="386" y1="220" x2="386" y2="242" className="zone-frame" strokeWidth="1.6" />
            <circle cx="386" cy="246" r="5" className="zone-accent-bar" />
          </g>

          {/* ZONA 04: EJECUCIÓN DE OBRAS (PLANTA BAJA, ACCESO Y ACABADOS) */}
          <g
            className={zoneClass("ejecucion")}
            tabIndex={0}
            role="button"
            aria-label="04 Ejecución de Obras: construcción integral y acabados"
            aria-pressed={activeId === "ejecucion"}
            onMouseEnter={() => setActiveId("ejecucion")}
            onFocus={() => setActiveId("ejecucion")}
            onClick={() => setActiveId("ejecucion")}
            onKeyDown={e => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveId("ejecucion");
              }
            }}
          >
            <rect x="88" y="294" width="344" height="74" className="zone-fill" />
            {/* Hall acristalado y portal de acceso */}
            <rect x="118" y="308" width="112" height="60" className="zone-window" />
            <path d="M156 308V368 M194 308V368" className="zone-frame" strokeWidth="1.8" />
            {/* Muro con textura de piedra / enchape */}
            <rect x="272" y="308" width="128" height="60" className="zone-window" />
            <path d="M272 323H400 M272 338H400 M272 353H400" className="zone-frame" strokeWidth="1.2" strokeOpacity="0.6" />
          </g>

          {/* Puntos interactivos numerados sobre el edificio */}
          {zones.map(zone => {
            const isActive = activeId === zone.id;
            return (
              <g
                key={zone.id}
                transform={`translate(${zone.pin.x} ${zone.pin.y})`}
                className={`facade-pin${isActive ? " is-active" : ""}`}
                onMouseEnter={() => setActiveId(zone.id)}
                onClick={() => setActiveId(zone.id)}
                aria-hidden="true"
              >
                {isActive && <circle r="20" className="pin-pulse" />}
                <circle r="14" className="pin-dot" />
                <text y="4" textAnchor="middle" className="pin-text">{zone.number}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="facade-panel">
        <div className="facade-active-card" aria-live="polite" aria-atomic="true">
          <p className="facade-part">{active.number} · {active.partLabel}</p>
          <h3>{active.title}</h3>
          <p className="facade-detail">{active.detail}</p>
          <p className="facade-deliverables">{active.deliverables}</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="cta facade-cta"
          >
            <WhatsApp size={16} />
            Cotizar {active.title}
            <ArrowUpRight size={15} />
          </a>
        </div>

        <ul className="services facade-list" aria-label="Lista interactiva de servicios">
          {zones.map(zone => (
            <li key={zone.id}>
              <button
                type="button"
                className={activeId === zone.id ? "service-btn is-active" : "service-btn"}
                aria-pressed={activeId === zone.id}
                onMouseEnter={() => setActiveId(zone.id)}
                onFocus={() => setActiveId(zone.id)}
                onClick={() => setActiveId(zone.id)}
              >
                <span className="service-num">{zone.number}</span>
                <span className="service-title">{zone.title}</span>
                <span className="service-zone-hint">{zone.partLabel}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
