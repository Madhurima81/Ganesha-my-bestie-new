# GMB Privacy & Compliance — Release Gate

One place for everything privacy/compliance. Product decisions get made once,
recorded here, and checked off. **Paid launch to international child users is
blocked until every box in "Release gate" is ticked**, including the lawyer review.

> These product changes put GMB on a privacy-by-design path. They are **not** a
> compliance certificate. A qualified children's-privacy lawyer must review the
> actual implementation, data flows and launch markets before release.

Last updated: 2026-12-01

---

**Contents:** Source document · Developer action tracker (12 steps) · Release gate · Locked product decisions · Onboarding flow ·
Data flow · Parent controls · Login / cross-device design · Parent account handoff (+ merge rule, 4-child SQL, staging tests) ·
Laws · Documentation still needed · Change log · **Appendix A** — compliance workstreams P0/P1/P2, developer order, your actions,
not-building list · **Appendix B** — full Official Children's Privacy Compliance Checklist v1.0 (sections A–E, India DPDP dates,
acceptance test pack, source register, sign-off record)

## ⚠️ Current reality (2026-12-01): Supabase has never been set up

Madhurima confirmed no Supabase project exists, and `.env` holds the placeholder `your_…` URL. So **today GMB is
entirely local-only**: `isSupabaseEnabled()` is false, sign-in, consent, merge, sync and the delete-account function
cannot run, and **no child or parent data has ever been stored in a GMB cloud database**. `beta_signups` never
existed either (the old email functions had nothing to write to).
The account/sync/consent code stays in place, switched off, for when a project is created. Creating one is a
deliberate later step, after the privacy decisions (notice, verification method, lawyer review) — then run the
RLS, 4-profile limit and table SQL from scratch (no `scene_plays`).
What still leaves the device today: **only Netlify hosting logs.** Google Fonts no longer (self-hosted, F8).

**Netlify environment checked 2026-12-01 (screenshot from Madhurima):** the only variable is `RESEND_API_KEY`
(Builds, Functions, Runtime; 4 contexts). So on staging/production: **no `VITE_POSTHOG_KEY`** (PostHog never ran
live — tracker step 4's Netlify item is closed), **no `VITE_SENTRY_DSN`** (Sentry has never sent live crash reports;
the scrubbed config applies when a DSN is added), no `VITE_ANTHROPIC_API_KEY`, no Supabase variables.
`RESEND_API_KEY` is unused after F1/F2 — recommended: delete it.

## Launch decision (2026-12-01): Track 1 — local-only, India first

GMB launches **local-only**: no parent accounts, no cloud sync (production switch stays off). Wording rule:
say **"child gameplay data stays on the device"**, never "no data leaves the device" — Netlify hosting logs still
receive IP address and browser details. India is the first market; no future-market compliance work now.

Done 2026-12-01 (code, not yet deployed-tested):
- Privacy Policy screen rewritten for local-only (what is saved, kept on device, Netlify hosting logs, no ads/tracking/chat/selling, how to delete, contact).
- Landing page FAQ "Is my child's data safe?" rewritten (no Supabase/PostHog/sign-in/cloud copy).
- Parent Dashboard "Delete all data" says "this device" while sync is off.

### Launch list — India-first, local-only (the 7 items)

