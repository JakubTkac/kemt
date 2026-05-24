import type { GlobalAfterChangeHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidateSideNavigation: GlobalAfterChangeHook = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating side-navigation`)
    revalidateTag('global_side-navigation')
    revalidatePath('/', 'layout')
  }

  return doc
}
