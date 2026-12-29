export interface TarotCard {
  id: number;
  name: string;
  arcana: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  number?: number;
  keywords: string[];
  meaningUpright: string;
  meaningReversed: string;
  element?: 'fire' | 'water' | 'air' | 'earth';
  planet?: string;
  zodiac?: string;
  imageUrl: string;
  description: string;
}

export interface TarotReading {
  id: string;
  timestamp: number;
  spreadType: SpreadType;
  cards: DrawnCard[];
  interpretation: string;
  aiInterpretation?: string;
  question?: string;
  mood?: string;
  isFavorite: boolean;
  notes?: string;
  /** Where the reading came from: the daily card draw or a spread flow. */
  source?: 'daily' | 'spread';
}

export interface DrawnCard extends TarotCard {
  position: number;
  isReversed: boolean;
  positionMeaning: string;
}

export type SpreadType = 
  | 'single'
  | 'three-card'
  | 'celtic-cross'
  | 'relationship'
  | 'career'
  | 'past-present-future'
  | 'horseshoe'
  | 'astrological';

export interface SpreadConfig {
  type: SpreadType;
  name: string;
  description: string;
  cardCount: number;
  positions: string[];
  isPremium: boolean;
  requiredTier: SubscriptionTier;
}

export type SubscriptionTier = 'free' | 'basic' | 'pro' | 'elite';

export interface SubscriptionPlan {
  tier: SubscriptionTier;
  name: string;
  price: number;
  period: 'month' | 'year';
  features: string[];
  color: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  birthDate?: string;
  zodiacSign?: string;
  preferredSpread?: SpreadType;
  dailyReminderEnabled: boolean;
  reminderTime?: string;
  theme: 'dark' | 'light' | 'auto';
  language: string;
  onboardingComplete: boolean;
  referralCode: string;
  referredBy?: string;
  totalReadings: number;
  streakDays: number;
  lastReadingDate?: string;
  favoriteCards: number[];
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  tierUpgrade?: SubscriptionTier;
  durationDays: number;
  maxUses: number;
  usesCount: number;
  expiresAt: number;
  isActive: boolean;
}

export interface AIInsight {
  type: 'daily' | 'weekly' | 'reading' | 'compatibility' | 'dream';
  content: string;
  timestamp: number;
  source: 'huggingface' | 'local' | 'cached';
  confidence?: number;
}

export interface DailyHoroscope {
  sign: string;
  date: string;
  overview: string;
  love: string;
  career: string;
  health: string;
  luckyNumber: number;
  luckyColor: string;
  compatibility: string;
}

export interface AppState {
  isLoading: boolean;
  isOffline: boolean;
  lastSyncTime?: number;
  notificationsEnabled: boolean;
  hasSeenOnboarding: boolean;
  currentRoute?: string;
}

export type MoodType = 'happy' | 'anxious' | 'confused' | 'hopeful' | 'sad' | 'excited' | 'neutral';

export interface NotificationPayload {
  title: string;
  body: string;
  data?: Record<string, unknown>;
}
