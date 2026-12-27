import type { ReactNode } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { C, F, T } from './theme.ts'
import { Icon } from './Icon.tsx'

export function Button({ label, onPress, kind = 'lime', small, disabled, hint }: { label: string; onPress: () => void; kind?: 'lime' | 'green' | 'plain'; small?: boolean; disabled?: boolean; hint?: string }) {
  const bg = { lime: C.lime, green: C.green, plain: C.paper }[kind]
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={hint ?? label} disabled={disabled} onPress={onPress} hitSlop={small ? 6 : 0}
      style={({ pressed }) => [s.button, small && s.small, { backgroundColor: bg, opacity: disabled ? 0.45 : pressed ? 0.75 : 1 }]}>
      <Text style={{ fontFamily: F.bold, fontSize: small ? 14 : 17, color: kind === 'green' ? C.white : C.ink }}>{label}</Text>
    </Pressable>
  )
}

/** Green top with rounded corners, then the page. */
export function Page({ hello, title, right, under, children, footer }: { hello?: string; title: string; right?: ReactNode; under?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  const top = useSafeAreaInsets().top
  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <View style={[s.top, { paddingTop: top + 14 }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1 }}>
            {hello && <Text style={[T.small, { color: '#b9cfc3', fontSize: 15 }]}>{hello}</Text>}
            <Text accessibilityRole="header" style={[T.title, { color: C.white }]}>{title}</Text>
          </View>{right}
        </View>{under}
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 36, gap: 14 }}>{children}</ScrollView>{footer}
    </View>
  )
}

export function BackBar({ onPress, close, color = C.ink }: { onPress: () => void; close?: boolean; color?: string }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={close ? 'Close' : 'Back'} onPress={onPress} style={s.back}><Icon name={close ? 'close' : 'back'} color={color} /></Pressable>
}
export const Card = ({ children, style }: { children: ReactNode; style?: ViewStyle }) => <View style={[s.card, style]}>{children}</View>
export const Notice = ({ children }: { children: string }) => <View accessibilityRole="alert" style={s.notice}><Text style={{ fontFamily: F.semi, fontSize: 15, lineHeight: 21, color: C.red }}>{children}</Text></View>

const s = StyleSheet.create({
  button: { minHeight: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  small: { minHeight: 38, borderRadius: 19, paddingHorizontal: 16 },
  top: { backgroundColor: C.green, paddingHorizontal: 22, paddingBottom: 20, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  back: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,.65)' },
  card: { backgroundColor: C.paper, borderRadius: 22, padding: 16 },
  notice: { backgroundColor: C.redBg, borderRadius: 16, padding: 14 },
})
