import AsyncStorage from '@react-native-async-storage/async-storage'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { book, cancel, type Booking } from './booking.ts'
import type { GymClass } from './classes.ts'
import { sampleHistory } from './sample.ts'
import { finish, start, type PlanId, type Session, type SetRow, type Workout } from './workouts.ts'

type Saved = { bookings: Booking[]; history: Workout[]; session: Session | null }
type Store = Saved & {
  bookClass: (c: GymClass) => ReturnType<typeof book>
  cancelClass: (c: GymClass) => ReturnType<typeof cancel>
  startWorkout: (plan?: PlanId) => void
  changeSet: (exercise: string, index: number, change: Partial<SetRow>) => void
  finishWorkout: () => Workout | null
  dropWorkout: () => void
}
const KEY = 'fernwick-gym-1'
const Ctx = createContext<Store | null>(null)
export const useGym = () => { const v = useContext(Ctx); if (!v) throw new Error('useGym needs GymProvider'); return v }

/** Everything is kept on the phone, so it is still there after closing the app. */
export function GymProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Saved | null>(null)
  useEffect(() => {
    const fresh = (): Saved => ({ bookings: [], history: sampleHistory(new Date()), session: null })
    AsyncStorage.getItem(KEY).then(t => setData(t ? { ...fresh(), ...JSON.parse(t) } : fresh())).catch(() => setData(fresh()))
  }, [])
  useEffect(() => { if (data) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {}) }, [data])

  const value = useMemo<Store | null>(() => data && ({
    ...data,
    bookClass: c => { const r = book(data.bookings, c, new Date()); if (r.ok) setData({ ...data, bookings: r.bookings }); return r },
    cancelClass: c => { const r = cancel(data.bookings, c, new Date()); if (r.ok) setData({ ...data, bookings: r.bookings }); return r },
    startWorkout: plan => setData({ ...data, session: start(data.history, new Date(), plan) }),
    changeSet: (exercise, index, change) => setData(d => d?.session ? { ...d, session: { ...d.session, sets: { ...d.session.sets, [exercise]: d.session.sets[exercise].map((r, i) => i === index ? { ...r, ...change } : r) } } } : d),
    finishWorkout: () => { const w = data.session && finish(data.session, new Date()); if (w) setData({ ...data, session: null, history: [w, ...data.history] }); return w || null },
    dropWorkout: () => setData({ ...data, session: null }),
  }), [data])
  return value && <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
