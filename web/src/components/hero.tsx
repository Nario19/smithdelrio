"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "./icons";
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

const logoSegments: LogoSegment[] = [
  {
    id: "proyectos",
    number: "01",
    label: "Nuestros proyectos",
    href: "/proyectos",
    hint: "Ciudad interactiva con 24 obras reales",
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

export function Hero() {
  const [reduced, setReduced] = useState(false);
  const [settled, setSettled] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeSegment = logoSegments.find(seg => seg.id === hoveredId) ?? null;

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
    const update = () => {
      setReduced(media.matches);
      if (media.matches) {
        setSettled(true);
        videoRef.current?.pause();
      } else {
        void videoRef.current?.play().catch(() => {});
      }
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setSettled(true), 1050);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <section
      id="portada"
      className={`hero${settled ? " is-settled" : " is-intro"}`}
      aria-label="Portada"
    >
      <h1 className="sr-only">Cada metro tiene propósito.</h1>

      <div className="hero-backdrop">
        <div id="hero-scene" className="scene">
          <video
            ref={videoRef}
            className="hero-video"
            src="/media/videos/portada/hero.mp4"
            poster="/media/images/brochure/the-slope.webp"
            autoPlay={!reduced}
            muted
            loop
            playsInline
            disablePictureInPicture
            controlsList="nodownload noplaybackrate noremoteplayback"
            preload="metadata"
            aria-label="Video arquitectónico de portada de Smithdelrio"
          />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="hero-overlay">
        <div
          className={`hero-logo-nav${activeSegment ? " has-active" : ""}`}
          role="navigation"
          aria-label="Logo interactivo de Smithdelrio"
          onMouseLeave={() => setHoveredId(null)}
        >
          <div className="sr-monogram">
            {logoSegments.map(seg => {
              const isCurrent = hoveredId === seg.id;
              return (
                <Link
                  key={seg.id}
                  href={seg.href}
                  className={`${seg.className}${isCurrent ? " is-active" : ""}`}
                  style={{ "--bar-color": seg.color } as CSSProperties}
                  aria-label={`Ir a ${seg.label}`}
                  title={`${seg.label} — ${seg.hint}`}
                  onMouseEnter={() => setHoveredId(seg.id)}
                  onFocus={() => setHoveredId(seg.id)}
                  onBlur={() => setHoveredId(prev => (prev === seg.id ? null : prev))}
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
      </div>
    </section>
  );
}
