import { findClass, type GymClass } from './classes.ts'
import { monthKey, time } from './dates.ts'

export const CLASSES_A_MONTH = 8
export const FREE_CANCEL_HOURS = 2

/** `late` means it was cancelled too late, so it still uses one of the month's classes. */
export type Booking = { classId: string; status: 'booked' | 'waiting' | 'late' }
export type Result = { ok: true; bookings: Booking[]; status: Booking['status'] | 'cancelled' } | { ok: false; reason: string }

const no = (reason: string): Result => ({ ok: false, reason })
const end = (c: GymClass) => c.start.getTime() + c.minutes * 60_000
export const statusOf = (bookings: Booking[], id: string) => bookings.find(b => b.classId === id && b.status !== 'late')?.status
export const isFull = (c: GymClass) => c.taken >= c.places

export function classesLeft(bookings: Booking[], month: string) {
  const used = bookings.filter(b => b.status !== 'waiting' && b.classId.startsWith(month)).length
  return Math.max(0, CLASSES_A_MONTH - used)
}

export function book(bookings: Booking[], c: GymClass, now: Date): Result {
  if (statusOf(bookings, c.id)) return no('You already have this class.')
  if (c.start <= now) return no('This class has already started.')
  if (classesLeft(bookings, monthKey(c.start)) === 0) return no(`You've used all ${CLASSES_A_MONTH} classes for this month.`)
  const clash = bookings.filter(b => b.status === 'booked').map(b => findClass(b.classId)).find(o => o && o.start.getTime() < end(c) && c.start.getTime() < end(o))
  if (clash) return no(`This overlaps with ${clash.name} at ${time(clash.start)}.`)
  const status = isFull(c) ? 'waiting' : 'booked'
  return { ok: true, status, bookings: [...bookings.filter(b => b.classId !== c.id), { classId: c.id, status }] }
}

export const cancelIsFree = (c: GymClass, now: Date) => c.start.getTime() - now.getTime() >= FREE_CANCEL_HOURS * 3_600_000

export function cancel(bookings: Booking[], c: GymClass, now: Date): Result {
  const status = statusOf(bookings, c.id)
  if (!status) return no("You don't have this class.")
  if (c.start <= now) return no('This class has already started.')
  const rest = bookings.filter(b => b.classId !== c.id)
  if (status === 'waiting' || cancelIsFree(c, now)) return { ok: true, status: 'cancelled', bookings: rest }
  return { ok: true, status: 'late', bookings: [...rest, { classId: c.id, status: 'late' }] }
}

export function upcoming(bookings: Booking[], now: Date) {
  return bookings.filter(b => b.status !== 'late').flatMap(b => { const c = findClass(b.classId); return c && end(c) > now.getTime() ? [{ ...c, status: b.status }] : [] })
    .sort((a, b) => a.start.getTime() - b.start.getTime())
}
