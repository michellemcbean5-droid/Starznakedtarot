# Phase 7 — Notifications & Engagement
## Status: 🔲 Pending

---

## Objectives

- Implement push notifications for daily card reminders
- Build streak system to drive daily engagement
- Add weekly horoscope and re-engagement notifications

---

## Tasks

### Push Notifications (`services/notifications.ts`)
- [ ] Request push permission on onboarding completion
- [ ] Schedule local daily card notification
- [ ] Configurable reminder time (default: 9:00 AM)
- [ ] Cancel and reschedule when user changes time in Settings
- [ ] Weekly horoscope notification (Sunday morning)
- [ ] Streak warning: "Don't break your streak!" if no open by 8 PM
- [ ] All notifications work offline (local, not push server)

### Streak System
- [ ] `updateStreak()` called on app open each day
- [ ] Streak increments if user opened app yesterday
- [ ] Streak resets to 1 if more than 1 day missed
- [ ] Streak stored in Zustand + persisted
- [ ] "Best streak" tracked separately
- [ ] Milestone celebrations: 7, 30, 100, 365 days
  - [ ] In-app toast/modal on milestone
  - [ ] Promo code reward at 30-day streak

### HomeScreen Engagement
- [ ] Streak display with animated fire icon on milestones
- [ ] "You're on a X-day streak!" copy
- [ ] Nudge if daily card not viewed: "Your card awaits"

### Re-engagement
- [ ] "We miss you" notification after 3 days of inactivity
- [ ] "Your weekly horoscope is ready" Sunday notification
- [ ] Notification tap deep-links to correct screen

### Settings Integration
- [ ] Toggle all notifications on/off
- [ ] Time picker for daily reminder
- [ ] Notifications preference persisted in Zustand

---

## Files to Create/Modify

```
mobile/src/
├── services/notifications.ts       # Notification scheduling (EXPAND)
├── store/index.ts                   # Streak logic (EXPAND)
├── screens/SettingsScreen.tsx       # Notification prefs UI
├── screens/HomeScreen.tsx           # Streak display
tests/
├── notifications.test.ts            # Scheduling tests (NEW)
├── streak.test.ts                   # Streak logic tests (NEW)
```

---

## Exit Criteria

- [ ] Daily card notification scheduled on first launch
- [ ] Notification fires at user-configured time
- [ ] Streak increments correctly on daily open
- [ ] Streak resets correctly after missed day
- [ ] Notifications can be toggled off in Settings
- [ ] Deep linking from notification opens correct screen

---

*Phase Owner: AI Agent | Depends on: Phase 6*
