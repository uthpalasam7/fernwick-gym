import { addDays, dayKey } from './dates.ts'

export type Kind = 'yoga' | 'spin' | 'strength' | 'boxing' | 'pilates' | 'hiit'
export type GymClass = { id: string; kind: Kind; name: string; coach: string; room: string; about: string; start: Date; minutes: number; places: number; taken: number }

type Row = [hour: number, minute: number, kind: Kind, name: string, coach: string, minutes: number, taken: number]
const ABOUT: Record<Kind, string> = {
  yoga: 'Slow stretches and steady breathing. Good for beginners. Mats are in the room.',
  spin: 'Hills and sprints on the bike, with loud music. Bring water and a towel.',
  strength: 'Barbell basics in small groups. The coach checks your form on every lift.',
  boxing: 'Pads, footwork and bag rounds. Gloves are at the front desk.',
  pilates: 'Small, careful movements for your core and back.',
  hiit: 'Short, hard rounds with short rests. Every move has an easier option.',
}
const ROOM: Record<Kind, [string, number]> = { yoga: ['Studio 1', 16], spin: ['Bike room', 20], strength: ['Weights floor', 12], boxing: ['Studio 2', 14], pilates: ['Studio 1', 16], hiit: ['Studio 2', 14] }
const WEEK: Record<number, Row[]> = {
  1: [[7, 0, 'yoga', 'Morning yoga', 'Priya', 45, 9], [9, 0, 'spin', 'Spin class', 'Marco', 45, 14], [12, 30, 'hiit', 'Lunch HIIT', 'Dana', 30, 14], [18, 0, 'strength', 'Strength', 'Owen', 60, 8], [18, 30, 'boxing', 'Boxing', 'Lena', 60, 6]],
  2: [[7, 0, 'spin', 'Early spin', 'Marco', 45, 11], [12, 30, 'pilates', 'Pilates', 'Priya', 45, 7], [18, 0, 'hiit', 'HIIT', 'Dana', 45, 10], [19, 15, 'yoga', 'Evening yoga', 'Priya', 60, 16]],
  3: [[7, 0, 'strength', 'Early strength', 'Owen', 60, 5], [9, 0, 'yoga', 'Morning yoga', 'Priya', 45, 6], [17, 30, 'boxing', 'Boxing', 'Lena', 60, 13], [18, 45, 'spin', 'Spin class', 'Marco', 45, 12]],
  4: [[7, 0, 'yoga', 'Morning yoga', 'Priya', 45, 8], [12, 30, 'hiit', 'Lunch HIIT', 'Dana', 30, 9], [18, 0, 'strength', 'Strength', 'Owen', 60, 12], [19, 15, 'pilates', 'Pilates', 'Priya', 45, 5]],
  5: [[7, 0, 'spin', 'Early spin', 'Marco', 45, 15], [12, 30, 'pilates', 'Pilates', 'Priya', 45, 4], [17, 30, 'hiit', 'Friday HIIT', 'Dana', 45, 11]],
  6: [[9, 0, 'yoga', 'Weekend yoga', 'Priya', 60, 13], [10, 30, 'boxing', 'Boxing', 'Lena', 60, 9], [12, 0, 'strength', 'Strength', 'Owen', 60, 7]],
  0: [[10, 0, 'yoga', 'Slow Sunday yoga', 'Priya', 75, 10], [11, 30, 'spin', 'Spin class', 'Marco', 45, 8]],
}

/** Made-up timetable. A real app would load this from the gym's own system. */
export function classesOn(date: Date): GymClass[] {
  return WEEK[date.getDay()].map(([h, m, kind, name, coach, minutes, taken]) => ({
    id: `${dayKey(date)}-${String(h).padStart(2, '0')}${String(m).padStart(2, '0')}-${kind}`, kind, name, coach, room: ROOM[kind][0], about: ABOUT[kind],
    start: new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m), minutes, places: ROOM[kind][1], taken,
  }))
}
export function findClass(id: string): GymClass | undefined {
  const [y, m, d] = id.split('-').map(Number)
  return y && m && d ? classesOn(new Date(y, m - 1, d)).find(c => c.id === id) : undefined
}
export const nextDays = (now: Date, n = 7) => Array.from({ length: n }, (_, i) => addDays(now, i))
