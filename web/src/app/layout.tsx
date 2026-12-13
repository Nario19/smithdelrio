import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smithdelrio | Arquitectura y estructuras",
  description: "Estudio de arquitectura contemporánea en Huancayo y Chachapoyas, Perú.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE">
      <body id="nav-top">
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <Header />
        {children}
        <footer id="contacto">
          <div className="wrap">
            <p className="eyebrow">04&emsp;Contacto</p>
            <h2>Hablemos de tu proyecto<span>.</span></h2>
            <div className="addresses">
              <address><strong>Huancayo</strong>Psje. Manuel Scorza 118, Chilca</address>
              <address><strong>Chachapoyas</strong>Jr. Triunfo 225, Amazonas</address>
              <div className="footer-links">
                <a className="inline-link" href="mailto:smithdelrio@gmail.com">smithdelrio@gmail.com <ArrowUpRight size={15} /></a>
                <a className="inline-link" href="tel:+51999999159">+51 999 999 159 <ArrowUpRight size={15} /></a>
              </div>
              <a className="inline-link" href="#nav-top">Volver arriba <ArrowUp size={15} /></a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
