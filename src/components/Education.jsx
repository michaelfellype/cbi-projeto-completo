import { ArrowUpRight, Blocks, BookOpenCheck } from "lucide-react";
import { SectionTitle } from "./Shared";
import { images, whatsapp } from "../data/content";

const segments = [
  {
    name: "Educação Infantil",
    range: "1º e 2º Período",
    icon: Blocks,
    color: "orange",
    image: images.discovery,
    alt: "Crianças do CBI observando os animais e participando do passeio educativo ao CIGS",
    caption: "Descobertas além da sala de aula • Passeio ao CIGS",
    title: "Pequenos passos. Grandes descobertas.",
    copy: "Brincar, imaginar e conviver são caminhos para aprender. Valorizamos o desenvolvimento motor, a linguagem e a socialização, respeitando cada etapa da infância.",
    tags: [
      "Brincadeiras pedagógicas",
      "Criatividade e movimento",
      "Alfabetização inicial",
    ],
  },
  {
    name: "Ensino Fundamental",
    range: "1º ao 6º Ano",
    icon: BookOpenCheck,
    color: "blue",
    image: images.fair,
    alt: "Estudantes do CBI com certificados de participação na Feira da Inovação",
    caption: "Ideias que ganham espaço • Feira da Inovação",
    title: "Curiosidade que se transforma em autonomia.",
    copy: "Da leitura aos projetos investigativos, conectamos o conhecimento à vida. Incentivamos o raciocínio lógico, a resolução de problemas e a construção de hábitos de estudo.",
    tags: [
      "Projetos investigativos",
      "Leitura e escrita",
      "Autonomia para aprender",
    ],
  },
];

export default function Education() {
  return (
    <section id="ensino" className="section education-section" tabIndex="-1">
      <div className="container">
        <div className="section-heading-row">
          <SectionTitle eyebrow="Cada fase, novas possibilidades">
            Um olhar atento
            <br />
            para <em>cada etapa.</em>
          </SectionTitle>
          <p>
            Da primeira descoberta aos desafios do Ensino Fundamental, seu filho
            cresce com acompanhamento e propósito.
          </p>
        </div>
        <div className="education-grid">
          {segments.map(({ icon: Icon, ...segment }) => (
            <article
              className={`education-card education-${segment.color}`}
              key={segment.name}
              data-reveal
            >
              <figure>
                <div className="education-image">
                  <img
                    src={segment.image}
                    width="517"
                    height="687"
                    alt={segment.alt}
                    loading="lazy"
                  />
                </div>
                <figcaption>{segment.caption}</figcaption>
              </figure>
              <div className="education-body">
                <div className="segment-label">
                  <span>
                    <Icon size={18} aria-hidden="true" />
                    {segment.range}
                  </span>
                  <ArrowUpRight aria-hidden="true" size={22} />
                </div>
                <h3>{segment.name}</h3>
                <h4>{segment.title}</h4>
                <p>{segment.copy}</p>
                <ul className="segment-tags">
                  {segment.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a
                  className="text-link"
                  href={whatsapp(
                    `Olá, gostaria de informações sobre ${segment.name} no CBI.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Conheça a proposta{" "}
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only"> de {segment.name}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
