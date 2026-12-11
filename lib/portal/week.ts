/** Brisbane has no daylight saving. The weekly cycle follows that calendar. */
export const PORTAL_TIME_ZONE = 'Australia/Brisbane'

const WEEKDAY_INDEX: Record<string, number> = {
  Mon: 0,
  Tue: 1,
  Wed: 2,
  Thu: 3,
  Fri: 4,
  Sat: 5,
  Sun: 6,
}

export function zonedCivilDate(now: Date, timeZone = PORTAL_TIME_ZONE): { iso: string; weekday: string } {
  const parts = new Intl.DateTimeFormat('en-AU', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
  }).formatToParts(now)
  const bag = Object.fromEntries(parts.map(part => [part.type, part.value]))
  return {
    iso: `${bag.year}-${bag.month}-${bag.day}`,
    weekday: bag.weekday,
  }
}

/** Monday of the civil week, as YYYY-MM-DD. */
export function weekStartISO(now = new Date(), timeZone = PORTAL_TIME_ZONE): string {
  const { iso, weekday } = zonedCivilDate(now, timeZone)
  const index = WEEKDAY_INDEX[weekday]
  if (index === undefined) {
    throw new Error(`Unrecognised weekday: ${weekday}`)
  }
  const utc = new Date(`${iso}T00:00:00Z`)
  utc.setUTCDate(utc.getUTCDate() - index)
  return utc.toISOString().slice(0, 10)
}

export function formatWeekLabel(weekStartIso: string): string {
  const [year, month, day] = weekStartIso.split('-').map(Number)
  const label = new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
  return `Week of ${label}`
}

export function formatMonthLabel(now = new Date(), timeZone = PORTAL_TIME_ZONE): string {
  return new Intl.DateTimeFormat('en-AU', {
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(now)
}
