import { useEffect, useState } from "react";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { SectionTitle } from "./Shared";
import { testimonials as fallbackTestimonials } from "../data/testimonials";
import { school } from "../data/content";
import { fetchTestimonials } from "../lib/sanity";

export default function Testimonials() {
  const [items, setItems] = useState(fallbackTestimonials);

  useEffect(() => {
    const controller = new AbortController();
    fetchTestimonials(controller.signal)
      .then((remoteItems) => {
        if (remoteItems) setItems(remoteItems);
      })
      .catch((error) => {
        if (error?.name !== "AbortError") {
          console.warn("Usando depoimentos locais:", error);
        }
      });
    return () => controller.abort();
  }, []);

  const hasExamples = items.some((item) => !item.verified);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.mapQuery)}`;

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
        <div className="google-rating-wrap" data-reveal>
          <a
            className="google-rating-badge"
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="google-stars" aria-hidden="true">
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
              <Star size={15} fill="currentColor" />
            </span>
            <strong>5,0 no Google</strong>
            <span>• Avaliações das famílias</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        {hasExamples && (
          <p className="demo-notice">
            Depoimentos demonstrativos. Estes espaços aguardam relatos reais das
            famílias no painel.
          </p>
        )}
        <div className="testimonials-grid">
          {items.map((item) => (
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
