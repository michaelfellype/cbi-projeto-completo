import { Quote } from "lucide-react";
import { SectionTitle } from "./Shared";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  const hasExamples = testimonials.some((item) => !item.verified);
  return (
    <section
      id="depoimentos"
      className="section testimonials-section"
      tabIndex="-1"
    >
      <div className="container">
        <SectionTitle eyebrow="Família e escola" centered>
          Confiança se constrói
          <br />
          <em>caminhando juntos.</em>
        </SectionTitle>
        {hasExamples && (
          <p className="demo-notice">
            Depoimentos demonstrativos. Estes espaços aguardam relatos reais das
            famílias.
          </p>
        )}
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <figure key={item.id} className="testimonial" data-reveal>
              <Quote size={34} strokeWidth={1.5} aria-hidden="true" />
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <span className="testimonial-avatar" aria-hidden="true">
                  {item.verified ? item.name.slice(0, 1) : <Quote size={18} />}
                </span>
                <span>
                  <strong>
                    {item.verified ? item.name : "Exemplo de relato"}
                  </strong>
                  <span>
                    {item.segment}
                    {!item.verified && " · Texto ilustrativo"}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
