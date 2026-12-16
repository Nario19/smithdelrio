import { repositoryOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { studioInfo } from "@/data/brochure";

export function generateMetadata() {
  return pageMetadata(
    "Quiénes somos | Smithdelrio",
    "Misión, visión y proceso de trabajo de Smithdelrio Estudio de Arquitectura y Proyectos Urbanos.",
    "/nosotros",
    undefined,
    !repositoryOnly()
  );
}

export default function AboutPage() {
  return (
    <>
      <main id="contenido" tabIndex={-1} className="subpage-main">
        <section id="estudio" className="wrap block-section">
          <p className="eyebrow">Quiénes somos</p>
          <h1>Quiénes somos<span>.</span></h1>
          <div className="studio-pillars">
            <Reveal className="pillar">
              <h2>Misión</h2>
              <p>{studioInfo.mission}</p>
            </Reveal>
            <Reveal className="pillar">
              <h2>Visión</h2>
              <p>{studioInfo.vision}</p>
            </Reveal>
          </div>
        </section>

        <section id="proceso" className="wrap process-section">
          <p className="eyebrow">Cómo trabajamos</p>
          <h2>Del terreno a la obra<span>.</span></h2>
          <ol className="process-grid">
            <li className="process-step">
              <Reveal>
                <span className="process-num">01</span>
                <h3>Terreno y briefing</h3>
                <p>Evaluamos el terreno, la normativa urbana, tus necesidades funcionales y el alcance del proyecto.</p>
              </Reveal>
            </li>
            <li className="process-step">
              <Reveal>
                <span className="process-num">02</span>
                <h3>Diseño arquitectónico y 3D</h3>
                <p>Optimizamos cada metro cuadrado con propuestas claras, recorridos y visualización realista.</p>
              </Reveal>
            </li>
            <li className="process-step">
              <Reveal>
                <span className="process-num">03</span>
                <h3>Estructuras y especialidades</h3>
                <p>Desarrollamos ingeniería sismorresistente e instalaciones coordinadas en expediente técnico completo.</p>
              </Reveal>
            </li>
            <li className="process-step">
              <Reveal>
                <span className="process-num">04</span>
                <h3>Ejecución y supervisión</h3>
                <p>Acompañamos la construcción con control técnico riguroso, calidad constructiva y cumplimiento de plazos.</p>
              </Reveal>
            </li>
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export const dynamic = "force-dynamic";
