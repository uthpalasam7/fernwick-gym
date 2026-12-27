import Svg, { Circle, Path, Rect } from 'react-native-svg'
import { View } from 'react-native'
import type { Kind } from '../lib/classes.ts'
import { C, KIND } from './theme.ts'

const LINES = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', calendar: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 3v4M16 3v4',
  barbell: 'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12', card: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4',
  back: 'M15 5l-7 7 7 7', close: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5', plus: 'M12 6v12M6 12h12', minus: 'M6 12h12', next: 'M9 5l7 7-7 7',
}
export function Icon({ name, size = 24, color = C.ink, width = 2.2 }: { name: keyof typeof LINES; size?: number; color?: string; width?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"><Path d={LINES[name]} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" /></Svg>
}

const g = C.green
const ART: Record<Kind, React.ReactNode> = {
  yoga: <><Path d="M10 38a14 14 0 0 1 28 0z" fill={g} /><Path d="M24 18v-7M12.5 23l-5-5M35.5 23l5-5" stroke={g} strokeWidth="4" strokeLinecap="round" /></>,
  spin: <><Circle cx="24" cy="24" r="13.5" stroke={g} strokeWidth="4.5" fill="none" /><Path d="M24 24V11M24 24l11 6.5M24 24l-11 6.5" stroke={g} strokeWidth="3" /><Circle cx="24" cy="24" r="4" fill={g} /></>,
  strength: <><Path d="M10 24h28" stroke={g} strokeWidth="4" strokeLinecap="round" /><Rect x="11" y="13" width="6.5" height="22" rx="3" fill={g} /><Rect x="30.5" y="13" width="6.5" height="22" rx="3" fill={g} /></>,
  boxing: <><Path d="M13 20c0-6 5-9 11-9s12 3 12 10c0 5-3 6-4 9H17c-1-3-4-5-4-10z" fill={g} /><Rect x="16.5" y="32.5" width="16" height="6" rx="2.5" fill={g} /><Path d="M13.5 19c5-1 8 0 9 4" stroke={KIND.boxing} strokeWidth="2.5" strokeLinecap="round" fill="none" /></>,
  pilates: <><Path d="M9 32c6 0 7-15 15-15s9 15 15 15" stroke={g} strokeWidth="5" strokeLinecap="round" fill="none" /><Circle cx="24" cy="32" r="4.5" fill={g} /></>,
  hiit: <Path d="M27 8L12 27h10l-2 13 16-20H25z" fill={g} stroke={g} strokeWidth="2" strokeLinejoin="round" />,
}
export function ClassArt({ kind, size = 52 }: { kind: Kind; size?: number }) {
  return <View style={{ width: size, height: size, borderRadius: size * 0.3, backgroundColor: KIND[kind], alignItems: 'center', justifyContent: 'center' }}><Svg width={size * 0.86} height={size * 0.86} viewBox="0 0 48 48">{ART[kind]}</Svg></View>
}
