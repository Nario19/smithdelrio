import { ProjectIndex } from '@/components/project-index';
import Image from "next/image";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-svh max-w-[1800px] flex-col px-[4vw]">
      <header className="flex items-center justify-between border-b border-black/40 py-6 text-sm sm:text-lg">
        <span className="tracking-[.28em]">SMITHDELRIO</span>
        <a className="border-b" href="mailto:smithdelrio@gmail.com">Contacto ↗</a>
      </header>
      <section className="grid flex-1 items-center gap-y-6 py-8 md:grid-cols-[41%_59%]">
        <div>
          <p className="flex items-center gap-4 font-mono text-xs tracking-widest uppercase">
            <span className="h-0.5 w-8 bg-[#b84c29]" />Arquitectura y estructuras
          </p>
          <h1 className="my-7 text-[12vw] leading-[1.02] tracking-[-.07em] md:text-[min(6vw,108px)]">
            Cada metro<br /> tiene propósito<span className="text-[#b84c29]">.</span>
          </h1>
          <p className="md:text-xl">Huancayo · Chachapoyas, Perú</p>
        </div>
        <figure>
          <div className="relative aspect-[1.14] overflow-hidden">
            <Image src="/maqueta.png" alt="Maqueta conceptual de fachada con balcones y paños de terracota"
              fill preload sizes="(min-width: 768px) 94vw, 160vw"
              className="object-cover object-[100%_56%]" />
          </div>
          <figcaption className="text-right font-mono text-xs">Estudio conceptual · Medidas ilustrativas</figcaption>
        </figure>
      </section>
      <ProjectIndex />
    </main>
  );
}
