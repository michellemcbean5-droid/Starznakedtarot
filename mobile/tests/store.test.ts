import { describe, it, expect, beforeEach } from '@jest/globals';
import { useAppStore } from '../src/store';
import { TAROT_DECK } from '../src/constants/tarotData';

describe('Store - Zustand State Management', () => {
  beforeEach(() => {
    useAppStore.setState({
      user: null,
      readings: [],
      subscriptionTier: 'free',
      subscriptionExpiry: null,
      isPromoActive: false,
      promoExpiry: null,
      appliedPromoCodes: [],
      aiInsights: [],
      horoscopes: {},
      hasCompletedOnboarding: false,
      streakDays: 0,
      lastActiveDate: null,
      referralCount: 0,
    });
  });

  describe('User Management', () => {
    it('sets and updates user', () => {
      const user = {
        id: 'test-id',
        name: 'Test User',
        dailyReminderEnabled: false,
        theme: 'dark' as const,
        language: 'en',
        onboardingComplete: true,
        referralCode: 'STARZ-TEST',
        totalReadings: 0,
        streakDays: 0,
        favoriteCards: [],
      };
      useAppStore.getState().setUser(user);
      expect(useAppStore.getState().user).toEqual(user);
    });

    it('updates user fields', () => {
      useAppStore.getState().setUser({
        id: 'test-id',
        name: 'Test',
        dailyReminderEnabled: false,
        theme: 'dark',
        language: 'en',
        onboardingComplete: true,
        referralCode: 'STARZ-TEST',
        totalReadings: 0,
        streakDays: 0,
        favoriteCards: [],
      });
      useAppStore.getState().updateUser({ name: 'Updated Name' });
      expect(useAppStore.getState().user?.name).toBe('Updated Name');
    });
  });

  describe('Readings', () => {
    it('adds a reading', () => {
      const reading = {
        id: 'reading-1',
        timestamp: Date.now(),
        spreadType: 'single' as const,
        cards: [{
          ...TAROT_DECK[0],
          position: 0,
          isReversed: false,
          positionMeaning: 'The Heart of the Matter',
        }],
        interpretation: 'Test interpretation',
        isFavorite: false,
      };
      useAppStore.getState().addReading(reading);
      expect(useAppStore.getState().readings).toHaveLength(1);
      expect(useAppStore.getState().readings[0].id).toBe('reading-1');
    });

    it('deletes a reading', () => {
      const reading = {
        id: 'reading-1',
        timestamp: Date.now(),
        spreadType: 'single' as const,
        cards: [{ ...TAROT_DECK[0], position: 0, isReversed: false, positionMeaning: 'General' }],
        interpretation: 'Test',
        isFavorite: false,
      };
      useAppStore.getState().addReading(reading);
      useAppStore.getState().deleteReading('reading-1');
      expect(useAppStore.getState().readings).toHaveLength(0);
    });

    it('toggles favorite status', () => {
      const reading = {
        id: 'reading-1',
        timestamp: Date.now(),
        spreadType: 'single' as const,
        cards: [{ ...TAROT_DECK[0], position: 0, isReversed: false, positionMeaning: 'General' }],
        interpretation: 'Test',
        isFavorite: false,
      };
      useAppStore.getState().addReading(reading);
      useAppStore.getState().toggleFavorite('reading-1');
      expect(useAppStore.getState().readings[0].isFavorite).toBe(true);
    });
  });

  describe('Subscription', () => {
    it('sets subscription tier', () => {
      useAppStore.getState().setSubscriptionTier('pro');
      expect(useAppStore.getState().subscriptionTier).toBe('pro');
    });

    it('applies promo code', () => {
      useAppStore.getState().applyPromoCode('TEST-CODE');
      expect(useAppStore.getState().appliedPromoCodes).toContain('TEST-CODE');
    });
  });

  describe('Streak', () => {
    it('initializes streak on first use', () => {
      useAppStore.getState().updateStreak();
      expect(useAppStore.getState().streakDays).toBe(1);
      expect(useAppStore.getState().lastActiveDate).toBe(new Date().toISOString().split('T')[0]);
    });
  });

  describe('Reset', () => {
    it('resets all store data', () => {
      useAppStore.getState().setUser({
        id: 'test',
        name: 'Test',
        dailyReminderEnabled: false,
        theme: 'dark',
        language: 'en',
        onboardingComplete: true,
        referralCode: 'STARZ-TEST',
        totalReadings: 0,
        streakDays: 0,
        favoriteCards: [],
      });
      useAppStore.getState().resetStore();
      expect(useAppStore.getState().user).toBeNull();
      expect(useAppStore.getState().readings).toHaveLength(0);
      expect(useAppStore.getState().subscriptionTier).toBe('free');
    });
  });
});
