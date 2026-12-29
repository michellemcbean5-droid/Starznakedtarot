import { TAROT_DECK } from '@/constants/tarotData';
import type { TarotCard } from '@/types';

/**
 * Deterministic per-day seed, previously copy-pasted in HomeScreen and
 * DailyCardScreen. Same algorithm, one implementation.
 */
export function getDailySeed(date: Date = new Date()): number {
  const today = date.toDateString();
  return today.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

/**
 * The card of the day for a given date. Deterministic: every user sees
 * the same card all day, and it changes at midnight.
 */
export function getDailyCard(date: Date = new Date()): {
  card: TarotCard;
  isReversed: boolean;
  seed: number;
} {
  const seed = getDailySeed(date);
  const card = TAROT_DECK[seed % TAROT_DECK.length];
  const isReversed = seed % 2 === 1;
  return { card, isReversed, seed };
}

/**
 * Unbiased Fisher-Yates shuffle (the previous sort-based shuffle in
 * NewReadingScreen was statistically biased).
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
