"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/lib/catalog";
import { ProjectDetailView } from "./project-detail-view";
import { Close } from "./icons";

export function ProjectGalleryGrid({ projects }: { projects: Project[] }) {
  const ordered = useMemo(
    () => [...projects].sort((a, b) => (b.year ?? 0) - (a.year ?? 0)),
    [projects]
  );

  const years = useMemo(() => {
    const list = Array.from(
      new Set(ordered.map(p => p.year).filter((y): y is number => typeof y === "number"))
    );
    return list.sort((a, b) => b - a);
  }, [ordered]);

  const [yearFilter, setYearFilter] = useState<number | "all">("all");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (yearFilter === "all" ? ordered : ordered.filter(p => p.year === yearFilter)),
    [ordered, yearFilter]
  );

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="galeria-proyectos" className="mosaic-section">
      <div className="wrap">
        <div className="mosaic-head">
          <div>
            <p className="eyebrow">+Proyectos · Vista galería</p>
            <h1>+Proyectos<span>.</span></h1>
          </div>
          {years.length > 0 && (
            <div role="group" aria-label="Filtrar galería por año" className="modes">
              <button type="button" aria-pressed={yearFilter === "all"} onClick={() => setYearFilter("all")}>
                Todos <small>({ordered.length})</small>
              </button>
              {years.map(year => (
                <button key={year} type="button" aria-pressed={yearFilter === year} onClick={() => setYearFilter(year)}>
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mosaic-grid">
          {filtered.map(project => {
            const cover = project.assets[0];
            if (!cover) return null;
            return (
              <button
                key={project.id}
                type="button"
                className="mosaic-tile"
                onClick={() => setActive(project)}
                aria-label={`Ver detalle de ${project.title}`}
              >
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1100px) 32vw, (min-width: 640px) 48vw, 96vw"
                />
                <span className="mosaic-caption">
                  <strong>{project.title}</strong>
                  <small>{project.year ? `${project.year} | ` : ""}{project.assets.length} {project.assets.length === 1 ? "render" : "renders"}</small>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {active && (
        <div
          className="proj-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de ${active.title}`}
          onClick={e => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <div className="proj-modal-sheet">
            <div className="proj-modal-top">
              <span className="eyebrow">Ficha de proyecto</span>
              <button
                type="button"
                className="proj-modal-close"
                aria-label="Cerrar detalle del proyecto"
                onClick={() => setActive(null)}
              >
                <Close size={20} />
              </button>
            </div>
            <ProjectDetailView key={active.id} project={active} showPermalink />
          </div>
        </div>
      )}
    </section>
  );
}
