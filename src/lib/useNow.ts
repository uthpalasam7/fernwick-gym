import { useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'

/** The time, refreshed whenever the screen opens and then every 30 seconds. */
export function useNow(every = 30_000) {
  const [now, setNow] = useState(() => new Date())
  useFocusEffect(useCallback(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), every); return () => clearInterval(t) }, [every]))
  return now
}
