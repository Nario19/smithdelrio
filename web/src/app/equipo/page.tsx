import Image from "next/image";
import { repositoryOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { studioInfo } from "@/data/brochure";

export function generateMetadata() {
  return pageMetadata(
    "Nuestro equipo de trabajo | Smithdelrio",
    "Conoce al equipo multidisciplinario de arquitectura, estructuras, sostenibilidad e interiores de Smithdelrio.",
    "/equipo",
    undefined,
    !repositoryOnly()
  );
}

export default function TeamPage() {
  return (
    <>
      <main id="contenido" tabIndex={-1} className="subpage-main">
        <section id="equipo" className="wrap block-section">
          <p className="eyebrow">Nuestro equipo de trabajo</p>
          <div className="team-lead">
            <h1>Nuestro equipo<br />de trabajo<span>.</span></h1>
            <Reveal className="team-photo">
              <Image
                src="/media/images/equipo/team.webp"
                alt="Equipo de trabajo de Smithdelrio: Dany Smith Ríos Chanca, Wendi Guadalupe Llatance Oyarce, Neecker Arturo Llatance Oyarce, Pool Hanz Ríos Chahua y Karla Vanessa Anglas Palomino"
                width={1400}
                height={1056}
                priority
                sizes="(min-width: 768px) 44vw, 92vw"
              />
            </Reveal>
          </div>
          <div className="team-grid">
            {studioInfo.team.map(member => (
              <Reveal key={member.name} className="team-card">
                <h2>{member.name}</h2>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export const dynamic = "force-dynamic";
