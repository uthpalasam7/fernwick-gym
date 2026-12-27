import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { dayName, shortDate } from '../../lib/dates.ts'
import { useGym } from '../../lib/store.tsx'
import { useNow } from '../../lib/useNow.ts'
import { nextPlan, PLANS, progress, volume, type PlanId } from '../../lib/workouts.ts'
import { Chart } from '../../ui/Chart.tsx'
import { Button, Card, Page } from '../../ui/parts.tsx'
import { C, F, T } from '../../ui/theme.ts'

export default function WorkoutTab() {
  const router = useRouter(); const now = useNow()
  const { history, session, startWorkout } = useGym()
  const next = session?.plan ?? nextPlan(history), other: PlanId = next === 'upper' ? 'lower' : 'upper'
  const all = [...PLANS.upper.exercises, ...PLANS.lower.exercises]
  const [picked, setPicked] = useState('bench')
  const line = progress(history, picked)
  const up = line.length > 1 ? line.at(-1)!.kg - line[0].kg : 0
  const go = (p: PlanId) => { if (!session) startWorkout(p); router.push('/session') }
  return (
    <Page hello={session ? 'In progress' : 'Next workout'} title={PLANS[next].name}>
      <Card style={{ gap: 14 }}>
        {PLANS[next].exercises.map(e => <View key={e.id} style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={T.name}>{e.name}</Text><Text style={T.small}>3 sets</Text></View>)}
        <Button label={session ? 'Continue workout' : 'Start workout'} onPress={() => go(next)} />
        {!session && <Pressable accessibilityRole="button" onPress={() => go(other)} style={{ alignItems: 'center', minHeight: 36, justifyContent: 'center' }}><Text style={{ fontFamily: F.semi, fontSize: 15, color: C.green, textDecorationLine: 'underline' }}>Do {PLANS[other].name.toLowerCase()} instead</Text></Pressable>}
      </Card>
      <Text style={[T.h2, { marginTop: 8 }]}>Your progress</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}>{all.map(e => <Pressable key={e.id} accessibilityRole="button" accessibilityState={{ selected: e.id === picked }} onPress={() => setPicked(e.id)} style={{ paddingHorizontal: 15, minHeight: 40, justifyContent: 'center', borderRadius: 20, backgroundColor: e.id === picked ? C.green : C.paper }}><Text style={{ fontFamily: F.semi, fontSize: 14, color: e.id === picked ? C.white : C.ink }}>{e.name}</Text></Pressable>)}</ScrollView>
      {line.length > 0 && <Card style={{ gap: 10 }}><View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}><Text style={T.title}>{line.at(-1)!.kg} kg</Text>{up !== 0 && <Text style={T.small}>{up > 0 ? 'up' : 'down'} {Math.abs(up)} kg since {shortDate(line[0].date)}</Text>}</View><Chart points={line} /></Card>}
      <Text style={[T.h2, { marginTop: 8 }]}>Past workouts</Text>
      {history.slice(0, 5).map(w => { const d = new Date(w.date); return <Card key={w.date} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><View><Text style={T.name}>{PLANS[w.plan].name}</Text><Text style={T.small}>{dayName(d, now)}, {shortDate(d)}</Text></View><View style={{ alignItems: 'flex-end' }}><Text style={T.name}>{w.minutes} min</Text><Text style={T.small}>{Math.round(volume(w)).toLocaleString('en')} kg lifted</Text></View></Card> })}
    </Page>
  )
}
