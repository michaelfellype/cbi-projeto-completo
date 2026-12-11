export default {
  name: "structurePhoto",
  title: "Nossa Estrutura (Fotos dos Espaços)",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Nome do espaço",
      description: "Ex.: Salas de Aula, Parquinho, Espaço do Integral",
      type: "string",
      validation: (Rule) => Rule.required().max(60),
    },
    {
      name: "category",
      title: "Área / Categoria",
      description: "Ex.: Educação Infantil, Convivência, Aprendizagem",
      type: "string",
      initialValue: "Ambiente escolar",
      validation: (Rule) => Rule.required().max(40),
    },
    {
      name: "description",
      title: "Descrição curta",
      description: "Opcional. Uma frase explicando o ambiente.",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.max(160),
    },
    {
      name: "order",
      title: "Ordem de exibição",
      description: "Números menores aparecem primeiro (1, 2, 3...).",
      type: "number",
      initialValue: 1,
    },
    {
      name: "image",
      title: "Foto do espaço",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
      fields: [
        {
          name: "alt",
          title: "Descrição da foto (acessibilidade)",
          type: "string",
        },
      ],
    },
  ],
  orderings: [
    {
      title: "Ordem de exibição",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "image",
    },
  },
};
