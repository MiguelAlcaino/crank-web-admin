import { describe, expect, it } from 'vitest'
import dayjs from 'dayjs'
import { getWeekRange, getWeekStartDayForSite } from '@/modules/class-schedule/utils/siteWeek'

const fmt = (range: [Date, Date]) => range.map((d) => dayjs(d).format('YYYY-MM-DD ddd HH:mm'))

describe('getWeekStartDayForSite', () => {
  it('starts the week on Sunday for qatar', () => {
    expect(getWeekStartDayForSite('qatar')).toBe(0)
  })

  it.each(['dubai', 'abu_dhabi', 'town_square', null, undefined])(
    'starts the week on Monday for %s',
    (site) => {
      expect(getWeekStartDayForSite(site)).toBe(1)
    }
  )
})

describe('getWeekRange', () => {
  // 2026-12-02 is a Wednesday.
  it('returns Monday to Sunday for a Monday start', () => {
    expect(fmt(getWeekRange('2026-12-02T10:00:00', 1))).toEqual([
      '2026-11-30 Mon 00:00',
      '2026-12-06 Sun 23:59'
    ])
  })

  it('returns Sunday to Saturday for a Sunday start', () => {
    expect(fmt(getWeekRange('2026-12-02T10:00:00', 0))).toEqual([
      '2026-11-29 Sun 00:00',
      '2026-12-05 Sat 23:59'
    ])
  })

  it('keeps a Sunday in its own week for a Sunday start', () => {
    expect(fmt(getWeekRange('2026-12-06T08:00:00', 0))).toEqual([
      '2026-12-06 Sun 00:00',
      '2026-12-12 Sat 23:59'
    ])
  })

  it('puts a Sunday at the end of the week for a Monday start', () => {
    expect(fmt(getWeekRange('2026-12-06T08:00:00', 1))).toEqual([
      '2026-11-30 Mon 00:00',
      '2026-12-06 Sun 23:59'
    ])
  })

  it('puts a Saturday at the end of the week for a Sunday start', () => {
    expect(fmt(getWeekRange('2026-12-05T23:00:00', 0))).toEqual([
      '2026-11-29 Sun 00:00',
      '2026-12-05 Sat 23:59'
    ])
  })
})
