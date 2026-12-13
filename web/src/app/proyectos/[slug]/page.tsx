import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { visibleProjects } from "@/lib/visible-projects";
import { Elevation } from "@/components/elevation";

type Props = { params: Promise<{ slug: string }> };

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = visibleProjects().find(p => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="wrap detail">
      <Link className="contact" href="/#proyectos">← Volver a proyectos</Link>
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
