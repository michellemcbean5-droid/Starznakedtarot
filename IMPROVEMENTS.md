# Starz Naked Tarot — Improvement Pass: FINAL REPORT

STATUS: IMPLEMENTED AND VERIFIED on Dec 29, 2026, after Michelle's explicit
go-ahead ("Yes — process all my repos fully"). Nothing was pushed to GitHub.
Patch: ~/workspace/apps-build/starznakedtarot.patch (36 files, excludes the
locally generated mobile/package-lock.json, which exists in the worktree).

## Baseline vs final (honest)

As found:
- Typecheck: NOT RUNNABLE for mobile. mobile/tsconfig.json did not exist,
  so `tsc` climbed into the WEB app's root tsconfig and produced 149 error
  lines, all in ../src (web). Mobile type errors were invisible.
- Jest: 5/5 suites failed to run, 0 tests executed (setup mock could not
  resolve @react-native-community/netinfo; expo transform errors behind it).

After infrastructure fixes only (items 18-23), the true baseline was:
- Jest: 58/58 tests passing, 5/5 suites.
- tsc (new mobile tsconfig): ~30 errors across 14 files (navigation
  "never" args, missing Alert import, missing tarotData type imports,
  SDK 52 notification trigger types, Horoscope focus type, implicit anys).

Final:
- `tsc --noEmit`: exit 0, zero errors.
- Jest: 6/6 suites, 74/74 tests pass (58 pre-existing + 16 new provider tests).
- ESLint (new mobile config): runs, 0 errors, 16 warnings (pre-existing
  hook-dependency and `any`-cast warnings in analytics/Button/Onboarding).

## What the app is

- Web: React 18 + Vite static site at repo root (not a Play candidate).
- Mobile (the Play candidate): Expo SDK 52 / RN 0.76 / TypeScript in
  mobile/. Name "Starz Naked Tarot", Android package com.starznakedtarot.app,
  version 1.0.0 / versionCode 1, eas.json + fastlane present, 78-card deck,
  8 spreads, 14 screens, 4 tiers (Free / $9.99 / $29.99 / $99.99).

## The 10-API layer (built as designed)

New mobile/src/ai/providers.ts: config-driven registry of 10 providers in
priority order — OpenAI, Anthropic Claude, Google Gemini, Mistral, Groq,
DeepSeek, Cohere, HuggingFace, Stability AI (image), Replicate. Keys are
read ONLY from Constants.expoConfig.extra (OPENAI_API_KEY, etc., plus
optional per-provider model overrides); nothing is hardcoded. generateText()
tries configured providers in order with a per-attempt AbortController
timeout; network errors, non-200s and empty completions fall through; total
failure returns null so the existing local generators answer — offline-first
behavior preserved. huggingface.ts keeps every public signature; its five
smart features (tarot, horoscope, dream, compatibility, affirmation) now
route through the layer. analyzeMood still uses the HF sentiment model
directly (not a text-generation call). New mobile/src/ai/index.ts barrel.
New tests/ai-providers.test.ts: 16 tests, fetch mocked.

## Final numbered improvement list (68)

### AI providers (17)
1. OpenAI provider integration (chat completions).
2. Anthropic Claude provider integration (messages API).
3. Google Gemini provider integration (generateContent).
4. Mistral AI provider integration (OpenAI-compatible adapter).
5. Groq provider integration (OpenAI-compatible adapter).
6. DeepSeek provider integration (OpenAI-compatible adapter).
7. Cohere provider integration (v2 chat).
8. HuggingFace folded into the registry as provider #8 (was one-off code).
9. Stability AI image provider + generateImage() returning data URIs.
10. Replicate provider integration (text + image via models predictions API).
11. Priority-order fallback chain across providers, ending in local generation.
12. Per-attempt AbortController timeout so a hung provider cannot stall the chain.
13. Keys/models read only from expo config extra at call time; zero hardcoded keys; per-provider model overrides supported.
14. All five smart features rewired from HF-only to the multi-provider layer with public signatures preserved (no screen changes).
15. getAIStatus()/isAIAvailable() now report all configured providers (new `providers` list).
16. New src/ai/index.ts barrel exporting the full AI surface.
17. New tests/ai-providers.test.ts — 16 tests covering registry, no-key path, fall-through on reject/non-200/empty, first-success short-circuit, adapter request shapes, Stability text-skip and image data URI.

