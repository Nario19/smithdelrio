"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/catalog";
import { studioInfo } from "@/data/brochure";
import { Elevation } from "./elevation";
import { ArrowUpRight, ChevronLeft, ChevronRight, WhatsApp } from "./icons";

export function ProjectDetailView({
  project,
  showPermalink = false,
}: {
  project: Project;
  showPermalink?: boolean;
}) {
  const [slide, setSlide] = useState(0);
  const assets = project.assets;
  const safeSlide = slide < assets.length ? slide : 0;
  const current = assets[safeSlide];

  function move(delta: number) {
    if (assets.length <= 1) return;
    setSlide(i => (i + delta + assets.length) % assets.length);
  }

  return (
    <div className="proj-detail">
      <div className="proj-detail-main">
        <div className="proj-carousel">
          {current ? (
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="(min-width: 960px) 62vw, 94vw"
            />
          ) : (
            <Elevation floors={project.floors} color={project.color} />
          )}

          {assets.length > 1 && (
            <>
              <button
                type="button"
                className="proj-nav proj-nav--prev"
                aria-label="Imagen anterior"
                onClick={() => move(-1)}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="proj-nav proj-nav--next"
                aria-label="Imagen siguiente"
                onClick={() => move(1)}
              >
                <ChevronRight size={22} />
              </button>
              <span className="proj-counter" aria-live="polite">
                {String(safeSlide + 1).padStart(2, "0")} / {String(assets.length).padStart(2, "0")}
              </span>
            </>
          )}
        </div>

        {assets.length > 1 && (
          <div className="proj-thumbs" role="group" aria-label="Miniaturas del proyecto">
            {assets.map((asset, i) => (
              <button
                key={asset.src}
                type="button"
                className={i === safeSlide ? "proj-thumb is-active" : "proj-thumb"}
                aria-label={`Ver imagen ${i + 1} de ${project.title}`}
                aria-pressed={i === safeSlide}
                onClick={() => setSlide(i)}
              >
                <Image src={asset.src} alt="" width={120} height={84} />
              </button>
            ))}
          </div>
        )}

        <div className="proj-concept">
          <h3>Concepto</h3>
          <p>{project.text}</p>
        </div>
      </div>

      <aside className="proj-sidebar" aria-label="Ficha técnica">
        <h2 className="proj-sidebar-title">{project.title}</h2>

        <div className="proj-spec-group">
          <h4>Ficha técnica</h4>
          <dl>
            {project.year && (
              <div>
                <dt>Año</dt>
                <dd>{project.year}</dd>
              </div>
            )}
            <div>
              <dt>Niveles estimados</dt>
              <dd>{project.floors} {project.floors === 1 ? "nivel" : "niveles"}</dd>
            </div>
            <div>
              <dt>Documentación visual</dt>
              <dd>{assets.length} {assets.length === 1 ? "render" : "renders"}</dd>
            </div>
            <div>
              <dt>Ubicación de referencia</dt>
              <dd>Huancayo · Chachapoyas, Perú</dd>
            </div>
          </dl>
        </div>

        <div className="proj-spec-group">
          <h4>Equipo</h4>
          <dl>
            <div>
              <dt>Arquitectura</dt>
              <dd>Smithdelrio · Estudio de Arquitectura y Proyectos Urbanos</dd>
            </div>
            <div>
              <dt>Dirección y especialidades</dt>
              <dd>{studioInfo.team.map(m => m.name).join(" · ")}</dd>
            </div>
          </dl>
        </div>

        <div className="proj-actions">
          <a
            className="cta proj-quote-btn"
            href={`https://wa.me/51999999159?text=${encodeURIComponent(
              `Hola Smithdelrio, vi el proyecto "${project.title}" en su web y quisiera cotizar un proyecto similar.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsApp size={16} /> Cotizar un proyecto similar <ArrowUpRight size={15} />
          </a>

          {showPermalink && (
            <Link className="contact proj-permalink" href={`/proyectos/${project.slug}`}>
              Abrir página completa <ArrowUpRight size={15} />
            </Link>
          )}
        </div>
      </aside>
    </div>
  );
}
