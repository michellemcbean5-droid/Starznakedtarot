# Agents & Automation Guide

## Project Overview

**Starz Naked Tarot** is a modern tarot reading application with both **web** and **mobile** platforms.

- **Web**: React 18 + TypeScript + Vite (static site)
- **Mobile**: Expo SDK 52 + React Native 0.76 + TypeScript (iOS/Android)

## Agent Instructions

### When Modifying Web Code

1. **Language & Framework**: TypeScript (`src/**/*.ts`, `src/**/*.tsx`). React functional components with hooks.
2. **Path Alias**: Use `@/` for imports (configured in Vite).
3. **Styling**: Inline style objects or CSS modules. Avoid heavy UI libraries.
4. **Testing**: Vitest + React Testing Library + Jest DOM matchers in `tests/`.
5. **Linting**: Run `npm run lint` and `npm run typecheck` before committing.
6. **Formatting**: Run `npm run format` before committing.

### When Modifying Mobile Code

1. **Language & Framework**: TypeScript (`mobile/src/**/*.ts`, `mobile/src/**/*.tsx`). React Native functional components with hooks.
2. **Path Alias**: Use `@/` (configured in `mobile/tsconfig.json` and `metro.config.js`).
3. **Styling**: React Native `StyleSheet` with design system from `constants/theme.ts`.
4. **Testing**: Jest + React Native Testing Library in `mobile/tests/`.
5. **Linting**: Run `cd mobile && npm run lint` and `cd mobile && npm run typecheck`.
6. **State Management**: Use Zustand store (`src/store/index.ts`). Never use `useState` for global state.
7. **Navigation**: Use React Navigation v7. Add screens to both Stack and Tab navigators as appropriate.
8. **AI Features**: Always implement local fallback when HuggingFace API is unavailable.
9. **Monetization**: Check `canUseSpread()` and `canAccessFeature()` before showing premium content. Show `UpgradePrompt` when access is denied.
10. **Offline**: All features must work without internet. Use AsyncStorage + Zustand persist.

### When Adding Dependencies

- **Web**: Update root `package.json`, run `npm install`.
- **Mobile**: Update `mobile/package.json`, run `cd mobile && npm install`.
- Prefer well-maintained, lightweight packages.
- Note dependency purpose in commit message.

### When Updating CI/CD

- **Web CI**: `.github/workflows/ci.yml` — Node.js 18, build, lint, test.
- **Mobile CI**: `.github/workflows/mobile-ci.yml` — Node.js 20, test, lint, build Android/iOS.
- Any new checks must be added to both workflow and `scripts` in respective `package.json`.

### Environment Variables

- **Web**: `.env` in root (never commit). Copy from `.env.example`.
- **Mobile**: `.env` in `mobile/` (never commit). `HUGGINGFACE_API_KEY` optional.
- Never commit `.env` files, API keys, tokens, or master codes.

## File Structure

```
Starznakedtarot/
├── .github/workflows/
│   ├── ci.yml              # Web CI pipeline
│   └── mobile-ci.yml       # Mobile CI pipeline
├── docs/                    # Documentation
│   ├── architecture.md      # System design
│   ├── api-reference.md     # API docs
│   ├── monetization.md      # Subscription system
│   ├── competitor-analysis.md # Market research
│   ├── user-simulation.md   # Persona optimization
│   ├── store-deployment.md  # App store guide
│   ├── privacy-policy.md    # GDPR/CCPA policy
│   └── terms-of-service.md  # Legal terms
├── src/                     # Web app source
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── tests/                   # Web app tests
├── mobile/                  # Mobile app (Expo/React Native)
│   ├── src/
│   │   ├── App.tsx          # Root component
│   │   ├── ai/              # HuggingFace AI integration
│   │   ├── components/      # Reusable UI components
│   │   ├── constants/       # Tarot data, theme, horoscopes
│   │   ├── hooks/           # Custom React hooks
│   │   ├── monetization/    # Subscription tier logic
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
├── tsconfig.json            # TypeScript config (web)
├── tsconfig.node.json       # TypeScript config (node)
└── vite.config.ts           # Vite build configuration
```

## Useful Commands

### Web
| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run test` | Run Vitest tests (CI) |
| `npm run test:watch` | Watch mode |
| `npm run lint` | ESLint |
| `npm run lint:fix` | Auto-fix ESLint |
| `npm run format` | Prettier |
| `npm run typecheck` | TypeScript check |

### Mobile
| Command | Description |
|---------|-------------|
| `cd mobile && npm install` | Install dependencies |
| `cd mobile && npx expo start` | Start Expo dev server |
| `cd mobile && npm test` | Run Jest tests |
| `cd mobile && npm run lint` | ESLint |
| `cd mobile && npm run lint:fix` | Auto-fix ESLint |
| `cd mobile && npm run typecheck` | TypeScript check |
| `cd mobile && eas build --profile preview` | Build for testing |
| `cd mobile && eas build --profile production` | Production build |
| `cd mobile && eas submit --platform ios` | Submit to App Store |
| `cd mobile && eas submit --platform android` | Submit to Play Store |

## Design System (Mobile)

- **Colors**: Defined in `mobile/src/constants/theme.ts`
  - Primary: `#9D4EDD`, Primary Light: `#C77DFF`, Primary Dark: `#5A189A`
  - Background: `#0F0F1A`, Background Card: `#16213E`
  - Accent Gold: `#FFD700`, Accent Cyan: `#00F5FF`, Accent Rose: `#FF6B9D`
  - Text Primary: `#FFFFFF`, Text Secondary: `#B8B8D1`, Text Muted: `#6B6B8D`
- **Spacing**: 4px grid (xs=4, sm=8, md=16, lg=24, xl=32, xxl=48)
- **Border Radius**: sm=8, md=12, lg=16, xl=24, full=9999
- **Typography**: h1=32px, h2=24px, h3=20px, h4=18px, body=16px, bodySmall=14px, caption=12px
- **Shadows**: small, medium, large, glow (defined in theme)

## Architecture Principles

1. **Offline-First**: All core features work without internet
2. **Local-First Data**: All user data stored on device via AsyncStorage
3. **AI with Fallback**: HuggingFace API with local rule-based generation fallback
4. **Feature Gating**: Subscription tiers control access to spreads and features
5. **Error Boundaries**: Graceful crash recovery, never lose user data
6. **Accessibility**: Screen reader support, high contrast, haptic feedback
