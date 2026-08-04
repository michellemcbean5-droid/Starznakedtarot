# Launch Checklist
## Starz Naked Tarot — App Store Launch

---

## Pre-Development
- [ ] PRD finalized and approved
- [ ] Design system documented (`constants/theme.ts`)
- [ ] All 10 phases planned and documented
- [ ] Branch strategy established
- [ ] CI/CD pipelines configured

---

## Phase 2 — Core Scaffolding
- [ ] Navigation shell working (Stack + Bottom Tabs)
- [ ] All 14 screens render without errors
- [ ] Zustand store initialized with persistence
- [ ] Design system applied (colors, fonts, spacing)
- [ ] `@/` path alias working in Metro + TypeScript
- [ ] Jest + RNTL configured and baseline test passing

---

## Phase 3 — Tarot Engine
- [ ] All 78 tarot cards with meanings loaded
- [ ] All 9 spread configurations defined
- [ ] Card shuffle algorithm implemented
- [ ] Daily card draw (date-seeded) working
- [ ] Card flip animation implemented
- [ ] Reading result displayed with card image + meaning

---

## Phase 4 — AI Integration
- [ ] HuggingFace API client implemented
- [ ] Local fallback for all AI features
- [ ] Tarot interpretation generation works offline
- [ ] Dream interpretation works offline
- [ ] Compatibility analysis works offline
- [ ] API key loaded from `.env` securely

---

## Phase 5 — Monetization
- [ ] `expo-in-app-purchases` integrated
- [ ] All 4 subscription tiers configured in App Store Connect
- [ ] All 4 subscription tiers configured in Google Play Console
- [ ] `canUseSpread()` / `canAccessFeature()` enforced on all screens
- [ ] `UpgradePrompt` shown when feature is locked
- [ ] Promo codes functional
- [ ] Referral system implemented
- [ ] AdMob banner ads on free tier screens
- [ ] Interstitial ads between readings (free tier)
- [ ] IAP purchase flow tested in sandbox

---

## Phase 6 — All Screens Complete
- [ ] OnboardingScreen (name, zodiac sign, goals)
- [ ] HomeScreen (daily card, streak, quick actions)
- [ ] DailyCardScreen (date-seeded daily draw)
- [ ] SpreadSelectionScreen (all spreads with tier badges)
- [ ] NewReadingScreen (question input + card draw)
- [ ] ReadingResultScreen (cards + AI interpretation)
- [ ] CardDetailScreen (full card meaning + history)
- [ ] JournalScreen (saved readings, notes, favorites)
- [ ] HoroscopeScreen (12 signs, daily/weekly)
- [ ] DreamInterpretationScreen (AI dream analysis)
- [ ] CompatibilityScreen (two-sign analysis)
- [ ] ProfileScreen (user info, streak, stats)
- [ ] SubscriptionScreen (tier comparison + IAP)
- [ ] SettingsScreen (notifications, theme, data)

---

## Phase 7 — Notifications & Engagement
- [ ] Push notification permissions requested
- [ ] Daily card reminder (configurable time)
- [ ] Streak maintenance notification
- [ ] Weekly horoscope notification
- [ ] Local notifications working on iOS + Android
- [ ] Notification preferences in SettingsScreen

---

## Phase 8 — Testing & QA
- [ ] Unit tests: store actions (>90% coverage)
- [ ] Unit tests: monetization logic (>90% coverage)
- [ ] Unit tests: AI service fallbacks
- [ ] Unit tests: tarot data integrity
- [ ] Integration tests: all 14 screens render
- [ ] Integration tests: navigation flows
- [ ] Integration tests: reading end-to-end flow
- [ ] Overall test coverage > 80%
- [ ] No TypeScript errors (`npm run typecheck`)
- [ ] No ESLint errors (`npm run lint`)
- [ ] Manual QA on iOS simulator
- [ ] Manual QA on Android emulator

---

## Phase 9 — CI/CD & Store Prep
- [ ] GitHub Actions CI passing (lint, test, typecheck)
- [ ] EAS build `preview` profile working (Android APK)
- [ ] EAS build `preview` profile working (iOS simulator)
- [ ] EAS build `production` profile working (Android AAB)
- [ ] EAS build `production` profile working (iOS IPA)
- [ ] App Store Connect app created
- [ ] Google Play Console app created
- [ ] App icon (1024×1024) created
- [ ] Splash screen created
- [ ] App screenshots (6.7", 6.1", iPad) created
- [ ] App Store description written (ASO-optimized)
- [ ] Google Play description written (ASO-optimized)
- [ ] Privacy policy URL live
- [ ] Terms of service URL live
- [ ] Age rating questionnaire completed
- [ ] Content advisory completed
- [ ] Subscription pricing configured in both stores

---

## Phase 10 — Launch & Growth
- [ ] App submitted to App Store for review
- [ ] App submitted to Google Play for review
- [ ] App Store approved
- [ ] Google Play approved
- [ ] Analytics tracking live (Expo Analytics or custom)
- [ ] Crash reporting configured (Sentry or similar)
- [ ] Social media accounts created (@StarzNakedTarot)
- [ ] Launch announcement posts drafted
- [ ] Press kit created
- [ ] ASO keywords researched and applied
- [ ] First review solicitation in-app configured
- [ ] Support email configured

---

## Post-Launch (30-day)
- [ ] Monitor crash-free rate (target: >99.5%)
- [ ] Monitor Day-7 retention (target: >30%)
- [ ] Respond to all App Store reviews
- [ ] Address any critical bugs
- [ ] First update submitted within 2 weeks

---

*Last updated: 2026-08-04*
