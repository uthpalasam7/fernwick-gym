const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const pad = (n: number) => String(n).padStart(2, '0')

/** 2027-01-04, in the phone's own time zone. */
export const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const monthKey = (d: Date) => dayKey(d).slice(0, 7)
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
export const startOfWeek = (d: Date) => addDays(d, -((d.getDay() + 6) % 7))
export const weekday = (d: Date) => DAYS[d.getDay()]
export const shortDay = (d: Date) => DAYS[d.getDay()].slice(0, 3)
export const shortDate = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`
export const time = (d: Date) => `${d.getHours() % 12 || 12}:${pad(d.getMinutes())} ${d.getHours() < 12 ? 'am' : 'pm'}`
export function dayName(d: Date, now: Date) {
  const k = dayKey(d)
  return k === dayKey(now) ? 'Today' : k === dayKey(addDays(now, 1)) ? 'Tomorrow' : weekday(d)
}
