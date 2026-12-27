import { Tabs } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { C, F } from '../../ui/theme.ts'
import { Icon } from '../../ui/Icon.tsx'

const TABS = [['index', 'Home', 'home'], ['classes', 'Classes', 'calendar'], ['workout', 'Workout', 'barbell'], ['card', 'My card', 'card']] as const
export default function TabLayout() {
  const bottom = useSafeAreaInsets().bottom
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: C.green, tabBarInactiveTintColor: '#74867d', tabBarLabelStyle: { fontFamily: F.semi, fontSize: 12, lineHeight: 16 }, tabBarStyle: { borderTopColor: C.line, backgroundColor: C.white, height: 72 + bottom, paddingTop: 5, paddingBottom: bottom + 5 } }}>
      {TABS.map(([name, title, icon]) => <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color, focused }) => <Icon name={icon} color={String(color)} width={focused ? 2.8 : 2.1} /> }} />)}
    </Tabs>
  )
}
