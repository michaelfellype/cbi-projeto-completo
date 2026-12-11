import { Award, BookOpenCheck, ShieldCheck } from "lucide-react";

const CREDENTIALS = [
  {
    id: "acsi",
    icon: Award,
    tag: "Certificação Internacional",
    title: "ACSI — Association of Christian Schools International",
    description:
      "Membro da maior rede global de escolas cristãs comprometidas com excelência acadêmica, princípios sólidos e formação integral.",
  },
  {
    id: "geekie",
    icon: BookOpenCheck,
    tag: "Sistema de Ensino",
    title: "Geekie One",
    description:
      "Plataforma educacional inovadora que une material estruturado, tecnologia pedagógica e acompanhamento personalizado de cada aluno.",
  },
  {
    id: "acolhimento",
    icon: ShieldCheck,
    tag: "Compromisso com a Família",
    title: "Educação Infantil e Fundamental",
    description:
      "Ambiente seguro, educadores próximos e proposta que une conhecimento, valores e alegria de aprender do 1º Período ao 6º Ano.",
  },
];

export default function Partners() {
  return (
    <section
      className="partners-strip"
      aria-label="Parcerias e certificações educacionais"
    >
      <div className="container">
        <div className="partners-grid">
          {CREDENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div className="partner-card" key={item.id} data-reveal>
                <span className="partner-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <div>
                  <span className="partner-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
