// Employees/hooks/revalidateEmployee.ts
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Employee } from '../../../payload-types'

export const revalidateEmployee: CollectionAfterChangeHook<Employee> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = `/employees/${doc.slug}`
      payload.logger.info(`Revalidating employee at path: ${path}`)
      revalidatePath(path)
      revalidateTag('employees-sitemap')
    }

    // If the employee was previously published but is no longer published,
    // revalidate the old path.
    if (previousDoc._status === 'published' && doc._status !== 'published') {
      const oldPath = `/employees/${previousDoc.slug}`
      payload.logger.info(`Revalidating old employee at path: ${oldPath}`)
      revalidatePath(oldPath)
      revalidateTag('employees-sitemap')
    }
  }
  return doc
}

export const revalidateEmployeeDelete: CollectionAfterDeleteHook<Employee> = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    const path = `/employees/${doc?.slug}`
    payload.logger.info(`Revalidating employee deletion at path: ${path}`)
    revalidatePath(path)
    revalidateTag('employees-sitemap')
  }
  return doc
}
