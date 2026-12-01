# GMB Privacy & Compliance — Release Gate

One place for everything privacy/compliance. Product decisions get made once,
recorded here, and checked off. **Paid launch to international child users is
blocked until every box in "Release gate" is ticked**, including the lawyer review.

> These product changes put GMB on a privacy-by-design path. They are **not** a
> compliance certificate. A qualified children's-privacy lawyer must review the
> actual implementation, data flows and launch markets before release.

Last updated: 2026-12-01

---

## Release gate (0 / 9 → track here)

- [x] 1. Remove the age screen (no live content uses age) — done 2026-12-01
- [x] 2. Parent account is optional; skipping = genuinely local play — done 2026-12-01 (code), needs device test
- [ ] 3. QR handoff is secure and creates no cloud record (it is a plain link today — verify)
- [~] 4. Clear parent-facing explanation before cloud sync — one-line notice on the sign-in screen; full notice pending lawyer
- [ ] 5. Appropriate parental consent + verification process for each launch market
- [ ] 6. Audit Supabase, Sentry and Resend data flows on the real deployed build (PostHog off)
- [ ] 7. Test profile deletion + consent withdrawal end-to-end (incl. `scene_plays`, `beta_signups`, orphans, backups)
- [ ] 8. Publish accurate parent privacy notice + separate marketing opt-in
- [ ] 9. Lawyer review of the actual onboarding, data flows and launch markets

---

## Locked product decisions (data minimisation)

Also in DECISIONS.md (2026-12-01, PENDING legal review).

| Data | Decision |
|---|---|
| Real child name | Don't collect — screen asks for a **name or nickname** |
| Age | Don't collect (removed). Re-add only with real age-based content, as a broad band |
| Avatar | Keep |
| Scene completion, stars, symbols | Cloud sync — only after parent signs in |
| Mid-scene state | Device only (sync only if cross-device resume needs it) |
| About Me answers, drawings | Device only |
| PostHog | **Off** for launch (disabled in `main.jsx`) |
| Sentry | Keep — `beforeSend` strips `event.user`; verify reports carry no names |
| Parent email | Account, sync, recovery, dashboard, service messages only |
| Newsletter / marketing | Separate optional opt-in, never a condition of use |

Principle: **don't collect more data to make GMB easier to market.** The product's
job is to help children play and learn, not to build a database of children.

---

## Onboarding flow (implemented 2026-12-01)

1. **Where would you like to begin?** — Continue here / Send to iPad ("Scan a QR code to continue setup on your iPad.") / Maybe later. *Email-me-the-link removed* (it collected parent email into `beta_signups`).
2. **Grown-ups only!** — number challenge. A parent *gate*, **not** proof of identity or legal consent.
3. **Save your child's progress** — optional parent account (Google / Apple (coming soon) / email magic link) or **Skip for now**. Notice: "With an account, we save your child's nickname, avatar and game progress so it follows them to your other devices. Skip, and everything stays on this device only."
4. **What should we call your adventurer?** — "Choose a name or nickname for their adventure."
5. ~~How old is…~~ — **removed**
6. **All set!** — handover to child (shown whether or not the parent signed in)
7. **Who will join your adventure?** — child picks companion
8. Adventure starts

---

## Data flow — what leaves the device (as of 2026-12-01 code)

| Where | What | When |
|---|---|---|
| Device (localStorage) | Profiles (nickname, avatar, colour), progress, scene state, About Me answers + drawings, settings, PIN | Always |
| **Supabase** `profiles`, `progress` | Profile object (nickname, avatar, colour, dates, totals) + completion/stars/symbols | **Only after a parent signs in** (no anonymous account any more) |
| **Supabase** `scene_plays` | Per-child play counts + times (internal analytics) | Only after a parent signs in |
| **Supabase** Auth | Parent email (Google or magic link) | When parent signs in |
| **Supabase** `beta_signups` | Parent email | No longer from the app (email-the-link removed); old rows remain — delete manually on request |
| **Sentry** | Crash reports, technical only, user stripped | Production errors |
| **PostHog** | Nothing (init disabled) | — |
| **Resend** | Parent email for continuation/feedback emails | Server functions only; continuation email no longer reachable from the app |
| **Google / Apple** | Sign-in only | When parent chooses it |
| **Anthropic** | Nothing — Time With Ganesha AI is dormant (button `{false && …}`), staging bundle verified key-free | Must move server-side + own consent review before ever re-enabled. Never set `VITE_ANTHROPIC_API_KEY` on Netlify |

