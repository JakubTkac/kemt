import { load } from 'cheerio'
import type { ScheduleItem } from '@/components/EmployeeSchedule' // adjust the path as needed

/**
 * Parses a schedule table HTML string and returns an array of ScheduleItem objects.
 *
 * Assumptions:
 * - The table has the class "Page_2".
 * - The first two rows are headers and are skipped.
 * - The first cell in each data row is the day name.
 * - Other cells correspond to hourly blocks.
 * - If a cell is non-empty, it may have a colspan indicating how many hours it spans.
 * - The cell’s text (split by newlines) is assumed to follow this order:
 *    subject, type, room, teacher, group.
 */
export function parseScheduleTable(html: string): ScheduleItem[] {
  const $ = load(html)
  const scheduleItems: ScheduleItem[] = []

  // Get all rows from the table; skip the first 2 header rows.
  const rows = $('table.Page_2 tr').slice(2)

  // Iterate over each row
  rows.each((rowIndex, row) => {
    const cells = $(row).find('td')
    if (cells.length === 0) return

    // The first cell is the day name.
    const day = $(cells[0]).text().trim()
    // We assume subsequent cells represent hourly slots.
    let hourIndex = 0 // this is a running index for hours
    for (let i = 1; i < cells.length; i++) {
      const cell = cells[i]
      // Read the colspan attribute (if not present, default to 1)
      const colspan = parseInt($(cell).attr('colspan') || '1', 10)
      // Get the cell text
      const cellText = $(cell).text().trim()
      if (cellText) {
        // Split text by newline and filter out empty strings.
        const lines = cellText
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line.length > 0)
        // Assume order: subject, type, room, teacher, group
        const subject = lines[0] || ''
        const type = lines[1] || ''
        const room = lines[2] || ''
        const teacher = lines[3] || ''
        const group = lines[4] || ''
        scheduleItems.push({
          day,
          startHour: hourIndex,
          duration: colspan,
          subject,
          type,
          room,
          teacher,
          group,
        })
      }
      hourIndex += colspan
    }
  })

  return scheduleItems
}
