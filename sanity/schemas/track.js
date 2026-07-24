export default {
  name: 'track',
  title: 'Track',
  type: 'document',
  description: 'A music track to list on the /sound page. Metadata only — no audio upload.',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Displayed in uppercase on the site. Write it exactly as you want it to appear.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'Format: MM:SS — e.g. "06:42"',
    },
    {
      name: 'year',
      title: 'Year',
      type: 'number',
      validation: (Rule) => Rule.integer().min(2000).max(2100),
    },
    {
      name: 'orderRank',
      title: 'Display order',
      type: 'number',
      description: 'Lower numbers appear first in the track list.',
      initialValue: 0,
    },
  ],
  preview: {
    select: {
      title: 'title',
      duration: 'duration',
      year: 'year',
    },
    prepare({ title, duration, year }) {
      return {
        title: title || '(untitled)',
        subtitle: [duration, year].filter(Boolean).join(' · '),
      };
    },
  },
};
