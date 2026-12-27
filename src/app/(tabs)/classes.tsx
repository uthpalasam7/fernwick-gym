import { useState } from 'react'
import { Pressable, ScrollView, Text } from 'react-native'
import { classesLeft, statusOf } from '../../lib/booking.ts'
import { classesOn, nextDays } from '../../lib/classes.ts'
import { dayKey, monthKey, shortDay } from '../../lib/dates.ts'
import { useGym } from '../../lib/store.tsx'
import { useNow } from '../../lib/useNow.ts'
import { ClassRow } from '../../ui/ClassRow.tsx'
import { Page } from '../../ui/parts.tsx'
import { C, F, T } from '../../ui/theme.ts'

export default function Classes() {
  const now = useNow(); const { bookings } = useGym()
  const days = nextDays(now)
  const [picked, setPicked] = useState('')
  const day = days.find(d => dayKey(d) === picked) ?? days[0]
  const left = classesLeft(bookings, monthKey(day))
  return (
    <Page hello={`${left} of 8 classes left this month`} title="Book a class" under={
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -22, marginTop: 18 }} contentContainerStyle={{ gap: 9, paddingHorizontal: 22 }}>{days.map(d => {
        const on = d === day
        return <Pressable key={dayKey(d)} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => setPicked(dayKey(d))} style={{ width: 58, paddingVertical: 10, borderRadius: 18, alignItems: 'center', backgroundColor: on ? C.lime : 'rgba(255,255,255,.1)' }}>
          <Text style={{ fontFamily: F.semi, fontSize: 13, color: on ? C.green : '#c4d6cc' }}>{shortDay(d)}</Text><Text style={{ fontFamily: F.heavy, fontSize: 21, color: on ? C.ink : C.white }}>{d.getDate()}</Text></Pressable>
      })}</ScrollView>}>
      {classesOn(day).map(c => <ClassRow key={c.id} item={c} now={now} status={statusOf(bookings, c.id)} />)}
      <Text style={[T.small, { textAlign: 'center', marginTop: 6 }]}>Cancel free up to 2 hours before.</Text>
    </Page>
  )
}
