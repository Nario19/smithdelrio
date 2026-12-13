"use client";

import { useState } from "react";
import { brochureProjects } from "@/data/brochure";

const years = ["Todos", "2025", "2024", "2023"] as const;

export function BrochureArchive() {
  const [filter, setFilter] = useState<(typeof years)[number]>("Todos");
  const visible = filter === "Todos"
    ? brochureProjects
    : brochureProjects.filter(p => String(p.year) === filter);

  return (
    <section id="portafolio" className="archive-section">
      <div className="wrap">
        <div className="archive-head">
          <div>
            <p className="eyebrow">02&emsp;Portafolio 2023–2025</p>
            <h2>Obras del brochure<span>.</span></h2>
          </div>
          <div className="modes" role="group" aria-label="Filtrar portafolio por año">
            {years.map(year => (
              <button
                key={year}
                type="button"
                aria-pressed={filter === year}
                onClick={() => setFilter(year)}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div className="archive-grid">
          {visible.map(project => (
            <article key={project.id} className="archive-card">
              <div className="archive-meta">
                <span>{project.number} · {project.type}</span>
                <span>{project.year}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="archive-cat">{project.category}</p>
              <dl className="archive-specs">
                <div>
                  <dt>Área</dt>
                  <dd>{project.areaM2.toLocaleString("es-PE")} m²</dd>
                </div>
                <div>
                  <dt>Ubicación</dt>
                  <dd>{project.location}</dd>
                </div>
              </dl>
              <p className="archive-scope">{project.scope}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
