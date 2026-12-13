"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={open ? "mast-bar menu-open" : "mast-bar"}
      onKeyDown={e => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap mast">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 100 32">
            <path d="M0 27H34V5H54 M66 31V5H100" stroke="currentColor" strokeWidth="8" fill="none" />
          </svg>
          <span>SMITHDELRIO</span>
        </Link>
        <nav id="nav" aria-label="Principal" className={open ? "open" : ""} onClick={() => setOpen(false)}>
          <Link href="/#proyectos">Proyectos</Link>
          <Link href="/#estudio">Estudio</Link>
          <Link href="/#servicios">Servicios</Link>
          <span className="nav-meta" aria-hidden="true">Huancayo · Chachapoyas, Perú</span>
        </nav>
        <div className="mast-actions">
          <Link className="contact" href="/#contacto" onClick={() => setOpen(false)}>
            Contacto <ArrowUpRight size={15} />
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
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
