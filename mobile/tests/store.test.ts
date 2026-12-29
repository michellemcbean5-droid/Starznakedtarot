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
      dailyCardStreak: 0,
      lastDailyCardDate: null,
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

  describe('Daily Card Streak', () => {
    const localDateStr = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    it('starts at 1 on the first daily card draw', () => {
      useAppStore.getState().recordDailyCardDraw();
      expect(useAppStore.getState().dailyCardStreak).toBe(1);
      expect(useAppStore.getState().lastDailyCardDate).toBe(localDateStr(new Date()));
    });

    it('does not double-count a second draw on the same day', () => {
      useAppStore.getState().recordDailyCardDraw();
      useAppStore.getState().recordDailyCardDraw();
      expect(useAppStore.getState().dailyCardStreak).toBe(1);
    });

    it('increments when the previous draw was yesterday', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      useAppStore.setState({
        dailyCardStreak: 4,
        lastDailyCardDate: localDateStr(yesterday),
      });
      useAppStore.getState().recordDailyCardDraw();
      expect(useAppStore.getState().dailyCardStreak).toBe(5);
      expect(useAppStore.getState().lastDailyCardDate).toBe(localDateStr(new Date()));
    });

    it('resets to 1 after a missed day', () => {
      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
      useAppStore.setState({
        dailyCardStreak: 9,
        lastDailyCardDate: localDateStr(threeDaysAgo),
      });
      useAppStore.getState().recordDailyCardDraw();
      expect(useAppStore.getState().dailyCardStreak).toBe(1);
    });
  });

  describe('Reading updates (journal)', () => {
    it('merges updates into a saved reading (e.g. late AI interpretation)', () => {
      const reading = {
        id: 'reading-1',
        timestamp: Date.now(),
        spreadType: 'three-card' as const,
        cards: [{ ...TAROT_DECK[0], position: 0, isReversed: false, positionMeaning: 'Past' }],
        interpretation: 'Local interpretation',
        isFavorite: false,
        source: 'spread' as const,
      };
      useAppStore.getState().addReading(reading);
      useAppStore.getState().updateReading('reading-1', { aiInterpretation: 'AI insight' });
      const saved = useAppStore.getState().readings[0];
      expect(saved.interpretation).toBe('Local interpretation');
      expect(saved.aiInterpretation).toBe('AI insight');
      expect(saved.source).toBe('spread');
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
