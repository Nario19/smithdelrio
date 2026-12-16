import { QuickQuoteForm } from "./quick-quote-form";
import { ArrowUp, ArrowUpRight } from "./icons";

export function SiteFooter({ withQuote = false }: { withQuote?: boolean }) {
  return (
    <footer id="contacto">
      <div className="wrap">
        <p className="eyebrow">Contacto</p>
        <h2>Hablemos de tu proyecto<span>.</span></h2>
        <p className="footer-lead">Desarrollamos tu proyecto junto a usted, desde la idea hasta la ejecución.</p>
        {withQuote && <QuickQuoteForm />}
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
  );
}
