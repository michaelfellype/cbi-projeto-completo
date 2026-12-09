export default {
  name: "eventPost",
  title: "Eventos e Notícias (Acontece no CBI)",
  type: "document",
  fields: [
    {
      name: "event",
      title: "Nome do evento",
      description: "Ex.: Feira da Inovação — Shark Tank Kids",
      type: "string",
      validation: (Rule) => Rule.required().max(80),
    },
    {
      name: "title",
      title: "Título do card",
      description: "Frase curta de destaque. Ex.: Pequenas ideias, grandes possibilidades.",
      type: "string",
      validation: (Rule) => Rule.required().max(90),
    },
    {
      name: "category",
      title: "Categoria",
      description: "Ex.: Criatividade e protagonismo, Escola e comunidade, Aprendizado em movimento",
      type: "string",
      initialValue: "Acontece no CBI",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "color",
      title: "Cor da etiqueta",
      type: "string",
      initialValue: "orange",
      options: {
        list: [
          { title: "Laranja", value: "orange" },
          { title: "Dourado", value: "gold" },
          { title: "Azul", value: "blue" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "publishedAt",
      title: "Data de publicação",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    },
    {
      name: "excerpt",
      title: "Resumo curto",
      description: "Texto breve exibido no card da página inicial.",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(220),
    },
    {
      name: "description",
      title: "Descrição completa",
      description: "Texto exibido quando o visitante clica em 'Ver atividade'.",
      type: "text",
      rows: 5,
    },
    {
      name: "cover",
      title: "Foto de capa",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "gallery",
      title: "Galeria de fotos adicionais",
      description: "Opcional. Se não preencher, a foto de capa será usada na galeria.",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              title: "Descrição da foto (acessibilidade)",
              type: "string",
            },
          ],
        },
      ],
    },
  ],
  orderings: [
    {
      title: "Mais recentes primeiro",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "event",
      subtitle: "category",
      media: "cover",
    },
  },
};
