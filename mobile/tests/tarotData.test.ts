import { describe, it, expect } from '@jest/globals';
import { TAROT_DECK, SPREAD_CONFIGS, ZODIAC_SIGNS, DAILY_AFFIRMATIONS, SUBSCRIPTION_PLANS, PROMO_CODES, MASTER_ACCESS_CODES, REFERRAL_REWARDS } from '../src/constants/tarotData';

describe('Tarot Data Constants', () => {
  describe('Tarot Deck', () => {
    it('contains 78 cards', () => {
      expect(TAROT_DECK).toHaveLength(78);
    });

    it('has 22 Major Arcana cards', () => {
      const majorArcana = TAROT_DECK.filter((card) => card.arcana === 'major');
      expect(majorArcana).toHaveLength(22);
    });

    it('has 56 Minor Arcana cards', () => {
      const minorArcana = TAROT_DECK.filter((card) => card.arcana === 'minor');
      expect(minorArcana).toHaveLength(56);
    });

    it('has correct Minor Arcana suits distribution', () => {
      const wands = TAROT_DECK.filter((card) => card.suit === 'wands');
      const cups = TAROT_DECK.filter((card) => card.suit === 'cups');
      const swords = TAROT_DECK.filter((card) => card.suit === 'swords');
      const pentacles = TAROT_DECK.filter((card) => card.suit === 'pentacles');
      expect(wands).toHaveLength(14);
      expect(cups).toHaveLength(14);
      expect(swords).toHaveLength(14);
      expect(pentacles).toHaveLength(14);
    });

    it('each card has required fields', () => {
      TAROT_DECK.forEach((card) => {
        expect(card.id).toBeDefined();
        expect(card.name).toBeDefined();
        expect(card.arcana).toBeDefined();
        expect(card.keywords).toBeDefined();
        expect(card.keywords.length).toBeGreaterThan(0);
        expect(card.meaningUpright).toBeDefined();
        expect(card.meaningReversed).toBeDefined();
        expect(card.imageUrl).toBeDefined();
        expect(card.description).toBeDefined();
      });
    });

    it('has unique card IDs', () => {
      const ids = TAROT_DECK.map((card) => card.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });

  describe('Spread Configs', () => {
    it('has 8 spread types', () => {
      expect(SPREAD_CONFIGS).toHaveLength(8);
    });

    it('has correct tier requirements', () => {
      const freeSpreads = SPREAD_CONFIGS.filter((s) => s.requiredTier === 'free');
      const basicSpreads = SPREAD_CONFIGS.filter((s) => s.requiredTier === 'basic');
      const proSpreads = SPREAD_CONFIGS.filter((s) => s.requiredTier === 'pro');
      const eliteSpreads = SPREAD_CONFIGS.filter((s) => s.requiredTier === 'elite');

      expect(freeSpreads).toHaveLength(3);
      expect(basicSpreads).toHaveLength(2);
      expect(proSpreads).toHaveLength(2);
      expect(eliteSpreads).toHaveLength(1);
    });

    it('each spread has positions matching card count', () => {
      SPREAD_CONFIGS.forEach((spread) => {
        expect(spread.positions.length).toBe(spread.cardCount);
      });
    });
  });

  describe('Zodiac Signs', () => {
    it('has 12 zodiac signs', () => {
      expect(ZODIAC_SIGNS).toHaveLength(12);
    });
  });

  describe('Affirmations', () => {
    it('has affirmations', () => {
      expect(DAILY_AFFIRMATIONS.length).toBeGreaterThan(0);
    });
  });

  describe('Subscription Plans', () => {
    it('has 4 subscription tiers', () => {
      expect(SUBSCRIPTION_PLANS).toHaveLength(4);
    });

    it('has correct pricing', () => {
      expect(SUBSCRIPTION_PLANS[0].price).toBe(0);
      expect(SUBSCRIPTION_PLANS[1].price).toBe(9.99);
      expect(SUBSCRIPTION_PLANS[2].price).toBe(29.99);
      expect(SUBSCRIPTION_PLANS[3].price).toBe(99.99);
    });

    it('each plan has features', () => {
      SUBSCRIPTION_PLANS.forEach((plan) => {
        expect(plan.features.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Promo Codes', () => {
    it('has active promo codes', () => {
      expect(PROMO_CODES.length).toBeGreaterThan(0);
      PROMO_CODES.forEach((promo) => {
        expect(promo.isActive).toBe(true);
      });
    });
  });

  describe('Master Access Codes', () => {
    it('has master codes defined', () => {
      expect(MASTER_ACCESS_CODES.length).toBeGreaterThan(0);
    });
  });

  describe('Referral Rewards', () => {
    it('has referral configuration', () => {
      expect(REFERRAL_REWARDS.referrerDays).toBeGreaterThan(0);
      expect(REFERRAL_REWARDS.referredDays).toBeGreaterThan(0);
      expect(REFERRAL_REWARDS.maxReferrals).toBeGreaterThan(0);
    });
  });
});
