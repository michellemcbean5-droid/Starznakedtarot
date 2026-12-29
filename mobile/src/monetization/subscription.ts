import { useAppStore } from '@/store';
import type { SubscriptionTier, SpreadType } from '@/types';
import { SPREAD_CONFIGS, SUBSCRIPTION_PLANS, MASTER_ACCESS_CODES, PROMO_CODES, REFERRAL_REWARDS } from '@/constants/tarotData';

/**
 * Check if a user can access a specific feature based on their subscription tier
 */
export function canAccessFeature(feature: string, tier?: SubscriptionTier): boolean {
  const store = useAppStore.getState();
  const currentTier = store.subscriptionTier;
  const isPromo = store.isPromoActive;

  if (isPromo) return true;

  const tierOrder: SubscriptionTier[] = ['free', 'basic', 'pro', 'elite'];
  const currentIndex = tierOrder.indexOf(currentTier);
  const requiredIndex = tier ? tierOrder.indexOf(tier) : 0;

  return currentIndex >= requiredIndex;
}

/**
 * Check if a spread type is accessible
 */
export function canUseSpread(spreadType: SpreadType): boolean {
  const config = SPREAD_CONFIGS.find((s) => s.type === spreadType);
  if (!config) return false;

  const store = useAppStore.getState();
  return store.isPromoActive || store.subscriptionTier === config.requiredTier || 
    ['free', 'basic', 'pro', 'elite'].indexOf(store.subscriptionTier) >= ['free', 'basic', 'pro', 'elite'].indexOf(config.requiredTier);
}

/**
 * Get the current subscription plan details
 */
export function getCurrentPlan() {
  const store = useAppStore.getState();
  const tier = store.subscriptionTier;
  return SUBSCRIPTION_PLANS.find((p) => p.tier === tier) || SUBSCRIPTION_PLANS[0];
}

/**
 * Check if subscription is expired
 */
export function isSubscriptionExpired(): boolean {
  const store = useAppStore.getState();
  const expiry = store.subscriptionExpiry;
  if (!expiry) return false;
  return Date.now() > expiry;
}

/**
 * Check if promo is expired
 */
export function isPromoExpired(): boolean {
  const store = useAppStore.getState();
  const expiry = store.promoExpiry;
  if (!expiry) return false;
  return Date.now() > expiry;
}

/**
 * Get effective tier (considers promo and expiry)
 */
export function getEffectiveTier(): SubscriptionTier {
  const store = useAppStore.getState();

  if (isSubscriptionExpired()) {
    store.setSubscriptionTier('free');
    store.setSubscriptionExpiry(null);
  }

  if (isPromoExpired()) {
    store.setPromo(false, null);
  }

  if (store.isPromoActive) {
    return store.subscriptionTier;
  }

  return store.subscriptionTier;
}

/**
 * Validate and apply a master access code
 */
export function validateMasterCode(code: string): boolean {
  const normalized = code.trim().toUpperCase();
  const isValid = MASTER_ACCESS_CODES.includes(normalized);

  if (isValid) {
    const store = useAppStore.getState();
    store.setSubscriptionTier('elite');
    store.setSubscriptionExpiry(Date.now() + 100 * 365 * 24 * 60 * 60 * 1000); // 100 years
    store.applyPromoCode(normalized);
  }

  return isValid;
}

/**
 * Validate and apply a promo code
 */
