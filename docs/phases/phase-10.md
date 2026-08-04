# Phase 10 — Launch & Growth
## Status: 🔲 Pending

---

## Objectives

- Submit app to both stores and achieve approval
- Execute launch marketing strategy
- Establish analytics, crash reporting, and support channels
- Lay groundwork for post-launch growth loop

---

## Tasks

### Store Submission
- [ ] Submit iOS app to App Store for review
- [ ] Submit Android app to Google Play for review
- [ ] Address any App Store rejection feedback
- [ ] Address any Play Store rejection feedback
- [ ] App Store approved and live
- [ ] Google Play approved and live
- [ ] App live in at least one region (start with US)

### Analytics & Monitoring
- [ ] Expo Analytics or custom event tracking integrated
- [ ] Track key events:
  - `app_open`
  - `onboarding_complete`
  - `reading_started` (with spread type)
  - `reading_completed`
  - `ai_interpretation_viewed`
  - `subscription_screen_viewed`
  - `purchase_started`
  - `purchase_completed` (with tier + period)
  - `promo_code_applied`
  - `dream_interpreted`
  - `compatibility_viewed`
- [ ] Crash reporting configured (Sentry or Expo crash reports)
- [ ] Performance monitoring (app launch time)
- [ ] Dashboard set up to monitor key metrics daily

### Support Infrastructure
- [ ] Support email: support@starznakedtarot.com (or similar)
- [ ] Auto-reply configured for common issues
- [ ] FAQ page or in-app help section
- [ ] App Store review response process established

### Marketing — Launch
- [ ] Social media accounts created:
  - [ ] Instagram @StarzNakedTarot
  - [ ] TikTok @StarzNakedTarot
  - [ ] X/Twitter @StarzNakedTarot
- [ ] Launch announcement posts (with app store links)
- [ ] Press kit: logo, screenshots, description, contact
- [ ] Influencer outreach list (tarot/astrology niche)
- [ ] ProductHunt submission drafted
- [ ] Reddit posts in r/tarot, r/astrology (organic)

### ASO (App Store Optimization)
- [ ] A/B test app icon (if platform supports)
- [ ] Monitor keyword rankings weekly
- [ ] Update screenshots based on conversion data
- [ ] Respond to all reviews within 48 hours
- [ ] Solicit reviews with `expo-store-review` after positive session

### In-App Review Prompt
- [ ] `expo-store-review` installed
- [ ] Prompt shown after: 3rd completed reading AND 7+ day streak
- [ ] Never shown more than once per version
- [ ] Never shown after a negative event (crash, failed purchase)

### Growth Loops
- [ ] Referral system active (from Phase 5)
- [ ] Share reading feature (screenshot with watermark)
- [ ] "Invite a friend" CTA in ProfileScreen
- [ ] Deep link for shared readings opens app

### Post-Launch 30-Day Targets

| Metric | Target |
|--------|--------|
| Downloads | 1,000 |
| DAU | 200 |
| Free → Paid conversion | 3% |
| Day-7 retention | 30% |
| App Store rating | 4.0+ |
| Monthly revenue | $500+ |
| Crash-free sessions | >99.5% |

### v1.1 Planning (post-launch)
- [ ] Analyze user feedback from reviews
- [ ] Prioritize top 3 feature requests
- [ ] Fix any critical bugs found post-launch
- [ ] Submit v1.1 update within 30 days

---

## Exit Criteria

- [ ] App live in App Store (US)
- [ ] App live in Google Play (US)
- [ ] Analytics tracking all key events
- [ ] Crash reporting active
- [ ] Social media accounts posting
- [ ] Support email monitored
- [ ] 30-day retention target tracking in place

---

*Phase Owner: AI Agent | Depends on: Phase 9*
