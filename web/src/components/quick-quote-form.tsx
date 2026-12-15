"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, WhatsApp } from "./icons";

const projectTypes = [
  "Vivienda unifamiliar",
  "Vivienda multifamiliar",
  "Proyecto comercial",
  "Diseño de interiores / Remodelación",
  "Diseño estructural y especialidades",
] as const;

const cities = ["Huancayo", "Chachapoyas", "Otra ciudad"] as const;

export function QuickQuoteForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState<string>(projectTypes[0]);
  const [city, setCity] = useState<string>(cities[0]);
  const [area, setArea] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      "Hola Smithdelrio, quisiera cotizar un proyecto:",
      name.trim() ? `- Nombre: ${name.trim()}` : null,
      `- Tipo: ${type}`,
      `- Ciudad: ${city}`,
      area.trim() ? `- Área aproximada: ${area.trim()} m²` : null,
      notes.trim() ? `- Detalle: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/51999999159?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit} aria-label="Cotizador rápido por WhatsApp">
      <div className="quote-grid">
        <label className="quote-field">
          <span>Nombre</span>
          <input
            type="text"
            required
            placeholder="Tu nombre completo"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </label>

        <label className="quote-field">
          <span>Tipo de proyecto</span>
          <select value={type} onChange={e => setType(e.target.value)}>
            {projectTypes.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="quote-field">
          <span>Ciudad</span>
          <select value={city} onChange={e => setCity(e.target.value)}>
            {cities.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="quote-field">
          <span>Área aproximada (m²)</span>
          <input
            type="number"
            min="20"
            max="50000"
            placeholder="Ej. 240"
            value={area}
            onChange={e => setArea(e.target.value)}
          />
        </label>

        <label className="quote-field quote-field--full">
          <span>Cuéntanos brevemente tu idea (opcional)</span>
          <input
            type="text"
            placeholder="Número de pisos, uso del terreno o plazo estimado"
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
        </label>
      </div>

      <button type="submit" className="quote-submit">
        <WhatsApp size={17} />
        Enviar cotización por WhatsApp
        <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
