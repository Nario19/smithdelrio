import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { visibleProjects } from "@/lib/visible-projects";
import { Elevation } from "@/components/elevation";
import { ArrowLeft } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({params}:Props) {
  const {slug} = await params;
  const project = visibleProjects().find(p=>p.slug===slug);
  if (!project) return {title:"Proyecto no encontrado | Smithdelrio"};
  return pageMetadata(project.title+" | Smithdelrio",project.text,"/proyectos/"+slug,
    project.assets[0]?.src,project.status==="published");
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = visibleProjects().find(p => p.slug === slug);
  if (!project) notFound();

  return (
    <main id="contenido" tabIndex={-1} className="wrap detail">
      <Link className="contact" href="/#proyectos"><ArrowLeft size={15} /> Volver a proyectos</Link>
      <h1>{project.title}<span>.</span></h1>
      {project.status === "demo" && <p className="eyebrow">Ejemplo conceptual</p>}
      <p className="lead">{project.text}</p>
      <div className="gallery">
        {project.assets.map(asset => <Image unoptimized key={asset.src} {...asset} alt={asset.alt}/>)}
        {!project.assets.length && <Elevation floors={project.floors} color={project.color}/>}
      </div>
    </main>
  );
}

export const dynamic = "force-dynamic";
