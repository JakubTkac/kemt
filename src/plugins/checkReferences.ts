import type { Plugin } from 'payload'

/**
 * Adds a "Check References" button to every collection's list view.
 * Lets editors select items and see what references them before deleting.
 */
export const checkReferencesPlugin: Plugin = (incomingConfig) => {
  const config = { ...incomingConfig }

  config.collections = (config.collections || []).map((collection) => {
    const existing = collection.admin?.components?.beforeListTable || []

    return {
      ...collection,
      admin: {
        ...collection.admin,
        components: {
          ...collection.admin?.components,
          beforeListTable: [
            ...(Array.isArray(existing) ? existing : [existing]),
            'src/components/CheckReferences',
          ],
        },
      },
    }
  })

  return config
}
