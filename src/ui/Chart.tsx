import { useState } from 'react'
import { Text, View } from 'react-native'
import Svg, { Circle, Line, Path } from 'react-native-svg'
import { shortDate } from '../lib/dates.ts'
import { C, T } from './theme.ts'

export function Chart({ points }: { points: { date: Date; kg: number }[] }) {
  const [w, setW] = useState(0)
  const h = 150, pad = 14
  const lo = Math.min(...points.map(p => p.kg)), hi = Math.max(...points.map(p => p.kg)), span = hi - lo || 1
  const xy = points.map((p, i) => [pad + (points.length > 1 ? i / (points.length - 1) : 0.5) * (w - pad * 2), h - pad - ((p.kg - lo) / span) * (h - pad * 2)] as const)
  return (
    <View accessible accessibilityLabel={`From ${points[0].kg} to ${points.at(-1)!.kg} kilos`} onLayout={e => setW(e.nativeEvent.layout.width)}>
      {w > 0 && <Svg width={w} height={h}>
        {[0, 0.5, 1].map(t => <Line key={t} x1={0} x2={w} y1={pad + t * (h - pad * 2)} y2={pad + t * (h - pad * 2)} stroke={C.line} strokeWidth={1} />)}
        <Path d={xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')} stroke={C.green} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" fill="none" />
        {xy.map(([x, y], i) => <Circle key={i} cx={x} cy={y} r={i === xy.length - 1 ? 8 : 4.5} fill={i === xy.length - 1 ? C.lime : C.white} stroke={C.green} strokeWidth={3} />)}
      </Svg>}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}><Text style={T.small}>{shortDate(points[0].date)}</Text><Text style={T.small}>{shortDate(points.at(-1)!.date)}</Text></View>
    </View>
  )
}
