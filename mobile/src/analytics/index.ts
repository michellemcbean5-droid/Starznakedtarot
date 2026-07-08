import { useAppStore } from '@/store';

/**
 * PostHog analytics integration (open source, self-hosted option)
 * 
 * For now, this is a lightweight local analytics wrapper.
 * To enable PostHog:
 * 1. Sign up at https://posthog.com (free tier: 1M events/month)
 * 2. Add posthog-react-native dependency
 * 3. Configure API key in .env
 * 4. Uncomment PostHog calls below
 */

interface AnalyticsEvent {
  event: string;
  properties?: Record<string, unknown>;
  timestamp?: number;
}

// Local event queue for offline analytics
const eventQueue: AnalyticsEvent[] = [];
const MAX_QUEUE_SIZE = 1000;

/**
 * Track an analytics event
 */
export function trackEvent(event: string, properties?: Record<string, unknown>): void {
  const analyticsEvent: AnalyticsEvent = {
    event,
    properties: {
      ...properties,
      timestamp: Date.now(),
      platform: 'mobile',
      app_version: '1.0.0',
    },
    timestamp: Date.now(),
  };

  // Add to local queue
  eventQueue.push(analyticsEvent);
  if (eventQueue.length > MAX_QUEUE_SIZE) {
    eventQueue.shift();
  }

  // TODO: Send to PostHog when online
  // posthog.capture(event, properties);

  // Debug logging in development
  if (__DEV__) {
    console.log('[Analytics]', event, properties);
  }
}

/**
 * Track screen view
 */
export function trackScreenView(screenName: string, properties?: Record<string, unknown>): void {
  trackEvent('screen_view', {
    screen_name: screenName,
    ...properties,
  });
}

/**
 * Track reading started
 */
export function trackReadingStarted(spreadType: string, question?: string, mood?: string): void {
  trackEvent('reading_started', {
    spread_type: spreadType,
    has_question: !!question,
    has_mood: !!mood,
  });
}

/**
 * Track reading completed
 */
export function trackReadingCompleted(spreadType: string, cardCount: number, usedAI: boolean): void {
  trackEvent('reading_completed', {
    spread_type: spreadType,
    card_count: cardCount,
    used_ai: usedAI,
  });
}

/**
 * Track reading saved
 */
export function trackReadingSaved(readingId: string): void {
  trackEvent('reading_saved', {
    reading_id: readingId,
  });
}

/**
 * Track subscription view
 */
export function trackSubscriptionViewed(fromScreen: string): void {
  trackEvent('subscription_viewed', {
    from_screen: fromScreen,
  });
}

/**
 * Track subscription tier selected
 */
export function trackSubscriptionSelected(tier: string, billingPeriod: 'month' | 'year'): void {
  trackEvent('subscription_selected', {
    tier,
    billing_period: billingPeriod,
  });
}

/**
 * Track promo code applied
 */
export function trackPromoCodeApplied(code: string, valid: boolean, tier?: string): void {
  trackEvent('promo_code_applied', {
    code,
    valid,
    tier,
  });
}

/**
 * Track referral shared
 */
export function trackReferralShared(referralCode: string): void {
  trackEvent('referral_shared', {
    referral_code: referralCode,
  });
}

/**
 * Track referral used
 */
export function trackReferralUsed(referralCode: string, success: boolean): void {
  trackEvent('referral_used', {
    referral_code: referralCode,
    success,
  });
}

/**
 * Track daily card opened
 */
export function trackDailyCardOpened(cardName: string): void {
  trackEvent('daily_card_opened', {
    card_name: cardName,
  });
}

/**
 * Track streak milestone
 */
export function trackStreakMilestone(streakDays: number): void {
  trackEvent('streak_milestone', {
    streak_days: streakDays,
  });
}

/**
 * Track error
 */
export function trackError(error: Error, context?: string): void {
  trackEvent('error', {
    error_message: error.message,
    error_stack: error.stack,
    context,
  });
}

/**
 * Get queued events for sync
 */
export function getQueuedEvents(): AnalyticsEvent[] {
  return [...eventQueue];
}

/**
 * Clear event queue after sync
 */
export function clearEventQueue(): void {
  eventQueue.length = 0;
}

/**
 * Get analytics summary
 */
export function getAnalyticsSummary(): {
  totalEvents: number;
  lastEvent: AnalyticsEvent | null;
  eventsByType: Record<string, number>;
} {
  const eventsByType: Record<string, number> = {};
  eventQueue.forEach((e) => {
    eventsByType[e.event] = (eventsByType[e.event] || 0) + 1;
  });

  return {
    totalEvents: eventQueue.length,
    lastEvent: eventQueue[eventQueue.length - 1] || null,
    eventsByType,
  };
}

// Declare __DEV__ for TypeScript
declare const __DEV__: boolean;
