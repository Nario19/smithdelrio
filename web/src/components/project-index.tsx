import { getPublishedProjects } from "@/lib/projects";

export function ProjectIndex() {
  const projects = getPublishedProjects();
  if (!projects.length) return null;

  return (
    <section id="proyectos" className="border-t border-black/30 py-12">
      <h2 className="mb-8 text-4xl tracking-tight">Proyectos</h2>
      {projects.map(project => (
        <article key={project.id} className="grid gap-4 border-t border-black/20 py-6 md:grid-cols-2">
          <h3 className="text-2xl">{project.title}</h3>
          <p>{project.text}</p>
        </article>
      ))}
    </section>
  );
}
