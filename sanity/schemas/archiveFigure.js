export default {
  name: 'archiveFigure',
  title: 'Archive Figure',
  type: 'document',
  description: 'A sculptural figure that has been acquired. Add one per piece after a drop sells out.',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'E.g. "UNTITLED — I" or "THE INCOMPLETE WITNESS". Leave empty if untitled.',
    },
    {
      name: 'edition',
      title: 'Edition',
      type: 'string',
      description: 'E.g. "EDITION 1/1" or "EDITION 2/3"',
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
      description: 'High-contrast, slightly desaturated. Dark background preferred.',
    },
    {
      name: 'undocumented',
      title: 'Undocumented (no image shown)',
      type: 'boolean',
      description: 'If enabled, shows a black "UNDOCUMENTED" slot instead of the image. Creates a sense of missing history.',
      initialValue: false,
    },
    {
      name: 'orderRank',
      title: 'Order within year',
      type: 'number',
      description: 'Lower numbers appear first within the same year. Use to curate the grid.',
      initialValue: 0,
    },
  ],
  preview: {
    select: {
      title: 'title',
      year: 'year',
      edition: 'edition',
      undocumented: 'undocumented',
      media: 'image',
    },
    prepare({ title, year, edition, undocumented, media }) {
      if (undocumented) {
        return { title: 'UNDOCUMENTED', subtitle: year ? String(year) : '' };
      }
      return {
        title: title || '(untitled)',
        subtitle: [edition, year].filter(Boolean).join(' · '),
        media,
      };
    },
  },
};
