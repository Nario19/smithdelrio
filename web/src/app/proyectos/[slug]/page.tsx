import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";

import { visibleProjects } from "@/lib/visible-projects";
import { ArrowLeft } from "@/components/icons";
import { ProjectDetailView } from "@/components/project-detail-view";
import { SiteFooter } from "@/components/site-footer";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = visibleProjects().find(p => p.slug === slug);
  if (!project) return { title: "Proyecto no encontrado | Smithdelrio" };
  return pageMetadata(
    project.title + " | Smithdelrio",
    project.text,
    "/proyectos/" + slug,
    project.assets[0]?.src,
    project.status === "published"
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = visibleProjects().find(p => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <main id="contenido" tabIndex={-1} className="wrap detail">
        <Link className="contact" href="/proyectos"><ArrowLeft size={15} /> Volver a proyectos</Link>
        <h1 className="sr-only">{project.title}</h1>
        <div className="detail-shell">
          <ProjectDetailView project={project} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export const dynamic = "force-dynamic";
