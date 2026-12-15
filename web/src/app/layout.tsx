import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import { Header } from "@/components/header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { QuickQuoteForm } from "@/components/quick-quote-form";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Smithdelrio | Estudio de Arquitectura y Proyectos Urbanos",
  description: "Estudio de arquitectura contemporánea, diseño estructural y ejecución de obras en Huancayo y Chachapoyas, Perú.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${display.variable} ${sans.variable}`}>
      <body id="nav-top">
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <Header />
        {children}
        <footer id="contacto">
          <div className="wrap">
            <p className="eyebrow">07&emsp;Contacto</p>
            <h2>Hablemos de tu proyecto<span>.</span></h2>
            <p className="footer-lead">Desarrollamos tu proyecto junto a usted, desde la idea hasta la ejecución.</p>
            <QuickQuoteForm />
            <div className="addresses">
              <address><strong>Huancayo</strong>Psje. Manuel Scorza 118, Chilca · Junín</address>
              <address><strong>Chachapoyas</strong>Jr. Triunfo 225 · Amazonas</address>
              <div className="footer-links">
                <a className="inline-link" href="mailto:smithdelrio@gmail.com">smithdelrio@gmail.com <ArrowUpRight size={15} /></a>
                <a className="inline-link" href="tel:+51999999159">+51 999 999 159 <ArrowUpRight size={15} /></a>
              </div>
              <div className="footer-links">
                <strong>Redes sociales</strong>
                <a className="inline-link" href="https://www.facebook.com/smithdelrio/" target="_blank" rel="noopener noreferrer">Facebook @smithdelrio <ArrowUpRight size={15} /></a>
                <a className="inline-link" href="https://www.instagram.com/smithdelrio/" target="_blank" rel="noopener noreferrer">Instagram @smithdelrio <ArrowUpRight size={15} /></a>
                <a className="inline-link" href="https://www.tiktok.com/@smithdelrio" target="_blank" rel="noopener noreferrer">TikTok @smithdelrio <ArrowUpRight size={15} /></a>
              </div>
              <a className="inline-link" href="#nav-top">Volver arriba <ArrowUp size={15} /></a>
            </div>
          </div>
        </footer>
        <WhatsAppFloat />
      </body>
    </html>
  );
}
