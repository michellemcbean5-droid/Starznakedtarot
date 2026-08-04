# Phase 4 — AI Integration
## Status: 🔲 Pending

---

## Objectives

- Complete HuggingFace Inference API integration
- Implement robust local fallback for all AI features
- Wire AI interpretations into reading, dream, and compatibility screens

---

## Tasks

### HuggingFace Client (`ai/huggingface.ts`)
- [ ] API client with timeout (5 seconds max)
- [ ] API key loaded from `process.env.HUGGINGFACE_API_KEY`
- [ ] Graceful error handling (network errors, 5xx, quota exceeded)
- [ ] Automatic fallback to local generation on any failure

### Tarot Interpretation
- [ ] Generate reading narrative from drawn cards + positions
- [ ] Include user's question in the prompt context
- [ ] Multi-card spreads: cohesive story across all cards
- [ ] Local fallback: template-based interpretation by card keywords
- [ ] Cache interpretation in Zustand (don't re-generate on re-render)

### Dream Interpretation (Pro+)
- [ ] Accept dream description text input
- [ ] Extract symbolic themes using AI
- [ ] Map symbols to tarot archetypes
- [ ] Local fallback: keyword-based symbol lookup table
- [ ] `DreamInterpretationScreen` wired to AI service

### Compatibility Analysis (Pro+)
- [ ] Accept two zodiac signs
- [ ] Generate compatibility narrative
- [ ] Draw relevant tarot cards for relationship dynamic
- [ ] Local fallback: sign-pair compatibility matrix
- [ ] `CompatibilityScreen` wired to AI service

### Horoscope Generation
- [ ] Daily horoscope per sign seeded by date
- [ ] Consistent horoscope (same text all day per sign)
- [ ] Local fallback: template × sign × date-seed
- [ ] `HoroscopeScreen` wired to service

### Performance
- [ ] Loading states shown during API calls
- [ ] Cancellation of in-flight requests on screen unmount
- [ ] Retry logic (1 retry on network failure)

---

## Files to Create/Modify

```
mobile/src/
├── ai/huggingface.ts            # API client (EXPAND)
├── screens/DreamInterpretationScreen.tsx
├── screens/CompatibilityScreen.tsx
├── screens/HoroscopeScreen.tsx
├── screens/ReadingResultScreen.tsx  # Wire AI interpretation
tests/
├── huggingface.test.ts          # AI service + fallback (NEW)
├── dreamInterpretation.test.ts  # (NEW)
```

---

## Exit Criteria

- [ ] Reading interpretation generated (AI or fallback) on every reading
- [ ] Dream interpretation works without API key (fallback)
- [ ] Compatibility analysis works without API key (fallback)
- [ ] Horoscope generated for all 12 signs
- [ ] AI calls never block or crash the app
- [ ] All AI tests passing

---

*Phase Owner: AI Agent | Depends on: Phase 3*
