import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import { Header } from "@/components/header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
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
        <WhatsAppFloat />
      </body>
    </html>
  );
}
