import { repositoryOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";
import { visibleProjects } from "@/lib/visible-projects";
import { ProjectGalleryGrid } from "@/components/project-gallery-grid";
import { SiteFooter } from "@/components/site-footer";

export function generateMetadata() {
  return pageMetadata(
    "+Proyectos | Smithdelrio",
    "Galería visual de los 19 proyectos arquitectónicos de Smithdelrio filtrados por año.",
    "/galeria",
    undefined,
    !repositoryOnly()
  );
}

export default function GalleryPage() {
  return (
    <>
      <main id="contenido" tabIndex={-1} className="subpage-main">
        <ProjectGalleryGrid projects={visibleProjects()} />
      </main>
      <SiteFooter />
    </>
  );
}

export const dynamic = "force-dynamic";
