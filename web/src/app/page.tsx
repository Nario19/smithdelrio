import { repositoryOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/hero";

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
    <main id="contenido" tabIndex={-1} className="home-only">
      <Hero />
    </main>
  );
}

export const dynamic = "force-dynamic";
