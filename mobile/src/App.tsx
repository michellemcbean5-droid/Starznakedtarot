import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Navigation from '@/navigation';
import { useAppStore } from '@/store';

export default function App() {
  // Initialize user if not set
  const user = useAppStore((state) => state.user);
  const setUser = useAppStore((state) => state.setUser);

  React.useEffect(() => {
    if (!user) {
      setUser({
        id: `user-${Date.now()}`,
        name: '',
        dailyReminderEnabled: false,
        theme: 'dark',
        language: 'en',
        onboardingComplete: false,
        referralCode: `STARZ-${Date.now().toString(36).toUpperCase().slice(0, 6)}`,
        totalReadings: 0,
        streakDays: 0,
        favoriteCards: [],
      });
    }
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Navigation />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
