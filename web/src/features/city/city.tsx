"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/lib/catalog";
import { viewLabels, viewMode } from "@/lib/view-mode";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { cityLayout, numberLabel, selectionIndex } from "./geometry";
import { Building, Parcel } from "./building";
import "./city.css";

export function City({ projects, previewId }: { projects: Project[]; previewId?: string }) {
  const ordered = useMemo(
    () => [...projects].sort((a, b) => (b.year ?? 0) - (a.year ?? 0)),
    [projects]
  );

  const years = useMemo(() => {
    const list = Array.from(new Set(ordered.map(p => p.year).filter((y): y is number => typeof y === "number")));
    return list.sort((a, b) => b - a);
  }, [ordered]);

  const [yearFilter, setYearFilter] = useState<number | "all">("all");
  const filtered = useMemo(
    () => (yearFilter === "all" ? ordered : ordered.filter(p => p.year === yearFilter)),
    [ordered, yearFilter]
  );

  const [selected, setSelected] = useState(previewId || ordered[0]?.id);
  const [mode, setMode] = useState<keyof typeof viewLabels>("materials");
  const viewport = useRef<HTMLDivElement>(null);

  const index = selectionIndex(filtered, selected);
  const layout = cityLayout(filtered);
  const target = layout?.buildings.find(b => b.index === index);
  const centerX = layout && target ? (target.x - layout.left) / layout.width : 0;
  const centerY = layout && target ? (target.y - layout.top - 80 - target.levels * 10) / layout.width : 0;

  useEffect(() => {
    const frame = viewport.current;
    if (!frame) return;
    const center = () =>
      frame.scrollTo({
        left: centerX * frame.scrollWidth - frame.clientWidth / 2,
        top: centerY * frame.scrollWidth - frame.clientHeight / 2,
      });
    const observer = new ResizeObserver(center);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [centerX, centerY]);

  if (!layout) return <a className="contact" href="#contacto">Solicita nuestro portafolio <ArrowUpRight size={15} /></a>;
  const { buildings, left, top, width, height } = layout;
  const current = filtered[index];
  const cover = current.assets[0];

  function select(next: number) {
    const i = (next + filtered.length) % filtered.length;
    setSelected(filtered[i].id);
  }

  function changeYear(nextYear: number | "all") {
    setYearFilter(nextYear);
    const nextList = nextYear === "all" ? ordered : ordered.filter(p => p.year === nextYear);
    if (nextList.length && !nextList.some(p => p.id === selected)) {
      setSelected(nextList[0].id);
    }
  }

  return (
    <>
      <div className="city-tools">
        <div className="city-filters">
          {years.length > 0 && (
            <div role="group" aria-label="Filtrar ciudad por año" className="modes">
              <button type="button" aria-pressed={yearFilter === "all"} onClick={() => changeYear("all")}>
                Todos <small>({ordered.length})</small>
              </button>
              {years.map(year => (
                <button key={year} type="button" aria-pressed={yearFilter === year} onClick={() => changeYear(year)}>
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>
        <div role="group" aria-label="Vista de ciudad" className="modes">
          {viewMode.options.map((key, i) => (
            <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)}>
              <small>{numberLabel(i + 1)}</small> {viewLabels[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="city-grid">
        <div className="map-scroll" ref={viewport}>
          <svg
            className={`city-map ${mode}`}
            viewBox={`${left} ${top} ${width} ${height}`}
            style={{ minWidth: width > 710 ? width * 0.76 : undefined }}
            role="group"
            aria-label="Ciudad de proyectos"
          >
            {buildings.map(b => (
              <g key={b.project.id} transform={`translate(${b.x} ${b.y})`}><Parcel /></g>
            ))}
            {buildings.map(({ project: p, index: i, x, y, levels }) => (
              <g
                key={p.id}
                className="plot"
                transform={`translate(${x} ${y})`}
                tabIndex={0}
                role="button"
                aria-pressed={p.id === current.id}
                aria-label={numberLabel(i + 1) + " " + p.title}
                onClick={() => select(i)}
                onKeyDown={e => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    select(i);
                  }
                }}
              >
                <g className="tower">
                  <Building levels={levels} color={p.color} />
                  <g transform={`translate(0 ${-102 - levels * 20})`}>
                    <path d="M0 0v26" stroke="currentColor" strokeWidth="2" />
                    <circle r="20" />
                    <text y="6" textAnchor="middle">{numberLabel(i + 1)}</text>
                  </g>
                </g>
              </g>
            ))}
          </svg>
        </div>

        <div className="city-info">
          <div aria-live="polite" aria-atomic="true">
            {cover && (
              <div className="city-preview">
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  sizes="(min-width: 768px) 32vw, 90vw"
                />
              </div>
            )}
            <small>
              {current.year ? `${current.year} · ` : ""}
              {current.status === "demo"
                ? "Ejemplo conceptual"
                : current.status === "draft"
                  ? "Borrador"
                  : `${current.assets.length} ${current.assets.length === 1 ? "render" : "renders"}`}
            </small>
            <h3>{current.title}</h3>
            <p>{current.text}</p>
            {previewId !== undefined ? (
              <small>Parcela ({current.plot.x}, {current.plot.y})</small>
            ) : (
              <Link href={`/proyectos/${current.slug}`} className="contact" aria-label={`Ver ficha de ${current.title}`}>
                Ver ficha <ArrowUpRight size={15} />
              </Link>
            )}
          </div>
          {filtered.length > 1 && (
            <div className="pager">
              <button type="button" aria-label="Proyecto anterior" onClick={() => select(index - 1)}>
                <ArrowLeft size={17} />
              </button>
              <span>{numberLabel(index + 1)} / {numberLabel(filtered.length)}</span>
              <button type="button" aria-label="Proyecto siguiente" onClick={() => select(index + 1)}>
                <ArrowRight size={17} />
              </button>
            </div>
          )}
        </div>
      </div>

      {previewId !== undefined && current.assets.length > 0 && (
        <div className="gallery">
          {current.assets.map(a => <Image unoptimized key={a.src} {...a} alt={a.alt} />)}
        </div>
      )}

      <div className="city-index" role="group" aria-label="Índice de proyectos">
        {filtered.map((p, i) => (
          <button key={p.id} type="button" aria-pressed={current.id === p.id} onClick={() => select(i)}>
            <small>{numberLabel(i + 1)}</small> {p.title}
            {p.year && <span className="city-year">{p.year}</span>}
          </button>
        ))}
      </div>
    </>
  );
}
