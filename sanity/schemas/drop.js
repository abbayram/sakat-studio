export default {
  name: 'drop',
  title: 'Drop',
  type: 'document',
  description: 'The upcoming (or current) release. One document — edit it for each new drop.',
  fields: [
    {
      name: 'state',
      title: 'State',
      type: 'string',
      description: 'Controls which version of the /drop page is shown.',
      options: {
        list: [
          { title: 'Pre-announcement (only a cryptic message)', value: 'pre' },
          { title: 'Teaser (blurred image + date + details)',    value: 'teaser' },
          { title: 'Live (drop available for acquisition)',      value: 'live' },
          { title: 'Sold out (redirects attention to Archive)',  value: 'sold' },
        ],
        layout: 'radio',
      },
      initialValue: 'pre',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'message',
      title: 'Headline message',
      type: 'string',
      description: 'The poetic line shown centered. Default: "Something is being made."',
      initialValue: 'Something is being made.',
    },
    {
      name: 'releaseDate',
      title: 'Release date (raw)',
      type: 'datetime',
      description: 'The actual release moment. Used internally.',
    },
    {
      name: 'releaseDateFormatted',
      title: 'Release date (display format)',
      type: 'string',
      description: 'How the date should appear. Write it by hand, heavy and static. Example: "14 . JUNE . 2025"',
    },
    {
      name: 'object',
      title: 'Object description',
      type: 'string',
      description: 'E.g. "UNNAMED · EDITION OF THREE"',
    },
    {
      name: 'material',
      title: 'Material',
      type: 'string',
      description: 'E.g. "WITHHELD" or "CONCRETE · WAX · HUMAN HAIR"',
    },
    {
      name: 'dimensions',
      title: 'Dimensions',
      type: 'string',
      description: 'E.g. "TO BE CONFIRMED" or "34 × 22 × 18 CM"',
    },
    {
      name: 'teaserImage',
      title: 'Teaser image',
      type: 'image',
      description: 'Shown blurred. Used for teaser state.',
      options: { hotspot: true },
    },
    {
      name: 'finalImages',
      title: 'Final images (Live state)',
      type: 'array',
      description: 'Full images shown when the drop is Live.',
      of: [{ type: 'image', options: { hotspot: true } }],
    },
  ],
  preview: {
    select: {
      state: 'state',
      date: 'releaseDateFormatted',
      media: 'teaserImage',
    },
    prepare({ state, date, media }) {
      const stateLabels = {
        pre: 'PRE-ANNOUNCEMENT',
        teaser: 'TEASER',
        live: 'LIVE',
        sold: 'SOLD OUT',
      };
      return {
        title: `DROP — ${stateLabels[state] || 'UNKNOWN'}`,
        subtitle: date || 'no date set',
        media,
      };
    },
  },
};
