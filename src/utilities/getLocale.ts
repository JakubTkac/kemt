import { cookies } from 'next/headers'
import { TypedLocale } from 'payload'

/**
 * Returns the locale from the request cookies.
 * Defaults to 'sk' if the locale is not set or invalid.
 */
export const getLocale = async (): Promise<TypedLocale> => {
  const cookieStore = await cookies()
  const locale = cookieStore.get('locale')?.value
  // Ensure the locale is one of the allowed values
  return locale === 'en' || locale === 'sk' ? locale : 'sk'
}
