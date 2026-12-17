"use client";

import { useState } from "react";
import { ArrowUpRight, WhatsApp } from "./icons";

type ServiceId = "arquitectura" | "interiores" | "estructuras" | "ejecucion" | "supervision";

type ServiceItem = {
  id: ServiceId;
  number: string;
  shortLabel: string;
  title: string;
  partLabel: string;
  detail: string;
  deliverables: string;
  image: string;
  alt: string;
};

const services: ServiceItem[] = [
  {
    id: "arquitectura",
    number: "01",
    shortLabel: "Arquitectura",
    title: "Diseño Arquitectónico",
    partLabel: "Anteproyectos, maquetas y volumetría 3D",
    detail:
      "Anteproyectos y proyectos integrales residenciales, comerciales y urbanos optimizando cada metro cuadrado, con maquetas, modelado 3D y expedientes municipales.",
    deliverables: "Anteproyecto · Planos municipales · Volumetría 3D y renders",
    image: "/media/images/servicios/diseno-arquitectonico.webp",
    alt: "Estudio de Diseño Arquitectónico con maqueta a escala, planos y escalímetro",
  },
  {
    id: "interiores",
    number: "02",
    shortLabel: "Interiores",
    title: "Diseño de Interiores",
    partLabel: "Ambientes, iluminación y mobiliario a medida",
    detail:
      "Espacios funcionales con identidad material, iluminación arquitectónica, paleta de acabados y mobiliario diseñado a medida para vivienda y comercio.",
    deliverables: "Distribución interior · Paleta material · Iluminación y carpintería",
    image: "/media/images/servicios/diseno-interiores.webp",
    alt: "Ambiente interior contemporáneo con madera natural, iluminación arquitectónica y mobiliario a medida",
  },
  {
    id: "estructuras",
    number: "03",
    shortLabel: "Estructuras",
    title: "Diseño Estructural y Especialidades",
    partLabel: "Ingeniería sismorresistente · ETABS · BIM",
    detail:
      "Ingeniería sismorresistente, cálculo de cimentación, vigas y columnas, y coordinación integral de especialidades sanitarias, eléctricas y MEP.",
    deliverables: "Cálculo sismorresistente · Planos estructurales · Especialidades MEP",
    image: "/media/images/servicios/diseno-estructural.webp",
    alt: "Estructura de concreto armado con vigas, columnas e instalaciones MEP coordinadas",
  },
  {
    id: "ejecucion",
    number: "04",
    shortLabel: "Obras",
    title: "Ejecución de Obras",
    partLabel: "Construcción integral · Llave en mano",
    detail:
      "Construcción con control técnico, eficiencia en plazos, dirección de obra y acabados arquitectónicos de precisión de inicio a entrega.",
    deliverables: "Presupuesto y cronograma · Dirección de obra · Acabados de precisión",
    image: "/media/images/servicios/ejecucion-obras.webp",
    alt: "Obra residencial en ejecución con albañilería, andamios y control técnico en campo",
  },
  {
    id: "supervision",
    number: "05",
    shortLabel: "Supervisión",
    title: "Supervisión Técnica",
    partLabel: "Control de calidad y cumplimiento RNE",
    detail:
      "Acompañamiento permanente en obra, verificación de planos y partidas estructurales, control de calidad y cumplimiento estricto de normativa vigente.",
    deliverables: "Visitas técnicas · Control de calidad · Informes de avance y RNE",
    image: "/media/images/servicios/supervision-tecnica.webp",
    alt: "Arquitectos e ingenieros revisando planos en obra durante una Supervisión Técnica",
  },
];

export function InteractiveFacade() {
  const [activeId, setActiveId] = useState<ServiceId>("arquitectura");
  const active = services.find(s => s.id === activeId) ?? services[0];

  const waHref = `https://wa.me/51999999159?text=${encodeURIComponent(
    `Hola Smithdelrio, revisé su sección de Servicios y quiero cotizar ${active.title}.`
  )}`;

  return (
    <div className="facade-explorer">
      <div className="facade-list-col">
        <p className="facade-instruction">Selecciona un servicio para ver su alcance e imagen de referencia</p>
        <ul className="services facade-list" aria-label="Lista interactiva de servicios">
          {services.map(service => {
            const isActive = activeId === service.id;
            return (
              <li key={service.id}>
                <button
                  type="button"
                  className={isActive ? "service-btn is-active" : "service-btn"}
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                >
                  <span className="service-num">{service.number}</span>
                  <span className="service-title">{service.title}</span>
                  <span className="service-zone-hint">{service.partLabel}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="facade-stage-col">
        <div className="service-visual-frame" aria-live="polite" aria-atomic="true">
          {services.map(service => {
            const isActive = activeId === service.id;
            return (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={service.id}
                src={service.image}
                alt={service.alt}
                width={1152}
                height={864}
                loading={service.id === "arquitectura" ? "eager" : "lazy"}
                decoding="async"
                className={`service-visual-img${isActive ? " is-active" : ""}`}
                aria-hidden={!isActive}
              />
            );
          })}
          <span className="service-visual-tag">
            {active.number} · {active.title}
          </span>
        </div>

        <div className="facade-active-card" aria-live="polite" aria-atomic="true">
          <p className="facade-part">
            {active.number} · {active.partLabel}
          </p>
          <h3>{active.title}</h3>
          <p className="facade-detail">{active.detail}</p>
          <p className="facade-deliverables">{active.deliverables}</p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="cta facade-cta">
            <WhatsApp size={16} />
            Cotizar {active.title}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
