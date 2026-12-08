import { images } from "./content";

// Atualize os registros aqui. As imagens originais recebidas estão em public/images.
// Não há integração com Instagram, CMS ou datas não confirmadas.
export const news = [
  {
    id: "feira-inovacao",
    category: "Criatividade e protagonismo",
    title: "Pequenas ideias, grandes possibilidades.",
    event: "Feira da Inovação — Shark Tank Kids",
    cover: images.fair,
    color: "orange",
    excerpt:
      "Ideias ganham voz na Feira da Inovação. Um encontro de criatividade, comunicação e protagonismo dos estudantes.",
    description:
      "A Feira da Inovação — Shark Tank Kids abre espaço para os estudantes compartilharem ideias e explorarem o espírito empreendedor. Os registros reúnem participantes, certificados e a presença da comunidade escolar.",
    images: [
      {
        src: images.fair,
        alt: "Participantes da Feira da Inovação com seus certificados",
      },
      {
        src: images.community,
        alt: "Estudantes, educadora e público reunidos na Feira da Inovação",
      },
    ],
  },
  {
    id: "desfile-civico",
    category: "Escola e comunidade",
    title: "Valores que caminham com a gente.",
    event: "Desfile Cívico",
    cover: images.parade,
    color: "gold",
    excerpt:
      "A escola encontra a comunidade em um momento de participação, cidadania e apresentações especiais.",
    description:
      "O Desfile Cívico reúne estudantes e educadores em uma experiência de integração com a comunidade. O estandarte do CBI, as cores da escola e as apresentações de balé fazem parte dos momentos registrados.",
    images: [
      {
        src: images.parade,
        alt: "Estudante com o estandarte do CBI no Desfile Cívico",
      },
      {
        src: images.ballet,
        alt: "Educadora e crianças na apresentação de balé do Desfile Cívico",
      },
    ],
  },
  {
    id: "passeio-cigs",
    category: "Aprendizado em movimento",
    title: "A natureza também ensina.",
    event: "Passeio Educativo ao CIGS",
    cover: images.discovery,
    color: "blue",
    excerpt:
      "Olhares curiosos e novas descobertas. O contato com a natureza amplia a aprendizagem para além da sala de aula.",
    description:
      "No passeio educativo ao CIGS, as crianças entram em contato com a natureza e observam os animais. A experiência convida à curiosidade científica, ao respeito pela vida e ao cuidado com o ambiente.",
    images: [
      {
        src: images.discovery,
        alt: "Estudantes observando animais e reunidos durante o passeio ao CIGS",
      },
      {
        src: images.visit,
        alt: "Grupos de estudantes acompanhados por educadores na visita ao CIGS",
      },
    ],
  },
];