export function validatePromoCode(code: string): {
  valid: boolean;
  message: string;
  discount?: number;
  tierUpgrade?: SubscriptionTier;
  durationDays?: number;
} {
  const normalized = code.trim().toUpperCase();

  // Check master codes first
  if (MASTER_ACCESS_CODES.includes(normalized)) {
    validateMasterCode(normalized);
    return {
      valid: true,
      message: 'Master Access Code accepted! Elite tier unlocked permanently.',
      tierUpgrade: 'elite',
      durationDays: 36500,
    };
  }

  const promo = PROMO_CODES.find(
    (p) => p.code.toUpperCase() === normalized && p.isActive
  );

  if (!promo) {
    return { valid: false, message: 'Invalid or expired promo code.' };
  }

  if (promo.usesCount >= promo.maxUses) {
    return { valid: false, message: 'This promo code has reached its usage limit.' };
  }

  if (Date.now() > promo.expiresAt) {
    return { valid: false, message: 'This promo code has expired.' };
  }

  const store = useAppStore.getState();

  if (store.appliedPromoCodes.includes(normalized)) {
    return { valid: false, message: 'You have already used this promo code.' };
  }

  // Apply promo
  store.applyPromoCode(normalized);

  if (promo.tierUpgrade) {
    store.setSubscriptionTier(promo.tierUpgrade);
    store.setPromo(true, Date.now() + promo.durationDays * 24 * 60 * 60 * 1000);
  }

  promo.usesCount += 1;

  return {
    valid: true,
    message: `Promo code applied! ${promo.discountPercent}% discount${promo.tierUpgrade ? ` + ${promo.tierUpgrade} tier access` : ''} for ${promo.durationDays} days.`,
    discount: promo.discountPercent,
    tierUpgrade: promo.tierUpgrade,
    durationDays: promo.durationDays,
  };
}

/**
 * Generate a referral code for the user
 */
export function generateReferralCode(userId: string): string {
  return `STARZ-${userId.slice(0, 6).toUpperCase()}`;
}

/**
 * Process a referral
 */
export function processReferral(referralCode: string): boolean {
  const store = useAppStore.getState();
  const user = store.user;

  if (!user) return false;

  // Check if user has reached max referrals
  if (store.referralCount >= REFERRAL_REWARDS.maxReferrals) {
    return false;
  }

  // Validate referral code format (STARZ- followed by 4-10 word chars,
  // matching the codes generateReferralCode / App bootstrap produce)
  if (!/^STARZ-[A-Z0-9]{4,10}$/i.test(referralCode.trim())) {
    return false;
  }

  // Don't self-refer
  if (referralCode === user.referralCode) {
    return false;
  }

  // Apply referral reward
  store.incrementReferralCount();

  // Give temporary basic tier access
  const currentExpiry = store.promoExpiry || Date.now();
  const newExpiry = Math.max(currentExpiry, Date.now() + REFERRAL_REWARDS.referredDays * 24 * 60 * 60 * 1000);
  store.setPromo(true, newExpiry);

  return true;
}

/**
 * Get upgrade prompt message based on current tier and context
 */
