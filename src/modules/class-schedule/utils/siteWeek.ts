import dayjs from 'dayjs'

/** Day of the week a site's week starts on (dayjs numbering: 0 = Sunday, 1 = Monday). */
export type WeekStartDay = 0 | 1

/**
 * Qatar's working week runs Sunday to Saturday; the UAE sites run Monday to Sunday.
 */
export function getWeekStartDayForSite(siteCode: string | null | undefined): WeekStartDay {
  return siteCode === 'qatar' ? 0 : 1
}

/**
 * The week (start at 00:00, end at 23:59:59.999) that contains the given date, for a week that
 * starts on weekStartDay. Does not depend on the global dayjs locale.
 */
export function getWeekRange(
  date: Date | string | dayjs.Dayjs,
  weekStartDay: WeekStartDay
): [Date, Date] {
  const day = dayjs(date)
  const start = day.subtract((day.day() - weekStartDay + 7) % 7, 'day').startOf('day')
  const end = start.add(6, 'day').endOf('day')

  return [start.toDate(), end.toDate()]
}
