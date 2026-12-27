import { addDays } from './dates.ts'
import { PLANS, type PlanId, type Workout } from './workouts.ts'

/** Made-up workouts, so the demo opens with some history to look at. Newest first. */
export function sampleHistory(now: Date): Workout[] {
  const rows: [daysAgo: number, plan: PlanId, extra: number, minutes: number][] = [[2, 'lower', 15, 52], [4, 'upper', 10, 47], [7, 'lower', 12.5, 50], [9, 'upper', 7.5, 44], [12, 'lower', 10, 49], [14, 'upper', 5, 46], [17, 'lower', 5, 51], [20, 'upper', 5, 43], [24, 'lower', 0, 48], [27, 'upper', 0, 45]]
  return rows.map(([ago, plan, extra, minutes]) => {
    const d = addDays(now, -ago); d.setHours(18, 10)
    return { plan, minutes, date: d.toISOString(), sets: Object.fromEntries(PLANS[plan].exercises.map((e, i) => [e.id, [0, 1, 2].map(() => ({ kg: e.kg + (i === 0 ? extra : Math.floor(extra / 5) * 2.5), reps: e.reps }))])) }
  })
}
