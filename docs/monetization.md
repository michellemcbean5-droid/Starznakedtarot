# Monetization Guide

## Starz Naked Tarot - Subscription System

---

## 4-Tier Subscription Model

### Tier 1: Free (Ad-Supported)
**Price**: $0/month

**Features**:
- Single Card reading
- Three Card Spread
- Past-Present-Future Spread
- Daily Card draw
- Basic card meanings
- Save up to 3 readings
- Daily horoscope (basic)
- Ad-supported experience

**Limitations**:
- Banner ads on all screens
- Interstitial ads between readings
- No AI interpretations
- No advanced spreads
- Limited journal (3 entries)
- No dream interpretation
- No compatibility readings

---

### Tier 2: Starz Basic
**Price**: $9.99/month or $89.99/year (25% savings)

**Features** (Everything in Free +):
- Relationship Spread
- Career Path Spread
- AI-powered interpretations
- Save up to 50 readings
- Weekly horoscope
- Ad-free experience
- Priority support

**Upgrade Prompts**:
- After 3rd free reading: "Save your journey - upgrade to Basic"
- When trying premium spread: "Unlock Relationship & Career spreads"
- When journal is full: "Save more readings with Basic"

---

### Tier 3: Starz Pro
**Price**: $29.99/month or $269.99/year (25% savings)

**Features** (Everything in Basic +):
- Celtic Cross Spread (10 cards)
- Horseshoe Spread (7 cards)
- Advanced AI insights
- Unlimited saved readings
- Dream interpretation
- Compatibility readings
- Custom reading notes
- Export readings (future)

**Upgrade Prompts**:
- After experiencing Basic AI: "Get deeper insights with Pro"
- When asking about dreams: "Unlock Dream Interpretation"
- For relationship questions: "Try Compatibility readings"

---

### Tier 4: Starz Elite
**Price**: $99.99/month or $899.99/year (25% savings)

**Features** (Everything in Pro +):
- Astrological 12-House Spread (12 cards)
- Personal AI Tarot Coach
- Custom Spread Builder
- Birth Chart Integration (future)
- 1-on-1 Monthly Consultation
- Exclusive Content & Events
- Lifetime access option (future)
- Early access to new features

**Target Audience**: Serious practitioners, content creators, spiritual coaches

---

## Master Access Code System

### Purpose
Allow app owner/team to instantly unlock Elite tier without payment.

### Codes (Hardcoded in app, not server-dependent)
```
STARZ-ELITE-2024
MICHELLE-MASTER-KEY
TAROT-CREATOR-ACCESS
```

### Usage
1. Go to Profile → Promo Code
2. Enter master code
3. Elite tier unlocked permanently (100-year expiry)

### Security
- Codes are in source code (not true secrets, just access control)
- No server validation needed
- Can be rotated in app updates if leaked

---

## Promo Code System

### Active Promo Codes

| Code | Discount | Tier Upgrade | Duration | Max Uses |
|------|----------|-------------|----------|----------|
| WELCOME20 | 20% | - | 30 days | 1000 |
| TAROTLOVE | 50% | Basic | 7 days | 500 |
| FULLMOON | 30% | - | 14 days | 200 |

### Validation Rules
1. Code must be active and not expired
2. Code must not exceed max uses
3. User can only use each code once
4. Master codes take precedence

### Marketing Campaigns
- **WELCOME20**: New user onboarding discount
- **TAROTLOVE**: Valentine's Day / relationship focus
- **FULLMOON**: Monthly lunar cycle promotion
- **Seasonal**: Solstice, equinox, new year codes

---

## Referral System

### How It Works
1. User gets unique referral code: `STARZ-{USERID}`
2. Shares with friends
3. Friend enters code during signup
4. Both get bonus Basic tier access

### Rewards
| Action | Reward |
|--------|--------|
| Referrer (shares code) | 7 days Basic tier |
| Referred (uses code) | 14 days Basic tier |
| Max referrals per user | 10 |

