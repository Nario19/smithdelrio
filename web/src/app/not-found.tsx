import Link from "next/link";

export default function NotFound() {
  return <main id="contenido" tabIndex={-1} className="wrap detail">
    <p className="eyebrow">404</p>
    <h1>Página no encontrada<span>.</span></h1>
    <Link className="contact" href="/#proyectos">← Volver a proyectos</Link>
  </main>;
}
