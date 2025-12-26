import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';
import useTheme  from "../../hooks/useTheme";

export default function RootLayout() {
  const {colors} = useTheme()
  return <Tabs screenOptions={{
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        height: 90,
        paddingTop: 15,
        paddingBottom: 10,
      },
      tabBarLabelStyle: {
        fontSize: 16,
        fontWeight: 600,
      },
      headerShown: false,
    }}
    >
    <Tabs.Screen name="index" options={{
      title: "ToDos",
      tabBarIcon: ({color, size}) => {
        return <Ionicons name="flash-outline" size={size} color={color} />
      },
    }}/>
    <Tabs.Screen name="settings" options={{
      title: "Settings",
      tabBarIcon: ({color, size}) => {
        return <Feather name="settings" size={size} color={color} />
      },
    }}/>
  </Tabs>;
}
