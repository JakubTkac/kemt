import { BeforeSync, DocToSync } from '@payloadcms/plugin-search/types'

export const beforeSyncWithSearch: BeforeSync = async ({ originalDoc, searchDoc }) => {
  const { slug, id, categories, title, meta } = originalDoc

  console.log('BeforeSync - originalDoc:', originalDoc)
  console.log('BeforeSync - searchDoc:', searchDoc)

  const sourceCollection = searchDoc.doc?.relationTo || 'unknown'

  const modifiedDoc: DocToSync = {
    ...searchDoc,
    slug,
    meta: {
      ...meta,
      title: meta?.title || title,
      image: meta?.image?.id || meta?.image,
      description: meta?.description,
    },
    categories: [],
    collection: sourceCollection,
  }

  if (categories && Array.isArray(categories) && categories.length > 0) {
    // get full categories and keep a flattened copy of their most important properties
    try {
      const mappedCategories = categories.map((category) => {
        const { id, title } = category

        return {
          relationTo: 'categories',
          id,
          title,
        }
      })

      modifiedDoc.categories = mappedCategories
    } catch (_err) {
      console.error(
        `Failed. Category not found when syncing collection '${searchDoc.doc.relationTo}' with id: '${id}' to search.`,
      )
    }
  }

  console.log('modifiedDoc', modifiedDoc)

  return modifiedDoc
}
