# Phase 3 — Tarot Engine
## Status: 🔲 Pending

---

## Objectives

- Complete 78-card tarot deck with full meanings
- Implement all 9 spread configurations
- Build card shuffle and daily draw algorithm
- Implement reading result display with animations

---

## Tasks

### Tarot Data (`constants/tarotData.ts`)
- [ ] All 22 Major Arcana cards with:
  - Name, number, keywords, upright meaning, reversed meaning
  - Element, planet/sign association
  - Image asset reference
- [ ] All 56 Minor Arcana cards (14 per suit × 4 suits):
  - Wands, Cups, Swords, Pentacles
  - Ace through 10 + Page, Knight, Queen, King
- [ ] Data integrity test: exactly 78 cards, unique IDs

### Spread Configurations
- [ ] Single Card
- [ ] Three Card (Past / Present / Future)
- [ ] Past-Present-Future (narrative variant)
- [ ] Relationship Spread (5 cards) — Basic+
- [ ] Career Path Spread (5 cards) — Basic+
- [ ] Celtic Cross (10 cards) — Pro+
- [ ] Horseshoe Spread (7 cards) — Pro+
- [ ] Astrological 12-House (12 cards) — Elite
- [ ] Each spread: position labels, position meanings, required tier

### Card Engine (`hooks/useCardDraw.ts` or similar)
- [ ] Fisher-Yates shuffle algorithm
- [ ] Draw N cards without replacement
- [ ] Random upright/reversed orientation (50/50)
- [ ] Date-seeded daily card (same card all day, changes at midnight)
- [ ] Card state persisted to Zustand store

### Screens
- [ ] `SpreadSelectionScreen` — grid of all spreads, tier badge on locked ones
- [ ] `NewReadingScreen` — question input, spread preview, draw button
- [ ] `ReadingResultScreen` — card(s) display, positions, meanings
- [ ] `DailyCardScreen` — today's card, streak info
- [ ] `CardDetailScreen` — full card meaning, upright + reversed, history

### Animations
- [ ] Card flip animation (front/back reveal)
- [ ] Card deal animation (sequential card appearance)
- [ ] Loading shimmer while AI interpretation loads

---

## Files to Create/Modify

```
mobile/src/
├── constants/tarotData.ts       # 78 cards + spreads (EXPAND)
├── hooks/useCardDraw.ts         # Card draw logic (NEW)
├── screens/SpreadSelectionScreen.tsx
├── screens/NewReadingScreen.tsx
├── screens/ReadingResultScreen.tsx
├── screens/DailyCardScreen.tsx
├── screens/CardDetailScreen.tsx
tests/
├── tarotData.test.ts            # Data integrity (NEW)
├── useCardDraw.test.ts          # Engine logic (NEW)
```

---

## Exit Criteria

- [ ] All 78 cards present and tested
- [ ] All 9 spreads selectable in UI
- [ ] Daily card draw works (same card all day)
- [ ] Reading result screen shows cards + meanings
- [ ] Card flip animation plays smoothly
- [ ] Tier gating enforced (locked spreads show UpgradePrompt)

---

*Phase Owner: AI Agent | Depends on: Phase 2*
