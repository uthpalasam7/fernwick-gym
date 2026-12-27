import { Redirect, useRouter } from 'expo-router'
import { useState } from 'react'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useGym } from '../lib/store.tsx'
import { useNow } from '../lib/useNow.ts'
import { allSets, doneSets, PLANS, REST_SECONDS, step, volume, type Workout } from '../lib/workouts.ts'
import { Icon } from '../ui/Icon.tsx'
import { BackBar, Button, Card, Notice } from '../ui/parts.tsx'
import { C, F, T } from '../ui/theme.ts'

const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`

function Stepper({ value, unit, name, onChange, by, max }: { value: number; unit: string; name: string; by: number; max: number; onChange: (v: number) => void }) {
  const b = (dir: 1 | -1) => <Pressable accessibilityRole="button" accessibilityLabel={`${dir > 0 ? 'More' : 'Less'} ${name}`} hitSlop={5} onPress={() => onChange(step(value, by * dir, unit === 'kg' ? 0 : 1, max))} style={({ pressed }) => ({ width: 34, height: 40, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.4 : 1 })}><Icon name={dir > 0 ? 'plus' : 'minus'} size={18} width={2.8} color={C.green} /></Pressable>
  return <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'center' }}>{b(-1)}<View style={{ minWidth: 42, alignItems: 'center' }}><Text style={{ fontFamily: F.heavy, fontSize: 18, color: C.ink, fontVariant: ['tabular-nums'] }}>{value}</Text><Text style={{ fontFamily: F.medium, fontSize: 12, color: C.soft }}>{unit}</Text></View>{b(1)}</View>
}

export default function SessionPage() {
  const router = useRouter(); const inset = useSafeAreaInsets(); const now = useNow(500)
  const { session, changeSet, finishWorkout, dropWorkout } = useGym()
  const [restEnds, setRestEnds] = useState(0)
  const [problem, setProblem] = useState('')
  const [saved, setSaved] = useState<Workout | null>(null)
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/workout'))

  if (saved) return (
    <View style={{ flex: 1, backgroundColor: C.green, padding: 24, paddingTop: inset.top + 24, paddingBottom: inset.bottom + 20 }}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 22 }}>
        <Text style={[T.title, { color: C.lime, fontSize: 44, lineHeight: 48 }]}>Workout saved</Text>
        {[[`${saved.minutes} min`, PLANS[saved.plan].name], [`${Object.values(saved.sets).flat().length} sets`, 'finished'], [`${Math.round(volume(saved)).toLocaleString('en')} kg`, 'lifted in total']].map(([a, b]) => <View key={b}><Text style={[T.title, { color: C.white }]}>{a}</Text><Text style={[T.body, { color: '#b9cfc3' }]}>{b}</Text></View>)}
      </View><Button label="Done" onPress={leave} />
    </View>
  )
  if (!session) return <Redirect href="/workout" />
  const plan = PLANS[session.plan], done = doneSets(session), total = allSets(session)
  const rest = Math.max(0, Math.ceil((restEnds - now.getTime()) / 1000))
  const minutes = Math.max(0, Math.floor((now.getTime() - Date.parse(session.startedAt)) / 60_000))
  const end = () => { const w = finishWorkout(); if (w) setSaved(w); else setProblem('Tick at least one set before you finish.') }
  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <View style={{ backgroundColor: C.green, paddingTop: inset.top + 12, paddingHorizontal: 20, paddingBottom: 18, borderBottomLeftRadius: 28, borderBottomRightRadius: 28, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}><BackBar onPress={leave} /><View style={{ flex: 1 }}><Text accessibilityRole="header" style={[T.title, { color: C.white, fontSize: 26, lineHeight: 31 }]}>{plan.name}</Text><Text style={[T.small, { color: '#b9cfc3' }]}>{minutes} min, {done} of {total} sets</Text></View></View>
        <View style={{ height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,.16)' }}><View style={{ height: 8, borderRadius: 4, backgroundColor: C.lime, width: `${(done / total) * 100}%` }} /></View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 22 }}>
        {plan.exercises.map(e => <View key={e.id} style={{ gap: 8 }}><Text style={T.h2}>{e.name}</Text>{session.sets[e.id].map((r, i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', borderRadius: 18, paddingVertical: 8, paddingLeft: 14, paddingRight: 8, backgroundColor: r.done ? '#e9f8c4' : C.paper }}>
            <Text style={[T.name, { width: 18, color: C.soft }]}>{i + 1}</Text>
            <Stepper name={`weight, ${e.name} set ${i + 1}`} unit="kg" value={r.kg} by={2.5} max={300} onChange={kg => changeSet(e.id, i, { kg })} />
            <Stepper name={`reps, ${e.name} set ${i + 1}`} unit="reps" value={r.reps} by={1} max={50} onChange={reps => changeSet(e.id, i, { reps })} />
            <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: r.done }} accessibilityLabel={`${e.name} set ${i + 1} done`} onPress={() => { changeSet(e.id, i, { done: !r.done }); setProblem(''); setRestEnds(r.done ? 0 : Date.now() + REST_SECONDS * 1000) }} style={{ width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: r.done ? C.green : C.white, borderWidth: r.done ? 0 : 2, borderColor: C.line }}><Icon name="check" size={24} width={3.2} color={r.done ? C.lime : '#a9b8ac'} /></Pressable>
          </View>))}</View>)}
        <Pressable accessibilityRole="button" onPress={() => { dropWorkout(); leave() }} style={{ alignItems: 'center', minHeight: 44, justifyContent: 'center' }}><Text style={{ fontFamily: F.semi, fontSize: 15, color: C.red }}>Throw this workout away</Text></Pressable>
      </ScrollView>
      <View style={{ padding: 20, paddingTop: 12, paddingBottom: inset.bottom + 16, gap: 10, borderTopWidth: 1, borderColor: C.line }}>
        {problem !== '' && <Notice>{problem}</Notice>}
        {rest > 0 && <Card style={{ backgroundColor: C.lime, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 }}><View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10 }}><Text style={T.name}>Rest</Text><Text style={[T.title, { fontVariant: ['tabular-nums'] }]}>{mmss(rest)}</Text></View><Button small kind="green" label="Skip" hint="Skip rest" onPress={() => setRestEnds(0)} /></Card>}
        <Button kind={rest > 0 ? 'plain' : 'lime'} label="Finish workout" onPress={end} />
      </View>
    </View>
  )
}
