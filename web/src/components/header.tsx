"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Facebook, Instagram, TikTok, WhatsApp } from "./icons";

const navItems = [
  { href: "/", label: "Inicio", menuLabel: "Inicio" },
  { href: "/galeria", label: "+Proyectos", menuLabel: "+Proyectos" },
  { href: "/nosotros", label: "Quiénes somos", menuLabel: "Quiénes somos" },
  { href: "/equipo", label: "Equipo", menuLabel: "Nuestro equipo de trabajo" },
  { href: "/servicios", label: "Servicios", menuLabel: "Servicios" },
  { href: "/contacto", label: "Contacto", menuLabel: "Contacto" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [heroZoomed, setHeroZoomed] = useState(false);
  const [preview, setPreview] = useState<{ href: string | null; color: string | null }>({
    href: null,
    color: null,
  });
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onPreview = (event: Event) => {
      const detail = (event as CustomEvent<{ href: string | null; color: string | null }>).detail;
      setPreview(detail ?? { href: null, color: null });
    };
    const onZoom = (event: Event) => {
      const detail = (event as CustomEvent<{ zoomed?: boolean }>).detail;
      setHeroZoomed(Boolean(detail?.zoomed));
    };
    window.addEventListener("sr-nav-preview", onPreview);
    window.addEventListener("sr-hero-zoom", onZoom);
    return () => {
      window.removeEventListener("sr-nav-preview", onPreview);
      window.removeEventListener("sr-hero-zoom", onZoom);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const hideHeader = isHome && heroZoomed && !open;

  return (
    <header
      className={`mast-bar${open ? " menu-open is-dark" : isHome ? " is-home-transparent" : " is-dark"}${hideHeader ? " is-hidden" : ""}`}
      aria-hidden={hideHeader || undefined}
      onKeyDown={e => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="mast">
        <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="SMITHDELRIO">
          <svg aria-hidden="true" viewBox="0 0 100 36">
            <path d="M0 30H35V6H54 M66 36V6H100" stroke="currentColor" strokeWidth="9.5" fill="none" />
          </svg>
          <span className="brand-word" aria-hidden="true">
            {"SMITHDELRIO".split("").map((ch, i) => <span key={i}>{ch}</span>)}
          </span>
        </Link>

        <div className="mast-right">
          {!open && (
            <div className="mast-links" role="navigation" aria-label="Accesos rápidos">
              {navItems.map(item => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                const isPreview = isHome && preview.href === item.href;
                const classes = [
                  active ? "is-active" : "",
                  isPreview ? "is-preview" : "",
                ].filter(Boolean).join(" ") || undefined;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={classes}
                    style={
                      isPreview && preview.color
                        ? ({ "--preview-color": preview.color } as CSSProperties)
                        : undefined
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}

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
      </div>

      <nav id="nav" aria-label="Principal" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <div className="nav-inner">
          <div className="nav-links">
            {navItems.map(item => (
              <Link key={item.href} href={item.href}>
                {item.menuLabel}
              </Link>
            ))}
          </div>
          <div className="nav-tags" aria-label="Especialidades y sedes">
            <div className="nav-tag-row">
              <Link href="/galeria">Residencial</Link>
              <Link href="/galeria">Comercial</Link>
              <Link href="/galeria">Interiores</Link>
              <Link href="/servicios">Estructuras</Link>
              <Link href="/galeria">Urbanismo</Link>
            </div>
            <div className="nav-tag-row nav-tag-row--muted">
              <span>Huancayo</span>
              <span>Chachapoyas</span>
              <span>2026</span>
              <span>2025</span>
              <span>2024</span>
              <span>2023</span>
            </div>
            <div className="nav-socials" aria-label="Redes sociales de Smithdelrio">
              <a
                href="https://www.facebook.com/smithdelrio/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Smithdelrio"
                onClick={e => e.stopPropagation()}
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/smithdelrio/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Smithdelrio"
                onClick={e => e.stopPropagation()}
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.tiktok.com/@smithdelrio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok de Smithdelrio"
                onClick={e => e.stopPropagation()}
              >
                <TikTok size={18} />
              </a>
              <a
                href="https://wa.me/51999999159"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Smithdelrio"
                onClick={e => e.stopPropagation()}
              >
                <WhatsApp size={18} />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
