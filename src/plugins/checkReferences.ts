import type { Plugin } from 'payload'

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
