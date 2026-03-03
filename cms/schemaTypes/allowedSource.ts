import { defineField, defineType } from 'sanity';

export const allowedSource = defineType({
  name: 'allowedSource',
  title: 'Allowed Source',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Source Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'url',
      title: 'Source URL',
      type: 'url'
    }),
  ],
})
