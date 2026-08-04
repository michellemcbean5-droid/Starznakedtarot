import { describe, it, expect, beforeEach } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import HomeScreen from '../src/screens/HomeScreen';
import { useAppStore } from '../src/store';

// Mock navigation
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
  }),
}));

// Mock typed navigation hook from @/navigation
jest.mock('../src/navigation', () => ({
  useAppNavigation: () => ({
    navigate: jest.fn(),
  }),
}));

// Mock expo modules
jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return { LinearGradient: View };
});

describe('HomeScreen', () => {
  beforeEach(() => {
    useAppStore.setState({
      user: {
        id: 'test-user',
        name: 'Test User',
        dailyReminderEnabled: false,
        theme: 'dark',
        language: 'en',
        onboardingComplete: true,
        referralCode: 'STARZ-TEST01',
        totalReadings: 5,
        streakDays: 3,
        favoriteCards: [],
      },
      readings: [],
      subscriptionTier: 'free',
      streakDays: 3,
    });
  });

  it('renders welcome message with user name', () => {
    render(<HomeScreen />);
    expect(screen.getByText('Welcome back, Test User')).toBeTruthy();
  });

  it('renders streak badge', () => {
    render(<HomeScreen />);
    expect(screen.getByText('3 day streak')).toBeTruthy();
  });

  it('renders daily card section', () => {
    render(<HomeScreen />);
    expect(screen.getByText(/Card of the Day/)).toBeTruthy();
  });

  it('renders quick action buttons', () => {
    render(<HomeScreen />);
    expect(screen.getByText('New Reading')).toBeTruthy();
    expect(screen.getByText('Daily Card')).toBeTruthy();
    expect(screen.getByText('Horoscope')).toBeTruthy();
    expect(screen.getByText('Dreams')).toBeTruthy();
  });

  it('renders upgrade banner for free users', () => {
    render(<HomeScreen />);
    expect(screen.getByText('Unlock AI Insights')).toBeTruthy();
  });
});
