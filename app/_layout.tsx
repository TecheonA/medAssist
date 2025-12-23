import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { initDB } from "@/store/database";
import { useAuthStore } from "@/store/useAuthStore";
import * as Notifications from "expo-notifications";
import {CopilotProvider} from "react-native-copilot"

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: false,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  const initAuth = useAuthStore((s) => s.init);
  const [ready, setReady] = useState(false);

  // ✅ Effect 1: App init
  useEffect(() => {
    (async () => {
      console.log("🚀 APP START");

      await initDB();
      await initAuth();

      setReady(true);
    })();
  }, []);

  // ✅ Effect 2: Notifications (ALWAYS RUNS)
  useEffect(() => {
    (async () => {
      const settings = await Notifications.getPermissionsAsync();
      console.log("🔔 Permission status:", settings);

      if (!settings.granted) {
        const result = await Notifications.requestPermissionsAsync();
        console.log("🔔 Permission request result:", result);
      }
    })();
  }, []);

  if (!ready) return null;

  return (
      <CopilotProvider
      overlay="svg"
      animated
      labels={{skip: "Skip",
          next: "Next",
           }}>
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding/index" />

      <Stack.Screen name="(tabs)" />
    </Stack>
      </CopilotProvider>
  );
}
