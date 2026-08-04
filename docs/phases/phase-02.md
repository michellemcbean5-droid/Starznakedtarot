# Phase 2 — Core Scaffolding & Architecture
## Status: 🔲 Pending

---

## Objectives

- Verify all screens render without errors
- Ensure navigation shell (Stack + Bottom Tabs) is fully working
- Validate Zustand store initialized and persisted correctly
- Confirm design system (theme.ts) applied consistently
- Set up Jest + RNTL baseline test suite

---

## Tasks

### Navigation
- [ ] Verify `navigation/index.tsx` — Stack + Bottom Tab navigators
- [ ] All 14 screens registered in navigator
- [ ] Deep linking configured (`app.json` scheme)
- [ ] Onboarding gate: redirect to onboarding if not completed
- [ ] Type-safe navigation params for all routes

### State Management
- [ ] Zustand store (`store/index.ts`) — all actions functional
- [ ] Zustand `persist` middleware with AsyncStorage
- [ ] Store hydration on app launch
- [ ] Store reset (for testing / account clear)
- [ ] TypeScript types for all store slices

### Design System
- [ ] `constants/theme.ts` — colors, typography, spacing, shadows
- [ ] `components/Button.tsx` — variants (primary, secondary, ghost)
- [ ] `components/LoadingSkeleton.tsx` — loading + error states
- [ ] `components/UpgradePrompt.tsx` — subscription gate UI
- [ ] Dark background (#0F0F1A) applied to all screens

### Path Aliases
- [ ] `@/` alias working in Metro config
- [ ] `@/` alias working in TypeScript (`tsconfig.json`)
- [ ] All existing imports use `@/` (no relative `../../` paths)

### Testing Baseline
- [ ] Jest configured with `jest.config.js`
- [ ] React Native Testing Library installed
- [ ] `__mocks__/` for AsyncStorage, expo modules
- [ ] At least one passing smoke test per screen
- [ ] CI runs tests on every push

---

## Files to Touch

```
mobile/
├── src/App.tsx                  # Root providers (Zustand, Nav)
├── src/navigation/index.tsx     # Navigator configuration
├── src/store/index.ts           # Zustand store
├── src/constants/theme.ts       # Design system
├── src/components/              # Shared components
├── tests/                       # Test suite
├── jest.config.js               # Jest configuration
└── tsconfig.json                # Path alias config
```

---

## Exit Criteria

- [ ] `cd mobile && npm test` passes (0 failures)
- [ ] `cd mobile && npm run typecheck` passes (0 errors)
- [ ] `cd mobile && npm run lint` passes (0 errors)
- [ ] All 14 screens render in Expo Go without crashing

---

*Phase Owner: AI Agent | Depends on: Phase 1*