Known gaps:
- Leftover **anonymous sessions** on devices from older builds are ignored (not synced) but their old cloud rows still exist. Decide: purge anonymous users' rows in Supabase before launch.
- Sync conflict rule: cloud copy is pulled first and does not overwrite newer local data; then local is pushed. Needs a two-device test.

---

## Parent controls

| Control | Status |
|---|---|
| See / edit child profile | Partial — Parent Dashboard (check edit) |
| Delete child profile + data | **Done**: deletes cloud `profiles`, `progress`, `scene_plays` first, then device; aborts with a message if cloud delete fails. Needs end-to-end test |
| Turn cloud sync off / sign out | **Missing** — signing out must NOT delete local progress |
| Withdraw consent | **Missing** (= sign out + delete cloud copy) |
| Marketing opt-in / unsubscribe | **Missing** (no marketing emails are sent today) |
| Parent account area (create/manage account, sync on/off, edit profile, delete, updates opt-in) | **To build** — behind the parent gate, not in child onboarding |

---

## Login / cross-device sync — design direction (to lock)

- Login is a **parent feature**, not a child onboarding step. Local play always works without it.
- One action: **Continue** (no separate Sign up / Log in). Passwordless email preferred.
- Screen direction: "Your child's adventure, wherever you go. Sign in to save progress and continue playing across devices." → Continue with email / Google / Apple / "Not now — I'll keep playing on this device". "Parent account only. Your child's profile is managed by you."
- After sign-in: explain cloud sync + obtain required consent → **then** upload minimum data → on another device the parent signs in → restore profiles/progress.
- One parent account → multiple child profiles, each with own progress; parent-only profile selector after sign-in when >1.
- Signing out must not silently delete local progress. Sync must not overwrite newer progress.

**Auth architecture (answer to "Supabase Auth or separate?")**: Google sign-in and email magic link both use **Supabase Auth** (`signInWithOAuth({provider:'google'})`, `signInWithOtp`) in `SignInScreen.jsx`. Apple is a "coming soon" stub; it would be added as another Supabase Auth provider. So login is an **extension of the existing setup**, not a new architecture. Until 2026-12-01 CloudSync also created an anonymous Supabase user at app start; that is removed.

---

## Parent account & cross-device — developer handoff (2026-12-01)

Locked: one parent account → up to **4** child profiles → independent progress each. Local play without an account. No new providers, newsletter integrations or profile fields in this work.

