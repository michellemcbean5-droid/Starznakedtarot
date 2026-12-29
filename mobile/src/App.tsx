import React from 'react';
import { AppState } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Navigation from '@/navigation';
import { useAppStore } from '@/store';

export default function App() {
  // Initialize user if not set
  const user = useAppStore((state) => state.user);
  const setUser = useAppStore((state) => state.setUser);
  const updateStreak = useAppStore((state) => state.updateStreak);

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

  // Advance the daily streak on launch and whenever the app returns to
  // the foreground. updateStreak existed in the store but was never
  // called anywhere, so the streak could never grow.
  React.useEffect(() => {
    updateStreak();
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        updateStreak();
      }
    });
    return () => subscription.remove();
  }, [updateStreak]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Navigation />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
