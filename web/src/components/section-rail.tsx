"use client";

import { useEffect, useState } from "react";

export type RailSection = { id: string; label: string };

const sections: RailSection[] = [
  { id: "portada", label: "Portada" },
  { id: "manifiesto", label: "Cifras" },
  { id: "proyectos", label: "Ciudad" },
  { id: "portafolio", label: "Portafolio" },
  { id: "estudio", label: "Estudio" },
  { id: "equipo", label: "Equipo" },
  { id: "servicios", label: "Servicios" },
  { id: "contacto", label: "Contacto" },
];

export function SectionRail() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const elements = sections
      .map(s => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-28% 0px -42% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function jump(id: string) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <aside className="section-rail" aria-label="Indicador de secciones">
      <ul>
        {sections.map(sec => {
          const isCurrent = active === sec.id;
          return (
            <li key={sec.id}>
              <button
                type="button"
                onClick={() => jump(sec.id)}
                aria-label={`Ir a ${sec.label}`}
                aria-current={isCurrent ? "location" : undefined}
                className={isCurrent ? "rail-dot is-active" : "rail-dot"}
              >
                <span className="rail-tip" aria-hidden="true">{sec.label}</span>
                <span className="rail-square" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
