# Xgo Marlin Cay Rescue — Google Play summary

**Status: PREPARATION ONLY — not submitted, not on Google Play.**
Owner moelzy chose **Personal** developer account, developer name **Xgo Australia**; signup is at the payments-profile step, **not yet paid (US$25) / not yet created**. Nothing here claims otherwise.
Condensed 30 Dec 2026 from `~/workspace/xgo-games-google-play-2026-12-30/play-packs/marlin-cay/LISTING.md` + `RELEASE-CHECKLIST.md` (full pack there: listing, privacy, data safety, content rating, assets, release checklist). Verify Play rules again before paying/submitting.
Source in workspace: `~/workspace/ai-products-for-sale/indie-game-studio/ (unsigned AAB targetSdk 35)` · Category: Games > Adventure · Target audience: Everyone / general (confirm rating)

## Listing draft
- **Title:** Xgo Marlin Cay Rescue
- **Short description:** Rescue missions across six island levels. Single-player.
- Full description, free scope and support email: owner approves final copy in the full pack — do not publish placeholders.
- No keyword stuffing, no other brands, no "best/#1" claims, no fake multiplayer/real-money/server claims. Screenshots/feature graphic must show this game as it actually plays.

## Subscription design (proposed, not live)
- **$4/month, currency unconfirmed** (AUD or USD — owner to confirm before creating products), auto-renewing, in-app via **Google Play Billing only** (Play Billing Library: purchase/acknowledge/restore, manage/cancel link, expiry locks premium gracefully, licence-tester sandbox).
- Stripe A$20/month Premium is **web-only**: no Stripe/PayPal links or buttons in the Play app or listing to unlock in-app content.
- Price/period/renewal shown clearly on the in-app paywall; cancel anytime in Play subscriptions.

## Honest limits
- Single-player only; no online multiplayer, no server account.
- Not a real emergency/rescue service and teaches no certified rescue skills.
- Existing AAB (v1.1.0, targetSdk 35) is NOT Play-ready: rebuild to API 36 and sign with owner's key.

## Release gates
- [ ] Owner-only: finish Personal account (US$25, identity/device verification, payments/tax/bank), confirm $4 currency + scope, create/back up upload keystore, enrol in Play App Signing. Signing is owner's.
- [ ] Build: Android wrap targeting **Android 16 / API 36**, shipped as signed **AAB**, tested on a real phone (all modes, sound, controls, save/restore).
- [ ] Privacy policy URL live (not 404); Data safety + content rating match final build; assets complete.
- [ ] Internal testing first (does not start the closed-test clock), then **closed testing: >=12 testers opted in continuously >=14 days** (recruit 15-20 real testers; personal-account gate), then apply for production access, staged rollout.
- [ ] One game first (Marlin Cay recommended), learn, then others — do not submit all at once.

## Game-specific blockers
- [ ] Closest to ready / first candidate per readiness pack
- [ ] Retarget API 36 + rebuild AAB, owner signing
- [ ] Real-device playtest all 6 levels, >=2 real screenshots
- [ ] Host live privacy URL
