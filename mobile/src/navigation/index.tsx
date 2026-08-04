import React from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '@/constants/theme';
import type { SpreadType } from '@/types';

// Screens
import HomeScreen from '@/screens/HomeScreen';
import DailyCardScreen from '@/screens/DailyCardScreen';
import NewReadingScreen from '@/screens/NewReadingScreen';
import ReadingResultScreen from '@/screens/ReadingResultScreen';
import JournalScreen from '@/screens/JournalScreen';
import HoroscopeScreen from '@/screens/HoroscopeScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import SettingsScreen from '@/screens/SettingsScreen';
import SubscriptionScreen from '@/screens/SubscriptionScreen';
import OnboardingScreen from '@/screens/OnboardingScreen';
import DreamInterpretationScreen from '@/screens/DreamInterpretationScreen';
import CompatibilityScreen from '@/screens/CompatibilityScreen';
import CardDetailScreen from '@/screens/CardDetailScreen';
import SpreadSelectionScreen from '@/screens/SpreadSelectionScreen';

import { useAppStore } from '@/store';

export type RootStackParamList = {
  MainTabs: undefined;
  Onboarding: undefined;
  ReadingResult: { readingId: string };
  CardDetail: { cardId: number };
  Subscription: { fromScreen?: string } | undefined;
  DreamInterpretation: undefined;
  Compatibility: undefined;
  SpreadSelection: undefined;
  Settings: undefined;
  DailyCard: undefined;
  NewReading: { spreadType?: SpreadType; question?: string; mood?: string };
  // Tab routes accessible from stack (e.g. quick nav from HomeScreen)
  HoroscopeTab: undefined;
  JournalTab: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  JournalTab: undefined;
  HoroscopeTab: undefined;
  ProfileTab: undefined;
};

/** Typed navigation hook for all screens */
export type AppNavigationProp = NativeStackNavigationProp<RootStackParamList>;
export function useAppNavigation() {
  return useNavigation<AppNavigationProp>();
}

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.background,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          paddingBottom: Spacing.sm,
          paddingTop: Spacing.sm,
          height: 64,
        },
        tabBarActiveTintColor: Colors.primaryLight,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="JournalTab"
        component={JournalScreen}
        options={{
          tabBarLabel: 'Journal',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="HoroscopeTab"
        component={HoroscopeScreen}
        options={{
          tabBarLabel: 'Stars',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="planet" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  const hasCompletedOnboarding = useAppStore((state) => state.hasCompletedOnboarding);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.textPrimary,
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        {!hasCompletedOnboarding && (
          <Stack.Screen
            name="Onboarding"
            component={OnboardingScreen}
            options={{ headerShown: false }}
          />
        )}
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ReadingResult"
          component={ReadingResultScreen}
          options={{ title: 'Your Reading' }}
        />
        <Stack.Screen
          name="CardDetail"
          component={CardDetailScreen}
          options={{ title: 'Card Meaning' }}
        />
        <Stack.Screen
          name="Subscription"
          component={SubscriptionScreen}
          options={{ title: 'Upgrade', presentation: 'modal' }}
        />
        <Stack.Screen
          name="DreamInterpretation"
          component={DreamInterpretationScreen}
          options={{ title: 'Dream Interpreter' }}
        />
        <Stack.Screen
          name="Compatibility"
          component={CompatibilityScreen}
          options={{ title: 'Compatibility' }}
        />
        <Stack.Screen
          name="SpreadSelection"
          component={SpreadSelectionScreen}
          options={{ title: 'Choose Spread' }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
