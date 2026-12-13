import { visibleProjects } from "@/lib/visible-projects";
import { City } from "@/features/city/city";

export function ProjectIndex() {
  return (
    <section id="proyectos">
      <div className="wrap">
        <p className="eyebrow">01&emsp;Proyectos</p>
        <h2>La ciudad del estudio<span>.</span></h2>
        <City projects={visibleProjects()} />
      </div>
    </section>
  );
}