export function getUpgradePrompt(context: 'spread' | 'feature' | 'reading' | 'ads'): {
  title: string;
  message: string;
  cta: string;
} {
  const plan = getCurrentPlan();
  const nextPlan = SUBSCRIPTION_PLANS.find(
    (p) => p.tier !== plan.tier && p.price > plan.price
  );

  const prompts: Record<string, Record<string, { title: string; message: string; cta: string }>> = {
    spread: {
      free: {
        title: 'Unlock More Spreads',
        message: 'Upgrade to Starz Basic to access Relationship, Career, and more advanced tarot spreads.',
        cta: 'Upgrade to Basic',
      },
      basic: {
        title: 'Master the Celtic Cross',
        message: 'Upgrade to Starz Pro for the legendary Celtic Cross and Horseshoe spreads.',
        cta: 'Upgrade to Pro',
      },
      pro: {
        title: 'The Complete Astrological Spread',
        message: 'Upgrade to Starz Elite for the 12-house Astrological spread and your personal AI tarot coach.',
        cta: 'Go Elite',
      },
      elite: {
        title: 'You Have Everything',
        message: 'You have access to all spreads and features. Enjoy your tarot journey!',
        cta: 'Explore',
      },
    },
    feature: {
      free: {
        title: 'AI-Powered Insights',
        message: 'Upgrade to Starz Basic for AI interpretations and weekly horoscopes.',
        cta: 'Upgrade to Basic',
      },
      basic: {
        title: 'Dream Interpretation',
        message: 'Upgrade to Starz Pro for dream interpretation and compatibility readings.',
        cta: 'Upgrade to Pro',
      },
      pro: {
        title: 'Your Personal AI Coach',
        message: 'Upgrade to Starz Elite for a personal AI tarot coach and custom spread builder.',
        cta: 'Go Elite',
      },
      elite: {
        title: 'Exclusive Content',
        message: 'Enjoy your Elite benefits including monthly consultations and exclusive events.',
        cta: 'Explore',
      },
    },
    reading: {
      free: {
        title: 'Save Your Readings',
        message: 'Upgrade to Starz Basic to save up to 50 readings and track your journey.',
        cta: 'Upgrade to Basic',
      },
      basic: {
        title: 'Unlimited Readings',
        message: 'Upgrade to Starz Pro for unlimited saved readings and advanced analytics.',
        cta: 'Upgrade to Pro',
      },
      pro: {
        title: 'Birth Chart Integration',
        message: 'Upgrade to Starz Elite for birth chart integration and personalized readings.',
        cta: 'Go Elite',
      },
      elite: {
        title: 'Your Complete Journey',
        message: 'Enjoy unlimited readings with birth chart integration and personal consultations.',
        cta: 'Explore',
      },
    },
    ads: {
      free: {
        title: 'Remove Ads',
        message: 'Upgrade to any paid plan for an ad-free tarot experience.',
        cta: 'Remove Ads',
      },
      basic: {
        title: 'Ad-Free Experience',
        message: 'Your plan is already ad-free. Enjoy uninterrupted readings!',
        cta: 'Explore',
      },
      pro: {
        title: 'Ad-Free Experience',
        message: 'Your plan is already ad-free. Enjoy uninterrupted readings!',
        cta: 'Explore',
      },
      elite: {
        title: 'Ad-Free Experience',
        message: 'Your plan is already ad-free. Enjoy uninterrupted readings!',
        cta: 'Explore',
      },
    },
  };

  return prompts[context]?.[plan.tier] || {
    title: 'Upgrade Your Experience',
    message: `Upgrade to ${nextPlan?.name || 'a higher tier'} for more features.`,
    cta: `Upgrade to ${nextPlan?.name || 'Premium'}`,
  };
}

/**
 * Check if ads should be shown
 */
export function shouldShowAds(): boolean {
  const store = useAppStore.getState();
  return store.subscriptionTier === 'free' && !store.isPromoActive;
}

/**
 * Get max saved readings based on tier
 */
export function getMaxSavedReadings(): number {
  const tier = getEffectiveTier();
  const limits: Record<SubscriptionTier, number> = {
    free: 3,
    basic: 50,
    pro: Infinity,
    elite: Infinity,
  };
  return limits[tier];
}

/**
 * Check if user can save more readings
 */
export function canSaveMoreReadings(): boolean {
  const store = useAppStore.getState();
  const max = getMaxSavedReadings();
  if (max === Infinity) return true;
  return store.readings.length < max;
}

/**
 * Get feature list for current tier
 */
export function getTierFeatures(): string[] {
  const plan = getCurrentPlan();
  return plan.features;
}

/**
 * Format price for display
 */
export function formatPrice(price: number, period: 'month' | 'year'): string {
  if (price === 0) return 'Free';
  return `$${price.toFixed(2)}/${period === 'year' ? 'yr' : 'mo'}`;
}

/**
 * Calculate annual savings
 */
export function calculateAnnualSavings(monthlyPrice: number): number {
  const annualPrice = monthlyPrice * 12;
  const discountedAnnual = annualPrice * 0.75; // 25% discount for annual
  return annualPrice - discountedAnnual;
}
