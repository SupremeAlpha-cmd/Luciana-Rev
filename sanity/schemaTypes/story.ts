import { defineField, defineType } from 'sanity'

export const storyType = defineType({
  name: 'story',
  title: 'Story / News Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      title: 'Category',
      options: {
        list: [
          { title: 'Community Outreach', value: 'outreach' },
          { title: 'Education & Youth', value: 'education' },
          { title: 'Widow Support', value: 'widows' },
          { title: 'Foundation News', value: 'news' },
          { title: 'Partnerships', value: 'partnerships' },
        ],
      },
      initialValue: 'news',
    }),
    defineField({
      name: 'author',
      type: 'string',
      title: 'Author / Contributor',
      initialValue: 'LUCIANA-REV Foundation',
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      title: 'Published at',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'isFeatured',
      type: 'boolean',
      title: 'Featured Story',
      description: 'Highlight this story at the top of the news section',
      initialValue: false,
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      title: 'Excerpt',
      rows: 3,
      description: 'A brief summary displayed on story cards',
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      title: 'Main image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
        },
      ],
    }),
    defineField({
      name: 'body',
      type: 'array',
      title: 'Body Content',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              type: 'string',
              title: 'Caption',
            },
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative text',
            },
          ],
        },
      ],
    }),
  ],
})
