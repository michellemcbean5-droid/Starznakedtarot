# Store Deployment Guide

## Starz Naked Tarot - Mobile App Store Submission

---

## Prerequisites

- [ ] Apple Developer Account ($99/year)
- [ ] Google Play Developer Account ($25 one-time)
- [ ] Expo Account (free)
- [ ] EAS CLI installed: `npm install -g eas-cli`
- [ ] GitHub repository with code pushed

---

## Step 1: Environment Setup

### Configure EAS
```bash
cd mobile
eas login  # Login with Expo account
eas build:configure  # Generate eas.json (already created)
```

### Update app.json
- Ensure `bundleIdentifier` and `package` are unique
- Update `version` and `buildNumber`/`versionCode` for each release
- Add proper `icon` and `splash` images

### Environment Variables
Create `.env` file (never commit):
```
HUGGINGFACE_API_KEY=your_key_here
```

---

## Step 2: Build with EAS

### Development Build
```bash
eas build --profile development --platform android
eas build --profile development --platform ios
```

### Preview Build (Internal Testing)
```bash
eas build --profile preview --platform android  # APK
eas build --profile preview --platform ios  # Simulator or device
```

### Production Build
```bash
eas build --profile production --platform android  # AAB for Play Store
eas build --profile production --platform ios  # IPA for App Store
```

---

## Step 3: App Store (iOS)

### 3.1 App Store Connect Setup
1. Go to [App Store Connect](https://appstoreconnect.apple.com)
2. Create new app with bundle ID `com.starznakedtarot.app`
3. Fill in app information

### 3.2 Required Assets
- **App Icon**: 1024x1024 PNG (no transparency)
- **Screenshots**: iPhone 6.7", 6.5", 5.5", iPad Pro (12.9") - 3-5 each
- **App Preview Video**: Optional, 15-30 seconds

### 3.3 Store Metadata
```
Title: Starz Naked Tarot - Daily Tarot & Astrology
Subtitle: AI-Powered Tarot Readings & Horoscopes

Description:
Discover the ancient wisdom of tarot through a modern, intuitive experience. 

✨ Features:
• Daily Tarot Card - Start each day with cosmic guidance
• 8 Powerful Spreads - From Single Card to Celtic Cross
• AI-Powered Interpretations - Personalized insights using advanced AI
• Daily Horoscope - 12 zodiac signs with detailed forecasts
• Dream Interpretation - Uncover the hidden meaning of your dreams
• Compatibility Readings - Explore cosmic connections
• Reading Journal - Save and track your tarot journey
• Offline Support - Read anywhere, anytime
• Streak Tracking - Build your daily practice habit

Whether you're a beginner or experienced reader, Starz Naked Tarot offers:
• Beautiful, dark-themed mystical design
• 78 fully illustrated tarot cards with detailed meanings
• Upright and reversed card interpretations
• Element, planet, and zodiac associations
• Personalized questions and mood-based readings
• Share readings with friends

Free Tier Includes:
• Single Card and Three Card spreads
• Daily card draw
• Basic horoscope
• Save up to 3 readings

Upgrade to Starz Basic, Pro, or Elite for:
• Advanced spreads (Celtic Cross, Astrological)
• AI-powered personalized interpretations
• Unlimited journal entries
• Dream interpretation
• Compatibility readings
• Ad-free experience

Keywords: tarot, astrology, horoscope, daily card, tarot reading, psychic, spiritual, zodiac, dream interpretation, compatibility, tarot journal, divination, fortune telling, new age, meditation, mindfulness

Privacy Policy URL: https://starznakedtarot.com/privacy
Terms of Service URL: https://starznakedtarot.com/terms
Support URL: https://starznakedtarot.com/support
Marketing URL: https://starznakedtarot.com
```

### 3.4 Submit to App Store
```bash
eas submit --platform ios --profile production
```
Or manually upload IPA via Transporter app.

---

## Step 4: Google Play Store (Android)

### 4.1 Google Play Console Setup
1. Go to [Google Play Console](https://play.google.com/console)
2. Create new app with package name `com.starznakedtarot.app`
3. Fill in store listing

### 4.2 Required Assets
- **App Icon**: 512x512 PNG
- **Feature Graphic**: 1024x500 PNG
- **Screenshots**: Phone (16:9 or 9:16), 7-inch tablet, 10-inch tablet - 2-8 each
- **Promo Video**: Optional, YouTube URL

### 4.3 Store Listing
Use same metadata as iOS (adapted for Google Play's 80 character title limit):
```
Title: Starz Naked Tarot - AI Tarot & Horoscope
Short Description: Daily tarot readings, horoscopes & AI-powered insights
Full Description: [Same as iOS]
```

### 4.4 Content Rating
- Complete content rating questionnaire
- Category: Lifestyle / Entertainment
- Content rating: Everyone (no violence, no mature content)

### 4.5 Submit to Play Store
```bash
eas submit --platform android --profile production
```
Or manually upload AAB to Play Console.

---

## Step 5: Post-Launch

### Monitoring
- [ ] Set up Sentry for crash reporting
- [ ] Monitor App Store / Play Store reviews
- [ ] Track analytics with PostHog
- [ ] Monitor subscription conversion rates

### Updates
- [ ] Use EAS Update for OTA updates (bug fixes, minor features)
- [ ] Submit new builds for major updates
- [ ] Maintain version changelog

### Marketing
- [ ] Social media daily cards (Instagram, TikTok)
- [ ] Influencer partnerships
- [ ] Referral program promotion
- [ ] Seasonal campaigns (full moon, solstice)

---

## Automated Deployment (GitHub Actions)

The repository includes `.github/workflows/mobile-ci.yml` which:
1. Runs tests on every push
2. Runs linting and type checking
3. Builds Android and iOS on merge to main

### Required Secrets
Set these in GitHub repository settings:
- `EXPO_TOKEN` - Expo access token
- `GOOGLE_SERVICE_ACCOUNT_JSON` - For Play Store upload (optional)
- `APP_STORE_CONNECT_API_KEY` - For App Store upload (optional)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails | Check `eas.json` profiles, ensure app.json is valid |
| iOS signing issues | Use EAS managed credentials or upload certificates |
| Android keystore | Let EAS generate or upload existing keystore |
| Rejected for metadata | Ensure all required fields filled, no placeholder text |
| Rejected for content | Tarot is generally acceptable; ensure no gambling mechanics |
| OTA update fails | Check runtime version policy in app.json |
