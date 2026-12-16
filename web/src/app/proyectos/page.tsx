import { repositoryOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";
import { ProjectIndex } from "@/components/project-index";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { brochureProjects, totalAreaM2 } from "@/data/brochure";

export function generateMetadata() {
  return pageMetadata(
    "Nuestros proyectos | Smithdelrio",
    "Explora la ciudad interactiva de proyectos reales de arquitectura y estructuras de Smithdelrio por año.",
    "/proyectos",
    undefined,
    !repositoryOnly()
  );
}

export default function ProjectsPage() {
  return (
    <>
      <main id="contenido" tabIndex={-1} className="subpage-main">
        <ProjectIndex />
        <section id="manifiesto" className="statements wrap" aria-label="Trayectoria del estudio">
          <Reveal className="statement-item">
            <h2><CountUp value={brochureProjects.length} duration={1300} /> proyectos residenciales, comerciales y de interiores entre 2023 y 2025</h2>
          </Reveal>
          <hr className="statement-rule" />
          <Reveal className="statement-item">
            <h2>Más de <CountUp value={totalAreaM2} duration={1750} /> m² proyectados en Huancayo, Junín y Chachapoyas</h2>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export const dynamic = "force-dynamic";
