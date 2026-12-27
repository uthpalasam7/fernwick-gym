import { useRouter } from 'expo-router'
import { Pressable, Text, View } from 'react-native'
import { isFull } from '../lib/booking.ts'
import type { GymClass } from '../lib/classes.ts'
import { time } from '../lib/dates.ts'
import { ClassArt, Icon } from './Icon.tsx'
import { C, F, T } from './theme.ts'

export function ClassRow({ item, status, when, now }: { item: GymClass; status?: 'booked' | 'waiting' | 'late'; when?: string; now: Date }) {
  const router = useRouter()
  const past = item.start <= now
  const left = item.places - item.taken
  const note = status === 'waiting' ? 'On the waiting list' : past ? 'Started' : isFull(item) ? 'Full' : left <= 4 ? `Only ${left} ${left === 1 ? 'place' : 'places'} left` : `${left} places left`
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${item.name}, ${time(item.start)}, ${status === 'booked' ? 'booked' : note}`} onPress={() => router.push(`/class/${item.id}`)}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: status === 'booked' ? '#e9f8c4' : C.paper, borderRadius: 22, padding: 14, opacity: pressed ? 0.7 : past && !status ? 0.5 : 1 })}>
      <ClassArt kind={item.kind} />
      <View style={{ flex: 1 }}>
        <Text style={T.name}>{item.name}</Text>
        <Text style={T.small}>{when ? `${when}, ` : ''}{time(item.start)} with {item.coach}</Text>
        {!when && status !== 'booked' && <Text style={[T.small, { color: left <= 4 && !past ? '#9a4a00' : C.soft, fontFamily: F.semi }]}>{note}</Text>}
        {when && status === 'waiting' && <Text style={[T.small, { color: '#9a4a00', fontFamily: F.semi }]}>{note}</Text>}
      </View>
      {status === 'booked' && !when
        ? <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}><Icon name="check" size={18} color={C.green} width={3.2} /><Text style={{ fontFamily: F.bold, fontSize: 14, color: C.green }}>Booked</Text></View>
        : when || past || status ? <Icon name="next" size={20} color={C.soft} />
        : <View style={{ backgroundColor: isFull(item) ? C.white : C.green, borderRadius: 19, paddingHorizontal: 15, paddingVertical: 9 }}><Text style={{ fontFamily: F.bold, fontSize: 14, color: isFull(item) ? C.ink : C.white }}>{isFull(item) ? 'Join list' : 'Book'}</Text></View>}
    </Pressable>
  )
}
