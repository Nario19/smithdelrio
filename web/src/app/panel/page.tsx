import { notFound } from "next/navigation";
import { repositoryOnly } from "@/lib/site-mode";
import { enabled, signedIn, snapshot } from "@/lib/panel-store";
import { Panel } from "./panel";

export const metadata = {title:"Panel del estudio | Smithdelrio", robots:{index:false,follow:false}};
export const dynamic = "force-dynamic";
export default async function Page() {
  if (repositoryOnly()) notFound();
  if (!enabled()) return <main id="contenido" tabIndex={-1} className="wrap detail"><h1>Panel pendiente de activación<span>.</span></h1>
    <p>El administrador debe configurar el acceso al estudio.</p></main>;
  return <Panel initial={await signedIn() ? snapshot() : null}/>;
}
