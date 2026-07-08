# Starz Naked Tarot

A modern tarot reading experience — **web + mobile** — built with React, TypeScript, and AI-powered insights.

## 🌐 Web Application

The web app is built with **React 18**, **TypeScript**, and **Vite** for fast development and optimized builds.

```bash
cd Starznakedtarot
npm install
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Production build to dist/
npm run test     # Run Vitest tests
npm run lint     # ESLint check
npm run typecheck # TypeScript check
```

## 📱 Mobile Application

The mobile app is built with **Expo SDK 52**, **React Native 0.76**, and **TypeScript**.

```bash
cd Starznakedtarot/mobile
npm install
npx expo start   # Start Expo dev server
npm test         # Run Jest tests
npm run lint     # ESLint check
npm run typecheck # TypeScript check
```

### Mobile Features
- **78-card tarot deck** with full Major and Minor Arcana
- **8 spread types** from Single Card to Astrological 12-House
- **AI-powered interpretations** via HuggingFace (free tier, with local fallback)
- **Daily horoscope** for all 12 zodiac signs
- **Dream interpretation** with symbol analysis
- **Compatibility readings** between zodiac signs
- **Reading journal** with search, favorites, and notes
- **4-tier monetization**: Free, Basic ($9.99), Pro ($29.99), Elite ($99.99)
- **Promo codes and referrals** for organic growth
- **Master access codes** for owner/team instant Elite access
- **Push notifications** for daily reminders and streaks
- **Offline-first** — full functionality without internet
- **Streak tracking** for daily practice gamification

### Mobile Build & Deploy
```bash
# Development builds
eas build --profile development --platform ios
eas build --profile development --platform android

# Preview (internal testing)
eas build --profile preview --platform ios
eas build --profile preview --platform android

# Production (App Store / Play Store)
eas build --profile production --platform ios
eas build --profile production --platform android
```

## 📁 Project Structure

```
Starznakedtarot/
├── .github/workflows/      # CI/CD pipelines (web + mobile)
├── docs/                    # Documentation
│   ├── architecture.md      # System design
│   ├── api-reference.md     # API documentation
│   ├── monetization.md      # Subscription tiers and pricing
│   ├── competitor-analysis.md # Market research
│   ├── user-simulation.md   # 5 persona optimization
│   ├── store-deployment.md  # App store submission guide
│   ├── privacy-policy.md    # GDPR/CCPA compliant
│   └── terms-of-service.md  # Legal terms
├── src/                     # Web app source
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── tests/                   # Web app tests
├── mobile/                  # Mobile app (Expo/React Native)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── ai/              # HuggingFace AI integration
│   │   ├── components/      # Reusable UI components
│   │   ├── constants/       # Tarot data, theme, horoscopes
│   │   ├── hooks/           # Custom React hooks
│   │   ├── monetization/    # Subscription logic
│   │   ├── navigation/      # React Navigation setup
│   │   ├── screens/         # 14 screen components
│   │   ├── services/        # Notifications
│   │   ├── store/           # Zustand state management
│   │   └── types/           # TypeScript interfaces
│   ├── tests/               # Mobile test suite
│   ├── app.json             # Expo configuration
│   ├── eas.json             # EAS build profiles
│   └── package.json         # Mobile dependencies
├── index.html               # Web entry point
├── package.json             # Web dependencies
├── tsconfig.json            # TypeScript config
└── vite.config.ts           # Vite configuration
```

## 🧪 Testing

### Web Tests
```bash
npm run test        # Vitest (CI mode)
npm run test:watch  # Watch mode
npm run test:coverage # Coverage report
```

### Mobile Tests
```bash
cd mobile
npm test            # Jest with coverage
npm test -- --watch # Watch mode
```

## 🔧 Environment Variables

### Web
Copy `.env.example` to `.env` and set values. Never commit `.env` files.

### Mobile
Create `mobile/.env`:
```
HUGGINGFACE_API_KEY=your_key_here
```

The mobile app works fully without an API key using local AI fallbacks.

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [docs/architecture.md](docs/architecture.md) | System design, data flow, tech stack |
| [docs/api-reference.md](docs/api-reference.md) | HuggingFace, Expo, and local APIs |
| [docs/monetization.md](docs/monetization.md) | 4-tier subscriptions, promo codes, referrals |
| [docs/competitor-analysis.md](docs/competitor-analysis.md) | Top 5 competitors, feature matrix, strategy |
| [docs/user-simulation.md](docs/user-simulation.md) | 5 persona pain points and solutions |
| [docs/store-deployment.md](docs/store-deployment.md) | App Store and Play Store submission guide |
| [docs/privacy-policy.md](docs/privacy-policy.md) | GDPR/CCPA compliant privacy policy |
| [docs/terms-of-service.md](docs/terms-of-service.md) | Legal terms and conditions |

## 🚀 CI/CD

### Web CI
Runs on every push to `main`:
1. Checkout code
2. Setup Node.js 18
3. Install dependencies
4. Build project
5. Lint code
6. Type check
7. Run tests

### Mobile CI
Runs on changes to `mobile/` directory:
1. Run Jest tests with coverage
2. Lint and type check
3. Build Android and iOS previews

## 📝 License

MIT License — see [LICENSE](LICENSE).

## 🤝 Contributing

1. All tests pass (`npm run test` / `cd mobile && npm test`)
2. Code is linted (`npm run lint`)
3. Types are valid (`npm run typecheck`)
4. Code is formatted (`npm run format`)

---

Built with ❤️ and a touch of cosmic magic ✨
