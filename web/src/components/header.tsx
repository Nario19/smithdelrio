"use client";

import Link from 'next/link';
import { useRef, useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="mast-bar" onKeyDown={e => {
      if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
    }}>
      <div className="wrap mast">
        <Link className="brand" href="/" onClick={()=>setOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 100 32">
            <path d="M0 27H34V5H54 M66 31V5H100" stroke="currentColor" strokeWidth="8" fill="none"/>
          </svg>
          <span>SMITHDELRIO</span>
        </Link>
        <button className="menu" ref={toggle} aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>
          {open ? "Cerrar ×" : "Menú +"}
        </button>
        <nav id="nav" aria-label="Principal" className={open ? "open" : ""} onClick={()=>setOpen(false)}>
          <Link href="/#proyectos">Proyectos</Link>
          <Link href="/#estudio">Estudio</Link>
          <Link href="/#servicios">Servicios</Link>
        </nav>
        <Link className="contact" href="/#contacto" onClick={()=>setOpen(false)}>Contacto <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
