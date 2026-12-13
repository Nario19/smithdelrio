import { Hero } from "@/components/hero";
import { ProjectIndex } from "@/components/project-index";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProjectIndex />
      <section id="estudio" className="wrap block-section">
        <p className="eyebrow">02&emsp;Estudio</p>
        <h2>Dos ciudades.<br/>Un estudio<span>.</span></h2>
        <p className="lead">Desde Huancayo y Chachapoyas diseñamos espacios que combinan funcionalidad, estética y precisión técnica. Trabajamos la arquitectura y la estructura de cada proyecto en conjunto.</p>
      </section>
      <section id="servicios" className="wrap block-section">
        <p className="eyebrow">03&emsp;Servicios</p>
        <h2>Qué hacemos<span>.</span></h2>
        <ul className="services">
          <li>Arquitectura contemporánea</li>
          <li>Diseño estructural</li>
          <li>Proyectos urbanos</li>
        </ul>
      </section>
    </main>
  );
}

export const dynamic = "force-dynamic";
