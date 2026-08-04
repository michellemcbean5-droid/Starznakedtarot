# Phase 9 — CI/CD & Store Preparation
## Status: 🔲 Pending

---

## Objectives

- CI pipeline fully automated (lint, test, typecheck, build)
- EAS build profiles working for all targets
- Store listings created with ASO-optimized content
- All store assets prepared (icon, screenshots, descriptions)

---

## Tasks

### GitHub Actions CI (`mobile-ci.yml`)
- [ ] Triggers on push to `main` and PRs
- [ ] Node.js 20 environment
- [ ] `cd mobile && npm ci` — install deps
- [ ] `cd mobile && npm run lint` — lint check
- [ ] `cd mobile && npm run typecheck` — type check
- [ ] `cd mobile && npm test` — run test suite
- [ ] Badge in README showing CI status

### EAS Build Configuration (`eas.json`)
- [ ] `development` profile — internal dev builds
- [ ] `preview` profile — Android APK for QA testing
- [ ] `preview` profile — iOS simulator build
- [ ] `production` profile — Android AAB (Play Store)
- [ ] `production` profile — iOS IPA (App Store)
- [ ] Environment variables configured per profile
- [ ] `HUGGINGFACE_API_KEY` in EAS secrets (not source code)
- [ ] `ADMOB_APP_ID_IOS` and `ADMOB_APP_ID_ANDROID` in EAS secrets

### App Configuration (`app.json`)
- [ ] App name: "Starz Naked Tarot"
- [ ] Bundle ID: `com.starznakedtarot.app` (iOS)
- [ ] Package: `com.starznakedtarot.app` (Android)
- [ ] Version: `1.0.0`
- [ ] Build number: `1`
- [ ] Permissions declared: notifications, camera (if needed)
- [ ] Deep link scheme: `starznakedtarot://`
- [ ] Splash screen: purple gradient with logo
- [ ] Adaptive icon for Android

### App Store Assets
- [ ] App icon 1024×1024 (no alpha, no rounded corners)
- [ ] Splash screen 2048×2732 (portrait)
- [ ] Screenshots iPhone 6.7" (3 minimum, 10 maximum)
- [ ] Screenshots iPhone 6.1" (3 minimum)
- [ ] Screenshots iPad 12.9" (if universal)
- [ ] Preview video (optional, 15–30 seconds)

### App Store Connect Setup
- [ ] App created in App Store Connect
- [ ] Privacy policy URL entered
- [ ] Support URL entered
- [ ] Age rating: 4+
- [ ] Category: Lifestyle (primary), Entertainment (secondary)
- [ ] All 8 subscription products created (4 tiers × monthly + annual)
- [ ] Subscription group created
- [ ] Subscription promotional offer configured
- [ ] App Review notes written
- [ ] Export compliance answered (no encryption)

### Google Play Console Setup
- [ ] App created in Google Play Console
- [ ] Privacy policy URL entered
- [ ] Content rating questionnaire completed
- [ ] Target audience: 18+ (or Everyone if content allows)
- [ ] Category: Lifestyle
- [ ] All 8 subscription products created
- [ ] Data safety form completed
- [ ] Play Integrity API configured (optional)

### Store Listings (ASO)
- [ ] App name (30 chars iOS / 50 chars Android):
  `Starz Naked Tarot: AI Readings`
- [ ] Subtitle (iOS, 30 chars): `Daily Cards & Horoscopes`
- [ ] Short description (Android, 80 chars)
- [ ] Full description: 4,000 chars, keyword-rich
- [ ] Keywords (iOS, 100 chars): researched tarot keywords
- [ ] Promotional text (iOS, 170 chars): rotatable

---

## Exit Criteria

- [ ] CI passes on every push to main
- [ ] `eas build --profile preview --platform android` succeeds
- [ ] `eas build --profile production --platform android` succeeds
- [ ] `eas build --profile production --platform ios` succeeds
- [ ] App Store Connect listing 100% complete
- [ ] Google Play Console listing 100% complete
- [ ] All store assets uploaded

---

*Phase Owner: AI Agent | Depends on: Phase 8*
