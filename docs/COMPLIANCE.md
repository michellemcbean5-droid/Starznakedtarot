# Compliance Checklist
## Starz Naked Tarot — Legal & Regulatory

---

## App Store Policies

### Apple App Store
- [ ] No misleading metadata or screenshots
- [ ] Privacy policy linked in App Store Connect
- [ ] Terms of service linked in App Store Connect
- [ ] In-app purchases use StoreKit (no external payment links)
- [ ] No references to other payment systems in app UI
- [ ] Age rating: 4+ (no objectionable content)
- [ ] Subscription auto-renewal clearly disclosed
- [ ] Cancel instructions clearly provided to users
- [ ] Free trial terms clearly disclosed if used
- [ ] App does not use IDFA without ATT permission prompt

### Google Play
- [ ] Privacy policy linked in Play Console
- [ ] Data safety form completed
- [ ] Target audience declaration completed
- [ ] In-app purchases use Google Play Billing
- [ ] No sideloading of APKs referenced in app
- [ ] Content rating questionnaire completed (Everyone / Teen)
- [ ] Subscription terms clearly disclosed

---

## Privacy & Data

### GDPR (EU Users)
- [ ] Privacy policy covers GDPR requirements
- [ ] No personal data collected without consent
- [ ] Data stored locally on device (no server DB)
- [ ] Right to deletion: user can clear all data in Settings
- [ ] No third-party analytics that collect PII without consent
- [ ] Cookie/tracking consent if web analytics used

### CCPA (California Users)
- [ ] Privacy policy covers CCPA requirements
- [ ] "Do Not Sell My Personal Information" not applicable (no data sold)
- [ ] Users can request data deletion

### COPPA (Children's Privacy)
- [ ] App not directed at children under 13
- [ ] Age rating set to 4+ (content appropriate, no collection from children)
- [ ] No targeted advertising to children

---

## Financial & Subscription Compliance

- [ ] Subscription pricing clearly displayed before purchase
- [ ] Billing period clearly stated (monthly / annual)
- [ ] Auto-renewal terms disclosed
- [ ] Cancellation instructions accessible in app
- [ ] Refund policy referenced (follows platform store policy)
- [ ] No misleading "free" claims when subscription required
- [ ] Promo codes: expiry dates communicated to users
- [ ] No dark patterns in subscription UI

---

## Intellectual Property

- [ ] All tarot card imagery is original or properly licensed
- [ ] All text content is original (no copyrighted interpretations copied)
- [ ] App name "Starz Naked Tarot" trademark searched
- [ ] App icon is original artwork
- [ ] No copyrighted music or audio without license
- [ ] Open-source licenses for dependencies documented

---

## Accessibility

- [ ] Minimum contrast ratio 4.5:1 for normal text (WCAG AA)
- [ ] Minimum contrast ratio 3:1 for large text (WCAG AA)
- [ ] Interactive elements have accessible labels
- [ ] VoiceOver (iOS) and TalkBack (Android) tested
- [ ] No reliance on color alone to convey meaning
- [ ] Text can be scaled (no fixed font sizes blocking system scaling)

---

## Security

- [ ] No API keys or secrets committed to source control
- [ ] `.env` files in `.gitignore`
- [ ] All user data stored locally (no server breach risk)
- [ ] AsyncStorage data protected by OS-level encryption
- [ ] No insecure network requests (all HTTPS)
- [ ] Dependency vulnerabilities checked (`npm audit`)

---

## Advertising (Free Tier)

- [ ] AdMob account created and verified
- [ ] Ad unit IDs stored in `.env` (not hardcoded)
- [ ] GDPR consent for ads (if using personalized ads in EU)
- [ ] CCPA opt-out for ads (if applicable)
- [ ] No ads shown to paid subscribers
- [ ] Ads not placed in ways that interfere with core functionality

---

*Last updated: 2026-08-04*
