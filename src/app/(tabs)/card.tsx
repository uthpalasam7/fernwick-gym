import qrcode from 'qrcode-generator'
import { useMemo } from 'react'
import { Text, View } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { CLASSES_A_MONTH, classesLeft, upcoming } from '../../lib/booking.ts'
import { dayName, monthKey, shortDate } from '../../lib/dates.ts'
import { useGym } from '../../lib/store.tsx'
import { useNow } from '../../lib/useNow.ts'
import { ClassRow } from '../../ui/ClassRow.tsx'
import { Card, Page } from '../../ui/parts.tsx'
import { C, F, T } from '../../ui/theme.ts'

const MEMBER = 'FERNWICK-DEMO-00482'

function Qr({ text, size }: { text: string; size: number }) {
  const { d, n } = useMemo(() => {
    const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let d = ''
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`
    return { d, n }
  }, [text])
  return <Svg width={size} height={size} viewBox={`-2 -2 ${n + 4} ${n + 4}`} accessibilityLabel="Check-in code"><Path d={d} fill={C.ink} /></Svg>
}

export default function MyCard() {
  const now = useNow(); const { bookings } = useGym()
  const left = classesLeft(bookings, monthKey(now)), list = upcoming(bookings, now)
  const renews = new Date(now.getFullYear(), now.getMonth() + 1, 1)
  return (
    <Page title="My card">
      <View style={{ backgroundColor: C.lime, borderRadius: 30, padding: 22, alignItems: 'center', gap: 16 }}>
        <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><View><Text style={T.h2}>Sam Rivers</Text><Text style={[T.small, { color: C.green }]}>Fernwick Gym, member 00482</Text></View><View style={{ backgroundColor: C.green, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 }}><Text style={{ fontFamily: F.bold, fontSize: 13, color: C.lime }}>Active</Text></View></View>
        <View style={{ backgroundColor: C.white, borderRadius: 24, padding: 10 }}><Qr text={MEMBER} size={196} /></View>
        <Text style={[T.small, { color: C.green, fontFamily: F.semi }]}>Show this code at the door</Text>
      </View>
      <Card style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}><Text style={T.name}>{left} of {CLASSES_A_MONTH} classes left</Text><Text style={T.small}>Renews {shortDate(renews)}</Text></View>
        <View style={{ flexDirection: 'row', gap: 5 }}>{Array.from({ length: CLASSES_A_MONTH }, (_, i) => <View key={i} style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: i < left ? C.green : C.line }} />)}</View>
      </Card>
      <Text style={[T.h2, { marginTop: 8 }]}>My bookings</Text>
      {list.length === 0 ? <Text style={[T.body, { color: C.soft }]}>Nothing booked yet. Classes you book will show here.</Text> : list.map(c => <ClassRow key={c.id} item={c} status={c.status} when={dayName(c.start, now)} now={now} />)}
      <Text style={[T.small, { textAlign: 'center', marginTop: 10 }]}>Demo project. Fernwick Gym is made up.</Text>
    </Page>
  )
}
