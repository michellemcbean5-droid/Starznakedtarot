# Phase 8 — Testing & QA
## Status: 🔲 Pending

---

## Objectives

- Achieve >80% overall test coverage
- >90% coverage on business logic (store, monetization, AI)
- All screens render without errors in test environment
- Zero TypeScript errors, zero lint errors

---

## Test Categories

### Unit Tests — Store (`tests/store.test.ts`)
- [ ] `setUser` / `updateUser` actions
- [ ] `addReading` / `deleteReading` / `toggleFavorite`
- [ ] `setSubscriptionTier` updates correctly
- [ ] `applyPromoCode` activates promo
- [ ] `updateStreak` increments on new day
- [ ] `updateStreak` resets after missed day
- [ ] `updateStreak` does not double-increment same day
- [ ] Persisted keys are correct subset

### Unit Tests — Monetization (`tests/subscription.test.ts`)
- [ ] `canAccessFeature` returns true for correct tiers
- [ ] `canAccessFeature` returns false for insufficient tiers
- [ ] `canUseSpread` gates each spread by tier
- [ ] `isSubscriptionExpired` detects expired subscription
- [ ] `isPromoExpired` detects expired promo
- [ ] Promo active overrides tier checks

### Unit Tests — Tarot Engine (`tests/tarotData.test.ts`)
- [ ] Exactly 78 cards in deck
- [ ] All card IDs unique
- [ ] All 22 Major Arcana present
- [ ] All 4 suits × 14 cards = 56 Minor Arcana
- [ ] All spread configs have valid card count
- [ ] All spreads have required tier defined

### Unit Tests — AI Service (`tests/huggingface.test.ts`)
- [ ] Falls back to local generation when API unavailable
- [ ] Handles network timeout gracefully
- [ ] Handles 5xx errors gracefully
- [ ] Local tarot interpretation returns non-empty string
- [ ] Local dream interpretation returns non-empty string
- [ ] Local compatibility analysis returns non-empty string

### Integration Tests — Screens
- [ ] All 14 screens render without throwing
- [ ] OnboardingScreen form completes and navigates to main
- [ ] SpreadSelectionScreen shows locked spreads for free tier
- [ ] ReadingResultScreen shows cards and interpretation
- [ ] JournalScreen lists readings from store
- [ ] SubscriptionScreen renders all 4 tier options

### Integration Tests — Navigation
- [ ] Stack navigates HomeScreen → NewReadingScreen → ReadingResultScreen
- [ ] Bottom tabs switch between Home / Journal / Horoscope / Profile
- [ ] UpgradePrompt "Upgrade" button navigates to SubscriptionScreen
- [ ] CardDetailScreen accessible from ReadingResultScreen

### QA Checklist
- [ ] Manual test on iOS 17 simulator
- [ ] Manual test on Android API 34 emulator
- [ ] Daily card consistent for same date
- [ ] Reading saves to journal
- [ ] Streak increments after app reopen next day
- [ ] Upgrade flow (sandbox IAP) works end-to-end
- [ ] Offline mode: all features work with airplane mode

---

## Coverage Targets

| Area | Target |
|------|--------|
| Store actions | >90% |
| Monetization logic | >90% |
| AI service | >85% |
| Tarot data | >95% |
| Screen rendering | >70% |
| Overall | >80% |

---

## Exit Criteria

- [ ] `cd mobile && npm test -- --coverage` shows >80% overall
- [ ] `cd mobile && npm run typecheck` — 0 errors
- [ ] `cd mobile && npm run lint` — 0 errors
- [ ] All integration tests green
- [ ] Manual QA sign-off on both platforms

---

*Phase Owner: AI Agent | Depends on: Phase 7*
