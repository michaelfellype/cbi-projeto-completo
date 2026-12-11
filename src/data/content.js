export const school = {
  name: "Colégio Batista Inovação",
  slogan: "Educando com Propósito de Vida",
  phone: "(92) 99145-4508",
  phoneDigits: "5592991454508",
  whatsappDigits: "559291454508",
  address: "Av. Camapuã, 552-564 — Nova Cidade, Manaus - AM, 69097-454",
  hours: "Segunda a sexta, das 07h às 17h",
  instagram: "https://www.instagram.com/colegiobatistainovacao/",
  mapQuery:
    "Colégio Batista Inovação, Av. Camapuã, 552-564 - Nova Cidade, Manaus - AM",
};

export const whatsapp = (
  message = "Olá, gostaria de informações sobre matrículas",
) => `https://wa.me/${school.whatsappDigits}?text=${encodeURIComponent(message)}`;

export const visitLink = whatsapp(
  "Olá, gostaria de agendar uma visita ao Colégio Batista Inovação.",
);

export const navigation = [
  ["inicio", "Início"],
  ["quem-somos", "Quem Somos"],
  ["ensino", "Ensino"],
  ["integral", "Integral"],
  ["estrutura", "Estrutura"],
  ["noticias", "Notícias"],
  ["duvidas", "Dúvidas"],
  ["contato", "Contato"],
];

export const images = {
  logo: "/images/logo-cbi.png",
  fair: "/images/feira-estudantes.png",
  community: "/images/feira-comunidade.png",
  parade: "/images/desfile-cbi.png",
  ballet: "/images/desfile-bale.png",
  visit: "/images/cigs-visita.png",
  discovery: "/images/cigs-descobertas.png",
};
