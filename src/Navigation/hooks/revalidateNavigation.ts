import type { GlobalAfterChangeHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidateNavigation: GlobalAfterChangeHook = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating main-navigation`)
    revalidateTag('global_main-navigation')
    revalidatePath('/', 'layout')
  }

  return doc
}
