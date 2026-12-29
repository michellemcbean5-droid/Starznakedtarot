import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  UserProfile,
  TarotReading,
  SubscriptionTier,
  AppState,
  AIInsight,
  DailyHoroscope,
} from '@/types';

interface AppStore {
  // User
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  updateUser: (updates: Partial<UserProfile>) => void;

  // Readings
  readings: TarotReading[];
  addReading: (reading: TarotReading) => void;
  deleteReading: (id: string) => void;
  toggleFavorite: (id: string) => void;
  updateReadingNotes: (id: string, notes: string) => void;
  updateReading: (id: string, updates: Partial<TarotReading>) => void;

  // Subscription
  subscriptionTier: SubscriptionTier;
  setSubscriptionTier: (tier: SubscriptionTier) => void;
  subscriptionExpiry: number | null;
  setSubscriptionExpiry: (expiry: number | null) => void;
  isPromoActive: boolean;
  promoExpiry: number | null;
  setPromo: (active: boolean, expiry: number | null) => void;

  // Promo codes
  appliedPromoCodes: string[];
  applyPromoCode: (code: string) => void;

  // AI Insights
  aiInsights: AIInsight[];
  addAIInsight: (insight: AIInsight) => void;
  clearAIInsights: () => void;

  // Horoscopes
  horoscopes: Record<string, DailyHoroscope>;
  setHoroscope: (sign: string, horoscope: DailyHoroscope) => void;

  // App State
  appState: AppState;
  setAppState: (updates: Partial<AppState>) => void;

  // Onboarding
  hasCompletedOnboarding: boolean;
  setOnboardingComplete: (complete: boolean) => void;

  // Streak
  streakDays: number;
  lastActiveDate: string | null;
  updateStreak: () => void;

  // Daily Card Streak
  dailyCardStreak: number;
  lastDailyCardDate: string | null;
  recordDailyCardDraw: () => void;

  // Referrals
  referralCount: number;
  incrementReferralCount: () => void;

  // Actions
  resetStore: () => void;
}

