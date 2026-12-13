import Image from "next/image";
import Link from "next/link";
import { visibleProjects } from "@/lib/visible-projects";
import { Elevation } from "./elevation";

export function ProjectIndex() {
  const projects = visibleProjects();
  return (
    <section id="proyectos">
      <div className="wrap">
        <p className="eyebrow">01&emsp;Proyectos</p>
        <h2>La ciudad del estudio<span>.</span></h2>
        {projects.length === 0 && <a className="contact" href="#contacto">Solicita nuestro portafolio ↗</a>}
        <div className="cards">
          {projects.map(p => (
            <Link href={`/proyectos/${p.slug}`} key={p.id}>
              {p.assets[0] ? <Image {...p.assets[0]} alt={p.assets[0].alt}/> : <Elevation floors={p.floors} color={p.color}/>}
              <h3>{p.title} ↗</h3>
              {p.status==="demo" && <small>Ejemplo conceptual</small>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
