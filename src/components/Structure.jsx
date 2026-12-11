import { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";
import { Button, SectionTitle } from "./Shared";
import { visitLink } from "../data/content";
import { fetchStructureGallery } from "../lib/sanity";

const FALLBACK_SPACES = [
  {
    id: "espaco-acolhimento",
    title: "Ambientes acolhedores",
    category: "Educação Infantil",
    description:
      "Espaços preparados para receber cada criança com segurança, afeto e estímulo à descoberta.",
    src: "/images/institucional-historia.png",
    fullSrc: "/images/institucional-historia.png",
    alt: "Ambiente escolar acolhedor do Colégio Batista Inovação",
  },
  {
    id: "espaco-aprendizagem",
    title: "Aprendizagem ativa",
    category: "Ensino Fundamental",
    description:
      "Salas pensadas para projetos, leitura, investigação e participação próxima dos educadores.",
    src: "/images/institucional-proposito.png",
    fullSrc: "/images/institucional-proposito.png",
    alt: "Estudantes participando de atividades pedagógicas no CBI",
  },
  {
    id: "espaco-vivencia",
    title: "Convivência e projetos",
    category: "Vivência Escolar",
    description:
      "Momentos de integração, feiras e atividades que aproximam estudantes, educadores e famílias.",
    src: "/images/feira-comunidade.png",
    fullSrc: "/images/feira-comunidade.png",
    alt: "Comunidade escolar reunida em atividades do CBI",
  },
  {
    id: "espaco-cuidado",
    title: "Acompanhamento de perto",
    category: "Rotina Integral",
    description:
      "Cuidado diário em cada fase do desenvolvimento, do acolhimento inicial às conquistas acadêmicas.",
    src: "/images/institucional-compromisso.png",
    fullSrc: "/images/institucional-compromisso.png",
    alt: "Acompanhamento educacional no Colégio Batista Inovação",
  },
];

export default function Structure() {
  const [spaces, setSpaces] = useState(FALLBACK_SPACES);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchStructureGallery(controller.signal)
      .then((remoteSpaces) => {
        if (remoteSpaces) setSpaces(remoteSpaces);
      })
      .catch((error) => {
        if (error?.name !== "AbortError") {
          console.warn("Usando fotos locais da estrutura:", error);
        }
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!selected) return;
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
  }, [selected]);

  return (
    <section
      id="estrutura"
      className="section structure-section"
      tabIndex="-1"
    >
      <div className="container">
        <div className="section-heading-row">
          <SectionTitle
            eyebrow="Nossa Estrutura"
            description="Ambientes pensados para acolher, despertar a curiosidade e acompanhar o crescimento de cada estudante com segurança."
          >
            Espaços feitos para <em>aprender e viver bem.</em>
          </SectionTitle>
          <Button href={visitLink} variant="outline">
            Agendar visita presencial
          </Button>
        </div>

        <div className="structure-grid">
          {spaces.map((space) => (
            <article className="structure-card" key={space.id} data-reveal>
              <button
                type="button"
                className="structure-card-trigger"
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setSelected(space);
                }}
                aria-label={`Ampliar foto: ${space.title}`}
              >
                <div className="structure-media">
                  <img
                    src={space.src}
                    width="600"
                    height="450"
                    loading="lazy"
                    alt={space.alt}
                  />
                  <span className="structure-zoom" aria-hidden="true">
                    <Expand size={17} />
                  </span>
                </div>
                <div className="structure-body">
                  <span className="structure-category">{space.category}</span>
                  <h3>{space.title}</h3>
                  {space.description && <p>{space.description}</p>}
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="news-dialog structure-dialog"
        aria-labelledby="structure-dialog-title"
        data-lenis-prevent
        onCancel={(event) => {
          event.preventDefault();
          setSelected(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        {selected && (
          <div className="dialog-content">
            <button
              className="dialog-close"
              aria-label="Fechar foto da estrutura"
              autoFocus
              onClick={() => setSelected(null)}
            >
              <X size={22} aria-hidden="true" />
            </button>
            <span className="eyebrow">{selected.category}</span>
            <h2 id="structure-dialog-title">{selected.title}</h2>
            {selected.description && <p>{selected.description}</p>}
            <div className="structure-lightbox-image">
              <img src={selected.fullSrc || selected.src} alt={selected.alt} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