### Build/test infrastructure (6)
18. Created missing mobile/tsconfig.json (strict, @/ paths) — typecheck no longer climbs into the web app.
19. Added missing @react-native-community/netinfo@11.4.1 dependency — its absence broke useNetworkStatus and every Jest suite.
20. Fixed Jest transformIgnorePatterns (expo-modules-core + expo-* packages) — suites crashed on untransformed ESM.
21. Mocked @expo/vector-icons in tests/setup.ts — HomeScreen suite crashed on expo-asset native proxies.
22. Created missing mobile/.eslintrc.js — lint previously loaded the web app's config and died; now runs with 0 errors.
23. tests/setup.ts: typed __TEST__ global assignment (was a tsc error).

### Pre-existing bug fixes (12)
24. Registered missing NewReading and DailyCard routes in the stack navigator + param list — "Begin Reading" and Home's "Daily Card" navigated to routes that did not exist.
25. Typed navigation via merged stack+tab RootParamList augmentation (src/navigation/types.ts) — ~25 tsc errors eliminated; bad route names are now compile errors.
26. SubscriptionScreen: imported Alert (used 4x, never imported — guaranteed crash on plan select / code apply).
27. tarotData.ts: added missing type imports (TarotCard, SpreadConfig, SubscriptionPlan, PromoCode, DailyHoroscope).
28. notifications.ts: daily/weekly triggers migrated to SDK 52 CalendarTriggerInput with SchedulableTriggerInputTypes.CALENDAR.
29. notifications.ts: setupNotificationHandler navigationRef typed (was `any`); payload data narrowed before use.
30. HoroscopeScreen: AI focus bug fixed — 'overview' tab passed an invalid focus and tab switches never regenerated the insight; overview maps to 'general', effect depends on active tab.
31. HoroscopeScreen: loading state was set but never rendered — "Consulting the stars…" indicator now shows.
32. NewReadingScreen: current card was invisible during reveal (fadeAnim stuck at 0 until completion) — each reveal now animates in.
33. App.tsx: store.updateStreak() was never called anywhere — streak could never advance; now runs on launch and on foreground return.
34. ReadingResultScreen: delete was instant/irreversible — now confirms first, matching JournalScreen.
35. SubscriptionScreen: removed nested TouchableOpacity (plan card wrapped its own button); card is a View, button is the single press target.

### Stub features completed (4)
36. NewReadingScreen Share button (was an empty function) — shares spread, cards and interpretation.
37. NewReadingScreen save-at-limit was a silent no-op — now explains the limit and offers upgrade.
38. SettingsScreen "Share App" (was an empty stub) — opens the system share sheet.
39. SettingsScreen "Reminder Time" (was alert-only) — cycles preset times, persists, and reschedules the daily reminder when enabled.

### Code health / dedupe (11)
40. Fisher-Yates shuffle (src/utils/daily.ts) replaces the biased sort-based shuffle in NewReadingScreen.
41. Daily card/seed logic deduplicated into src/utils/daily.ts (getDailyCard/getDailySeed) — was copied in HomeScreen and DailyCardScreen.
42. Zodiac metadata deduplicated into src/constants/zodiac.ts — was copied in HoroscopeScreen, CompatibilityScreen, and a third element table in huggingface.ts.
43. SpreadSelectionScreen uses shared MOODS from tarotData instead of a local duplicate.
44. Store addReading ignores duplicate ids (double-tap save could duplicate journal entries and inflate counts).
45. Store applyPromoCode no longer records the same code twice.
46. processReferral validates the full STARZ-XXXXXX format instead of any "STARZ-" prefix.
47. getUpgradePrompt('ads') returned empty title/message/cta for paid tiers — now returns a real prompt.
48. hooks useBackHandler: runtime require('react-native') replaced with a normal BackHandler import (lint error).
49. Dead code removed: unused defaultUser + PromoCode import (store), TAROT_DECK imports (Journal/ReadingResult), Platform import (notifications), subscriptionTier selector (SpreadSelection), ZODIAC_SIGNS/calculateAnnualSavings imports (Subscription), fireEvent import (HomeScreen.test).
50. OnboardingScreen scroll handler typed (NativeSyntheticEvent<NativeScrollEvent>) instead of `any`.

