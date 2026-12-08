import { MapPin, Clock3, Phone, Instagram, ArrowUpRight } from "lucide-react";
import { Button, SectionTitle } from "./Shared";
import { school, visitLink, whatsapp } from "../data/content";

export default function Contact() {
  const query = encodeURIComponent(school.mapQuery);
  return (
    <section id="contato" className="section contact-section" tabIndex="-1">
      <div className="container">
        <div className="visit-banner" data-reveal>
          <div>
            <span className="eyebrow">Sua família é bem-vinda</span>
            <h2>
              A melhor forma de conhecer
              <br />o CBI é <span>estar aqui.</span>
            </h2>
            <p>
              Venha conversar, conhecer nossa proposta e imaginar os próximos
              passos do seu filho.
            </p>
          </div>
          <Button href={visitLink} variant="navy">
            Agende uma visita
          </Button>
          <span className="banner-spark" aria-hidden="true">
            ✳
          </span>
        </div>
        <div className="contact-grid">
          <div className="contact-copy">
            <SectionTitle eyebrow="Vamos conversar?">
              Perto da sua família.
              <br />
              <em>De portas abertas.</em>
            </SectionTitle>
            <address>
              <div>
                <MapPin size={23} aria-hidden="true" />
                <span>
                  <strong>Encontre o CBI</strong>
                  {school.address}
                </span>
              </div>
              <div>
                <Clock3 size={23} aria-hidden="true" />
                <span>
                  <strong>Horário de atendimento</strong>
                  {school.hours}
                </span>
              </div>
              <div>
                <Phone size={23} aria-hidden="true" />
                <span>
                  <strong>Telefone e WhatsApp</strong>
                  <a href={`tel:+${school.phoneDigits}`}>{school.phone}</a>
                  <a
                    className="contact-whatsapp"
                    href={whatsapp()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Falar pelo WhatsApp{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </span>
              </div>
            </address>
            <a
              className="text-link instagram-contact"
              href={school.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={20} aria-hidden="true" /> @colegiobatistainovacao{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="map-card">
            <iframe
              title="Mapa da região da Av. Camapuã, Novo Aleixo, Manaus"
              src={`https://www.google.com/maps?q=${query}&output=embed`}
              width="600"
              height="450"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div>
              <span>
                <MapPin size={20} aria-hidden="true" />
                <strong>Av. Camapuã • Manaus</strong>
              </span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${query}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização da Av. Camapuã no Google Maps"
              >
                <ArrowUpRight size={21} aria-hidden="true" />
              </a>
            </div>
            <p>
              Localização da região. Confirme o ponto de chegada com a equipe.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
