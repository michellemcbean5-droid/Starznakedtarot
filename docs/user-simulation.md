# Starz Naked Tarot - User Simulation & Persona Optimization

## Analysis Date: July 2026

---

## Persona 1: Beginner User ("Sarah, 24, New to Tarot")

### Profile
- First-time tarot app user
- Curious but skeptical
- Needs guidance and reassurance
- Easily overwhelmed by too many options

### Pain Points Identified
1. **Don't understand spreads** - "What's a Celtic Cross?"
2. **Confused by reversed cards** - "Is this bad?"
3. **Don't know what to ask** - "What question should I focus on?"
4. **Intimidated by 78 cards** - "How do I learn all these meanings?"

### Implemented Solutions
1. **Onboarding flow** - 5-step guided introduction to tarot
2. **Spread descriptions** - Every spread has clear explanation of what it's for
3. **Question suggestions** - "What guidance do you seek today?" placeholder with examples
4. **Card detail screen** - Full meaning, keywords, element, planet for every card
5. **Daily Card** - Simple one-card draw to start the day
6. **Tarot Tips** - Rotating educational tips on home screen
7. **Beginner-friendly spreads** - Single card and Three Card are free and prominently featured

### UI/UX Improvements
- Large tap targets, clear labels
- Explanatory text on every screen
- Progressive disclosure (show simple first, advanced on demand)
- Affirmation at end of every reading for positivity

---

## Persona 2: Power User ("Marcus, 35, Daily Tarot Practitioner")

### Profile
- Uses tarot daily for 5+ years
- Has physical decks, wants digital companion
- Wants advanced spreads and detailed interpretations
- Values accuracy and depth

### Pain Points Identified
1. **Limited spread options** in other apps - needs Celtic Cross, Horseshoe
2. **Shallow interpretations** - generic text that doesn't apply
3. **No journaling** - can't track patterns over time
4. **No customization** - wants to build own spreads
5. **No offline access** - reads in nature, on subway

### Implemented Solutions
1. **8 spread types** including Celtic Cross (10 cards) and Astrological (12 cards)
2. **AI-powered interpretations** - context-aware based on question and mood
3. **Full journal** - Save unlimited readings (Pro/Elite), add notes, favorites
4. **Custom spread builder** - Elite tier feature for creating personal spreads
5. **Complete offline support** - All cards, meanings, horoscopes stored locally
6. **Searchable journal** - Filter by spread type, search by card name or question
7. **Streak tracking** - Gamified daily practice

### UI/UX Improvements
- Quick actions from home screen
- Keyboard shortcuts (future)
- Bulk operations in journal
- Export functionality (future Elite feature)

---

## Persona 3: Distracted User ("Jamie, 28, Busy Professional")

### Profile
- Opens app during commute or coffee break
- Has 2-3 minutes max
- Gets frustrated with slow loading
- Forgets what they were doing

### Pain Points Identified
1. **Slow loading** - other apps take 5+ seconds to start
2. **Too many taps** - wants instant daily card
3. **Forgets to check** - needs reminder notifications
4. **Loses place** - app resets when switching apps
5. **Cluttered UI** - can't find what they need quickly

### Implemented Solutions
1. **Fast loading** - Zustand state, minimal dependencies, Expo optimized
2. **Daily Card on home screen** - One tap to reveal
3. **Push notifications** - Daily reminder at user-set time
4. **State persistence** - Zustand + AsyncStorage remembers everything
5. **Clean home screen** - Quick actions grid, recent readings, daily card
6. **Quick reading flow** - Spread selection → question → cards → result in under 2 minutes
7. **Deep linking** - Can open directly to Daily Card from notification

### UI/UX Improvements
- Bottom tab navigation for instant screen switching
- Skeleton loading states (never blank)
- Large, tappable buttons
- Clear CTAs: "Reveal Card", "Begin Reading", "Save"
- Progress bars during multi-card reveals

---

## Persona 4: Frustrated User ("Alex, 30, Had Bad Experience with Other Apps")

