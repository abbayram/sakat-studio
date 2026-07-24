export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  description: 'Editable copy and shared settings. There should only ever be ONE of these.',
  fields: [
    {
      name: 'tattooStatement',
      title: 'Tattoo — style statement',
      type: 'text',
      rows: 4,
      description: 'The italic paragraph shown at the top of the /tattoo page.',
    },
    {
      name: 'tattooAvailable',
      title: 'Tattoo — Currently Available (bullet list)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'One short line per item. E.g. "Cover work.", "Blackout."',
    },
    {
      name: 'tattooNotAvailable',
      title: 'Tattoo — Not Available (bullet list)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Equally important. Sets the filter before the form.',
    },
    {
      name: 'soundArt',
      title: 'Sound — backdrop image',
      type: 'image',
      options: { hotspot: true },
      description: 'Abstract, not promotional. Shown on /sound.',
    },
    {
      name: 'soundLinks',
      title: 'Sound — external platform links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string', description: 'E.g. BANDCAMP, SPOTIFY' },
            { name: 'url',   title: 'URL',   type: 'url' },
          ],
          preview: {
            select: { title: 'label', subtitle: 'url' },
          },
        },
      ],
    },
    {
      name: 'formEmail',
      title: 'Form submission email (reference only)',
      type: 'string',
      description: 'Informational — actual form submissions are routed via Netlify Forms, configured in the Netlify dashboard.',
    },
  ],
  preview: {
    prepare() {
      return { title: 'Site Settings' };
    },
  },
};
