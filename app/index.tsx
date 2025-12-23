import { initDB } from "@/store/database";
import { useOnboardingStore } from "@/store/onboardingStore";
import { useAuthStore } from "@/store/useAuthStore";
import { Redirect } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

export default function Index() {
  const { loading: authLoading, init, user } = useAuthStore();
  const { hasSeenOnboarding, loadOnboarding } = useOnboardingStore();

  const [ready, setReady] = useState(false);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        initDB();
        await init();
        await loadOnboarding();
      } finally {
        await SplashScreen.hideAsync(); // hide FIRST
        setReady(true);
      }
    };

    bootstrap();
  }, []);

  if (authLoading || !ready) return null;

  // 1️⃣ Onboarding always comes first
  if (!hasSeenOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  // 2️⃣ Then authentication
  if (!user) {
    return <Redirect href="/(auth)/signup" />;
  }

  // 3️⃣ Finally app
  return <Redirect href="/(tabs)/dashboard" />;
}
