import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smithdelrio | Arquitectura y estructuras",
  description: "Estudio de arquitectura contemporánea en Huancayo y Chachapoyas, Perú.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es-PE"><body>{children}</body></html>;
}
