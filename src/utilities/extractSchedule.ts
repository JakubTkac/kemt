import { parse } from 'node-html-parser'

/**
 * Extracts the schedule table HTML from the full HTML string.
 *
 * @param html - The full HTML response as a string.
 * @returns The outer HTML of the first table with class "Page_2", or an empty string if not found.
 */
const extractSchedule = (html: string): string => {
  const root = parse(html)
  const scheduleTable = root.querySelector('table.Page_2')
  return scheduleTable ? scheduleTable.toString() : ''
}
export default extractSchedule
