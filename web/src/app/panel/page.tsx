import { enabled, signedIn, snapshot } from "@/lib/panel-store";
import { Panel } from "./panel";

export const dynamic = "force-dynamic";
export default async function Page() {
  if (!enabled()) return <main className="wrap detail"><h1>Panel pendiente de activación<span>.</span></h1>
    <p>El administrador debe configurar el acceso al estudio.</p></main>;
  return <Panel initial={await signedIn() ? snapshot() : null}/>;
}
