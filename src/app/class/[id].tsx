import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { cancelIsFree, isFull, statusOf } from '../../lib/booking.ts'
import { findClass } from '../../lib/classes.ts'
import { dayName, shortDate, time } from '../../lib/dates.ts'
import { useGym } from '../../lib/store.tsx'
import { useNow } from '../../lib/useNow.ts'
import { ClassArt, Icon } from '../../ui/Icon.tsx'
import { BackBar, Button, Card, Notice } from '../../ui/parts.tsx'
import { C, F, KIND, T } from '../../ui/theme.ts'

export default function ClassPage() {
  const c = findClass(String(useLocalSearchParams<{ id: string }>().id))
  const router = useRouter(); const now = useNow(); const inset = useSafeAreaInsets()
  const { bookings, bookClass, cancelClass } = useGym()
  const [problem, setProblem] = useState('')
  const [done, setDone] = useState<'booked' | 'waiting' | null>(null)
  const [sure, setSure] = useState(false)
  const back = () => (router.canGoBack() ? router.back() : router.replace('/classes'))
  if (!c) return <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16 }}><Text style={T.title}>We can't find that class</Text><Button label="See classes" onPress={() => router.replace('/classes')} /></View>

  const status = statusOf(bookings, c.id), started = c.start <= now, when = `${dayName(c.start, now)}, ${time(c.start)}`
  const mine = status === 'booked'
  const doBook = () => { const r = bookClass(c); if (!r.ok) return setProblem(r.reason); setProblem(''); setDone(r.status as 'booked' | 'waiting') }
  const doCancel = () => { const r = cancelClass(c); setSure(false); setProblem(r.ok ? '' : r.reason); if (r.ok) back() }

  if (done) return (
    <View style={{ flex: 1, padding: 24, paddingTop: inset.top + 24, paddingBottom: inset.bottom + 20, justifyContent: 'space-between', backgroundColor: C.white }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        <View style={{ width: 132, height: 132, borderRadius: 66, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>{done === 'booked' ? <Icon name="check" size={76} width={2.8} /> : <Icon name="calendar" size={62} />}</View>
        <Text style={[T.title, { fontSize: 34, lineHeight: 40 }]}>{done === 'booked' ? "You're booked" : "You're on the list"}</Text>
        <Text style={[T.body, { textAlign: 'center', color: C.soft }]}>{done === 'booked' ? `${c.name}, ${when.replace(/^To/, 'to')}` : `${c.name} is full. If a place opens, it goes to the next person on the list.`}</Text>
        <Card style={{ alignSelf: 'stretch', marginTop: 22, flexDirection: 'row', alignItems: 'center', gap: 14 }}><ClassArt kind={c.kind} /><View style={{ flex: 1 }}><Text style={T.name}>{c.room}</Text><Text style={T.small}>{c.minutes} min with {c.coach}</Text></View></Card>
      </View>
      <View style={{ gap: 10 }}><Button label="My bookings" onPress={() => { router.dismissAll(); router.navigate('/card') }} /><Button kind="plain" label="Back to classes" onPress={() => { router.dismissAll(); router.navigate('/classes') }} /></View>
    </View>
  )
  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={{ backgroundColor: KIND[c.kind], paddingTop: inset.top + 12, paddingHorizontal: 20, paddingBottom: 26, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
          <BackBar onPress={back} />
          <View style={{ alignItems: 'center', marginVertical: 2 }}><ClassArt kind={c.kind} size={150} /></View>
          <Text accessibilityRole="header" style={[T.title, { fontSize: 36, lineHeight: 42 }]}>{c.name}</Text>
          <Text style={[T.name, { color: C.green, marginTop: 4 }]}>{when}, {shortDate(c.start)}</Text>
        </View>
        <View style={{ padding: 20, gap: 18 }}>
          <Text style={T.body}>{c.about}</Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>{[['Coach', c.coach], ['Room', c.room], ['Length', `${c.minutes} min`]].map(([k, v]) => <Card key={k} style={{ flex: 1, padding: 13 }}><Text style={T.small}>{k}</Text><Text style={[T.name, { fontSize: 15 }]}>{v}</Text></Card>)}</View>
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}><Text style={T.h2}>Places</Text><Text style={[T.small, { fontFamily: F.semi }]}>{isFull(c) ? 'Full' : `${c.places - c.taken - (mine ? 1 : 0)} of ${c.places} free`}</Text></View>
            <View accessible={false} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>{Array.from({ length: c.places }, (_, i) => {
              const you = mine && i === c.taken
              return <View key={i} style={{ width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: i < c.taken ? C.green : you ? C.lime : C.white, borderWidth: i < c.taken ? 0 : 2, borderColor: you ? C.green : C.line }}>{you && <Icon name="check" size={18} width={3.2} color={C.green} />}</View>
            })}</View>
          </View>
        </View>
      </ScrollView>
      <View style={{ padding: 20, paddingTop: 12, paddingBottom: inset.bottom + 16, gap: 10, borderTopWidth: 1, borderColor: C.line }}>
        {problem !== '' && <Notice>{problem}</Notice>}
        {started ? <Button kind="plain" disabled label="This class has started" onPress={() => {}} />
          : !status ? <Button label={isFull(c) ? 'Join the waiting list' : 'Book this class'} onPress={doBook} />
          : !sure ? <Button kind="plain" label={mine ? 'Cancel my place' : 'Leave the waiting list'} onPress={() => (mine ? setSure(true) : doCancel())} />
          : <><Text style={[T.body, { textAlign: 'center' }]}>{cancelIsFree(c, now) ? "You'll get this class back." : 'It starts in less than 2 hours, so it still counts as one of your 8 classes.'}</Text>
              <View style={{ flexDirection: 'row', gap: 10 }}><View style={{ flex: 1 }}><Button kind="plain" label="Keep it" onPress={() => setSure(false)} /></View><View style={{ flex: 1 }}><Button kind="green" label="Yes, cancel" onPress={doCancel} /></View></View></>}
      </View>
    </View>
  )
}
