import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schema } from './sanity/schemaTypes'
import { dataset, projectId } from './sanity/env'

/**
 * Luciana-Rev CMS (Sanity Studio) at /studio.
 * Login-first: Sanity requires an invited account before any editor
 * surface is shown — there is no pre-auth editor. See docs/cms.md.
 */
export default defineConfig({
  name: 'luciana-rev',
  title: 'Luciana-Rev CMS',
  basePath: '/studio',
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Luciana-Rev content')
          .items([
            S.documentTypeListItem('story')
              .title('News & Stories')
              .child(
                S.documentList()
                  .title('News & Stories')
                  .filter('_type == "story"')
                  .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
              ),
          ]),
    }),
  ],
  document: {
    // New documents start as stories — the only content type editors need.
    newDocumentOptions: (prev) => prev.filter((item) => item.templateId === 'story'),
  },
})
