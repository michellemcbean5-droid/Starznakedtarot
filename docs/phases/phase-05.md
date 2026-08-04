# Phase 5 — Monetization
## Status: 🔲 Pending

---

## Objectives

- Integrate in-app purchases for all subscription tiers
- Implement AdMob ads for free tier
- Wire promo codes and referral system
- Enforce feature gating across all screens

---

## Tasks

### In-App Purchases
- [ ] Install `expo-in-app-purchases` (or `react-native-purchases` / RevenueCat)
- [ ] Configure product IDs in `app.json` / EAS
- [ ] Product IDs defined for all 8 SKUs (4 tiers × monthly + annual)
- [ ] Purchase flow: select plan → IAP sheet → store confirmation → unlock
- [ ] Restore purchases functionality
- [ ] Receipt validation (client-side, no server needed for MVP)
- [ ] Subscription status synced to Zustand store

### Subscription Tiers
- [ ] `free` — default, no action needed
- [ ] `basic` — $9.99/mo or $89.99/yr
- [ ] `pro` — $29.99/mo or $269.99/yr
- [ ] `elite` — $99.99/mo or $899.99/yr

### Feature Gating
- [ ] `canUseSpread(spreadType)` enforced in `SpreadSelectionScreen`
- [ ] `canAccessFeature('dream')` enforced in `DreamInterpretationScreen`
- [ ] `canAccessFeature('compatibility')` enforced in `CompatibilityScreen`
- [ ] `canAccessFeature('ai')` enforced in `ReadingResultScreen`
- [ ] Journal save limit enforced (3 free / 50 basic / unlimited pro+)
- [ ] `UpgradePrompt` component shown with correct tier requirement
- [ ] Upgrade prompt links directly to `SubscriptionScreen`

### Ads (Free Tier)
- [ ] `expo-ads-admob` or `react-native-google-mobile-ads` installed
- [ ] AdMob account linked in `app.json`
- [ ] Banner ad at bottom of HomeScreen (free only)
- [ ] Interstitial ad between readings (free only, every 3rd reading)
- [ ] Ads completely hidden for Basic+ subscribers
- [ ] Test ad unit IDs used in development

### Promo Codes
- [ ] Promo codes table in `constants/tarotData.ts`
- [ ] `applyPromoCode(code)` in Zustand store
- [ ] Promo activates temp tier upgrade with expiry
- [ ] UI to enter promo code in `SubscriptionScreen`

### Referral System
- [ ] Unique referral code generated per user (stored in profile)
- [ ] Share referral link (deep link into app)
- [ ] Track referral count in store
- [ ] Reward: 7-day Pro trial at 3 referrals
- [ ] Referral stats shown in `ProfileScreen`

### SubscriptionScreen
- [ ] Tier comparison table
- [ ] Monthly / Annual toggle
- [ ] "Most Popular" badge on Pro tier
- [ ] Current plan highlighted
- [ ] Restore purchases button
- [ ] Promo code input field

---

## Files to Create/Modify

```
mobile/src/
├── monetization/subscription.ts     # IAP logic (EXPAND)
├── screens/SubscriptionScreen.tsx   # Full IAP UI
├── screens/ProfileScreen.tsx        # Referral stats
├── components/UpgradePrompt.tsx     # Gate UI (EXPAND)
tests/
├── subscription.test.ts             # IAP + gating tests (EXPAND)
```

---

## Exit Criteria

- [ ] IAP purchase flow works in sandbox on iOS and Android
- [ ] Restore purchases works after reinstall
- [ ] All locked features show UpgradePrompt
- [ ] Promo codes unlock correct tier
- [ ] Ads shown only to free users
- [ ] Referral code generated for every new user

---

*Phase Owner: AI Agent | Depends on: Phase 4*
