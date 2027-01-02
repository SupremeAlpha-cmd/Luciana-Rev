import { defineField, defineType } from 'sanity'

/**
 * News / story post — the foundation's CMS document.
 * Editors sign in at /studio (Sanity login first; no editor is ever
 * shown before authentication), create a Story, add pictures/video,
 * and Publish. Drafts stay invisible on the website until published.
 */

const imageWithCaption = {
  type: 'image' as const,
  options: { hotspot: true },
  fields: [
    { name: 'alt', type: 'string' as const, title: 'Alternative text (describe the picture)' },
    { name: 'caption', type: 'string' as const, title: 'Caption (optional)' },
  ],
}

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
      title: 'Web address (slug)',
      description: 'Click Generate. This becomes luciana-rev.com/news/<slug>/',
      options: { source: 'title', maxLength: 96 },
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
      description: 'Badge this story as featured on the news page',
      initialValue: false,
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      title: 'Excerpt',
      rows: 3,
      description: 'A brief summary displayed on story cards and search results',
      validation: (rule) => rule.max(220).warning('Keep excerpts under 220 characters'),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main picture',
      description: 'Shown on the news card and at the top of the post',
      ...imageWithCaption,
    }),
    defineField({
      name: 'videoUrl',
      type: 'url',
      title: 'Video link (YouTube or Vimeo)',
      description:
        'Paste a YouTube or Vimeo link to embed it at the top of the post. Preferred for long videos.',
      validation: (rule) =>
        rule.uri({ scheme: ['http', 'https'] }).custom((value) => {
          if (!value) return true
          return /(youtube\.com|youtu\.be|vimeo\.com)/.test(value)
            ? true
            : 'Only YouTube or Vimeo links can be embedded'
        }),
    }),
    defineField({
      name: 'videoFile',
      type: 'file',
      title: 'Or upload a video file',
      description:
        'Short clips only (MP4/WebM). For anything long, upload to YouTube and paste the link above instead — it loads faster for visitors on mobile data.',
      options: { accept: 'video/mp4,video/webm' },
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      title: 'Picture gallery',
      description: 'Extra pictures shown as a gallery at the end of the post',
      of: [imageWithCaption],
      options: { layout: 'grid' },
    }),
    defineField({
      name: 'body',
      type: 'array',
      title: 'Body Content',
      description: 'Write the story. Use + to insert pictures or videos between paragraphs.',
      of: [
        { type: 'block' },
        imageWithCaption,
        {
          type: 'object',
          name: 'videoEmbed',
          title: 'Video (YouTube / Vimeo)',
          fields: [
            {
              name: 'url',
              type: 'url',
              title: 'YouTube or Vimeo link',
              validation: (rule) =>
                rule.required().uri({ scheme: ['http', 'https'] }).custom((value) =>
                  typeof value === 'string' && /(youtube\.com|youtu\.be|vimeo\.com)/.test(value)
                    ? true
                    : 'Only YouTube or Vimeo links can be embedded',
                ),
            },
            { name: 'caption', type: 'string', title: 'Caption (optional)' },
          ],
          preview: {
            select: { title: 'url', subtitle: 'caption' },
            prepare: ({ title, subtitle }) => ({
              title: subtitle || 'Video embed',
              subtitle: title,
            }),
          },
        },
        {
          type: 'object',
          name: 'videoFile',
          title: 'Video (uploaded file)',
          fields: [
            {
              name: 'file',
              type: 'file',
              title: 'Video file (MP4/WebM, short clips)',
              options: { accept: 'video/mp4,video/webm' },
            },
            { name: 'caption', type: 'string', title: 'Caption (optional)' },
          ],
          preview: {
            select: { subtitle: 'caption' },
            prepare: ({ subtitle }) => ({
              title: subtitle || 'Uploaded video',
              subtitle: 'Video file',
            }),
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'publishedAt', media: 'mainImage' },
    prepare: ({ title, subtitle, media }) => ({
      title,
      subtitle: subtitle
        ? new Date(subtitle).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })
        : 'No date',
      media,
    }),
  },
  orderings: [
    {
      title: 'Publish date, newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
})
