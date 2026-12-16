import { repositoryOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";
import { SiteFooter } from "@/components/site-footer";

export function generateMetadata() {
  return pageMetadata(
    "Contacto | Smithdelrio",
    "Cotiza tu proyecto de arquitectura o estructuras con Smithdelrio en Huancayo y Chachapoyas.",
    "/contacto",
    undefined,
    !repositoryOnly()
  );
}

export default function ContactPage() {
  return (
    <main id="contenido" tabIndex={-1} className="subpage-main subpage-contact">
      <SiteFooter withQuote />
    </main>
  );
}

export const dynamic = "force-dynamic";
