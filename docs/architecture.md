# Starz Naked Tarot - Architecture

## System Design Document

---

## Overview

Starz Naked Tarot is a cross-platform mobile application built with **Expo SDK 52** and **React Native**. It provides tarot readings, horoscopes, dream interpretation, and compatibility analysis with AI-powered insights.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Expo SDK 52 | Cross-platform mobile development |
| Language | TypeScript | Type-safe development |
| UI | React Native 0.76 | Native UI components |
| State Management | Zustand | Lightweight global state |
| Persistence | AsyncStorage + Zustand persist | Offline data storage |
| Navigation | React Navigation v7 | Stack + Bottom Tabs |
| AI | HuggingFace Inference API | Free AI text generation |
| Notifications | expo-notifications | Push notifications |
| Styling | Inline styles + StyleSheet | Consistent design system |
| Testing | Jest + React Native Testing Library | Unit and integration tests |

---

## Project Structure

```
mobile/
├── src/
│   ├── App.tsx                 # Root component with providers
│   ├── ai/
│   │   └── huggingface.ts      # AI integration layer
│   ├── components/
│   │   ├── Button.tsx          # Reusable button component
│   │   ├── LoadingSkeleton.tsx # Loading states + error fallback
│   │   └── UpgradePrompt.tsx   # Monetization prompts
│   ├── constants/
│   │   ├── tarotData.ts        # 78-card deck, spreads, horoscopes
│   │   └── theme.ts            # Colors, typography, spacing, shadows
│   ├── hooks/
│   │   └── index.ts            # Custom React hooks
│   ├── monetization/
│   │   └── subscription.ts     # Tier logic, promo codes, referrals
│   ├── navigation/
│   │   └── index.tsx           # Stack + Bottom Tab navigators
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
│   │   └── notifications.ts    # Push notification management
│   ├── store/
│   │   └── index.ts            # Zustand store with persistence
│   └── types/
│       └── index.ts            # TypeScript interfaces
├── tests/                       # Test suite
├── app.json                     # Expo configuration
├── eas.json                     # EAS build profiles
├── package.json                 # Dependencies
└── .github/workflows/            # CI/CD pipelines
```

---

## Data Flow

```
User Action
    ↓
Screen Component
    ↓
Zustand Store (state update)
    ↓
AsyncStorage (persistence)
    ↓
UI Re-render
```

### AI Flow
```
User Request (reading, dream, etc.)
    ↓
AI Service (huggingface.ts)
    ↓
HuggingFace API (if key available)
    ↓
Local Fallback (if API fails/unavailable)
    ↓
Result stored in Zustand
    ↓
UI Display
```

---

## State Management

### Zustand Store Structure
```typescript
interface AppStore {
  user: UserProfile | null;
  readings: TarotReading[];
  subscriptionTier: SubscriptionTier;
  subscriptionExpiry: number | null;
  isPromoActive: boolean;
  appliedPromoCodes: string[];
  aiInsights: AIInsight[];
  horoscopes: Record<string, DailyHoroscope>;
  streakDays: number;
  lastActiveDate: string | null;
  referralCount: number;
}
```

### Persistence
- Zustand `persist` middleware with AsyncStorage
- Partial persistence (excludes loading states, temporary data)
- Automatic hydration on app launch

---

## Navigation Architecture

```
NavigationContainer
└── Stack Navigator
    ├── OnboardingScreen (conditional)
    └── MainTabs (Bottom Tab Navigator)
        ├── HomeTab (HomeScreen)
        ├── JournalTab (JournalScreen)
        ├── HoroscopeTab (HoroscopeScreen)
        └── ProfileTab (ProfileScreen)
    ├── ReadingResultScreen
    ├── CardDetailScreen
    ├── SubscriptionScreen (modal)
    ├── DreamInterpretationScreen
    ├── CompatibilityScreen
    └── SpreadSelectionScreen
```

---

## Monetization Architecture

### 4-Tier System
```
Free → Basic → Pro → Elite
 $0    $9.99   $29.99  $99.99
```

### Feature Gating
- Each spread has `requiredTier` in config
- `canUseSpread()` checks current tier against requirement
- Promo codes can temporarily upgrade tier
- Master codes unlock Elite permanently

### Revenue Streams
1. **Subscriptions** (Primary) - Monthly/Yearly via IAP
2. **Ads** (Free tier only) - AdMob banners + interstitials
3. **Referrals** - Organic growth with rewards
4. **Promo Codes** - Marketing campaigns

---

## AI Integration

### HuggingFace Models
| Model | Purpose | Fallback |
|-------|---------|----------|
| Mistral-7B-Instruct | Tarot interpretations | Rule-based local generation |
| Twitter-RoBERTa | Mood sentiment analysis | N/A |
| BART-Large-MNLI | Text classification | N/A |
| BART-Large-CNN | Summarization | N/A |
| RoBERTa-SQuAD2 | Q&A | N/A |
| MiniLM-L6 | Embeddings | N/A |

### API Strategy
- Free tier: 10,000 requests/month
- Local fallback for all features
- Zero-cost operation without API key

---

## Offline Strategy

### Cached Data
- All 78 tarot cards with meanings
- All 12 horoscope templates
- All spread configurations
- User readings (via AsyncStorage)
- User profile and preferences

### Offline Behavior
- Full tarot readings work offline
- AI falls back to local generation
- Horoscopes use template + date seed
- Journal fully functional offline
- Sync when connection restored

---

## Security

### Data Storage
- All data stored locally on device
- No server-side database
- No personal data collection
- AsyncStorage encrypted by OS

### Secrets
- API keys in `.env` (never committed)
- Master codes in constants (not secrets, just access control)
- No hardcoded credentials in source

---

## Performance

### Targets
| Metric | Target |
|--------|--------|
| App launch | < 2s |
| Screen transition | < 300ms |
| Card reveal | < 1s |
| AI response | < 5s (with timeout) |
| Bundle size | < 50MB |

### Optimizations
- Expo SDK 52 with New Architecture
- Lazy screen loading
- Image optimization
- Minimal dependency tree
- Zustand selective subscriptions

---

## Testing Strategy

### Unit Tests
- Store state management
- Monetization logic
- AI service fallbacks
- Tarot data integrity

### Integration Tests
- Screen rendering
- Navigation flows
- User interactions

### Coverage Goals
- Business logic: >90%
- Components: >70%
- Overall: >80%

---

## Deployment

### EAS Build Profiles
| Profile | Platform | Use Case |
|---------|----------|----------|
| development | Android/iOS | Local development |
| preview | Android (APK) | Internal testing |
| preview | iOS (simulator) | QA testing |
| production | Android (AAB) | Play Store |
| production | iOS (IPA) | App Store |

### CI/CD Pipeline
1. Push to main → Trigger tests
2. Tests pass → Lint + Type check
3. Merge → Build preview
4. Tag release → Build production
5. Submit to stores (manual or automated)
