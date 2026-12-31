# NOVA — Social platform starter

A dark, bilingual (Arabic/English) React + TypeScript + Vite starter connected to Firebase Authentication and Firestore.

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env`.
3. Add your Firebase **Web app** configuration values to `.env` (never add service-account JSON or private keys).
4. In the project folder run:
   ```bash
   npm install
   npm run dev
   ```
5. Build check:
   ```bash
   npm run build
   ```

## Firebase
- Enable Email/Password and Google sign-in in Firebase Authentication.
- Create a Firestore database.
- Review `firestore.rules` before publishing. These are starter rules, not production rules.
- Restrict the Firebase API key to the required APIs and authorized web domains in Google Cloud/Firebase settings.

## Product decisions recorded
- Core social experience is intended to be free.
- Ad removal is a separate optional subscription, not automatically included in Plus or Gold.
- Blue verification is for people; gold verification is for businesses. Both require an authenticity/identity review. Payment never guarantees a badge.
- Story lifetime is fixed per membership tier. The free tier baseline is 24 hours; paid-tier durations still need a final product decision.

## Current implementation status
- Implemented starter: bilingual shell, responsive dark UI, Firebase email/password and Google authentication, basic private profile save.
- Demo-only UI: sample feed cards and story circles.
- Not implemented yet: production posts, comments, likes, follows, stories backend, direct messaging, search, push notifications, subscription billing, verification workflow, moderation/report/block backend, media uploads, admin tools.
- Media upload is intentionally disabled. Firebase Storage may require a billing-plan change for this project; choose and review an approved storage provider before enabling uploads.
- No payment processor is configured.

## Safety, privacy and launch checklist
This starter is not ready for public launch. In particular:
- Do not trust client-submitted birth dates or ages. Age assurance and age-appropriate access controls require a reviewed, server-enforced design.
- Add production rules for public/private profiles, follow relationships, posts, stories, messages, blocks and reports. Keep message access limited to conversation participants.
- Add moderation, reporting, blocking, abuse response, rate limits and audit trails.
- Publish privacy policy, terms and community guidelines; provide account/data deletion and support processes.
- Review child/teen privacy requirements in every launch region, including UK requirements where applicable.
- Complete security testing and independent review before public release.
- Confirm the legal ability to operate subscriptions and verification workflows with an adult/appropriate business entity where required.

## Suggested next stages
1. Complete Firestore schema and secure backend functions.
2. Implement feed, follows, stories and private messaging with tests.
3. Add moderation and safety operations.
4. Integrate subscription provider and verification review tools.
5. Deploy web app, run security/accessibility tests, then package Android with Capacitor.
