export const school = {
  name: "Colégio Batista Inovação",
  slogan: "Educando com Propósito de Vida",
  phone: "(92) 99475-4591",
  phoneDigits: "5592994754591",
  address: "Av. Camapuã, Novo Aleixo — Manaus, AM",
  hours: "Segunda a sexta, das 07h às 17h",
  instagram: "https://www.instagram.com/colegiobatistainovacao/",
  mapQuery: "Av. Camapuã, Novo Aleixo, Manaus, AM",
};

export const whatsapp = (
  message = "Olá, gostaria de informações sobre matrículas",
) => `https://wa.me/${school.phoneDigits}?text=${encodeURIComponent(message)}`;

export const visitLink = whatsapp(
  "Olá, gostaria de agendar uma visita ao Colégio Batista Inovação.",
);

export const navigation = [
  ["inicio", "Início"],
  ["quem-somos", "Quem Somos"],
  ["diferenciais", "Diferenciais"],
  ["ensino", "Ensino"],
  ["integral", "Integral"],
  ["noticias", "Notícias"],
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
