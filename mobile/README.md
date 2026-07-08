# Starz Naked Tarot - Mobile App

## 🌟 Overview

A modern, AI-powered tarot reading mobile application built with **Expo SDK 52**, **React Native**, and **TypeScript**. Features daily tarot cards, multiple spreads, AI interpretations, horoscopes, dream analysis, and compatibility readings — all with a beautiful dark mystical design.

## 📱 Features

### Core Tarot
- **78-card deck** with full Major and Minor Arcana
- **8 spread types**: Single Card, Three Card, Past-Present-Future, Relationship, Career, Horseshoe, Celtic Cross, Astrological
- **Daily Card** with reveal animation
- **Card details** with upright/reversed meanings, keywords, elements, planets

### AI-Powered Insights
- **HuggingFace Integration** (free tier: 10k requests/month)
- **Personalized interpretations** based on question, mood, and card positions
- **Dream interpretation** with symbol analysis
- **Compatibility readings** between zodiac signs
- **Daily horoscope** with AI cosmic insights
- **Local fallback** for all AI features (works offline)

### Astrology
- **12 zodiac signs** with daily horoscopes
- **Love, career, health, overview** tabs
- **Lucky numbers, colors, compatibility**
- **Compatibility checker** between any two signs

### Journal & Tracking
- **Save unlimited readings** (tier-based)
- **Add personal notes** to any reading
- **Favorite readings** for quick access
- **Search and filter** journal entries
- **Streak tracking** for daily practice

### Monetization
- **4-tier subscription**: Free, Basic ($9.99), Pro ($29.99), Elite ($99.99)
- **Ad-supported free tier** with upgrade prompts
- **Promo code system** for marketing campaigns
- **Referral system** with mutual rewards
- **Master access codes** for owner/team

### Technical
- **Offline-first** with full functionality without internet
- **Push notifications** for daily reminders and streaks
- **Expo SDK 52** with New Architecture support
- **Zustand** state management with AsyncStorage persistence
- **Deep linking** support
- **Error boundaries** for graceful crash recovery

## 🚀 Quick Start

### Prerequisites
- Node.js >= 20
- npm >= 9
- Expo CLI: `npm install -g eas-cli`
- iOS: Xcode (Mac only)
- Android: Android Studio

### Installation

```bash
# Clone the repository
git clone https://github.com/michellemcbean5-droid/Starznakedtarot.git
cd Starznakedtarot/mobile

# Install dependencies
npm install

# Start development server
npx expo start
```

### Environment Setup

Create `.env` file in `mobile/` directory:
```
HUGGINGFACE_API_KEY=your_key_here
```

> **Note**: The app works fully without an API key using local AI fallbacks.

## 📦 Build & Deploy

### Development Build
```bash
eas build --profile development --platform ios
eas build --profile development --platform android
```

### Preview (Internal Testing)
```bash
eas build --profile preview --platform ios
eas build --profile preview --platform android
```

### Production (App Stores)
```bash
eas build --profile production --platform ios
eas build --profile production --platform android
```

### Submit to Stores
```bash
eas submit --platform ios --profile production
eas submit --platform android --profile production
```

## 🧪 Testing

```bash
# Run all tests
cd mobile && npm test

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

## 📁 Project Structure

```
mobile/
├── src/
│   ├── App.tsx                 # Root component
│   ├── ai/
│   │   └── huggingface.ts      # AI integration
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── LoadingSkeleton.tsx
│   │   └── UpgradePrompt.tsx
│   ├── constants/
│   │   ├── tarotData.ts        # 78 cards, spreads, horoscopes
│   │   └── theme.ts            # Design system
│   ├── hooks/
│   │   └── index.ts            # Custom React hooks
│   ├── monetization/
│   │   └── subscription.ts     # Tier logic, promo codes
│   ├── navigation/
│   │   └── index.tsx           # Stack + Tab navigators
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── DailyCardScreen.tsx
│   │   ├── NewReadingScreen.tsx
│   │   ├── ReadingResultScreen.tsx
│   │   ├── JournalScreen.tsx
│   │   ├── HoroscopeScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   ├── SubscriptionScreen.tsx
│   │   ├── OnboardingScreen.tsx
│   │   ├── DreamInterpretationScreen.tsx
│   │   ├── CompatibilityScreen.tsx
│   │   ├── SpreadSelectionScreen.tsx
│   │   └── CardDetailScreen.tsx
│   ├── services/
│   │   └── notifications.ts    # Push notifications
│   ├── store/
│   │   └── index.ts            # Zustand store
│   └── types/
│       └── index.ts            # TypeScript types
├── tests/                       # Test suite
├── app.json                     # Expo config
├── eas.json                     # Build profiles
└── package.json                 # Dependencies
```

## 🎨 Design System

- **Colors**: Deep purples (`#9D4EDD`), gold accents (`#FFD700`), dark backgrounds (`#0F0F1A`)
- **Typography**: System fonts with clear hierarchy
- **Spacing**: 4px grid system
- **Shadows**: Layered depth for cards and buttons
- **Animations**: Spring physics for card reveals, fade transitions

## 🔧 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Expo SDK | 52 | Cross-platform framework |
| React Native | 0.76 | Native UI |
| TypeScript | 5.3 | Type safety |
| Zustand | 5.0 | State management |
| React Navigation | 7.0 | Navigation |
| Jest | 29.7 | Testing |
| HuggingFace API | Free | AI text generation |

## 📚 Documentation

- [Architecture](docs/architecture.md) - System design and data flow
- [API Reference](docs/api-reference.md) - All integrated APIs
- [Monetization](docs/monetization.md) - Subscription tiers and pricing
- [Competitor Analysis](docs/competitor-analysis.md) - Market research
- [User Simulation](docs/user-simulation.md) - 5 persona optimization
- [Store Deployment](docs/store-deployment.md) - App store submission guide
- [Privacy Policy](docs/privacy-policy.md) - GDPR/CCPA compliant
- [Terms of Service](docs/terms-of-service.md) - Legal terms

## 📝 License

MIT License - see [LICENSE](../LICENSE) file.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Run tests: `npm test`
4. Run lint: `npm run lint`
5. Submit a pull request

## 📧 Support

- In-app: Settings → Contact Support
- Email: support@starznakedtarot.com

---

Built with ❤️ and a touch of cosmic magic ✨
