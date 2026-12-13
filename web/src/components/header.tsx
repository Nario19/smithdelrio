"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const hero = document.getElementById("portada");
    if (!hero) {
      const id = requestAnimationFrame(() => setOverLight(true));
      return () => cancelAnimationFrame(id);
    }
    const update = () => {
      const rect = hero.getBoundingClientRect();
      setOverLight(rect.bottom <= 72);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const darkTone = open || overLight;

  return (
    <header
      className={`mast-bar${open ? " menu-open" : ""}${darkTone ? " is-dark" : " is-light"}`}
      onKeyDown={e => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="mast">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 100 32">
            <path d="M0 27H34V5H54 M66 31V5H100" stroke="currentColor" strokeWidth="8" fill="none" />
          </svg>
          <span>SMITHDELRIO</span>
        </Link>

        <button
          type="button"
          className="menu"
          ref={toggle}
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen(v => !v)}
        >
          <span className="burger" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <nav id="nav" aria-label="Principal" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <div className="nav-inner">
          <div className="nav-links">
            <Link href="/#portada">Inicio</Link>
            <Link href="/#proyectos">Ciudad</Link>
            <Link href="/#portafolio">Portafolio</Link>
            <Link href="/#estudio">Estudio</Link>
            <Link href="/#equipo">Equipo</Link>
            <Link href="/#servicios">Servicios</Link>
            <Link href="/#contacto">Contacto</Link>
          </div>
          <div className="nav-tags" aria-label="Especialidades y sedes">
            <div className="nav-tag-row">
              <Link href="/#portafolio">Residencial</Link>
              <Link href="/#portafolio">Comercial</Link>
              <Link href="/#portafolio">Interiores</Link>
              <Link href="/#servicios">Estructuras</Link>
              <Link href="/#proyectos">Urbanismo</Link>
            </div>
            <div className="nav-tag-row nav-tag-row--muted">
              <span>Huancayo</span>
              <span>Chachapoyas</span>
              <span>2025</span>
              <span>2024</span>
              <span>2023</span>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
