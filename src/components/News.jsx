import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram, X } from "lucide-react";
import { SectionTitle } from "./Shared";
import { school } from "../data/content";
import { news as fallbackNews } from "../data/news";
import { fetchSanityNews } from "../lib/sanity";

export default function News() {
  const [items, setItems] = useState(fallbackNews);
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchSanityNews(controller.signal)
      .then((remoteNews) => {
        if (remoteNews) setItems(remoteNews);
      })
      .catch((error) => {
        if (error?.name !== "AbortError") {
          console.warn("Usando notícias locais:", error);
        }
      });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    if (!active) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("cbi:overlay", { detail: true }));
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new CustomEvent("cbi:overlay", { detail: false }));
      opener.current?.focus({ preventScroll: true });
    };
  }, [active]);

  return (
    <section id="noticias" className="section news-section" tabIndex="-1">
      <div className="container">
        <div className="section-heading-row">
          <SectionTitle eyebrow="Conhecimento que ganha vida">
            Acontece <em>no CBI.</em>
          </SectionTitle>
          <a
            className="text-link"
            href={school.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram size={19} aria-hidden="true" /> Nosso dia a dia no
            Instagram <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="news-grid">
          {items.map((item) => (
            <article className="news-card" key={item.id} data-reveal>
              <div className={`news-image news-${item.color}`}>
                <img
                  src={item.cover}
                  width="517"
                  height="687"
                  loading="lazy"
                  alt={item.images?.[0]?.alt || item.event}
                />
                <span>{item.event}</span>
              </div>
              <div className="news-body">
                <span className="news-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <button
                  className="text-link"
                  onClick={(event) => {
                    opener.current = event.currentTarget;
                    setActive(item);
                  }}
                  aria-haspopup="dialog"
                  aria-label={`Ver atividade: ${item.event}`}
                >
                  Ver atividade <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="news-dialog"
        aria-labelledby="activity-title"
        data-lenis-prevent
        onCancel={(event) => {
          event.preventDefault();
          setActive(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActive(null);
        }}
      >
        {active && (
          <div className="dialog-content">
            <button
              className="dialog-close"
              aria-label="Fechar atividade"
              autoFocus
              onClick={() => setActive(null)}
            >
              <X size={22} aria-hidden="true" />
            </button>
            <span className="eyebrow">{active.category}</span>
            <h2 id="activity-title">{active.event}</h2>
            <p>{active.description}</p>
            <div className="activity-gallery">
              {active.images.map((image) => (
                <img
                  key={image.src}
                  src={image.src}
                  width="517"
                  height="687"
                  alt={image.alt}
                />
              ))}
            </div>
            <p className="gallery-caption">
              Registros do Colégio Batista Inovação.
            </p>
            <a
              className="text-link"
              href={school.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Acompanhe outros momentos no Instagram{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