### Sharing
- Native Share API (iOS Share Sheet, Android Intent)
- Pre-written message with code
- Social media optimized

---

## RevenueCat Integration (Future)

### Configuration File
```typescript
// mobile/src/monetization/revenuecat.ts
export const REVENUECAT_CONFIG = {
  apiKey: 'goog_xxxxxxxxxxxxxxxx', // Android
  apiKeyIOS: 'appl_xxxxxxxxxxxxxxxx', // iOS
  offerings: {
    default: {
      identifier: 'default',
      packages: [
        { identifier: '$rc_monthly', product: 'basic_monthly' },
        { identifier: '$rc_annual', product: 'basic_annual' },
      ],
    },
  },
};
```

### Product IDs
| Tier | Monthly | Annual |
|------|---------|--------|
| Basic | basic_monthly | basic_annual |
| Pro | pro_monthly | pro_annual |
| Elite | elite_monthly | elite_annual |

---

## AdMob Configuration (Free Tier)

### Ad Units
| Type | Android | iOS |
|------|---------|-----|
| Banner | ca-app-pub-3940256099942544/6300978111 | ca-app-pub-3940256099942544/2934735716 |
| Interstitial | ca-app-pub-3940256099942544/1033173712 | ca-app-pub-3940256099942544/4411468910 |
| Rewarded | ca-app-pub-3940256099942544/5224354917 | ca-app-pub-3940256099942544/1712485313 |

### Placement Strategy
- **Banner**: Home screen bottom, journal screen
- **Interstitial**: After reading completion (every 3rd reading)
- **Rewarded**: Watch ad to unlock one premium spread (daily limit)

---

## Analytics Tracking

### Key Events
| Event | Trigger | Tier |
|-------|---------|------|
| reading_started | User selects spread | All |
| reading_completed | All cards revealed | All |
| reading_saved | User saves reading | All |
| subscription_viewed | User opens pricing | All |
| subscription_tapped | User taps upgrade | All |
| subscription_purchased | IAP successful | All |
| promo_code_applied | Valid code entered | All |
| referral_shared | User shares code | All |
| referral_used | Friend uses code | All |
| daily_card_opened | Opens daily card | All |
| streak_milestone | 7, 30, 100 days | All |

### Conversion Funnels
1. Install → Open app → Complete onboarding
2. Onboarding → First reading → Save reading
3. Free tier → View pricing → Select plan → Purchase
4. Free tier → Use promo code → Upgrade
5. Free tier → Refer friend → Both get Basic

---

## Pricing Psychology

### Anchoring
- Elite at $99.99 makes Pro at $29.99 look reasonable
- Pro at $29.99 makes Basic at $9.99 look like a steal

### Decoy Effect
- Monthly prices prominently displayed
- Annual savings highlighted (25% off)
- "Most Popular" badge on Pro tier

### Free Tier Strategy
- Generous enough to build habit (3 spreads, daily card)
- Limited enough to create upgrade desire (journal cap, ads)
- Upgrade prompts at natural friction points

---

## Implementation Notes

### Feature Gating
```typescript
// Check if user can access feature
const hasAccess = canAccessFeature('dream_interpretation', 'pro');

// Check if user can use spread
const canUse = canUseSpread('celtic-cross');

// Show upgrade prompt
const prompt = getUpgradePrompt('spread');
```

### Subscription State
```typescript
// Current tier
const tier = useAppStore((state) => state.subscriptionTier);

// Promo active
const isPromo = useAppStore((state) => state.isPromoActive);

// Effective tier (considers promo + expiry)
const effectiveTier = getEffectiveTier();
```

### Testing Promo Codes
```typescript
// In Profile screen, enter:
WELCOME20     // 20% discount
TAROTLOVE     // 50% off + Basic tier
STARZ-ELITE-2024  // Master code → Elite forever
```
