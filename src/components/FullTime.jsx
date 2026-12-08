import { Apple, BookOpen, Palette, Moon, Heart } from "lucide-react";
import { Button, SectionTitle } from "./Shared";
import { images, whatsapp } from "../data/content";

const benefits = [
  {
    icon: BookOpen,
    title: "Tarefas acompanhadas",
    copy: "Tutoria pedagógica e apoio nas atividades de casa.",
  },
  {
    icon: Apple,
    title: "Alimentação balanceada",
    copy: "Cuidado também nos momentos de se alimentar.",
  },
  {
    icon: Palette,
    title: "Judô, Balé e Artes",
    copy: "Esporte e cultura para explorar novas habilidades.",
  },
  {
    icon: Moon,
    title: "Tempo para descansar",
    copy: "Pausas e convivência supervisionada na rotina.",
  },
];

export default function FullTime() {
  return (
    <section id="integral" className="section fulltime-section" tabIndex="-1">
      <div className="container fulltime-grid">
        <div className="fulltime-copy" data-reveal>
          <SectionTitle eyebrow="Integral e Semi-integral" light>
            Enquanto você cuida
            <br />
            do dia, a gente cuida
            <br />
            <span className="gold-text">de novas descobertas.</span>
          </SectionTitle>
          <p>
            Conciliar trabalho e família fica mais leve quando você sabe com
            quem contar. No CBI, o tempo a mais na escola combina aprendizagem,
            convivência e acolhimento.
          </p>
          <ul className="benefits">
            {benefits.map(({ icon: Icon, title, copy }) => (
              <li key={title}>
                <span>
                  <Icon size={23} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button
            variant="gold"
            href={whatsapp(
              "Olá, gostaria de saber mais sobre as modalidades Integral e Semi-integral do CBI.",
            )}
          >
            Quero saber mais sobre o Integral
          </Button>
          <p className="fulltime-note">
            Converse com a equipe sobre horários e atividades de cada
            modalidade.
          </p>
        </div>
        <div className="fulltime-visual" data-reveal>
          <figure>
            <img
              src={images.ballet}
              width="526"
              height="687"
              alt="Educadora e crianças do CBI em apresentação de balé no Desfile Cívico"
              loading="lazy"
            />
            <figcaption>
              Expressão, movimento e convivência.
              <span>Registro do Desfile Cívico do CBI.</span>
            </figcaption>
          </figure>
          <div className="fulltime-label">
            <Heart size={23} aria-hidden="true" />
            <span>
              Mais tempo para crescer.
              <strong>Mais tranquilidade para você.</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
