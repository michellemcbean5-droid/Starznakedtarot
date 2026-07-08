import { describe, it, expect, beforeEach } from '@jest/globals';
import { useAppStore } from '../src/store';
import { validatePromoCode, validateMasterCode, getCurrentPlan, canUseSpread, shouldShowAds } from '../src/monetization/subscription';
import { SPREAD_CONFIGS } from '../src/constants/tarotData';

describe('Monetization - Subscription', () => {
  beforeEach(() => {
    useAppStore.setState({
      subscriptionTier: 'free',
      isPromoActive: false,
      promoExpiry: null,
      appliedPromoCodes: [],
      referralCount: 0,
      user: {
        id: 'test-user',
        name: 'Test',
        dailyReminderEnabled: false,
        theme: 'dark',
        language: 'en',
        onboardingComplete: true,
        referralCode: 'STARZ-TEST01',
        totalReadings: 0,
        streakDays: 0,
        favoriteCards: [],
      },
    });
  });

  describe('Tier Access', () => {
    it('free tier can access free spreads', () => {
      expect(canUseSpread('single')).toBe(true);
      expect(canUseSpread('three-card')).toBe(true);
      expect(canUseSpread('past-present-future')).toBe(true);
    });

    it('free tier cannot access premium spreads', () => {
      expect(canUseSpread('relationship')).toBe(false);
      expect(canUseSpread('celtic-cross')).toBe(false);
      expect(canUseSpread('astrological')).toBe(false);
    });

    it('basic tier can access basic spreads', () => {
      useAppStore.setState({ subscriptionTier: 'basic' });
      expect(canUseSpread('relationship')).toBe(true);
      expect(canUseSpread('career')).toBe(true);
      expect(canUseSpread('celtic-cross')).toBe(false);
    });

    it('pro tier can access pro spreads', () => {
      useAppStore.setState({ subscriptionTier: 'pro' });
      expect(canUseSpread('celtic-cross')).toBe(true);
      expect(canUseSpread('horseshoe')).toBe(true);
      expect(canUseSpread('astrological')).toBe(false);
    });

    it('elite tier can access all spreads', () => {
      useAppStore.setState({ subscriptionTier: 'elite' });
      SPREAD_CONFIGS.forEach((spread) => {
        expect(canUseSpread(spread.type)).toBe(true);
      });
    });
  });

  describe('Promo Codes', () => {
    it('validates WELCOME20 promo code', () => {
      const result = validatePromoCode('WELCOME20');
      expect(result.valid).toBe(true);
      expect(result.discount).toBe(20);
    });

    it('rejects invalid promo code', () => {
      const result = validatePromoCode('INVALID');
      expect(result.valid).toBe(false);
    });

    it('prevents duplicate promo code usage', () => {
      validatePromoCode('WELCOME20');
      const result = validatePromoCode('WELCOME20');
      expect(result.valid).toBe(false);
      expect(result.message).toContain('already used');
    });
  });

  describe('Master Access Code', () => {
    it('validates master code and unlocks elite', () => {
      const result = validateMasterCode('STARZ-ELITE-2024');
      expect(result).toBe(true);
      expect(useAppStore.getState().subscriptionTier).toBe('elite');
    });

    it('rejects invalid master code', () => {
      const result = validateMasterCode('INVALID-CODE');
      expect(result).toBe(false);
    });
  });

  describe('Ads', () => {
    it('shows ads for free tier', () => {
      expect(shouldShowAds()).toBe(true);
    });

    it('hides ads for paid tiers', () => {
      useAppStore.setState({ subscriptionTier: 'basic' });
      expect(shouldShowAds()).toBe(false);
    });

    it('hides ads when promo is active', () => {
      useAppStore.setState({ isPromoActive: true, promoExpiry: Date.now() + 100000 });
      expect(shouldShowAds()).toBe(false);
    });
  });

  describe('Plan Details', () => {
    it('returns correct free plan', () => {
      useAppStore.setState({ subscriptionTier: 'free' });
      const plan = getCurrentPlan();
      expect(plan.tier).toBe('free');
      expect(plan.price).toBe(0);
    });

    it('returns correct elite plan', () => {
      useAppStore.setState({ subscriptionTier: 'elite' });
      const plan = getCurrentPlan();
      expect(plan.tier).toBe('elite');
      expect(plan.price).toBe(99.99);
    });
  });
});