| # | Item | Owner | Status |
|---|---|---|---|
| 1 | Confirm the privacy contact email | Madhurima (buying the GMB domain first) | ☐ Open — set `PRIVACY_EMAIL` in `src/lib/config/contact.js`; until then the policy and FAQ say "coming soon" (no fake address) |
| 2 | Privacy Policy: Netlify hosting-logs line | Dev | ✅ Code done (whole policy rewritten for local-only) — check on staging |
| 3 | Landing FAQ: no Supabase/PostHog/sign-in/cloud; no accounts, no ads, gameplay on device; pricing unchanged | Dev | ✅ Code done — check on staging |
| 4 | `RESEND_API_KEY` in Netlify | Madhurima | ✅ Decided 2026-12-01: **keep** for later email use. Not a privacy issue — it shares no data by itself and no live code uses it (continuation email deleted, feedback email unscheduled and needs Supabase). Any future email feature needs its own notice/opt-in/unsubscribe check first |
| 5 | Real iPad + phone test (install, QR, voice, 13 scenes, Play Again, delete) | Madhurima | ☐ Open — `docs/LAUNCH_TEST_SHEET.md` |
| 6 | Lawyer review of the local-only version (privacy policy + India children's-app requirements) | Madhurima | ☐ Open |
| 1b | **Pick the final public address (buy the GMB domain) BEFORE real families play** | Madhurima | ☐ Open — GMB is local-only: a child's profile and progress live on the device under ONE web address, so families who start on `…netlify.app` and later move to your own domain lose their saved progress. Landing "Start Free", the QR code and the share link all use whichever address the parent opened, so share only the production/final address, never the staging one. Same domain gives the privacy email (item 1) |
| 7 | Final production check: the tested and reviewed version is what goes live, cloud sync disabled (`VITE_CLOUD_SYNC_ENABLED` not set in production) | Madhurima + dev | ☐ Open — last step, after merging `staging` → `prod` |

Parent accounts and cloud sync are later work (Track 2), not part of these seven.

## Working checklist (v2, India first) — use this day to day

`GMB_Simple_Child_Privacy_Compliance_Checklist_v2_India_First.docx` (1 Dec 2026) **replaces v1 as the working checklist**.
One child-first privacy standard for every child; **India is the first market**; no separate US/UK/EU/China/Bangladesh
versions now — check only what differs when a market is chosen (child age, parent-verification method, extra notices/risk
assessments, data transfer/hosting, rights/deadlines). v1 (Appendix B) stays as the detailed reference.

| Done | Task | Status |
|---|---|---|
| ☐ | Parent notice | Draft in app (`ParentConsentPrompt`), wording not approved |
| ☐ | Verifiable parental consent | Gate built; verification method not chosen (checkbox = attestation only) |
| ☐ | Separate choices | Sign-in, consent/sync and updates opt-in are separate in code; not tested |
| ☐ | Data map | **Done per code review → `docs/DATA_FLOW_AUDIT.md`**; F1–F9 decided, all but F8 (fonts) implemented 2026-12-01; five post-deploy checks + network/DB evidence pending |
| ☐ | Supabase security (RLS on every table/API/function/bucket) | Not audited |
| ☐ | Profile limit (server) | SQL written, not run |
| ☐ | Sync and merge | Code done, not tested |
| ☐ | Parent rights and deletion | Partly built, not tested |
| ☐ | Vendor and retention checks | Not started |
| ☐ | Evidence | Not started |

Release rule (v2): no production child cloud sync until notice + required authorisation, Supabase access controls, the
4-profile limit, merge/deletion tests and the local-only check all pass.

## Source document

`GMB_Official_Childrens_Privacy_Compliance_Checklist_v1.docx` (v1.0, 1 Dec 2026, in Madhurima's Downloads) — the authoritative
requirement list (sections A–E, IDs A1–E9, acceptance test pack, source register, sign-off record). Not a legal opinion.
Rule from it: **no item passes on a developer's word — a staging test and retained evidence are required.**

**Production cloud sync stays OFF until every P0 item below has passing evidence.** Local-only play stays available.

## Developer action tracker (12 steps, status 2026-12-01)

| # | Step | Checklist IDs | Status |
|---|---|---|---|
| 1 | Four-child limit migration + RLS audit (tables, views, RPC, storage, edge functions; cross-account + unauthenticated tests; no service-role key in client) | E1, E2, C3 | **Open** — SQL written (below), not run; RLS not audited (no Supabase access from this machine yet) |
| 2 | Local/cloud merge + conflict handling | E3 | **Code done, untested** — rule below; interrupted-merge case not yet designed |
| 3 | Child + parent-account deletion tests | D4, D5, C11 | **Partial** — per-child + full delete code done (profiles, progress, scene_plays, sync on/off). Not done: `beta_signups`, auth identity deletion (Supabase admin, server-side), storage buckets (none known), vendor copies, backup retention |
| 4 | PostHog removed + telemetry audit | C4, C5 | **Partial** — init disabled in code; Netlify key still to remove; network audit on staging/prod not done |
| 5 | Sentry payload audit | C6, E7 | **Config tightened (code, 2026-12-01)** in `errorMonitoring.js`: `sendDefaultPii:false`, no performance traces, no breadcrumbs, no replay/profiling/feedback integrations; `scrubEvent` drops user, extras, breadcrumbs, server name, request headers/cookies/body, URL query+hash, frame vars, app state; replaces `profile_<id>` and emails in messages/tags/exception values; `reportError` no longer sends its context. **Still open:** in the Sentry project turn on "Prevent storing of IP addresses" + Data Scrubber (dashboard, Madhurima/dev); trigger a test crash on staging and keep the sanitised event as evidence |
| 6 | Local-only boundary (Play Now, About Me, drawings, mid-play state) | B6, C1, C2 | **Partial** — code: no anonymous account; checked "skip" creates no Supabase session. Network capture + DB check of a full scene not done |
| 7 | QR handoff + email magic-link return | C10, E8 | **Partial** — email return done (code). QR today is a **plain app link, not a token** — the checklist's expiring single-use token is not built; real-iPad test open |
| 8 | Parent notice + consent flow | B1–B5, C8 | **Partial (code)** — consent GATE built: after sign-in nothing syncs until the parent reads `ParentConsentPrompt` (draft notice `draft-2026-12-01`, unticked checkbox) and agrees. Record on the parent auth record `user_metadata.gmb_consent = {version, at, method:'parent-attestation-checkbox', scope:'cloud-sync', withdrawnAt?}`; a new notice version re-asks. "Not now" = sync off, local only. Withdraw = separate dashboard action. **Still open:** notice wording approval; verification method (COPPA/DPDP r.10) — the checkbox is attestation only; move the record to a server-side append-only consent log table (user_metadata is editable by the user) |

**Production switch:** `VITE_CLOUD_SYNC_ENABLED` (in `supabase.js` → `isCloudSyncAvailable`). Unset/anything but `true` ⇒ no sign-in screen in onboarding, dashboard shows "Saved on this device … coming soon", CloudSync never starts. Set it to `true` **only on the Netlify staging deploy context** for testing; production stays off until the P0 evidence is reviewed.
| 9 | Parent access, correction, withdrawal, deletion controls | D1–D3, D6, D7 | **Partial** — sync off, sign out, delete account copy, per-child delete, edit nickname/avatar exist. Missing: data view/export, privacy contact, distinct "delete parent account" (auth record), defined sync-off retention semantics |
| 10 | Vendor register, retention schedule, security review | A5, C7, C11, E4, E6 | **Open** |
| 11 | Backup/restore + breach-response tests | E4, E5 | **Open** |
| 12 | Full staging acceptance test pack | E9 | **Open** |

**Madhurima's decisions/inputs:** launch markets (A1–A4) · real privacy contact email (D6) · approve notice + consent wording (B3) · marketing stays disabled for first release (recommended yes) · review staging evidence before enabling production sync · India re-review before 13 May 2027.

**Not building now:** international age verification before markets are decided; age/DOB collection; PostHog; newsletter workflow; mandatory parent accounts.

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

### Follow-up after 77fccf0d

| Item | Status |
|---|---|
| A. Email sign-in return | **Done (code)**: the magic link carries `?gmb_return=onboarding\|dashboard&t=<sent>`; App strips it, honours it once, within 60 min, only with a real parent session; waits for the cloud pull, then Dashboard → Settings, or the picker if the account has children, else child creation. **Needs** the Supabase Redirect URLs allowlist to accept the query (e.g. `https://staging--ganesha-my-bestie-new-jan.netlify.app/**`) |
| B. Server-side 4-profile limit | **Not applied** — SQL below; needs someone with Supabase access to run it and verify a 5th insert (app + direct API) is rejected and that deleting one allows a new one |
| C. Profile merge rule | **Done (code)**: see rule below |
| D. Staging checks | Open |
| E. Release checks | Open (Netlify PostHog key, Supabase redirect allowlist, record results here) |

**Merge rule (implemented in `CloudSync` + `ProfileMergePrompt`):**
1. On sign-in the account's profiles are pulled; matching is by stable profile **id**, never by name. Same id = same child; the newer progress copy wins (cloud `updated_at` vs local `lastSaved`), so newer progress is never overwritten.
2. Every profile in the account is "linked" on this device. **Only linked profiles are ever uploaded** (profiles, progress, `scene_plays`).
3. Local profiles not in the account are **candidates**. Nothing is uploaded until the parent confirms in the merge prompt (shown only on parent screens: Parent Dashboard, profile picker).
4. If account + candidates ≤ 4: "Add these explorers to your account?" (all pre-selected).
5. If more than 4: the parent picks up to the room left; the others are kept **on this device only** (remembered, not asked again, never deleted).
6. Account full (4): "Your account is full" — the extras stay on the device.
7. A child created while signed in joins the account if there is room, otherwise stays on the device.
8. Deleting a child frees its account slot.

Cases to test: 2 local + 1 cloud, 2 local + 2 cloud, 3 local + 2 cloud, duplicate ids (same child on two devices), different progress on local vs cloud copy.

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

---

## Appendix A — GMB compliance workstreams (Madhurima, 2026-12-01)

**Do not enable production cloud sync until the P0 work is tested and signed off.** Local-only play stays available meanwhile.

### 1. P0 — Complete before enabling production cloud sync

**Supabase security and four-child limit**
- Run the four-child limit SQL migration in Supabase.
- Verify the limit is enforced server-side, not just in the interface.
- Audit Row Level Security (RLS) on every table, view, RPC, storage bucket and edge function.
- Test that Parent A cannot access Parent B's child profiles or progress.
- Confirm unauthenticated users cannot read or modify child data.
- Confirm no Supabase service-role key is exposed in the app.
- *Developer proof:* database migration output, RLS policy review and cross-account security test results.

**Local and cloud profile merging**
- Implement the merge flow when a device with local profiles signs into an account that already has cloud profiles.
- Identify duplicate profiles using stable IDs.
- Ask the parent to choose which profiles to associate if the combined total exceeds four.
- Keep unselected local profiles on the original device.
- Never silently delete or overwrite progress.
- Prevent older cloud progress from replacing newer local progress.
- *Developer proof:* test local profiles against existing cloud profiles, including a combined total above four and conflicting progress.

**Child data deletion**
- Delete one child profile and all associated progress.
- Check `scene_plays` and `beta_signups`.
- Check storage buckets and any other linked records.
- Confirm siblings remain untouched.
- Test deletion with sync switched both on and off.
- Test deleting the entire parent account and all associated child data.
- Check deletion from relevant vendors and document any backup retention period.
- *Developer proof:* before-and-after database checks, storage checks and deletion test results.

**Remove child behavioural analytics**
- Remove `VITE_POSTHOG_KEY` from Netlify.
- Confirm PostHog SDK initialisation and child event calls are removed or disabled.
- Check staging and production network requests.
- Confirm no child profile IDs, persistent device IDs or play histories reach analytics.
- *Developer proof:* Netlify configuration evidence and network audit showing no child-level PostHog tracking.

**Audit Sentry** (Sentry can remain only if its actual data collection is appropriately limited)
- Check user information, breadcrumbs, URLs and request payloads, attachments and screenshots, session replay or other recording features.
- Trigger a test crash during child play and inspect the received event.
- *Developer proof:* a sanitised Sentry event showing that child identity, profile IDs, drawings and progress are not included unnecessarily.

**Verify the local-only boundary**
- Confirm About Me answers stay on the device.
- Confirm drawings stay on the device.
- Confirm settings and mid-play state stay on the device where intended.
- Confirm Play Now does not create an anonymous cloud profile.
- Confirm completing a scene without signing in creates no child cloud records.
- *Developer proof:* network capture and database checks from a fresh installation.

### 2. P1 — Parent consent and privacy experience

The grown-up number challenge can remain as a parent-access boundary, but it is not proof of parental identity or consent.
- Keep parent account authentication separate from parental verification.
- Write a clear parent-facing privacy notice.
- Explain what child information is stored, and why each item is needed.
- Explain which companies receive data, including Supabase, Google, Sentry and Resend.
- Explain retention and deletion.
- Obtain the applicable parental authorisation before cloud processing.
- Record the notice version, consent date, purpose and verification method.
- Provide a way to withdraw consent or turn off sync.

**Important:** Google sign-in and an email OTP are not automatically sufficient for verifiable parental consent. For India, the DPDP Act's child-data provisions and Rule 10 are scheduled to take effect on **13 May 2027** — design for that now.

### 3. P1 — Parent rights and account controls

- View the child information GMB stores.
- Correct profile information.
- Turn cloud sync off.
- Delete an individual child profile.
- Delete the parent account.
- Withdraw relevant consent.
- Contact GMB about privacy issues (a real, monitored privacy contact email, published in the app and privacy policy).

| Parent action | What should happen |
|---|---|
| Turn sync off | Stop future cloud syncing |
| Delete one child | Delete that child's associated data |
| Delete parent account | Delete the parent account and associated child data, subject to lawful retention |
| Withdraw consent | Stop processing that relies on the withdrawn consent |

Do not combine all four actions into one button.

### 4. P1 — Vendors, data retention and security

- Review Supabase terms, data region, subprocessors and deletion process.
- Review Google sign-in scopes and data handling.
- Review Sentry terms and data handling.
- Review Resend terms and data handling.
- Review hosting and QR-transfer services.
- Record what information each vendor receives.
- Record how long each data category is retained.
- Document backup retention and deletion.
- Check HTTPS, encryption, administrator MFA and secret management.
- Prepare a data-breach response procedure.
- Test backup restoration.
- Keep **one vendor register** rather than scattered notes.

### 5. P1 — QR handoff and authentication

- Test QR transfer on a real iPad.
- Ensure QR tokens expire, can only be used once, and replayed or tampered tokens fail.
- Test email magic-link sign-in when it opens a new tab; confirm the parent returns to the correct screen.
- Check Supabase redirect URLs for staging and production.
- Check OAuth state and redirect security.

### 6. P2 — Decide which international markets GMB will serve

| Market | What GMB needs to assess |
|---|---|
| India | DPDP Act and DPDP Rules, especially child-data requirements |
| United States | COPPA, if the service is covered |
| United Kingdom | UK GDPR and Children's Code |
| European Union | GDPR and country-specific child-consent age thresholds |

If GMB is not launching in a market yet, record it as a future launch requirement rather than adding complexity today.

### 7. Developer implementation order (12 steps)

1. Run four-child limit migration and verify RLS — *Supabase*
2. Implement local/cloud merge and conflict handling — *Sync*
3. Complete child-specific and parent-account deletion tests — *Deletion*
4. Remove PostHog from Netlify and audit production telemetry — *Analytics*
5. Audit Sentry payloads — *Analytics*
6. Verify Play Now and all local-only data boundaries — *Data*
7. Implement and test QR handoff and email magic-link return — *Authentication*
8. Write parent privacy notice and consent flow — *Privacy*
9. Implement parent access, correction, withdrawal and deletion controls — *Parent controls*
10. Complete vendor register, retention schedule and security review — *Operations*
11. Complete backup/restore and breach-response tests — *Security*
12. Run the full staging acceptance test pack — *Release*

(Live status of each step: "Developer action tracker" near the top of this file.)

### What Madhurima personally does

1. Decide and document the initial launch markets.
2. Provide the real GMB business/privacy contact email.
3. Approve the parent privacy notice and consent wording.
4. Decide whether marketing emails stay disabled for the first release (recommended: yes).
5. Review the completed staging test evidence before authorising production cloud sync.
6. Schedule a final review of the India requirements before 13 May 2027.

### What we are not building now

- A complex international age-verification system before deciding which markets are launching.
- Age or date-of-birth collection in child onboarding without a real product need.
- PostHog, reintroduced just to get more engagement data.
- A newsletter workflow before the product and consent foundations are complete.
- Mandatory parent accounts for children to play.

The biggest immediate risk is not a missing policy paragraph; it is enabling cloud sync before access control, merging, consent gating and deletion have actually been tested.

---

## Appendix B — GMB Official Children's Privacy Compliance Checklist (v1.0, full text)

Converted from `GMB_Official_Childrens_Privacy_Compliance_Checklist_v1.docx` (1 December 2026). The Word document stays the master copy; if they differ, the Word document wins. Not a legal opinion.

### GMB — Official Children's Privacy Compliance Checklist

Working document | Version 1.0 | 1 December 2026

Purpose: turn official children’s privacy requirements into product decisions, engineering tasks, tests and evidence for Ganesha My Bestie (GMB).

Important scope note. This is an operational checklist based on primary legislation, official gazettes and regulator guidance reviewed on the date above. It is not a legal opinion. Applicability depends on where GMB is offered, who it is directed to, who actually uses it, what data is processed and which entities determine the purposes and means. Items marked “verify” must not be treated as passed.

#### How to use this checklist

Status key: NOT VERIFIED = no evidence reviewed; PARTIAL = design or implementation described but not fully tested; OPEN = change or decision required; CONDITIONAL = applies only if the market/service trigger is met; TARGET = required before launch or before the relevant law takes effect.

The current GMB architecture and developer update are used as the starting point: optional parent account and cloud sync; local play mode; nickname/child profile; Supabase progress; Google/email sign-in; QR handoff; Sentry; PostHog planned for removal; Resend parent email.

No item is marked compliant solely because a developer says it is implemented. A passing staging test and retained evidence are required.

Separate parent account authentication, parental authorisation, sync consent and marketing opt-in. They are different purposes and must not be bundled.

Do not collect a child’s legal name or date of birth merely to make onboarding feel complete. Use a nickname unless a documented product need justifies more.

#### Executive position for GMB

Keep Play Now available without an account. Keep child play data local by default; do not create an anonymous cloud profile on app launch.

Before any child personal data is transferred to cloud services, show the parent a standalone, plain-language notice explaining each data item, purpose, recipients/processors, retention and parent controls; obtain the legally required authorisation for the markets served.

The random-digit grown-up gate is an access boundary, not proof that the user is an adult or the child’s parent, and not by itself verifiable parental consent.

Disable child behavioural analytics and remove the PostHog key unless and until a documented, lawful, child-appropriate analytics design is approved. Do not send child names, profile IDs, persistent child identifiers or event histories to analytics.

Keep marketing consent separate, optional and unchecked. Do not send marketing emails until unsubscribe, suppression and proof-of-consent workflows are implemented.

Complete the server-side four-child profile limit, cross-device merge safeguards, end-to-end deletion and real-device QR handoff tests before enabling production cloud sync.

#### A. Applicability — which laws apply and why

| ID / requirement | Exact source | Plain-English meaning | GMB status now | Change / action | Developer acceptance test | Evidence to retain |
|---|---|---|---|---|---|---|
| A1 — India / DPDP Act scope | DPDP Act 2023, ss. 2(f), 2(i), 2(t), 3; commencement notification G.S.R. 843(E), 13 Nov 2025. | A child is anyone under 18. The Act covers digital personal data processed in India and certain processing outside India connected with offering goods/services to people in India. GMB is designed for children and processes profile/progress data; India is a core market. | Likely in scope; statutory core provisions ss. 3–17 are scheduled to commence 13 May 2027 under the 18-month phase. Confirm territorial facts and any later notifications before launch. | Treat DPDP as a design requirement now. Record GMB entity, establishment, hosting, target markets and data flows; re-check commencement notifications before 13 May 2027. | Test data inventory identifies every personal-data field, location, purpose, recipient and system; India user journey triggers required controls before child cloud processing. | Approved data map; market/app-store targeting record; copy of commencement notification and review date. |
| A2 — US / COPPA trigger | COPPA, 15 U.S.C. §§ 6501–6506; 16 C.F.R. §§ 312.2–312.8; FTC COPPA FAQ. | COPPA applies to child-directed online services collecting personal information from under-13s, and general-audience services with actual knowledge they do so. A child-focused GMB app is likely to meet the child-directed test if offered in the US. | Conditional on US availability/targeting; likely applicable if GMB is offered to US children under 13. Current audience and distribution settings not verified. | Decide whether US launch is in scope. If yes, implement COPPA notice, verifiable parental consent before collection/use/disclosure (subject to narrow exceptions), parent access/deletion and security. | US test account under 13 cannot create or transmit cloud child data before the consent workflow passes; parent can review and delete. | US availability/marketing decision; COPPA assessment; consent records; test report. |
| A3 — UK / Children’s Code trigger | UK GDPR; Data Protection Act 2018 s.123; ICO Age Appropriate Design Code, 15 standards. | The Code applies to relevant online services likely to be accessed by children in the UK. It expects best interests, DPIA, age-appropriate application, clear notices, high privacy defaults, minimisation and safe sharing. | Conditional on UK users/market. Given child-focused design, assume likely accessed by children if UK distribution is enabled. | Before UK launch, complete a child-focused DPIA and apply the Code standards. If reliable age recognition is not justified, apply child-protective standards to all users. | DPIA approved; privacy defaults tested; child-facing copy reviewed; no profiling/behavioural tracking by default. | DPIA, design review, privacy settings test evidence, UK market decision. |
| A4 — EU / GDPR trigger | GDPR Arts. 3, 6, 8, 12–14, 24, 25, 28, 32; national age threshold under Art. 8. | GDPR applies where GMB has an EU establishment or offers services to/monitors people in the EU. Where consent is the lawful basis for an information-society service offered directly to a child, the Art. 8 age threshold varies by Member State from 13 to 16; below it, parental authorisation is required. | Conditional on EU availability/targeting; Member State distribution and lawful basis not yet assessed. | Before EU launch, map countries, select lawful basis per purpose, configure country-aware parental authorisation where Art. 8 applies, and provide child-friendly transparency. | EU country test matrix demonstrates correct age/consent branch and no child data transfer before required authorisation. | EU market matrix, lawful-basis assessment, consent logs, localisation and test report. |
| A5 — Role allocation | India DPDP Act s. 2(i), (k); GDPR Arts. 4(7)–(8), 28; COPPA operator definitions. | GMB is likely the controller/data fiduciary for its own product decisions. Hosting, email, analytics and crash vendors may act as processors or independent controllers depending on their actual use and contract. | Likely GMB determines core purposes; vendor roles not verified. | Document GMB legal entity/contact, each vendor role, sub-processors, data locations and contract terms. Do not assume a vendor is a processor simply because it is called one. | Vendor register covers Supabase, Google, Sentry, Resend, hosting/CDN and QR transfer components, including purpose, fields, region, retention and contractual role. | Signed vendor register, DPAs/terms, subprocessor list and data-flow diagram. |

#### B. Parental consent — what must happen before cloud processing

| ID / requirement | Exact source | Plain-English meaning | GMB status now | Change / action | Developer acceptance test | Evidence to retain |
|---|---|---|---|---|---|---|
| B1 — India verifiable parental consent | DPDP Act s. 9(1); DPDP Rules 2025 r. 10; commencement: G.S.R. 843(E) and G.S.R. 846(E), 13 Nov 2025. | Before processing a child’s personal data, obtain verifiable consent from the parent/lawful guardian. Rule 10 requires technical/organisational measures and due diligence to check the person identifying as parent is an identifiable adult using reliable identity/age details available to GMB, details voluntarily provided, or a virtual token from an authorised entity. | OPEN / TARGET. Existing random-number gate is not verifiable parental consent. Rule 10 and s. 9 are scheduled to commence 18 months after 13 Nov 2025 (13 May 2027). | Design a parent flow that records affirmative consent and uses a verification method meeting r.10 when it takes effect. Do not claim Google login or email OTP alone verifies parenthood/adult status. | Under-18 child profile: cloud sync remains blocked until adult/parent verification and explicit consent complete; logs show who consented, when, method, notice version and scope. | Consent event record; verification provider/process evidence; screenshots; test run; versioned notice. |
| B2 — US verifiable parental consent | 16 C.F.R. § 312.5(a)–(c); FTC COPPA FAQ, Verifiable Parental Consent. | For covered US users, obtain verifiable parental consent before collecting, using or disclosing children’s personal information, except narrow rule exceptions. A method must be reasonably calculated to ensure the person is the parent. | CONDITIONAL / OPEN if US market. Simple adult gate or email OTP is not automatically sufficient. | Select a COPPA-compliant method. If using email-plus or text-plus, confirm the narrow conditions and no-disclosure restriction are met; do not assume these are suitable where third-party disclosure occurs. | US child account cannot upload or generate cloud records until consent method completes. Negative tests: child’s own email/phone does not silently pass; incomplete confirmation expires and temporary contact data is deleted. | Consent method assessment; notices; confirmation logs; deletion logs for uncompleted consent attempts. |
| B3 — Standalone notice before consent | India DPDP Rules 2025 r. 3 (effective 13 May 2027); COPPA 16 C.F.R. § 312.4; GDPR Arts. 12–14; ICO Code standard 4. | Explain in clear language what data is collected, why, what service it enables, who receives it, and how to withdraw/raise rights requests. India r.3 specifically requires an independently understandable notice, itemised data and purposes, and links/means for withdrawal and rights. | PARTIAL / OPEN. Parent login copy exists, but a complete data-specific notice and consent record have not been verified. | Create one concise parent notice before enabling cloud sync. Distinguish required sync data from optional marketing. Provide child-appropriate short explanation at relevant points. | Parent can read the notice before consent; consent cannot be pre-ticked; notice version and selected purposes are stored; app blocks cloud transfer if notice/consent not accepted. | Published privacy notice; in-app screenshots; notice version ID; consent database row; automated gating test. |
| B4 — Separate purposes and choices | COPPA 16 C.F.R. § 312.5(a)(2); DPDP Act ss. 4–6 (when effective); GDPR Arts. 5(1)(b), 6–7; ICO standards 7–9. | Do not bundle cloud sync, essential service emails and marketing. Where applicable, parents must be able to consent to internal use without agreeing to third-party disclosure. Marketing must be a separate optional choice. | PARTIAL. Updates opt-in is described as saved but no sends; no marketing workflow should be active. | Keep sync authorisation separate from optional marketing checkbox. Default marketing off. No newsletter sends until unsubscribe and suppression are tested. | Declining marketing does not block play or sync; revoking marketing preference stops future campaigns; no marketing event is inferred from account creation. | UI screenshots; preference records; unsubscribe test; suppression-list test. |
| B5 — Consent withdrawal / sync off | DPDP Act ss. 6(4)–(6), 9 (when effective); Rules r.3(c) (effective 13 May 2027); GDPR Art. 7(3); COPPA § 312.6. | Withdrawal must be as easy as giving consent. Stopping future processing is different from deleting the entire parent account. Existing cloud data must be handled according to the applicable law and the parent’s request. | OPEN. Sync on/off exists, but its precise effect on already-uploaded child data needs confirmation. | Define sync off as stop future sync; explain whether cloud data is retained, erased or placed in a restricted state. Provide a separate delete profile/account action. Ensure withdrawal is no harder than opt-in. | Parent turns sync off: subsequent writes stop; status is visible; no silent account deletion; parent can separately request deletion; re-enable requires appropriate consent where required. | UI and API tests; audit logs; written retention/withdrawal rule. |
| B6 — No cloud account before parent action | DPDP Act s. 9(1) (when effective); COPPA § 312.5; GDPR Art. 25; ICO standards 7–8. | Do not upload child personal data before the required parental permission. Local-only play is a safer product route if it genuinely remains local. | PARTIAL / OPEN. Product decision is Play Now local-only; confirm no anonymous cloud profile or telemetry is created on app start. | Enforce local-only by architecture, not just UI. Do not create Supabase child profile until parent flow and consent are complete. | Fresh install, skip account and complete a scene: zero child profile/progress rows in Supabase; no child identifier/event in analytics; no child personal data in network requests. | Network capture; Supabase row check; analytics vendor audit; test recording. |

#### C. Child data — what GMB can collect, store and share

| ID / requirement | Exact source | Plain-English meaning | GMB status now | Change / action | Developer acceptance test | Evidence to retain |
|---|---|---|---|---|---|---|
| C1 — Data minimisation | DPDP Act ss. 4–5 (when effective); COPPA 16 C.F.R. § 312.7; ICO standards 8 and 13; GDPR Art. 5(1)(c). | Collect only what is needed for the feature the child is using. Do not require extra information as the price of playing. | PARTIAL. Nickname/avatar and limited progress are planned; age removed; About Me answers/drawings local. | Maintain a field-by-field necessity register. No legal name, DOB, school, location, contacts, photo, microphone or free-text collection unless a feature need and safeguards are documented. | A child can start and complete a scene with only an optional nickname/avatar; no unnecessary field is mandatory; no hidden collection. | Data inventory; onboarding screenshots; network request capture; feature necessity decisions. |
| C2 — Local-only data boundary | DPDP Act ss. 4–5; GDPR Arts. 5 and 25; ICO standards 7–8. | Data that GMB says stays on the device must not quietly be copied to server, analytics, logs or crash reports. | PARTIAL / OPEN. About Me answers, drawings, settings and mid-play scene state are intended to stay local; verify all code paths. | Document local-only fields and enforce allow-listed cloud schema. Strip local-only data from logs and crash payloads. | Automated test confirms About Me answers/drawings/settings are absent from Supabase, Sentry, PostHog and outbound requests. | Field allowlist; network captures; Sentry test event; code review record. |
| C3 — Progress and profile scope | DPDP Act ss. 4–5, 9; COPPA §§ 312.7, 312.8; ICO standards 8–9. | A nickname, avatar, profile ID and progress can be personal data when linked or linkable to a child. Treat them as child data even if the name is not legal. | OPEN / VERIFY. Supabase profiles/progress/scene_plays are described; exact schema, identifiers and access controls not independently tested. | Minimise fields; use opaque IDs; do not expose child profile data publicly; document each purpose and retention period. | API response for one parent contains only that parent’s authorised profiles; child data cannot be queried by another account; no public profile URL. | Schema/data dictionary; RLS policy tests; API test output; access-control review. |
| C4 — No child behavioural tracking / targeted ads (India) | DPDP Act s. 9(3); exceptions under s. 9(4) and Rules r.12 / Fourth Schedule; effective 13 May 2027 for s.9(3). | India’s Act prohibits processing likely to cause detrimental effects and prohibits tracking or behavioural monitoring of children and targeted advertising to children, subject to prescribed exceptions. | PARTIAL / OPEN. PostHog events and persistent device ID were previously present; plan is to disable/remove key. Must verify deployed build and vendor-side collection. | Remove VITE_POSTHOG_KEY from Netlify; remove SDK/init and event calls from child journey; verify no alternative behavioural tracking. Do not use targeted ads. | Fresh install and play sessions produce no PostHog requests, persistent analytics ID or child-level behavioural profile; check production and staging. | Netlify environment screenshot; build output; network HAR; vendor project settings/export. |
| C5 — Analytics choice | COPPA definitions and §§ 312.2, 312.5, 312.8; DPDP Act s.9; ICO standards 8, 12; GDPR Arts. 5, 6, 25. | Analytics identifiers and event streams may be personal information/personal data. Calling them “anonymous” is not enough if they persist or can be linked. | OPEN. PostHog was configured for events and persistent device ID; removal is planned but not evidenced. | Default to no child analytics. If product analytics is later needed, assess aggregate, non-identifying metrics separately and obtain appropriate approvals before implementation. | No child ID, device ID, event-level play history or profile-linked event is sent to analytics; aggregate counters are demonstrably non-linkable if introduced. | Network tests; SDK config; analytics event schema; privacy review approval. |
| C6 — Crash reporting | COPPA § 312.8; DPDP Act ss. 8, 9; GDPR Arts. 5, 25, 32; ICO standards 8–9. | Crash tools can receive identifiers, URLs, breadcrumbs, user data, screenshots and request payloads. Minimise and secure them. | PARTIAL / VERIFY. Sentry is described as removing user info before send; actual payloads/breadcrumbs not audited. | Audit Sentry SDK configuration, user context, breadcrumbs, attachments, replay/session capture, request bodies, URLs and IP handling. Disable child/session replay. | Trigger a test crash during child play; inspect the received event and confirm no child name, email, profile ID, progress, drawing, free text or sensitive URL is present. | Sanitised Sentry event export; SDK config; vendor terms/DPA; test sign-off. |
| C7 — Vendor disclosure and processor control | DPDP Act ss. 8(2)–(3); COPPA §§ 312.5(a)(2), 312.8; GDPR Arts. 28, 32; ICO standard 9. | List every third party that receives data, why it receives it and what safeguards/contractual limits apply. Under COPPA parents must have the required choice about third-party disclosure. | OPEN / VERIFY. Supabase, Google sign-in, Sentry, Resend and hosting/QR services are in the architecture; contracts and exact fields not checked. | Create vendor register and data-processing agreements where required. Check subprocessors, locations, retention, security, deletion, breach notification, model training/secondary use and international transfers. | For each vendor, verify only approved fields leave GMB; vendor deletion request is executed; no vendor uses child data for its own advertising or unrelated purposes. | Signed terms/DPA; subprocessor list; data-flow diagram; vendor configuration exports; deletion confirmations. |
| C8 — Google sign-in | COPPA § 312.5; DPDP Act s.9; GDPR Arts. 6–8; Google API/OAuth terms (vendor review). | Google authentication proves control of a Google account under its flow; it does not by itself prove the account holder is the child’s parent or that they gave informed child-data consent. | PARTIAL. Google sign-in exists; parent identity/parenthood verification is not established. | Use Google only as an authentication method. Separately collect adult/parent verification and explicit consent where required. Request minimum OAuth scopes. | Successful Google login without completed parental verification/consent cannot create or sync child profile data. | OAuth scope screenshot; consent gate test; auth logs; privacy notice record. |
| C9 — Parent email / Resend | COPPA §§ 312.4–312.6; DPDP Act ss. 4–6, 9; GDPR Arts. 5–7, 13. | A parent email is personal data. Use it only for stated account, security and requested service communications; marketing is separate. | PARTIAL. Parent email used for login and Resend parent communications; beta signups also exist. | Separate account/service messages, feedback requests and marketing. Review beta_signups table and purpose; delete stale/unneeded records; add unsubscribe before marketing. | Parent without marketing opt-in receives no marketing; deleting account removes or appropriately de-identifies linked beta signup; service email contains no child details beyond necessity. | Email templates; preference table; unsubscribe test; Resend logs; beta_signups deletion test. |
| C10 — QR handoff / Send to iPad | DPDP Act ss. 4–5, 8–9; COPPA §§ 312.5, 312.8; GDPR Arts. 5, 25, 32. | QR transfer can expose a token or child profile. It should be short-lived, one-time, hard to guess and scoped to the intended transfer. | PARTIAL / VERIFY. QR handoff is a device transfer, not email; real iPad test remains outstanding. | Use expiring single-use tokens; avoid embedding personal data in QR; require parent action; invalidate after use/expiry; prevent token reuse and enumeration. | A QR token expires, works once, cannot be guessed or reused, and exposes no child data to a scanner without the intended transfer flow. | Token design; expiry/replay tests; real iPad test recording; server logs. |
| C11 — Retention and backups | DPDP Act s. 8(7)–(8); DPDP Rules r.8 (effective 13 May 2027); COPPA § 312.10; GDPR Art. 5(1)(e). | Keep personal data only as long as needed for the stated purpose, subject to specific legal retention duties. Backups and processors must be included in the deletion/retention plan. | OPEN. Retention periods for profiles, progress, scene_plays, beta_signups, logs and backups not fully documented. | Set a retention schedule per data class. Verify whether any statutory minimum log-retention rule applies to GMB; do not promise instant deletion from immutable backups if the technical reality differs—explain the schedule. | Expired/inactive profile deletion runs as designed; backups age out on documented schedule; processor copies are erased; no indefinite scene_plays or beta_signups remain. | Retention matrix; scheduled-job logs; backup policy; processor deletion attestations. |

#### D. Parent rights — access, correction, withdrawal and deletion

| ID / requirement | Exact source | Plain-English meaning | GMB status now | Change / action | Developer acceptance test | Evidence to retain |
|---|---|---|---|---|---|---|
| D1 — Parent access and review | DPDP Act ss. 11–14 (effective 13 May 2027); COPPA § 312.6; GDPR Arts. 12, 15; ICO standard 15. | Parent must have an effective way to understand and, where applicable, review the child data held by GMB and request a copy. | OPEN / VERIFY. Parent settings/account section exists; data export/access path not confirmed. | Provide a parent-only view or request process listing profile, progress, identifiers and relevant records; verify requester before disclosure. | Parent can request/view all linked child profile and progress data; sibling profiles are not mixed; request is logged and fulfilled within applicable deadline. | Access request test; export sample; identity verification record; fulfilment log. |
| D2 — Correction | DPDP Act s. 12 (effective 13 May 2027); GDPR Art. 16. | Parents must be able to correct inaccurate personal data, subject to the applicable law. | PARTIAL. Profile editing exists; correction of account email and other linked records not tested. | Provide parent controls for nickname/avatar/profile correction and a route to correct account data; propagate corrections safely to processors. | Change a nickname/profile value; all authorised systems update; old value does not remain in active copies except documented logs/backups. | Correction test; audit log; vendor propagation evidence. |
| D3 — Withdrawal is not account deletion | DPDP Act s. 6(4)–(6), s. 9; GDPR Art. 7(3); COPPA § 312.6. | Stopping consent/sync and deleting the parent account are separate choices. Withdrawal should stop processing that relies on the consent; deletion is a separate request and may have different lawful-retention handling. | OPEN. Sync toggle and delete-account copy exist; actual semantics need clear definition. | Create distinct actions: turn sync off/withdraw relevant consent; delete a child profile; delete parent account. Explain what happens to already-synced data for each. | Turning sync off stops future sync but does not unexpectedly erase sibling profiles or parent account; deletion path removes selected child and associated records. | Three separate UI/API test cases; product copy; database audit output. |
| D4 — Delete one child profile | DPDP Act ss. 8(7), 12–14; COPPA § 312.6; GDPR Arts. 17, 19. | A parent should be able to delete one child’s data without deleting siblings, unless law requires retention of a limited record. | PARTIAL. Developer reports deletion now removes that child’s cloud data even with sync off; full end-to-end test remains outstanding. | Verify every table, storage bucket, auth mapping, analytics, email, logs and processor copy. Preserve siblings and parent account. | Delete child A from a four-child account: all A-linked rows and files removed; B–D remain intact and usable; no orphaned scene_plays/beta_signups remain. | Before/after DB query; storage listing; processor deletion response; automated regression test. |
| D5 — Delete parent account | DPDP Act ss. 8(7), 12–14; COPPA § 312.6; GDPR Art. 17. | Parent account deletion should remove associated child data and account data unless a specific legal retention exception applies; explain any retained data. | PARTIAL / OPEN. Delete-account explanation exists; full implementation/test not confirmed. | Define deletion scope and exceptions. Cascade across profiles, progress, scene_plays, auth identities, beta signups, Resend lists and vendor systems; preserve only legally required records. | Delete parent account with multiple profiles: all linked child data and account data removed from active systems; no sibling survives under deleted parent; exceptions are logged and isolated. | Deletion runbook; DB verification; vendor confirmations; auth deletion log; test report. |
| D6 — Complaint/contact route | DPDP Act s. 8(9)–(10); DPDP Rules r.9 (effective 13 May 2027); COPPA § 312.6; GDPR Arts. 12–13. | Publish a real business contact for privacy questions and maintain an effective grievance/request process. India r.9 requires prominent contact information on the website/app and in rights responses. | OPEN. Privacy contact and grievance process not confirmed; placeholder/privacy-policy contact may remain. | Choose monitored business email/contact; publish in app/site/privacy notice; assign owner and response workflow. Do not publish a fake or unmonitored address. | Submit a test privacy request; it reaches the designated owner, is acknowledged, tracked and closed; contact appears in app/site and response template. | Published contact screenshot; request register; sample acknowledgement and closure record. |
| D7 — Marketing unsubscribe | COPPA § 312.5; DPDP Act ss. 4–6; GDPR Arts. 7, 21; applicable electronic marketing rules. | Marketing must be optional and revocable. Do not treat account email as permission to market. | OPEN / HOLD. Updates opt-in is saved but no sends are planned. | Keep marketing disabled until unsubscribe, suppression, preference audit and lawful basis are implemented. Never make it preselected. | Opt out through email link; address is suppressed across campaigns; re-subscribe requires a fresh affirmative action; sync/account remains unaffected. | Unsubscribe test; suppression export; preference timestamp/source; email campaign configuration. |

#### E. Technical safeguards — Supabase, Google, Sentry, Resend, security and retention

| ID / requirement | Exact source | Plain-English meaning | GMB status now | Change / action | Developer acceptance test | Evidence to retain |
|---|---|---|---|---|---|---|
| E1 — Supabase access control / RLS | DPDP Act s. 8; DPDP Rules r.6 (effective 13 May 2027); COPPA § 312.8; GDPR Arts. 25, 32. | Only the authenticated parent should access their own account and associated child profiles. Server-side controls must enforce this; UI hiding is not security. | OPEN / NOT VERIFIED. Supabase stores parent/profile/progress data; RLS policy evidence not supplied. | Audit every table, view, RPC, storage bucket and edge function. Enable and test RLS; deny by default; avoid service-role exposure in client. | Parent A cannot read/update/delete Parent B’s rows by changing IDs or calling APIs directly; unauthenticated requests are denied; service key absent from client bundle. | RLS policy export; automated cross-account tests; secret scan; Supabase configuration snapshot. |
| E2 — Four-child limit | DPDP Act s. 8; general security/accountability controls; GMB product rule. | Maximum four child profiles per parent must be enforced by the database/API, not only the interface. | OPEN. SQL is documented in COMPLIANCE.md but developer must run it in Supabase SQL editor; server-side enforcement unverified. | Run reviewed migration; add transactional constraint/trigger/RPC to prevent race-condition fifth profile; test concurrent requests. | Create profiles 1–4 succeeds; fifth fails server-side with safe message; concurrent requests cannot create fifth; existing profiles unaffected. | Migration ID; SQL execution output; API tests; database constraint/trigger evidence. |
| E3 — Local/cloud merge and conflict safety | DPDP Act s. 8; GDPR Arts. 5(1)(f), 25, 32; COPPA § 312.8. | When local and cloud profiles meet, never silently overwrite, duplicate, or delete. Parent must decide what to associate or upload. | OPEN. Developer identified merge rule as outstanding; four-profile cap makes this a launch blocker for sync. | Implement explicit parent review: stable IDs identify matches; if combined count exceeds four, parent chooses; unselected local profiles stay on device; sync conflicts use version/timestamp strategy that cannot overwrite newer progress with stale cloud state. | Test local 2 + cloud 3; duplicate IDs; count >4; stale cloud vs newer local; interrupted merge. No data disappears without explicit parent confirmation. | Merge design; conflict test matrix; before/after DB snapshots; parent confirmation UI capture. |
| E4 — Transport and storage security | DPDP Act s. 8; DPDP Rules r.6 (effective 13 May 2027); COPPA § 312.8; GDPR Art. 32. | Use secure transport, access controls, encryption, secret management, monitoring and tested recovery appropriate to the risk. | OPEN / NOT VERIFIED. Hosting and database security configuration not inspected. | Confirm HTTPS/TLS, encryption at rest, backups, least-privilege roles, MFA for admin access, secret rotation, environment separation and restore procedure. | Automated scan confirms HTTPS; secrets absent from repo/client; production access requires MFA; restore drill succeeds; no public storage bucket exposes child data. | Security configuration export; scan results; MFA evidence; backup/restore test; incident runbook. |
| E5 — Breach response | DPDP Act s. 8 and DPDP Rules r.7 (effective 13 May 2027); GDPR Arts. 33–34; COPPA § 312.8. | Have a process to detect, contain, investigate, document and notify affected parties/regulators when required by applicable law. | OPEN. No incident plan or tabletop evidence supplied. | Write incident runbook with owner, severity, vendor escalation, evidence preservation, legal notification clocks and parent communication template. Confirm current effective dates and exact deadlines for each market. | Simulated child-data exposure is escalated, contained, documented and assessed against applicable notification requirements within internal SLA. | Incident plan; vendor contacts; tabletop report; breach register; notification templates. |
| E6 — Vendor contracts and deletion | DPDP Act s. 8(2)–(3); DPDP Rules r.6; GDPR Art. 28; COPPA § 312.8. | Processors must handle data only under appropriate instructions and safeguards; GMB must know how to get data deleted and respond to incidents. | OPEN / NOT VERIFIED. Vendor contracts, subprocessors and deletion paths not reviewed. | Collect and review Supabase, Sentry, Resend, Google and hosting terms/DPAs; map sub-processors and data regions; document deletion and breach channels. | For each vendor, GMB can identify fields stored, region, subprocessors, retention, deletion route and incident contact; deletion request is testable. | Executed DPA/terms; vendor questionnaire; subprocessor register; deletion test confirmations. |
| E7 — Logs, identifiers and admin access | DPDP Act s. 8; Rules r.6 and r.8 (effective 13 May 2027); COPPA § 312.8; GDPR Art. 32. | Operational logs can contain personal data. Restrict access, redact identifiers, set retention and monitor privileged access. | OPEN / VERIFY. Scene play timestamps, persistent IDs and app logs described; logging payloads not inspected. | Audit logs and server logs for child names, emails, profile IDs, IPs, URLs, request bodies and tokens. Minimise and restrict. Apply a retention schedule. | Search log stores for seeded test child data; no unnecessary child identifiers or tokens appear; admin access is logged and limited. | Log audit export; redaction tests; role list; retention settings. |
| E8 — QR and auth secrets | DPDP Act s. 8; COPPA § 312.8; GDPR Art. 32. | Tokens and OAuth credentials must not be exposed in QR content, logs or client source. A stolen token must not grant persistent access. | PARTIAL / VERIFY. QR handoff and Google auth return behaviour implemented; staging tests pending. | Use short-lived, single-use transfer tokens; secure OAuth redirect allowlist; state/nonce validation; avoid sensitive tokens in URL history/logs. | Tampered state, expired token, replayed QR and unapproved redirect are rejected; sign-in return opens correct parent screen only after verified auth. | Auth security tests; redirect allowlist; QR replay/expiry tests; code review. |
| E9 — Release gate and evidence | DPDP Act ss. 8–9; COPPA §§ 312.5, 312.8; GDPR Arts. 24–25, 32; ICO DPIA/accountability expectations. | GMB needs evidence that safeguards work, not just written policies. | OPEN. Build reportedly passes, but staging tests were not completed. | Create a release checklist and block cloud sync launch until all P0 tests pass: RLS, consent gate, four-profile cap, merge, deletion, Sentry audit, PostHog removal, QR transfer and backup/restore. | CI or signed QA report shows each P0 test passing on staging and production configuration is reviewed before release. | Signed QA checklist; CI run; deployment commit; production configuration screenshots; release approval. |

#### India DPDP commencement — do not miss this

The Act and Rules have phased commencement. The official commencement notification G.S.R. 843(E), dated 13 November 2025, brings sections 3–5, sections 6(1)–(8), sections 7–10 and related provisions into force 18 months after publication. The official Rules notification G.S.R. 846(E), dated 13 November 2025, brings Rules 3 and 5–16 (including Rule 10) into force after 18 months. On the dates in those notifications, that is 13 May 2027. This checklist is dated 1 December 2026, so these core operational requirements are scheduled but not yet in force on that date. Build ahead of the deadline and re-check for amendments or later notifications.

The DPDP Act defines a child as a person under 18. Rule 10’s India verification design should not be replaced with an assumption that a Google login, email OTP or random-digit gate is enough. The Rule describes adult/identity checks by reference to reliable identity-and-age details available to the Data Fiduciary, details voluntarily provided by the individual, or a virtual token mapped to such details and issued by an authorised entity. The exact implementation method and available authorised sources should be confirmed against the final official text and current government arrangements.

#### GMB developer handoff — immediate order of work

P0 — Before enabling production cloud sync — Run and verify the server-side four-child limit migration; complete Supabase RLS audit; implement the local/cloud merge and conflict rule; verify child data cannot upload before the parent flow; test child-specific and account-wide deletion end to end.

P0 — Privacy telemetry — Remove VITE_POSTHOG_KEY from Netlify; confirm PostHog SDK/events are absent from production child journeys; audit Sentry payloads including breadcrumbs, IDs, replay and attachments.

P0 — Parent rights and data boundaries — Confirm local-only About Me answers/drawings never leave device; define sync-off vs child deletion vs account deletion; audit beta_signups and scene_plays deletion; add a real privacy contact and request process.

P1 — Consent design — Write the standalone parent notice; separate parent authentication from adult/parent verification; choose a method that meets applicable market rules; log notice version, purpose, time, method and withdrawal.

P1 — Vendors and retention — Complete vendor register, DPAs/terms, subprocessor and data-region review; document retention for profiles, progress, scene_plays, beta signups, logs and backups.

P1 — Device handoff and auth — Test QR transfer on a real iPad; validate one-time expiry/replay protection; test email magic-link new-tab return and OAuth redirect allowlist.

P2 — Market launch checks — Before enabling US, UK or EU distribution, complete the relevant COPPA, ICO/UK GDPR and EU GDPR country-specific assessment and consent/age matrix.

#### Developer acceptance test pack (minimum)

Fresh install → Play Now → complete scene: no child profile/progress/analytics record reaches cloud.

Parent sign-in without parental verification/consent: child cloud sync remains blocked.

Parent completes required notice/verification/consent: only approved profile fields sync.

Four profiles can be created; fifth is rejected by server; concurrent fifth attempt is rejected.

Local profiles + existing cloud profiles: explicit parent selection; no silent overwrite/deletion; >4 handled safely.

Two devices: progress syncs correctly; stale cloud state cannot overwrite newer local progress.

Delete one child with sync on and off: all that child’s records removed; siblings and parent remain.

Delete parent account: all linked child/account data removed from active systems and processors, subject only to documented lawful retention.

Turn sync off: no future sync; account and local data remain unless separately deleted.

Disable marketing: no marketing messages; unsubscribe suppresses future sends.

Sentry test crash: no child identity, profile ID, progress, drawings, free text or sensitive URLs in payload.

PostHog network audit: no child-level tracking requests or persistent behavioural identifiers.

QR handoff: valid once, expires, replay fails, and real iPad completes intended transfer.

RLS: unauthenticated and cross-parent read/write/delete attempts fail.

Backup/restore and incident tabletop: documented and repeatable.

#### Official source register

India — Digital Personal Data Protection Act, 2023 (official Gazette PDF) https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023-1.pdf Key provisions: s.2(f) child; s.2(i) Data Principal; s.2(t) personal data; s.3 territorial scope; ss.4–6 processing/consent; s.8 general obligations; s.9 children.

India — DPDP Act commencement notification G.S.R. 843(E), 13 Nov 2025 (official Gazette) https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf Phased commencement dates; sections 3–10 scheduled after 18 months.

India — DPDP Rules 2025, G.S.R. 846(E), 13 Nov 2025 (official Gazette) https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf Rules 1,2,17–21 immediate; Rule 4 after one year; Rules 3,5–16,22,23 after 18 months; Rule 3 notice; Rule 6 security; Rule 8 retention; Rule 9 contact; Rule 10 verifiable parental consent.

US — FTC COPPA FAQ (official regulator guidance; amended Rule noted 22 Apr 2025) https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions Coverage, notice, consent, parent access, security, retention and data minimisation.

US — 16 CFR Part 312 (official Code of Federal Regulations, GovInfo) https://www.govinfo.gov/content/pkg/CFR-2025-title16-vol1/xhtml/CFR-2025-title16-vol1-chapI-subchapC.html COPPA Rule text, including §§ 312.3–312.10.

UK — ICO Age Appropriate Design Code: Code standards https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/code-standards/ 15 standards including DPIA, age-appropriate application, transparency, high privacy defaults, minimisation, sharing and online tools.

EU — GDPR official text (EUR-Lex) https://eur-lex.europa.eu/eli/reg/2016/679/oj Relevant provisions: Arts. 3, 5–8, 12–14, 15–17, 24–25, 28, 32–34.

#### Sign-off record

| Area | Owner | Status / date | Evidence link / reference |
|---|---|---|---|
| Applicability / market scope |  |  |  |
| Parent notice and consent |  |  |  |
| Child data map / analytics |  |  |  |
| Parent rights / deletion |  |  |  |
| Supabase / security |  |  |  |
| Vendors / retention |  |  |  |
| Release QA |  |  |  |

Review rule: Revisit this document when GMB changes its data collection, vendors, target markets, account/sync design, analytics, advertising, or child-facing features, and before the scheduled India DPDP commencement date. Do not reopen settled decisions without a concrete legal, product or technical trigger.
