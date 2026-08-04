# Phase 6 — All Screens Complete
## Status: 🔲 Pending

---

## Objectives

- All 14 screens fully implemented with real data and interactions
- Consistent UI/UX applying the design system throughout
- All navigation flows working end-to-end

---

## Screen Checklist

### OnboardingScreen
- [ ] Name input
- [ ] Zodiac sign picker (12 signs)
- [ ] Reading goals multi-select (guidance, insight, fun, spiritual growth)
- [ ] Notification permission request
- [ ] Creates user profile in store
- [ ] Only shown once (`hasCompletedOnboarding`)

### HomeScreen
- [ ] Daily card preview (tappable → DailyCardScreen)
- [ ] Current streak display with fire icon
- [ ] Quick action buttons (New Reading, Horoscope, Journal, Dream)
- [ ] Recent readings list (last 3)
- [ ] AdMob banner (free tier)
- [ ] Greeting with user's name

### DailyCardScreen
- [ ] Date-seeded card (consistent all day)
- [ ] Full card illustration
- [ ] Card name + keywords
- [ ] Upright meaning (full text)
- [ ] Reflection prompt
- [ ] Journal this card shortcut
- [ ] Streak updated on view

### SpreadSelectionScreen
- [ ] Grid of all 9 spreads
- [ ] Each spread: name, card count, description
- [ ] Locked spreads: tier badge + lock icon
- [ ] Tap locked → UpgradePrompt
- [ ] Tap unlocked → NewReadingScreen (spread pre-selected)

### NewReadingScreen
- [ ] Spread type shown (from navigation params)
- [ ] Optional question text input
- [ ] Card back images in spread layout
- [ ] "Draw Cards" button
- [ ] Loading state during shuffle/draw
- [ ] Navigate to ReadingResultScreen with cards

### ReadingResultScreen
- [ ] All drawn cards shown in spread positions
- [ ] Position labels (e.g., "Past", "Present", "Future")
- [ ] Card name + orientation (upright/reversed)
- [ ] Brief meaning per card
- [ ] AI interpretation section (loading skeleton → text)
- [ ] Save to journal button
- [ ] Share reading button (future)
- [ ] Tap card → CardDetailScreen

### CardDetailScreen
- [ ] Large card illustration
- [ ] Card name, number, suit
- [ ] Keywords list
- [ ] Upright meaning (full)
- [ ] Reversed meaning (full)
- [ ] Element + astrological association
- [ ] "Previous readings with this card" list

### JournalScreen
- [ ] List of saved readings (sorted by date)
- [ ] Search / filter bar
- [ ] Favorite toggle per reading
- [ ] Tap reading → ReadingResultScreen (read-only)
- [ ] Delete reading with confirmation
- [ ] Entry count badge (limit indicator for free tier)

### HoroscopeScreen
- [ ] Sign picker (12 zodiac signs)
- [ ] Daily horoscope text
- [ ] Weekly summary (Basic+, else UpgradePrompt)
- [ ] Lucky number, color, stone
- [ ] Compatibility quick tip
- [ ] Refresh pulls new horoscope

### DreamInterpretationScreen (Pro+)
- [ ] Text area for dream description
- [ ] "Interpret" button
- [ ] Loading state during AI call
- [ ] Symbol extraction results
- [ ] Tarot card associations
- [ ] UpgradePrompt if not Pro+

### CompatibilityScreen (Pro+)
- [ ] Sign 1 picker
- [ ] Sign 2 picker
- [ ] Compatibility score (visual)
- [ ] Relationship narrative (AI)
- [ ] Relevant tarot cards for dynamic
- [ ] UpgradePrompt if not Pro+

### ProfileScreen
- [ ] User name + zodiac sign
- [ ] Streak stats (current, longest)
- [ ] Total readings count
- [ ] Referral code + share button
- [ ] Referral count + reward progress
- [ ] Current subscription tier badge
- [ ] "Upgrade" CTA (if not Elite)

### SubscriptionScreen
- [ ] Tier comparison (Free / Basic / Pro / Elite)
- [ ] Monthly / Annual toggle with savings badge
- [ ] "Most Popular" on Pro
- [ ] Purchase button → IAP
- [ ] Restore Purchases
- [ ] Promo code entry
- [ ] Current plan highlighted

### SettingsScreen
- [ ] Notification toggle + time picker
- [ ] Daily card reminder setting
- [ ] Clear journal data (with confirmation)
- [ ] Reset onboarding
- [ ] Privacy policy link
- [ ] Terms of service link
- [ ] App version display
- [ ] Feedback / support email link

---

## Exit Criteria

- [ ] All 14 screens render without errors
- [ ] Navigation between all screens works
- [ ] No placeholder "TODO" text visible
- [ ] Design system (theme.ts) applied consistently
- [ ] Tested on iOS simulator and Android emulator

---

*Phase Owner: AI Agent | Depends on: Phase 5*