### Profile
- Previous tarot app crashed/lost data
- Skeptical about subscriptions
- Wants to own their data
- Needs support when things go wrong

### Pain Points Identified
1. **App crashes** - lost saved readings before
2. **Subscription trap** - hard to cancel, unexpected charges
3. **Data loss** - readings disappeared after update
4. **No support** - sent emails, never heard back
5. **Ads everywhere** - intrusive, ruins experience

### Implemented Solutions
1. **Error boundaries** - Graceful crash recovery, never lose data
2. **Local storage** - All readings saved to device via AsyncStorage
3. **Transparent pricing** - Clear tier comparison, easy to understand
4. **Generous free tier** - 3 saved readings, 3 spreads, daily card without ads
5. **Data export** - Can access all data locally (future feature)
6. **Support contact** - Settings screen with support email
7. **Reset option** - User can clear all data themselves if needed
8. **Offline-first** - Works without internet, no dependency on servers

### UI/UX Improvements
- Clear error messages with recovery actions
- "Something went wrong" screen with Try Again button
- Confirmation dialogs for destructive actions (delete reading)
- Success toasts for save actions
- Loading states with timeout handling

---

## Persona 5: Tech-Savvy User ("Jordan, 32, Developer/Analyst)

### Profile
- Wants to understand how the app works
- Values open source and transparency
- Wants to customize and extend
- Interested in data and patterns

### Pain Points Identified
1. **Closed source** - can't see how readings are generated
2. **No API** - can't integrate with other tools
3. **No data export** - readings trapped in app
4. **Black box AI** - doesn't know how AI interpretations work
5. **No customization** - can't change themes, fonts, etc.

### Implemented Solutions
1. **Open source tarot data** - All 78 cards, meanings, spreads in clear JSON structure
2. **Documented AI integration** - HuggingFace API with fallback logic explained
3. **Local data storage** - All data in AsyncStorage, accessible
4. **TypeScript codebase** - Fully typed, well-documented
5. **Architecture docs** - System design documented in docs/architecture.md
6. **AGENTS.md** - Project identity and tech stack for developers
7. **Theme system** - Dark/light/auto mode (future: custom themes)
8. **Modular structure** - Components, hooks, services separated

### UI/UX Improvements
- Technical details in card screen (element, planet, zodiac)
- Clear attribution for AI-generated content
- Settings with advanced options
- Debug/developer mode (future)

---

## Cross-Persona Improvements Implemented

| Feature | Beginner | Power | Distracted | Frustrated | Tech-Savvy |
|---------|----------|-------|------------|------------|------------|
| Onboarding | ⭐ Critical | Nice | Nice | ⭐ Critical | Nice |
| Daily Card | ⭐ Critical | ⭐ Critical | ⭐ Critical | Nice | Nice |
| AI Interpretation | ⭐ Critical | ⭐ Critical | Nice | Nice | ⭐ Critical |
| Journal | Nice | ⭐ Critical | Nice | ⭐ Critical | ⭐ Critical |
| Offline Support | Nice | ⭐ Critical | Nice | ⭐ Critical | Nice |
| Push Notifications | Nice | Nice | ⭐ Critical | Nice | Nice |
| Error Recovery | Nice | Nice | ⭐ Critical | ⭐ Critical | ⭐ Critical |
| Streak Tracking | Nice | ⭐ Critical | ⭐ Critical | Nice | Nice |
| Search/Filter | Nice | ⭐ Critical | ⭐ Critical | Nice | ⭐ Critical |
| Theme Options | Nice | Nice | Nice | Nice | ⭐ Critical |

---

## Accessibility Considerations

- Screen reader support via React Native accessibility props
- High contrast mode support
- Large text option (future)
- VoiceOver/TalkBack compatible
- Haptic feedback for visual impairments

---

## Performance Targets by Persona

| Metric | Target |
|--------|--------|
| App launch time | < 2 seconds |
| Daily card reveal | < 1 second |
| Spread selection to first card | < 3 seconds |
| Journal search | < 500ms |
| AI interpretation | < 5 seconds (with timeout fallback) |
| Offline functionality | 100% of core features |
