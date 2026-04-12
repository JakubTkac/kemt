import type { WebsiteSetting } from '@/payload-types'
import { getCachedGlobal } from './getGlobals'

const DEFAULT_DEPARTMENT_NAME = 'KPS'

export async function getWebsiteSettings(locale?: string): Promise<WebsiteSetting> {
  try {
    return (await getCachedGlobal('website-settings', 1, locale as 'sk' | 'en')()) as WebsiteSetting
  } catch {
    return { departmentName: DEFAULT_DEPARTMENT_NAME } as WebsiteSetting
  }
}

export function getDepartmentName(settings?: WebsiteSetting | null): string {
  return settings?.departmentName || DEFAULT_DEPARTMENT_NAME
}
