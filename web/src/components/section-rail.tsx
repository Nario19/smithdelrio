"use client";

import { useEffect, useState } from "react";

export type RailSection = { id: string; label: string; tone: "light" | "dark" };

const sections: RailSection[] = [
  { id: "portada", label: "Inicio", tone: "light" },
  { id: "manifiesto", label: "Trayectoria", tone: "dark" },
  { id: "proyectos", label: "Nuestros proyectos", tone: "dark" },
  { id: "portafolio", label: "Más proyectos", tone: "dark" },
  { id: "galeria-proyectos", label: "+Proyectos", tone: "dark" },
  { id: "estudio", label: "Quiénes somos", tone: "dark" },
  { id: "equipo", label: "Equipo", tone: "dark" },
  { id: "servicios", label: "Servicios", tone: "dark" },
  { id: "contacto", label: "Contacto", tone: "light" },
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
      { rootMargin: "-30% 0px -40% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentTone = sections.find(s => s.id === active)?.tone ?? "dark";

  function jump(id: string) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <aside className={`section-rail is-${currentTone}`} aria-label="Indicador de secciones">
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