### Accessibility (16)
51. Button: accessibilityRole/Label/State (disabled, busy) + ActivityIndicator spinner while loading instead of label swap.
52. UpgradePrompt: CTA + dismiss labeled in all three variants (dismiss was an unlabeled icon).
53. ErrorFallback retry was a View with onTouchEnd — now a real TouchableOpacity button.
54. HomeScreen: labels on daily card, all four quick actions, upgrade banner.
55. DailyCardScreen: blank null return replaced with LoadingSpinner; reveal + details actions labeled.
56. NewReadingScreen: reveal/complete button has a dynamic accessibility label.
57. JournalScreen: favorite/delete/clear-search labeled; filter tabs expose selected state; search input labeled.
58. ReadingResultScreen: back/favorite/share labeled; card rows announce name, position, orientation.
59. Compatibility + Horoscope: sign selectors and tabs expose selected state.
60. SpreadSelection: spread cards announce name/card count/locked; mood buttons expose selected; question input labeled; mood re-tap now toggles off.
61. DreamInterpretation: dream input labeled; interpret button exposes disabled/busy.
62. ProfileScreen: empty-name save blocked with alert; promo/referral Apply disable on empty input; zodiac + edit/save expose state/labels.
63. SubscriptionScreen: billing toggle + plan buttons expose selected state/labels; promo Apply disables on empty input.
64. SettingsScreen: rows announce label + current value.
65. OnboardingScreen: Skip and Next/Get Started labeled.
66. CardDetailScreen: back button labeled.

### Keys & performance (2)
67. Index keys replaced with stable ids (Journal/Home/ReadingResult card lists, Compatibility/Dream history, Subscription features, CardDetail keywords, Onboarding steps).
68. JournalScreen filtered list memoized with useMemo (was recomputed every render).

## Changed files (36 in patch)

New: mobile/tsconfig.json, mobile/.eslintrc.js, mobile/src/ai/providers.ts,
mobile/src/ai/index.ts, mobile/src/constants/zodiac.ts,
mobile/src/navigation/types.ts, mobile/src/utils/daily.ts,
mobile/tests/ai-providers.test.ts.
Modified: mobile/package.json (+netinfo dep, jest transform pattern),
mobile/src/App.tsx, mobile/src/ai/huggingface.ts,
mobile/src/components/{Button,LoadingSkeleton,UpgradePrompt}.tsx,
mobile/src/constants/tarotData.ts, mobile/src/hooks/index.ts,
mobile/src/monetization/subscription.ts, mobile/src/navigation/index.tsx,
mobile/src/screens/{CardDetail,Compatibility,DailyCard,DreamInterpretation,
Home,Horoscope,Journal,NewReading,Onboarding,Profile,ReadingResult,
Settings,SpreadSelection,Subscription}Screen.tsx,
mobile/src/services/notifications.ts, mobile/src/store/index.ts,
mobile/tests/HomeScreen.test.tsx, mobile/tests/setup.ts.
Also generated locally (not in patch): mobile/package-lock.json.

## Flags for Michelle / parent agent (unchanged, need her input)

- AdMob: app.json still ships Google Mobile Ads TEST app IDs
  (ca-app-pub-3940256099942544~3347511713 Android / ~1458002511 iOS).
  They MUST be replaced with her real AdMob app IDs before a monetized
  release. Not changed — no real IDs exist in the repo and inventing
  them would be wrong.
- EAS projectId: app.json extra.eas.projectId is still the placeholder
  string "starznakedtarot-mobile-project", not a UUID. An EAS build
  will require real project linking under her Expo account.
- Missing build assets: app.json references ./assets/icon.png,
  splash.png, adaptive-icon.png and favicon.png, but the repo has NO
  assets/ folder (also no babel.config.js / metro.config.js). An EAS
  build will fail until icon/splash artwork is added.
- Play Billing: react-native-iap / react-native-purchases are
  dependencies, but in-app purchase is not wired — SubscriptionScreen
  still shows its original "Coming Soon" alert for paid plans. The
  4-tier gating logic itself is fully implemented and tested.
- Lint: 16 warnings remain (pre-existing exhaustive-deps and `any`
  icon-name casts); 0 errors.
