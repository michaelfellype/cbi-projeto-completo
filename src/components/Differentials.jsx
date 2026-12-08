import {
  Cross,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { Button, SectionTitle } from "./Shared";

const pillars = [
  {
    icon: Cross,
    title: "Formação Cristã",
    copy: "Princípios que acompanham a vida. Amor, respeito e responsabilidade fazem parte da convivência e da construção do caráter.",
    color: "gold",
  },
  {
    icon: GraduationCap,
    title: "Excelência Acadêmica",
    copy: "Aprender vai além de memorizar. Estimulamos perguntas, pensamento crítico e a confiança para encontrar novos caminhos.",
    color: "blue",
  },
  {
    icon: HeartHandshake,
    title: "Cuidado Socioemocional",
    copy: "Cada criança merece ser ouvida. Acolhimento e escuta ajudam a reconhecer emoções, criar vínculos e crescer com confiança.",
    color: "orange",
  },
  {
    icon: ShieldCheck,
    title: "Estrutura Moderna e Segura",
    copy: "Ambientes pensados para aprender, conviver e explorar. Cuidado com os espaços para uma rotina escolar mais tranquila.",
    color: "navy",
  },
];

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="section differentials-section"
      tabIndex="-1"
    >
      <div className="container">
        <SectionTitle
          eyebrow="Uma escolha que faz sentido"
          centered
          description="Conhecimento, valores e cuidado: os pilares de uma educação que olha para a criança por inteiro."
        >
          Por que escolher o<br />
          <em>Colégio Batista Inovação?</em>
        </SectionTitle>
        <div className="pillars-grid">
          {pillars.map(({ icon: Icon, title, copy, color }, index) => (
            <article
              className={`pillar pillar-${color}`}
              key={title}
              data-reveal
            >
              <div className="pillar-top">
                <span className="pillar-icon">
                  <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="pillar-number">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <div className="section-cta">
          <p>A próxima descoberta do seu filho pode começar aqui.</p>
          <Button variant="navy">Converse com nossa equipe</Button>
        </div>
      </div>
    </section>
  );
}
