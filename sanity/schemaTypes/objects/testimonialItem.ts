export default {
  name: 'testimonialItem',
  title: 'Testimonial Item',
  type: 'object',
  fields: [
    { name: 'quote', title: 'Quote', type: 'text' },
    { name: 'author', title: 'Author (Name - Company)', type: 'string' },
    {
      name: 'quote_fr',
      title: 'Quote (French page)',
      description: 'Without a French quote, the testimonial is not shown on /fr.',
      type: 'text',
    },
    { name: 'author_fr', title: 'Author (French page)', type: 'string' },
    {
      name: 'avatar',
      title: 'Avatar',
      type: 'image',
      options: { hotspot: true },
    },
  ],
}
