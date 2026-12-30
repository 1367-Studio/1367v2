/**
 * French home page copy (/fr). Any empty field falls back to
 * frontend/src/data/home-fr.ts. Images, videos and logos come from the English
 * home page sections.
 */
const text = (name: string, title: string, rows?: number) =>
  rows ? {name, title, type: 'text', rows} : {name, title, type: 'string'}

export default {
  name: 'homeFrSection',
  title: 'Home Page (French)',
  type: 'document',
  description: 'Empty fields use the default French text of the site.',
  fields: [
    text('seoTitle', 'SEO title'),
    text('seoDescription', 'Meta description', 3),
    text('heroTitle', 'Hero — Title', 2),
    text('heroSubtitle', 'Hero — Subtitle', 2),
    text('heroDescription', 'Hero — Description', 3),
    text('ctaLabel', 'Buttons — Label'),
    text('projectTitle', 'Orange section — Title', 3),
    text('brandsLabel', 'Logos — Label'),
    text('statement', 'Statement', 4),
    text('focusLabel', 'Focus areas — Label'),
    {
      name: 'focusItems',
      title: 'Focus areas',
      description: 'Same order as the English focus areas: images are matched by position.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'focusItemFr',
          fields: [
            text('title', 'Title'),
            {name: 'subItems', title: 'Sub items', type: 'array', of: [{type: 'string'}]},
          ],
          preview: {select: {title: 'title'}},
        },
      ],
    },
    text('worldwideTitle', 'Globe — Title', 2),
    {
      name: 'cases',
      title: 'Featured cases',
      description: 'The tag must match the English featured case, e.g. ASR-TEMP.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'caseFr',
          fields: [
            text('tag', 'Tag'),
            text('title', 'Title'),
            text('rightText', 'Right text', 4),
            text('ctaLabel', 'Button — Label'),
            text('ctaHref', 'Button — Link'),
          ],
          preview: {select: {title: 'title', subtitle: 'tag'}},
        },
      ],
    },
    text('letsBuildTitle', 'Closing — Title'),
    text('letsBuildDescription', 'Closing — Description', 3),
  ],
  preview: {prepare: () => ({title: 'Home Page (French)', subtitle: '/fr'})},
}
