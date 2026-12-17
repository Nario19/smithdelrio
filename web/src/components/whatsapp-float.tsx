"use client";

import { usePathname } from "next/navigation";
import { WhatsApp } from "./icons";

const whatsappHref =
  "https://wa.me/51999999159?text=Hola%20Smithdelrio%2C%20quisiera%20consultar%20sobre%20un%20proyecto.";

export function WhatsAppFloat() {
  const pathname = usePathname();

  // En el Home (/) el botón de WhatsApp vive unificado con el panel «Cotiza tu proyecto»
  if (pathname === "/") return null;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="¡Conversemos ahora! por WhatsApp con Smithdelrio"
    >
      <span className="wa-label">¡Conversemos ahora!</span>
      <span className="wa-circle" aria-hidden="true">
        <WhatsApp size={24} />
      </span>
    </a>
  );
}
