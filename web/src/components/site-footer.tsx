import { QuickQuoteForm } from "./quick-quote-form";
import { ArrowUp, ArrowUpRight, Facebook, Instagram, Mail, Phone, TikTok, WhatsApp } from "./icons";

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
            <strong>Contacto directo</strong>
            <a className="inline-link" href="mailto:smithdelrio@gmail.com">
              <Mail size={16} /> smithdelrio@gmail.com <ArrowUpRight size={14} />
            </a>
            <a className="inline-link" href="tel:+51999999159">
              <Phone size={16} /> +51 999 999 159 <ArrowUpRight size={14} />
            </a>
            <a
              className="inline-link"
              href="https://wa.me/51999999159"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={16} /> WhatsApp +51 999 999 159 <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="footer-links">
            <strong>Redes sociales</strong>
            <a
              className="inline-link"
              href="https://www.facebook.com/smithdelrio/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={16} /> Facebook @smithdelrio <ArrowUpRight size={14} />
            </a>
            <a
              className="inline-link"
              href="https://www.instagram.com/smithdelrio/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={16} /> Instagram @smithdelrio <ArrowUpRight size={14} />
            </a>
            <a
              className="inline-link"
              href="https://www.tiktok.com/@smithdelrio"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TikTok size={16} /> TikTok @smithdelrio <ArrowUpRight size={14} />
            </a>
          </div>
          <a className="inline-link" href="#nav-top">Volver arriba <ArrowUp size={15} /></a>
        </div>
      </div>
    </footer>
  );
}
