import { useEffect, useState } from "react";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import { Button } from "./Shared";
import { images, visitLink } from "../data/content";
import { fetchSiteSettings } from "../lib/sanity";

const DEFAULT_HERO = {
  admissionsBadge: "Matrículas abertas",
  heroCaptionTitle: "Aqui, cada descoberta",
  heroCaptionHighlight: "faz parte de uma grande história.",
  heroCoverUrl: images.community,
  heroCoverAlt: "Estudantes e educadora do CBI reunidos na Feira da Inovação",
};

export default function Hero() {
  const [heroData, setHeroData] = useState(DEFAULT_HERO);

  useEffect(() => {
    const controller = new AbortController();
    fetchSiteSettings(controller.signal)
      .then((settings) => {
        if (!settings) return;
        setHeroData({
          admissionsBadge:
            settings.admissionsBadge || DEFAULT_HERO.admissionsBadge,
          heroCaptionTitle:
            settings.heroCaptionTitle || DEFAULT_HERO.heroCaptionTitle,
          heroCaptionHighlight:
            settings.heroCaptionHighlight || DEFAULT_HERO.heroCaptionHighlight,
          heroCoverUrl: settings.heroCoverUrl || DEFAULT_HERO.heroCoverUrl,
          heroCoverAlt: settings.heroCoverAlt || DEFAULT_HERO.heroCoverAlt,
        });
      })
      .catch((error) => {
        if (error?.name !== "AbortError") {
          console.warn("Usando configurações locais da capa:", error);
        }
      });
    return () => controller.abort();
  }, []);

  return (
    <section
      id="inicio"
      className="hero"
      aria-labelledby="hero-title"
      tabIndex="-1"
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="admissions-badge">
            <Sparkles size={15} aria-hidden="true" /> {heroData.admissionsBadge}
          </span>
          <h1 id="hero-title">
            Um mundo de
            <br className="desktop-break" /> descobertas.
            <br />
            <span>
              Uma vida com
              <br className="desktop-break" /> propósito.
            </span>
          </h1>
          <p>
            Do <strong>1º Período ao 6º Ano</strong>, unimos ensino de
            excelência, valores cristãos e acolhimento. Seu filho aprende com
            alegria, e sua família participa de cada descoberta.
          </p>
          <div className="hero-buttons">
            <Button arrow={false}>
              Matricule agora <span aria-hidden="true">👇</span>
            </Button>
            <Button href={visitLink} variant="outline">
              Agende uma visita
            </Button>
          </div>
          <p className="hero-location">
            Educação Infantil e Ensino Fundamental <span>•</span> Manaus, AM
          </p>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <span className="hero-spark" aria-hidden="true">
            ✳
          </span>
          <figure className="hero-photo">
            <div className="photo-window">
              <img
                src={heroData.heroCoverUrl}
                width="533"
                height="694"
                fetchPriority="high"
                alt={heroData.heroCoverAlt}
              />
            </div>
            <figcaption>
              <span className="caption-icon">
                <Heart size={23} aria-hidden="true" />
              </span>
              <span>
                {heroData.heroCaptionTitle}
                <strong>{heroData.heroCaptionHighlight}</strong>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="hero-bottom container">
        <span className="slogan">Educando com Propósito de Vida</span>
        <a href="#quem-somos" className="discover-link">
          Conheça o nosso colégio <ArrowDown size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="modalities">
        <div className="container modalities-inner">
          <span>
            Uma rotina que combina
            <br />
            <strong>com a sua família.</strong>
          </span>
          <div>Parcial</div>
          <div>Semi-integral</div>
          <div>Integral</div>
          <a href="#integral">
            Conheça as modalidades <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
