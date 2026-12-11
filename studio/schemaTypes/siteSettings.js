export default {
  name: "siteSettings",
  title: "Capa e Campanha (Início)",
  type: "document",
  fields: [
    {
      name: "admissionsBadge",
      title: "Texto do selo de destaque",
      description: "Ex.: Matrículas abertas, Matrículas 2027, Colônia de Férias",
      type: "string",
      initialValue: "Matrículas abertas",
      validation: (Rule) => Rule.required().max(50),
    },
    {
      name: "heroCover",
      title: "Foto principal da capa",
      description: "Foto em destaque no topo do site.",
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
    {
      name: "heroCaptionTitle",
      title: "Legenda da foto (linha 1)",
      description: "Opcional. Ex.: Aqui, cada descoberta",
      type: "string",
      initialValue: "Aqui, cada descoberta",
    },
    {
      name: "heroCaptionHighlight",
      title: "Legenda da foto (linha 2 em negrito)",
      description: "Opcional. Ex.: faz parte de uma grande história.",
      type: "string",
      initialValue: "faz parte de uma grande história.",
    },
  ],
  preview: {
    select: {
      title: "admissionsBadge",
      media: "heroCover",
    },
    prepare({ title, media }) {
      return {
        title: title || "Configurações da Capa",
        subtitle: "Selo e foto principal do site",
        media,
      };
    },
  },
};
