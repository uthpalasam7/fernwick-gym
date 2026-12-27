export type SetRow = { kg: number; reps: number; done: boolean }
export type Session = { plan: PlanId; startedAt: string; sets: Record<string, SetRow[]> }
export type Workout = { plan: PlanId; date: string; minutes: number; sets: Record<string, { kg: number; reps: number }[]> }
export type PlanId = 'upper' | 'lower'

export const PLANS: Record<PlanId, { name: string; exercises: { id: string; name: string; kg: number; reps: number }[] }> = {
  upper: { name: 'Upper body', exercises: [{ id: 'bench', name: 'Bench press', kg: 40, reps: 8 }, { id: 'row', name: 'Seated row', kg: 45, reps: 10 }, { id: 'press', name: 'Shoulder press', kg: 25, reps: 8 }] },
  lower: { name: 'Lower body', exercises: [{ id: 'squat', name: 'Squat', kg: 60, reps: 8 }, { id: 'deadlift', name: 'Romanian deadlift', kg: 50, reps: 8 }, { id: 'legpress', name: 'Leg press', kg: 90, reps: 10 }] },
}
export const REST_SECONDS = 90
const SETS = 3

export const nextPlan = (history: Workout[]): PlanId => (history[0]?.plan === 'upper' ? 'lower' : 'upper')

/** Start from what you lifted last time, so there is less to type. */
export function start(history: Workout[], now: Date, plan = nextPlan(history)): Session {
  const last = history.find(w => w.plan === plan)
  const sets = Object.fromEntries(PLANS[plan].exercises.map(e => [e.id, Array.from({ length: SETS }, (_, i) => {
    const before = last?.sets[e.id]?.[i] ?? last?.sets[e.id]?.at(-1)
    return { kg: before?.kg ?? e.kg, reps: before?.reps ?? e.reps, done: false }
  })]))
  return { plan, startedAt: now.toISOString(), sets }
}

export const doneSets = (s: Session) => Object.values(s.sets).flat().filter(r => r.done).length
export const allSets = (s: Session) => Object.values(s.sets).flat().length

/** Save only the sets that were ticked. Returns null when nothing was done. */
export function finish(s: Session, now: Date): Workout | null {
  if (doneSets(s) === 0) return null
  const sets = Object.fromEntries(Object.entries(s.sets).map(([id, rows]) => [id, rows.filter(r => r.done).map(({ kg, reps }) => ({ kg, reps }))]).filter(([, rows]) => rows.length))
  return { plan: s.plan, date: now.toISOString(), minutes: Math.max(1, Math.round((now.getTime() - Date.parse(s.startedAt)) / 60_000)), sets }
}

export const volume = (w: Workout) => Object.values(w.sets).flat().reduce((t, r) => t + r.kg * r.reps, 0)

/** Heaviest set of one exercise in each workout, oldest first. */
export const progress = (history: Workout[], exercise: string) =>
  history.filter(w => w.sets[exercise]?.length).map(w => ({ date: new Date(w.date), kg: Math.max(...w.sets[exercise].map(r => r.kg)) })).reverse()

export const step = (v: number, by: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round((v + by) * 10) / 10))
