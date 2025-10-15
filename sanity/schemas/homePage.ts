import { defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  type: "document",
  title: "Page d'accueil",
  groups: [
    { name: "hero", title: "Section hero" },
    { name: "sections", title: "Sections" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Titre du site",
      validation: (rule) => rule.required(),
      group: "hero",
    }),
    defineField({
      name: "heroTitle",
      type: "string",
      title: "Titre hero",
      validation: (rule) => rule.required(),
      group: "hero",
    }),
    defineField({
      name: "heroSubtitle",
      type: "text",
      rows: 3,
      title: "Sous-titre hero",
      group: "hero",
    }),
    defineField({
      name: "heroCtaPrimaryLabel",
      type: "string",
      title: "Bouton principal - libelle",
      group: "hero",
    }),
    defineField({
      name: "heroCtaPrimaryHref",
      type: "string",
      title: "Bouton principal - lien",
      group: "hero",
    }),
    defineField({
      name: "heroCtaSecondaryLabel",
      type: "string",
      title: "Bouton secondaire - libelle",
      group: "hero",
    }),
    defineField({
      name: "heroCtaSecondaryHref",
      type: "string",
      title: "Bouton secondaire - lien",
      group: "hero",
    }),
    defineField({
      name: "heroBackgroundImage",
      type: "image",
      title: "Image de fond hero",
      options: {
        hotspot: true,
      },
      group: "hero",
    }),
    defineField({
      name: "featuresTitle",
      type: "string",
      title: "Titre section services",
      group: "sections",
    }),
    defineField({
      name: "featuresSubtitle",
      type: "text",
      title: "Sous-titre section services",
      rows: 3,
      group: "sections",
    }),
    defineField({
      name: "features",
      type: "array",
      title: "Blocs services",
      of: [
        defineType({
          name: "feature",
          type: "object",
          title: "Service",
          fields: [
            defineField({
              name: "title",
              type: "string",
              title: "Titre",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              type: "text",
              title: "Description",
              rows: 3,
            }),
            defineField({
              name: "icon",
              type: "string",
              title: "Emoji ou icone (optionnel)",
            }),
          ],
        }),
      ],
      group: "sections",
    }),
    defineField({
      name: "processTitle",
      type: "string",
      title: "Titre section methode",
      group: "sections",
    }),
    defineField({
      name: "processSubtitle",
      type: "text",
      title: "Sous-titre section methode",
      rows: 3,
      group: "sections",
    }),
    defineField({
      name: "processSteps",
      type: "array",
      title: "Etapes methode",
      of: [
        defineType({
          name: "processStep",
          type: "object",
          title: "Etape",
          fields: [
            defineField({
              name: "stepNumber",
              type: "string",
              title: "Numero",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "title",
              type: "string",
              title: "Titre",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              type: "text",
              title: "Description",
              rows: 3,
            }),
          ],
        }),
      ],
      group: "sections",
    }),
    defineField({
      name: "testimonialsTitle",
      type: "string",
      title: "Titre section temoignages",
      group: "sections",
    }),
    defineField({
      name: "testimonials",
      type: "array",
      title: "Temoignages",
      of: [
        defineType({
          name: "testimonial",
          type: "object",
          title: "Temoignage",
          fields: [
            defineField({
              name: "quote",
              type: "text",
              title: "Citation",
              rows: 4,
            }),
            defineField({
              name: "author",
              type: "string",
              title: "Auteur",
            }),
            defineField({
              name: "role",
              type: "string",
              title: "Role ou entreprise",
            }),
          ],
        }),
      ],
      group: "sections",
    }),
    defineField({
      name: "footerContact",
      type: "text",
      title: "Informations de contact (footer)",
      rows: 3,
      group: "footer",
    }),
    defineField({
      name: "footerLinks",
      type: "array",
      title: "Liens du footer",
      of: [
        defineType({
          name: "footerLink",
          type: "object",
          title: "Lien footer",
          fields: [
            defineField({
              name: "label",
              type: "string",
              title: "Libelle",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "href",
              type: "string",
              title: "URL",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      group: "footer",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Page d'accueil",
        subtitle: "Contenus du portail Callista",
      };
    },
  },
});

