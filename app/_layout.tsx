import { ThemeProvider } from "@/hooks/useTheme";
import { Stack } from "expo-router";
import * as NavigationBar from "expo-navigation-bar";
import { useEffect } from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
});

export default function RootLayout() {
  useEffect(() => {
      NavigationBar.setVisibilityAsync("hidden");
      NavigationBar.setBehaviorAsync("overlay-swipe");
    }, []);

  return <ConvexProvider client={convex}>
  <ThemeProvider>
  <Stack
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="(tabs)" />
  </Stack>;
  </ThemeProvider>
  </ConvexProvider>
}
