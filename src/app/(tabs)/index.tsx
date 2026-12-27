import { useRouter } from 'expo-router'
import { Pressable, Text, View } from 'react-native'
import { upcoming } from '../../lib/booking.ts'
import { addDays, dayKey, dayName, shortDate, startOfWeek, time } from '../../lib/dates.ts'
import { useGym } from '../../lib/store.tsx'
import { useNow } from '../../lib/useNow.ts'
import { nextPlan, PLANS } from '../../lib/workouts.ts'
import { ClassArt, Icon } from '../../ui/Icon.tsx'
import { Button, Card, Page } from '../../ui/parts.tsx'
import { C, F, KIND, T } from '../../ui/theme.ts'

export default function Home() {
  const router = useRouter(); const now = useNow()
  const { bookings, history, session, startWorkout } = useGym()
  const next = upcoming(bookings, now).filter(c => c.status === 'booked')[0]
  const plan = PLANS[session?.plan ?? nextPlan(history)]
  const monday = startOfWeek(now)
  const trained = new Set(history.map(w => dayKey(new Date(w.date))))
  const month = history.filter(w => new Date(w.date) >= addDays(now, -28))
  return (
    <Page hello="Hello, Sam" title={next && dayKey(next.start) === dayKey(now) ? 'See you today' : 'Ready to train?'}
      right={<Pressable accessibilityRole="button" accessibilityLabel="Show my card" onPress={() => router.push('/card')} style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontFamily: F.heavy, fontSize: 19, color: C.green }}>S</Text></Pressable>}>
      {next
        ? <Pressable accessibilityRole="button" onPress={() => router.push(`/class/${next.id}`)} style={{ backgroundColor: KIND[next.kind], borderRadius: 26, padding: 20, gap: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><View><Text style={[T.small, { color: C.green, fontFamily: F.semi }]}>Your next class</Text><Text style={[T.title, { marginTop: 2 }]}>{next.name}</Text></View><ClassArt kind={next.kind} size={64} /></View>
            <Text style={[T.name, { color: C.green }]}>{dayName(next.start, now)}, {time(next.start)} in {next.room}</Text>
          </Pressable>
        : <View style={{ backgroundColor: C.lime, borderRadius: 26, padding: 20, gap: 14 }}><Text style={T.title}>No classes booked</Text><Text style={T.body}>Pick one for this week. Your plan covers 8 a month.</Text><Button kind="green" label="See classes" onPress={() => router.push('/classes')} /></View>}

      <Card><View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }}><Icon name="barbell" color={C.lime} size={28} width={2.6} /></View>
        <View style={{ flex: 1 }}><Text style={T.name}>{plan.name}</Text><Text style={T.small}>{session ? 'Workout in progress' : `${plan.exercises.length} exercises, about 45 min`}</Text></View>
        <Button small label={session ? 'Continue' : 'Start'} hint={(session ? 'Continue ' : 'Start ') + plan.name} onPress={() => { if (!session) startWorkout(); router.push('/session') }} />
      </View></Card>

      <Text style={[T.h2, { marginTop: 8 }]}>This week</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>{Array.from({ length: 7 }, (_, i) => {
        const d = addDays(monday, i), done = trained.has(dayKey(d)), today = dayKey(d) === dayKey(now)
        return <View key={i} accessibilityLabel={`${shortDate(d)}${done ? ', trained' : ''}`} style={{ alignItems: 'center', gap: 6 }}>
          <Text style={[T.small, today && { color: C.ink, fontFamily: F.bold }]}>{'MTWTFSS'[i]}</Text>
          <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.lime : C.paper, borderWidth: today ? 2 : 0, borderColor: C.green }}>{done ? <Icon name="check" size={20} color={C.green} width={3.2} /> : <Text style={T.small}>{d.getDate()}</Text>}</View></View>
      })}</View>
      <Text style={[T.h2, { marginTop: 8 }]}>Last 4 weeks</Text>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Card style={{ flex: 1 }}><Text style={T.title}>{month.length}</Text><Text style={T.small}>workouts</Text></Card>
        <Card style={{ flex: 1 }}><Text style={T.title}>{Math.round(month.reduce((t, w) => t + w.minutes, 0) / 60)} h</Text><Text style={T.small}>of training</Text></Card>
      </View>
    </Page>
  )
}
