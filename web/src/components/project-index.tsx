import { visibleProjects } from "@/lib/visible-projects";
import { City } from "@/features/city/city";

export function ProjectIndex() {
  return (
    <section id="proyectos">
      <div className="wrap">
        <p className="eyebrow">01&emsp;Nuestros proyectos</p>
        <h1>Nuestros proyectos<span>.</span></h1>
        <City projects={visibleProjects()} />
      </div>
    </section>
  );
}
