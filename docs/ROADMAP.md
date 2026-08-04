# Starz Naked Tarot — Master Roadmap

> 10-Phase build-out from scaffolding to live App Store launch.

---

## Phase Overview

| # | Phase | Focus | Status |
|---|-------|-------|--------|
| 1 | Planning & Architecture | Docs, PRD, compliance, roadmap | ✅ In Progress |
| 2 | Core Scaffolding | Navigation, state, design system | 🔲 Pending |
| 3 | Tarot Engine | 78-card deck, spreads, readings | 🔲 Pending |
| 4 | AI Integration | HuggingFace + local fallback | 🔲 Pending |
| 5 | Monetization | IAP, subscriptions, ads, promo codes | 🔲 Pending |
| 6 | Content & Screens | All 14 screens complete | 🔲 Pending |
| 7 | Notifications & Engagement | Push, streaks, daily card | 🔲 Pending |
| 8 | Testing & QA | Unit, integration, E2E, coverage | 🔲 Pending |
| 9 | CI/CD & Store Prep | EAS builds, store listings, assets | 🔲 Pending |
| 10 | Launch & Growth | Submission, ASO, marketing, analytics | 🔲 Pending |

---

## Milestones

| Milestone | Target | Gate |
|-----------|--------|------|
| M1 – Scaffolding complete | Phase 2 done | All screens render, nav works |
| M2 – MVP feature complete | Phase 6 done | Core reading flow end-to-end |
| M3 – Monetization live | Phase 5 done | IAP sandbox tested |
| M4 – QA pass | Phase 8 done | >80% test coverage |
| M5 – Store submission | Phase 9 done | Both stores submitted |
| M6 – Launch | Phase 10 done | App live in stores |

---

## Branch Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Stable, production-ready |
| `feat/10-phase-buildout` | Active development |
| `feat/phase-N-*` | Per-phase feature branches |
| `fix/*` | Bug fixes |
| `release/vX.Y.Z` | Release candidates |

---

## Tech Stack Summary

- **Mobile**: Expo SDK 52 + React Native 0.76 + TypeScript
- **State**: Zustand + AsyncStorage (offline-first)
- **AI**: HuggingFace Inference API + local rule-based fallback
- **Monetization**: expo-in-app-purchases (IAP) + AdMob
- **CI/CD**: GitHub Actions + EAS Build + EAS Submit
- **Testing**: Jest + React Native Testing Library

---

*Last updated: 2026-08-04*
