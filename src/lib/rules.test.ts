import test from 'node:test'
import assert from 'node:assert/strict'
import { classesOn, findClass } from './classes.ts'
import { book, cancel, classesLeft, upcoming, type Booking } from './booking.ts'
import { doneSets, finish, nextPlan, progress, start, step, volume } from './workouts.ts'
import { sampleHistory } from './sample.ts'

const now = new Date(2027, 0, 4, 6, 15)            // a Monday morning
const [yoga, , hiit, strength, boxing] = classesOn(now)
const must = (r: ReturnType<typeof book>) => { assert.ok(r.ok); return r }

test('booking a class with free places', () => { const r = must(book([], yoga, now)); assert.equal(r.status, 'booked'); assert.equal(classesLeft(r.bookings, '2027-01'), 7) })
test('a full class puts you on the waiting list and does not use a class', () => { const r = must(book([], hiit, now)); assert.equal(r.status, 'waiting'); assert.equal(classesLeft(r.bookings, '2027-01'), 8) })
test('the same class cannot be booked twice', () => { assert.equal(book(must(book([], yoga, now)).bookings, yoga, now).ok, false) })
test('overlapping classes are refused, with the reason', () => { const r = book(must(book([], strength, now)).bookings, boxing, now); assert.equal(r.ok, false); assert.match((r as { reason: string }).reason, /Strength at 6:00 pm/) })
test('a class that has started cannot be booked or cancelled', () => { const later = new Date(2027, 0, 4, 7, 0); assert.equal(book([], yoga, later).ok, false); assert.equal(cancel(must(book([], yoga, now)).bookings, yoga, later).ok, false) })
test('only 8 classes a month, and the next month starts again', () => {
  const eight: Booking[] = Array.from({ length: 8 }, (_, i) => ({ classId: `2027-01-${String(10 + i)}-0000-x`, status: 'booked' }))
  assert.equal(book(eight, yoga, now).ok, false); assert.equal(book(eight, classesOn(new Date(2027, 1, 1))[0], now).ok, true)
})
test('cancelling early gives the class back', () => { const r = cancel(must(book([], strength, now)).bookings, strength, now); assert.ok(r.ok); assert.equal(classesLeft(r.bookings, '2027-01'), 8) })
test('cancelling in the last 2 hours still uses the class', () => { const r = cancel(must(book([], yoga, now)).bookings, yoga, now); assert.ok(r.ok); assert.equal(classesLeft(r.bookings, '2027-01'), 7); assert.equal(upcoming(r.bookings, now).length, 0) })
test('a late cancelled class can be booked again without using two', () => { const c = cancel(must(book([], yoga, now)).bookings, yoga, now); assert.ok(c.ok); assert.equal(classesLeft(must(book(c.bookings, yoga, now)).bookings, '2027-01'), 7) })
test('upcoming is in time order', () => { let b = must(book([], strength, now)).bookings; b = must(book(b, yoga, now)).bookings; assert.deepEqual(upcoming(b, now).map(c => c.name), ['Morning yoga', 'Strength']) })
test('class ids can be looked up, and wrong ids are safe', () => { assert.equal(findClass(yoga.id)?.name, 'Morning yoga'); assert.equal(findClass('nope'), undefined) })
test('a workout starts from last time', () => { const h = sampleHistory(now); assert.equal(nextPlan(h), 'upper'); assert.equal(start(h, now).sets.bench[0].kg, 50) })
test('only ticked sets are saved, and an empty workout is not', () => {
  const s = start([], now); assert.equal(finish(s, now), null)
  s.sets.bench[0].done = true; assert.equal(doneSets(s), 1)
  const w = finish(s, new Date(now.getTime() + 40 * 60_000))!; assert.deepEqual(Object.keys(w.sets), ['bench']); assert.equal(w.minutes, 40); assert.equal(volume(w), 320)
})
test('progress runs oldest to newest', () => { assert.deepEqual(progress(sampleHistory(now), 'bench').map(p => p.kg), [40, 45, 45, 47.5, 50]) })
test('weights stay inside sensible limits', () => { assert.equal(step(0, -2.5, 0, 300), 0); assert.equal(step(40, 2.5, 0, 300), 42.5); assert.equal(step(300, 2.5, 0, 300), 300) })
