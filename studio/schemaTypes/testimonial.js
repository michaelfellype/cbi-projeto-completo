export default {
  name: "testimonial",
  title: "Depoimentos de Famílias",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Nome do responsável",
      description: "Ex.: Ana Paula (mãe do Lucas, 3º Ano)",
      type: "string",
      validation: (Rule) => Rule.required().max(60),
    },
    {
      name: "segment",
      title: "Turma / Segmento",
      description: "Ex.: Educação Infantil, Ensino Fundamental, Período Integral",
      type: "string",
      validation: (Rule) => Rule.required().max(60),
    },
    {
      name: "quote",
      title: "Depoimento",
      description: "Relato da família sobre a experiência no CBI.",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().max(340),
    },
    {
      name: "order",
      title: "Ordem de exibição",
      type: "number",
      initialValue: 1,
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
      title: "name",
      subtitle: "segment",
    },
  },
};
