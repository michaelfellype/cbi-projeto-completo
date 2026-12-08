import { useEffect, useState } from "react";
import { ArrowUp, Instagram, MessageCircle } from "lucide-react";
import { Brand } from "./Shared";
import { school, navigation, whatsapp } from "../data/content";

export default function Footer() {
  // Updated after hydration to keep a cached prerender valid across calendar years.
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Brand footer />
            <p>{school.slogan}</p>
          </div>
          <nav aria-label="Navegação do rodapé">
            {navigation.slice(1).map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="footer-social">
            <a
              href={school.instagram}
              aria-label="Instagram do Colégio Batista Inovação"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={21} aria-hidden="true" />
            </a>
            <a
              href={whatsapp()}
              aria-label="WhatsApp do Colégio Batista Inovação"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={21} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {year} Colégio Batista Inovação. Todos os direitos reservados.
            <span>{school.address}</span>
          </p>
          <span className="privacy-placeholder">
            Política de privacidade em atualização
          </span>
          <a className="back-top" href="#inicio" aria-label="Voltar ao início">
            <ArrowUp size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
