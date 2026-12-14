"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { brochureProjects, type BrochureProject } from "@/data/brochure";
import { ArrowLeft, ArrowRight } from "./icons";

const years = ["Todos", "2025", "2024", "2023"] as const;
const STACK_DEPTH = 5;

export function BrochureArchive() {
  const [filter, setFilter] = useState<(typeof years)[number]>("Todos");
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState<{ project: BrochureProject; dir: 1 | -1 } | null>(null);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const timerRef = useRef<number | null>(null);

  const visible = filter === "Todos"
    ? brochureProjects
    : brochureProjects.filter(p => String(p.year) === filter);

  const safeIndex = index < visible.length ? index : 0;
  const current = visible[safeIndex];

  function changeFilter(nextFilter: (typeof years)[number]) {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setExiting(null);
    setFilter(nextFilter);
    setIndex(0);
  }

  function step(delta: 1 | -1) {
    if (visible.length <= 1) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const outgoing = current;
    setExiting({ project: outgoing, dir: delta });
    setIndex(i => (i + delta + visible.length) % visible.length);
    timerRef.current = window.setTimeout(() => setExiting(null), 460);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    startRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ x: 0, y: 0, active: true });
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!startRef.current) return;
    setDrag({
      x: e.clientX - startRef.current.x,
      y: Math.max(-24, e.clientY - startRef.current.y),
      active: true,
    });
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    if (!startRef.current) return;
    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;
    startRef.current = null;
    setDrag({ x: 0, y: 0, active: false });

    if (Math.abs(dx) > 55 || dy > 65) {
      step(dx < -55 ? 1 : dx > 55 ? -1 : 1);
    } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      step(1);
    }
  }

  const stackCards = Array.from(
    { length: Math.min(STACK_DEPTH, visible.length) },
    (_, depth) => ({
      depth,
      project: visible[(safeIndex + depth) % visible.length],
    })
  ).reverse();

  return (
    <section id="portafolio" className="archive-section">
      <div className="wrap">
        <div className="archive-head">
          <div>
            <p className="eyebrow">02&emsp;Más proyectos</p>
            <h2>Más proyectos<span>.</span></h2>
          </div>
          <div className="modes" role="group" aria-label="Filtrar portafolio por año">
            {years.map(year => (
              <button
                key={year}
                type="button"
                aria-pressed={filter === year}
                onClick={() => changeFilter(year)}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div className="deck-stage">
          <div className="deck-side deck-side--left" aria-live="polite" aria-atomic="true">
            <p className="deck-kicker">{current.number} · {current.type} · {current.year}</p>
            <h3>{current.title}</h3>
            <p className="deck-category">{current.category}</p>
            <p className="deck-scope">{current.scope}</p>
          </div>

          <div className="deck-center">
            <div className="deck-stack">
              {stackCards.map(({ project, depth }) => {
                const isFront = depth === 0;
                const style: CSSProperties = isFront && drag.active
                  ? {
                      transform: `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(${drag.x * 0.045}deg)`,
                      transition: "none",
                      zIndex: STACK_DEPTH + 1,
                    }
                  : {
                      transform: `translate3d(0, ${-depth * 14}px, 0) scale(${1 - depth * 0.048})`,
                      zIndex: STACK_DEPTH - depth,
                      filter: depth > 0 ? `brightness(${1 - depth * 0.055})` : undefined,
                    };

                return (
                  <div
                    key={project.id}
                    className={`deck-card${isFront ? " is-front" : ""}`}
                    style={style}
                    onPointerDown={isFront ? onPointerDown : undefined}
                    onPointerMove={isFront ? onPointerMove : undefined}
                    onPointerUp={isFront ? onPointerUp : undefined}
                    onPointerCancel={isFront ? () => { startRef.current = null; setDrag({ x: 0, y: 0, active: false }); } : undefined}
                  >
                    <Image
                      src={project.image.src}
                      alt={`${project.title} (${project.year}) — ${project.category}`}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(min-width: 960px) 440px, 88vw"
                      draggable={false}
                    />
                  </div>
                );
              })}

              {exiting && (
                <div
                  key={`exit-${exiting.project.id}-${safeIndex}`}
                  className={`deck-card is-exiting${exiting.dir < 0 ? " is-exiting-right" : ""}`}
                  style={{ zIndex: STACK_DEPTH + 2 }}
                  aria-hidden="true"
                >
                  <Image
                    src={exiting.project.image.src}
                    alt=""
                    width={exiting.project.image.width}
                    height={exiting.project.image.height}
                    sizes="(min-width: 960px) 440px, 88vw"
                    draggable={false}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="deck-side deck-side--right">
            <dl className="deck-specs">
              <div>
                <dt>Área construida</dt>
                <dd>{current.areaM2.toLocaleString("es-PE")} m²</dd>
              </div>
              <div>
                <dt>Ubicación</dt>
                <dd>{current.location}</dd>
              </div>
              <div>
                <dt>Año</dt>
                <dd>{current.year}</dd>
              </div>
            </dl>

            <div className="deck-controls">
              <div className="deck-arrows">
                <button type="button" className="square-arrow" aria-label="Obra anterior del brochure" onClick={() => step(-1)}>
                  <ArrowLeft size={18} />
                </button>
                <span className="deck-count">
                  {String(safeIndex + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}
                </span>
                <button type="button" className="square-arrow" aria-label="Siguiente obra del brochure" onClick={() => step(1)}>
                  <ArrowRight size={18} />
                </button>
              </div>
              <p className="deck-hint">Haz clic o arrastra la tarjeta central</p>
            </div>
          </div>
        </div>

        <div className="deck-index" role="group" aria-label="Índice de más proyectos">
          {visible.map((project, i) => (
            <button
              key={project.id}
              type="button"
              aria-pressed={i === safeIndex}
              onClick={() => {
                if (i === safeIndex) return;
                setExiting(null);
                setIndex(i);
              }}
            >
              <small>{project.number}</small> {project.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
