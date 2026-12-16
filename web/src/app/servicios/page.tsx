import { repositoryOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";
import { InteractiveFacade } from "@/components/interactive-facade";
import { SiteFooter } from "@/components/site-footer";

export function generateMetadata() {
  return pageMetadata(
    "Servicios | Smithdelrio",
    "Diseño arquitectónico, diseño de interiores, diseño estructural, ejecución de obras y supervisión técnica.",
    "/servicios",
    undefined,
    !repositoryOnly()
  );
}

export default function ServicesPage() {
  return (
    <>
      <main id="contenido" tabIndex={-1} className="subpage-main">
        <section id="servicios" className="wrap services-interactive-section">
          <p className="eyebrow">Servicios</p>
          <h1>Qué hacemos<span>.</span></h1>
          <InteractiveFacade />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export const dynamic = "force-dynamic";
