# Product Requirements Document (PRD)
## Starz Naked Tarot — v1.0

---

## 1. Product Vision

**Starz Naked Tarot** is an AI-powered tarot & astrology app that delivers personalized, mystical experiences to users through daily card draws, multi-card spreads, horoscopes, dream interpretation, and compatibility readings — all with a beautiful dark UI and offline-first architecture.

**Mission**: Make tarot and astrology accessible, personal, and magical for everyone.

---

## 2. Target Audience

| Persona | Age | Motivation |
|---------|-----|-----------|
| Spiritual Explorer | 18–35 | Curious about tarot, casual user |
| Daily Practitioner | 25–45 | Consistent daily card reader |
| Relationship Seeker | 20–40 | Uses compatibility & love spreads |
| Professional Reader | 30–55 | Power user, wants all spreads + export |

---

## 3. Core Features

### 3.1 Tarot Readings
- **Daily Card**: One card drawn each day with full interpretation
- **Single Card**: Quick guidance on a specific question
- **Three Card**: Past / Present / Future
- **Past-Present-Future**: Narrative arc reading
- **Relationship Spread**: 5-card love reading (Basic+)
- **Career Path Spread**: 5-card career reading (Basic+)
- **Celtic Cross**: 10-card deep dive (Pro+)
- **Horseshoe**: 7-card situation analysis (Pro+)
- **Astrological 12-House**: 12-card full-life reading (Elite)

### 3.2 AI Interpretations
- Card meaning + position context
- Personalized narrative based on user profile
- Dream interpretation (Pro+)
- Compatibility analysis (Pro+)
- Local fallback when API unavailable

### 3.3 Horoscopes
- Daily horoscope for all 12 signs
- Weekly summary (Basic+)
- Seeded by date for consistency

### 3.4 Journal
- Save readings with notes
- Favorite readings
- Free: 3 entries; Basic: 50; Pro/Elite: unlimited

### 3.5 Dream Interpretation
- AI-powered dream symbol analysis (Pro+)
- Offline fallback

### 3.6 Compatibility
- Two-sign compatibility reading (Pro+)
- Relationship dynamic cards

---

## 4. Monetization

| Tier | Price | Key Gate |
|------|-------|----------|
| Free | $0 | Basic spreads, ads, 3 saved readings |
| Basic | $9.99/mo | AI readings, relationship/career spreads, 50 saves |
| Pro | $29.99/mo | Celtic Cross, dream, compatibility, unlimited saves |
| Elite | $99.99/mo | 12-House spread, AI coach, custom spreads |

Annual plans at 25% discount. Promo codes and referral rewards supported.

---

## 5. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| App launch time | < 2 seconds |
| Offline capability | 100% core features |
| Test coverage | > 80% |
| Crash-free rate | > 99.5% |
| AI response time | < 5 seconds |
| Bundle size | < 50 MB |
| Accessibility | WCAG 2.1 AA |

---

## 6. Platform Requirements

- **iOS**: 15.0+
- **Android**: API 23+ (Android 6.0+)
- **Expo SDK**: 52
- **React Native**: 0.76

---

## 7. Out of Scope (v1.0)

- Web version (planned v2.0)
- Server-side data sync
- Social features / community
- Video readings
- Live consultation booking
- Birth chart generation

---

## 8. Success Metrics

| Metric | 30-day Target | 90-day Target |
|--------|--------------|--------------|
| Downloads | 1,000 | 10,000 |
| DAU | 200 | 2,000 |
| Free→Paid conversion | 3% | 5% |
| Day-7 retention | 30% | 40% |
| App Store rating | 4.0+ | 4.5+ |
| Monthly revenue | $500 | $5,000 |

---

*Last updated: 2026-08-04*
