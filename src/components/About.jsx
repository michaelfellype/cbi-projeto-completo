import { HeartHandshake, ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./Shared";
import { images, visitLink } from "../data/content";

export default function About() {
  return (
    <section id="quem-somos" className="section about-section" tabIndex="-1">
      <div className="container about-grid">
        <div className="about-visual" data-reveal>
          <figure className="about-photo">
            <img
              src={images.parade}
              width="517"
              height="685"
              loading="lazy"
              alt="Estudante à frente do grupo do CBI carregando o estandarte da escola no Desfile Cívico"
            />
          </figure>
          <div className="about-seal">
            <HeartHandshake size={31} aria-hidden="true" />
            <span>
              Escola e família.<strong>Juntas, de verdade.</strong>
            </span>
          </div>
        </div>
        <div className="about-copy" data-reveal>
          <SectionTitle eyebrow="Prazer, somos o CBI">
            Uma nova história
            <br />
            em <em>Cidade Nova.</em>
          </SectionTitle>
          <p>
            Escolher uma escola é escolher quem vai participar da história do
            seu filho. No <strong>Colégio Batista Inovação</strong>, recebemos
            essa confiança com acolhimento, responsabilidade e propósito.
          </p>
          <p>
            Unimos princípios cristãos, ensino de excelência e espaço para novas
            ideias. Aqui, aprender também é descobrir talentos, cultivar o
            respeito e ganhar autonomia — com a família por perto em cada etapa.
          </p>
          <div className="about-promise">
            <span>Nosso propósito</span>
            <p>
              Formar para o conhecimento.
              <br />
              <strong>Educar para a vida.</strong>
            </p>
          </div>
          <a
            className="text-link"
            href={visitLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Venha conhecer a nossa escola{" "}
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
