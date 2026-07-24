export default {
  name: 'tattoo',
  title: 'Tattoo',
  type: 'document',
  description: 'A selected tattoo work. Keep 4–8 shown on the site; rotate manually.',
  fields: [
    {
      name: 'title',
      title: 'Internal title',
      type: 'string',
      description: 'For your own reference. Not displayed on the site.',
    },
    {
      name: 'year',
      title: 'Year',
      type: 'number',
      validation: (Rule) => Rule.integer().min(2000).max(2100),
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Healed, high-contrast. Dark backgrounds preferred.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'aspectRatio',
      title: 'Aspect ratio',
      type: 'string',
      description: 'Controls how the image is framed in the gallery.',
      options: {
        list: [
          { title: '3 / 4  (portrait, default)', value: '3/4' },
          { title: '4 / 5  (slightly taller)',   value: '4/5' },
          { title: '1 / 1  (square)',            value: '1/1' },
          { title: '4 / 3  (landscape)',         value: '4/3' },
        ],
      },
      initialValue: '3/4',
    },
    {
      name: 'orderRank',
      title: 'Display order',
      type: 'number',
      description: 'Lower numbers appear first.',
      initialValue: 0,
    },
  ],
  preview: {
    select: {
      title: 'title',
      year: 'year',
      media: 'image',
    },
    prepare({ title, year, media }) {
      return {
        title: title || '(untitled)',
        subtitle: year ? `SELECTED WORK · ${year}` : 'SELECTED WORK',
        media,
      };
    },
  },
};
