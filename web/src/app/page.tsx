import Image from "next/image";
import { repositoryOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/hero";
import { ProjectIndex } from "@/components/project-index";
import { BrochureArchive } from "@/components/brochure-archive";
import { ProjectGalleryGrid } from "@/components/project-gallery-grid";
import { SectionRail } from "@/components/section-rail";
import { Reveal } from "@/components/reveal";
import { ArrowRight } from "@/components/icons";
import { brochureProjects, studioInfo, totalAreaM2 } from "@/data/brochure";
import { visibleProjects } from "@/lib/visible-projects";

export function generateMetadata() {
  return pageMetadata(
    "Smithdelrio | Estudio de Arquitectura y Proyectos Urbanos",
    "Estudio de arquitectura contemporánea, diseño estructural y ejecución de obras en Huancayo y Chachapoyas, Perú.",
    "/",
    undefined,
    !repositoryOnly()
  );
}

export default function Home() {
  return (
    <main id="contenido" tabIndex={-1}>
      <SectionRail />
      <Hero />

      <section id="manifiesto" className="statements wrap" aria-label="Trayectoria del estudio">
        <Reveal className="statement-item">
          <h2>{brochureProjects.length} proyectos residenciales, comerciales y de interiores entre 2023 y 2025</h2>
          <a className="square-arrow" href="#portafolio" aria-label="Ver portafolio 2023 a 2025">
            <ArrowRight size={20} />
          </a>
        </Reveal>
        <hr className="statement-rule" />
        <Reveal className="statement-item">
          <h2>Más de {totalAreaM2.toLocaleString("es-PE")} m² proyectados en Huancayo, Junín y Chachapoyas</h2>
          <a className="square-arrow" href="#proyectos" aria-label="Explorar ciudad interactiva de proyectos">
            <ArrowRight size={20} />
          </a>
        </Reveal>
      </section>

      <ProjectIndex />

      <BrochureArchive />

      <ProjectGalleryGrid projects={visibleProjects()} />

      <section id="estudio" className="wrap block-section">
        <p className="eyebrow">03&emsp;Quiénes somos</p>
        <h2>Quiénes somos<span>.</span></h2>
        <div className="studio-pillars">
          <Reveal className="pillar">
            <h3>Misión</h3>
            <p>{studioInfo.mission}</p>
          </Reveal>
          <Reveal className="pillar">
            <h3>Visión</h3>
            <p>{studioInfo.vision}</p>
          </Reveal>
        </div>
      </section>

      <section id="equipo" className="wrap block-section">
        <p className="eyebrow">04&emsp;Nuestro equipo de trabajo</p>
        <div className="team-lead">
          <h2>Nuestro equipo<br />de trabajo<span>.</span></h2>
          <Reveal className="team-photo">
            <Image
              src="/media/images/equipo/team.webp"
              alt="Equipo de trabajo de Smithdelrio: Dany Smith Ríos Chanca, Wendi Guadalupe Llatance Oyarce, Neecker Arturo Llatance Oyarce, Pool Hanz Ríos Chahua y Karla Vanessa Anglas Palomino"
              width={1400}
              height={1056}
              sizes="(min-width: 768px) 44vw, 92vw"
            />
          </Reveal>
        </div>
        <div className="team-grid">
          {studioInfo.team.map(member => (
            <Reveal key={member.name} className="team-card">
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-bio">{member.bio}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="servicios" className="wrap block-section">
        <p className="eyebrow">05&emsp;Servicios</p>
        <h2>Qué hacemos<span>.</span></h2>
        <ul className="services">
          {studioInfo.services.map(service => (
            <li key={service.number}>
              <div className="service-row">
                <span className="service-num">{service.number}</span>
                <div>
                  <strong>{service.title}</strong>
                  <p>{service.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export const dynamic = "force-dynamic";