const defaultAppState: AppState = {
  isLoading: false,
  isOffline: false,
  notificationsEnabled: false,
  hasSeenOnboarding: false,
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // User
      user: null,
      setUser: (user) => set({ user }),
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),

      // Readings
      readings: [],
      addReading: (reading) =>
        set((state) => {
          // Guard against double-tap / duplicate saves of the same reading.
          if (state.readings.some((r) => r.id === reading.id)) {
            return state;
          }
          return {
            readings: [reading, ...state.readings],
            user: state.user
              ? { ...state.user, totalReadings: state.user.totalReadings + 1 }
              : state.user,
          };
        }),
      deleteReading: (id) =>
        set((state) => ({
          readings: state.readings.filter((r) => r.id !== id),
        })),
      toggleFavorite: (id) =>
        set((state) => ({
          readings: state.readings.map((r) =>
            r.id === id ? { ...r, isFavorite: !r.isFavorite } : r
          ),
        })),
      updateReadingNotes: (id, notes) =>
        set((state) => ({
          readings: state.readings.map((r) =>
            r.id === id ? { ...r, notes } : r
          ),
        })),
      updateReading: (id, updates) =>
        set((state) => ({
          readings: state.readings.map((r) =>
            r.id === id ? { ...r, ...updates } : r
          ),
        })),

      // Subscription
      subscriptionTier: 'free',
      setSubscriptionTier: (tier) => set({ subscriptionTier: tier }),
      subscriptionExpiry: null,
      setSubscriptionExpiry: (expiry) => set({ subscriptionExpiry: expiry }),
      isPromoActive: false,
      promoExpiry: null,
      setPromo: (active, expiry) =>
        set({ isPromoActive: active, promoExpiry: expiry }),

      // Promo codes
      appliedPromoCodes: [],
      applyPromoCode: (code) =>
        set((state) => ({
          // Never record the same code twice.
          appliedPromoCodes: state.appliedPromoCodes.includes(code)
            ? state.appliedPromoCodes
            : [...state.appliedPromoCodes, code],
        })),

      // AI Insights
      aiInsights: [],
      addAIInsight: (insight) =>
        set((state) => ({
          aiInsights: [insight, ...state.aiInsights].slice(0, 100),
        })),
      clearAIInsights: () => set({ aiInsights: [] }),

      // Horoscopes
      horoscopes: {},
      setHoroscope: (sign, horoscope) =>
        set((state) => ({
          horoscopes: { ...state.horoscopes, [sign]: horoscope },
        })),

      // App State
      appState: defaultAppState,
      setAppState: (updates) =>
        set((state) => ({
          appState: { ...state.appState, ...updates },
        })),

      // Onboarding
      hasCompletedOnboarding: false,
      setOnboardingComplete: (complete) =>
        set({ hasCompletedOnboarding: complete }),

      // Streak
      streakDays: 0,
      lastActiveDate: null,
      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const { lastActiveDate, streakDays } = get();

        if (lastActiveDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        if (lastActiveDate === yesterdayStr) {
          set({ streakDays: streakDays + 1, lastActiveDate: today });
        } else {
          set({ streakDays: 1, lastActiveDate: today });
        }
      },

      // Daily Card Streak — counts consecutive days the user draws a daily card.
      // Uses the local calendar date so the streak matches the user's day.
      dailyCardStreak: 0,
      lastDailyCardDate: null,
      recordDailyCardDraw: () => {
        const now = new Date();
        const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        const { lastDailyCardDate, dailyCardStreak } = get();

        if (lastDailyCardDate === today) return;

        const yesterdayDate = new Date(now);
        yesterdayDate.setDate(yesterdayDate.getDate() - 1);
        const yesterdayStr = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;

        if (lastDailyCardDate === yesterdayStr) {
          set({ dailyCardStreak: dailyCardStreak + 1, lastDailyCardDate: today });
        } else {
          set({ dailyCardStreak: 1, lastDailyCardDate: today });
        }
      },

      // Referrals
      referralCount: 0,
      incrementReferralCount: () =>
        set((state) => ({ referralCount: state.referralCount + 1 })),

      // Reset
      resetStore: () =>
        set({
          user: null,
          readings: [],
          subscriptionTier: 'free',
          subscriptionExpiry: null,
          isPromoActive: false,
          promoExpiry: null,
          appliedPromoCodes: [],
          aiInsights: [],
          horoscopes: {},
          appState: defaultAppState,
          hasCompletedOnboarding: false,
          streakDays: 0,
          lastActiveDate: null,
          dailyCardStreak: 0,
          lastDailyCardDate: null,
          referralCount: 0,
        }),
    }),
    {
      name: 'starznakedtarot-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        readings: state.readings,
        subscriptionTier: state.subscriptionTier,
        subscriptionExpiry: state.subscriptionExpiry,
        isPromoActive: state.isPromoActive,
        promoExpiry: state.promoExpiry,
        appliedPromoCodes: state.appliedPromoCodes,
        aiInsights: state.aiInsights,
        horoscopes: state.horoscopes,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        streakDays: state.streakDays,
        lastActiveDate: state.lastActiveDate,
        dailyCardStreak: state.dailyCardStreak,
        lastDailyCardDate: state.lastDailyCardDate,
        referralCount: state.referralCount,
      }),
    }
  )
);

// Selectors
export const selectUser = (state: AppStore) => state.user;
export const selectReadings = (state: AppStore) => state.readings;
export const selectDailyCardStreak = (state: AppStore) => state.dailyCardStreak;
export const selectSubscriptionTier = (state: AppStore) => state.subscriptionTier;
export const selectIsPremium = (state: AppStore) =>
  state.subscriptionTier !== 'free' || state.isPromoActive;
export const selectCanUseSpread = (state: AppStore, requiredTier: SubscriptionTier) => {
  const tierOrder: SubscriptionTier[] = ['free', 'basic', 'pro', 'elite'];
  const currentIndex = tierOrder.indexOf(state.subscriptionTier);
  const requiredIndex = tierOrder.indexOf(requiredTier);
  return state.isPromoActive || currentIndex >= requiredIndex;
};
