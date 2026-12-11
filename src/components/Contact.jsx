import { useState } from "react";
import {
  MapPin,
  Clock3,
  Phone,
  Instagram,
  ArrowUpRight,
  Send,
  FileText,
} from "lucide-react";
import { Button, SectionTitle } from "./Shared";
import { school, visitLink, whatsapp } from "../data/content";
import { enrollmentDocs } from "../data/faq";

export default function Contact() {
  const query = encodeURIComponent(school.mapQuery);
  const [parentName, setParentName] = useState("");
  const [grade, setGrade] = useState("1º Período (Ed. Infantil)");
  const [modality, setModality] = useState("Parcial");
  const [shift, setShift] = useState("Manhã (07h às 11h30)");

  const handleScheduleSubmit = (event) => {
    event.preventDefault();
    const cleanName = parentName.trim();
    if (!cleanName) return;

    const message = [
      `Olá! Me chamo *${cleanName}* e gostaria de agendar uma visita / saber sobre matrícula no Colégio Batista Inovação.`,
      `• Série de interesse: ${grade}`,
      `• Modalidade: ${modality}`,
      `• Melhor turno para visita: ${shift}`,
    ].join("\n");

    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  };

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

        <div className="schedule-card" data-reveal>
          <div className="schedule-copy">
            <span className="eyebrow">Pré-agendamento rápido</span>
            <h3>Agende sua visita em 30 segundos</h3>
            <p>
              Preencha os dados abaixo e já abrimos seu WhatsApp com a mensagem
              pronta para nossa secretaria confirmar o horário.
            </p>
          </div>
          <form className="schedule-form" onSubmit={handleScheduleSubmit}>
            <label className="schedule-field">
              <span>Nome do responsável</span>
              <input
                type="text"
                name="parentName"
                placeholder="Ex.: Maria Oliveira"
                value={parentName}
                onChange={(event) => setParentName(event.target.value)}
                required
              />
            </label>
            <label className="schedule-field">
              <span>Turma / Série de interesse</span>
              <select
                name="grade"
                value={grade}
                onChange={(event) => setGrade(event.target.value)}
              >
                <option value="1º Período (Ed. Infantil)">
                  1º Período (Ed. Infantil)
                </option>
                <option value="2º Período (Ed. Infantil)">
                  2º Período (Ed. Infantil)
                </option>
                <option value="1º ao 5º Ano (Fundamental)">
                  1º ao 5º Ano (Fundamental)
                </option>
                <option value="6º Ano (Fundamental)">
                  6º Ano (Fundamental)
                </option>
              </select>
            </label>
            <label className="schedule-field">
              <span>Modalidade</span>
              <select
                name="modality"
                value={modality}
                onChange={(event) => setModality(event.target.value)}
              >
                <option value="Parcial">Parcial</option>
                <option value="Semi-integral">Semi-integral</option>
                <option value="Integral">Integral</option>
                <option value="Ainda quero orientação">
                  Ainda quero orientação
                </option>
              </select>
            </label>
            <label className="schedule-field">
              <span>Melhor turno para visita</span>
              <select
                name="shift"
                value={shift}
                onChange={(event) => setShift(event.target.value)}
              >
                <option value="Manhã (07h às 11h30)">
                  Manhã (07h às 11h30)
                </option>
                <option value="Tarde (13h30 às 17h)">
                  Tarde (13h30 às 17h)
                </option>
              </select>
            </label>
            <button type="submit" className="button button-primary schedule-submit">
              <span>Enviar no WhatsApp</span>
              <Send size={18} aria-hidden="true" />
            </button>
          </form>
          <details className="schedule-docs">
            <summary>
              <FileText size={17} aria-hidden="true" />
              <span>Ver {enrollmentDocs.title.toLowerCase()}</span>
            </summary>
            <div className="docs-groups">
              {enrollmentDocs.groups.map((group) => (
                <div className="docs-group" key={group.heading}>
                  <h4>{group.heading}</h4>
                  <ul>
                    {group.items.map((doc) => (
                      <li key={doc}>{doc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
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
              title="Mapa do Colégio Batista Inovação — Av. Camapuã, 552-564, Nova Cidade, Manaus"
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
                <strong>Av. Camapuã, 552-564 • Nova Cidade</strong>
              </span>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${query}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização do Colégio Batista Inovação no Google Maps"
              >
                <ArrowUpRight size={21} aria-hidden="true" />
              </a>
            </div>
            <p>Av. Camapuã, 552-564 — Nova Cidade, Manaus - AM, 69097-454</p>
          </div>
        </div>
      </div>
    </section>
  );
}