| # | Task | Status |
|---|---|---|
| 1 | Google sign-in from Dashboard → Settings returns there | **Done (code)**: single-use `gmb_signin_return` marker `{to:'dashboard', at}`, honoured within 10 min and only if a real (non-anonymous) parent session exists; otherwise normal start with the gate. Needs staging test |
| 2 | Parent dashboard: status, sign in, sync on/off, sign out, delete account copy, updates opt-in | **Done (code, compiles)**. Sign-out / sync-off keep local data. "Delete all data" = device + cloud. Per-child delete = Explorers card → Delete explorer → `CloudSync.deleteProfile`, now deletes that child's `profiles`, `progress` and `scene_plays` rows (filtered by child id, others untouched) even when sync is off. Edit card: "Name or nickname" + avatar; **age stepper removed**, saving clears any old stored age. Needs staging test |
| 3 | Parent login screen | **Done (code)**: "Your child's adventure, wherever you go." / "Sign in to save progress and continue playing across devices." / Google, email (magic link, one Continue for new + existing). Apple **hidden** (`SHOW_APPLE=false`) until built. Skip = "Not now — I'll keep playing on this device". "Parent account only. Your child's profile is managed by you." |
| 4 | Multi-child picker | **Done (code)**: existing picker renamed "Who's playing today?" (avatar + nickname, real profiles only, Add slot only when < 4, add goes through the gate, limit note at 4). New device + Google sign-in now waits for the cloud pull and shows the picker if the account has children. **Gap**: email magic link opens in a new tab with no return marker, so that tab starts at the welcome screen (profiles do download) |
| 5 | Independent progress + two-device sync | Not tested. Model unchanged: `profiles` row per child, `progress` row per child (`profile_id`), pull keeps newer local, then local pushed. **Gap**: pulling cloud profiles into a device that already has local ones can exceed 4 — needs a merge rule |
| 6 | Updates opt-in | **Done**: Option A — saved on the parent auth record (`user_metadata.gmb_updates_opt_in`), off by default, changeable in the dashboard, **nothing is sent**. Unsubscribe (email + dashboard) required before any send |
| 7 | Data-flow tasks | Open: remove `VITE_POSTHOG_KEY` on Netlify; inspect a real Sentry report; clean up old anonymous Supabase users; automate `beta_signups` deletion |
| 8 | Staging tests | Open — see list below |

**Server-side 4-profile limit (not applied — run in Supabase SQL editor after review):**

```sql
create or replace function enforce_max_profiles() returns trigger
language plpgsql as $$
begin
  if (select count(*) from profiles where user_id = new.user_id and id <> new.id) >= 4 then
    raise exception 'GMB: a parent account can have at most 4 child profiles';
  end if;
  return new;
end $$;

drop trigger if exists profiles_max_four on profiles;
create trigger profiles_max_four
  before insert on profiles
  for each row execute function enforce_max_profiles();
```

Note `CloudSync.pushProfiles` upserts all local profiles in one call; with the trigger, a 5th row makes that whole upsert fail — the client should then show the limit message.

**Staging tests (definition of done):** 1 / 2 / 4 children and a 5th attempt; edit a child; Device A → sign in on Device B → all profiles, correct progress per child, progress from B syncs back to A; delete one child (others stay, cloud rows gone); sync off (local stays); sign out and back in; account delete with 2 children; check `profiles`, `progress`, `scene_plays`, `beta_signups`; QR handoff on a real iPad.

## Laws to assess (lawyer to confirm applicability)

- **US — COPPA** (amended rule effective 22 Apr 2026): child-directed service; verifiable parental consent for personal info from under-13s.
- **UK — ICO Children's Code**: high privacy defaults, child-focused DPIA/risk assessment, data minimisation.
- **EU — GDPR**: parental consent threshold 13–16 depending on country.
- **India — DPDP Act + Rules**: verifiable parental consent for under-18s; restrictions on tracking/behavioural monitoring of children. Child-data provisions scheduled for 13 May 2027 — build for them now.

## Documentation still needed

- Parent privacy notice (rewrite `PrivacyPolicy.jsx` **last**, describing the implemented system; currently says "local-only" and has `privacy@example.com`)
- Child-friendly explanation where appropriate
- Record of parental consent and withdrawal
- Security controls + access restrictions (Supabase RLS on `profiles`, `progress`, `scene_plays`, `beta_signups` — verify delete is allowed for own rows)
- Data retention and deletion rules
- Agreements (DPAs) with Supabase, Sentry, Resend, Google, Netlify
- Landing page FAQ still names PostHog — update when the policy is final

## Change log

- 2026-12-01: doc created; age screen removed; nickname wording; sign-in reworded to sync purpose with notice; email-the-link removed; no anonymous cloud account (local-only until parent signs in, then local data uploaded); PostHog init disabled; Parent Dashboard delete covers cloud + `scene_plays`.
