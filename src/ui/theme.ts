import { StyleSheet } from 'react-native'
import type { Kind } from '../lib/classes.ts'

export const C = { green: '#0f3d2e', deep: '#0a2a20', lime: '#c6f24e', ink: '#0d1f18', soft: '#5b6d64', line: '#dfe8d9', paper: '#f2f7ec', white: '#ffffff', red: '#b3261e', redBg: '#fdeae7' }
export const KIND: Record<Kind, string> = { yoga: '#ffd9a8', spin: '#bfe3ff', strength: '#e5d4ff', boxing: '#ffc9c4', pilates: '#bff0da', hiit: '#ffe873' }
export const F = { regular: 'Inter_400Regular', medium: 'Inter_500Medium', semi: 'Inter_600SemiBold', bold: 'Inter_700Bold', heavy: 'Inter_800ExtraBold' }

export const T = StyleSheet.create({
  title: { fontFamily: F.heavy, fontSize: 30, lineHeight: 35, letterSpacing: -0.9, color: C.ink },
  h2: { fontFamily: F.bold, fontSize: 20, lineHeight: 26, letterSpacing: -0.4, color: C.ink },
  name: { fontFamily: F.bold, fontSize: 17, lineHeight: 22, letterSpacing: -0.2, color: C.ink },
  body: { fontFamily: F.regular, fontSize: 16, lineHeight: 23, color: C.ink },
  small: { fontFamily: F.medium, fontSize: 14, lineHeight: 19, color: C.soft },
})
