# GMB Data-Flow Audit — what is actually collected, where it goes, when

Audit of the **code on `staging` at commit `43ca5312`** (2026-12-01), read file by file.
"Implemented" = what the code does today. "Intended" = design or plan, not yet true or not yet proven.
**Not yet verified on a running build:** no network capture or Supabase table check has been done.
Those are the evidence steps listed at the end; until they pass, everything below is "implemented per code review".

Production switch: `VITE_CLOUD_SYNC_ENABLED` — accounts and cloud sync exist **only** when it is `true`
(intended: staging branch only). With it off, sections 2 and 4 (account parts) do not happen at all.

---

## 1. Stored only on the device (browser localStorage)

| Data (key) | Fields | When | Linked to a child? |
|---|---|---|---|
| `gameProfiles` | per child: `id` (`profile_<timestamp>`), `name` (nickname, ≤12 chars), `avatar`, `color`, `age` (now always `null`; older profiles may still hold a number until edited), `createdAt`, `lastPlayed`, `totalStars`, `completedScenes`, `currentZone`, `currentScene` | profile creation, every save | Yes |
| `activeProfileId` | id of the child playing | profile select | Yes |
| `<id>_gameProgress` | per scene: `unlocked`, `completed`, `stars`, `symbols`, `sanskritWords`, `learnedWords`, `syllables`, `words`, `chantedVerses`, `apps`, `lastPlayed`, `completedAt`, `phase`; totals; current location | scene saves | Yes |
| `<id>_<zone>_<scene>_state`, `temp_session_…`, `replay_session_…` | full mid-play scene state — **includes About Me answers** (friend's name, favourite food, colour, activity, drawings as image data), Family Tree entries | during play | Yes |
| `childFavorites` | food, food drawing, colour, activity, activity drawing, friend's name | Favourite Food scene | Yes (current child) |
| `childName`, `childBirthday` | legacy keys from the old Name & Birthday game (not one of the 13 live scenes); `childName` is also written when a parent switches explorer | legacy / explorer switch | Yes |
| `gmb_onboarding_name` | nickname typed in setup, until a friend is picked | setup | Yes |
| learning keys (`unlockedKey(id)`) | which symbol meanings the child unlocked (Parent Dashboard) | play | Yes |
| `parentEmail` | email typed on the sign-in screen | parent taps Continue with email | Parent |
| `gmb_parent_pin`, `gmb_pin_set`, `parentConsent` | parent PIN / gate flags | parent area | Parent |
| sound/voice prefs, `ganeshaStoryShown_<id>`, `gmb_kidtest`, `gmb_cloud_sync`, `gmb_account_linked_<user>`, `gmb_account_kept_local_<user>`, `gmb_signin_link_used` | settings and sync bookkeeping (ids only) | various | ids only |

**Never uploaded by the code:** scene state (`_state`, `temp_session_`, `replay_session_`), `childFavorites`, About Me answers, drawings, Family Tree entries, settings, PIN, `parentEmail`.
The only progress that syncs is the **allow-listed** fields of `<id>_gameProgress` above (built field by field in `GameStateManager.saveGameState`, not a copy of scene state).

## 2. Sent to Supabase — implemented

**Only when:** switch on **and** a parent has signed in (Google or email) **and** agreed in the consent notice **and** sync is on. Uploads only **account-linked** children (merge rule).

| Table / place | Exact fields | When | Linked to a child? |
|---|---|---|---|
| `profiles` | `id`, `user_id`, `data` = the whole profile object from §1 (nickname, avatar, colour, age-or-null, dates, totals, current zone/scene), `updated_at` | sign-in with consent; profile create/edit | Yes |
| `progress` | `profile_id`, `user_id`, `data` = the whole `<id>_gameProgress` object (allow-listed fields above, plus `lastSaved`), `updated_at` | 3 s after each scene save | Yes |
| `scene_plays` (RPC `increment_scene_play`) | `user_id`, `child_id`, `scene_id`, `game_id`, `play_count`, `first_played_at`, `last_played_at` | each scene/mini-game entry (linked children only) | Yes — per-child behaviour record (see finding F3) |
| Supabase Auth user | parent email; with Google also Google's `full_name`, `avatar_url`, provider id (Supabase stores these in `user_metadata`); `gmb_consent` {version, at, method, scope, withdrawnAt}; `gmb_updates_opt_in` | sign-in, consent, opt-in toggle | Parent (consent covers the child) |
| `beta_signups` | `parent_email`, sent-feedback flags | **no longer from the app** (email-the-link removed); old rows remain; endpoint still publicly callable | Parent |

Reads: profiles + progress for the signed-in parent (pull on sign-in).
Deletes: per-child and full delete remove `profiles`, `progress`, `scene_plays` rows (not `beta_signups`, not the Auth user).

## 3. Sent to Sentry — implemented

**When:** only in production builds, only when an unhandled error happens; **before or after sign-in** (crash reports are not gated by the sync switch).
**Fields:** error type and message, stack trace (file/line), browser and OS (user agent), page path without query or hash, Sentry's own event/session ids.
**Removed before sending:** user, IP (SDK side), cookies, headers, request body, URL query/hash, breadcrumbs, performance traces, frame variables, extras, app state; `profile_<id>` and emails replaced in messages and tags.
**Linked to a child?** Not by the app. Residual risk: an error message containing other child text (e.g. a nickname) is not scrubbed — only ids and emails are.
**Intended, not done:** Sentry project settings "Prevent storing IP" + Data Scrubber; a real test event inspected.

## 4. Sent through Resend — implemented

| Function | Recipient / fields | When | Linked to a child? |
|---|---|---|---|
| `send-continuation` | `parent_email` → Resend (and inserted into `beta_signups`) | **not reachable from the app any more**; still a public endpoint anyone can POST to | No |
| `send-feedback-emails` | `parent_email` from `beta_signups` → Resend, "How's it going with Ganesha My Bestie?" | **scheduled daily, 08:00 UTC, active** for rows that qualify | No |

Sign-in emails (magic links) are sent by **Supabase Auth's email service**, not Resend (unless a custom SMTP is set in Supabase — not visible from code).

## 5. PostHog — implemented

- SDK initialisation is commented out in `main.jsx`, so the SDK is never loaded and every `Analytics.*` call (zone entered, scene started/completed/abandoned in 2 scenes) does nothing.
- **Production key on Netlify: not verifiable from code.** Until `VITE_POSTHOG_KEY` is deleted in Netlify it is still compiled into the bundle text (unused). Intended: Madhurima removes it.
- Network check on staging/production: **not done**.

## 6. Does any child information reach a server before the parent signs in and enables sync?

**Per code: no child profile, progress or play data.** No anonymous account is created; `CloudSync` and `scene_plays` stay off until sign-in + consent + sync.
What *does* leave the device before sign-in (not child data, but worth listing):
- **Netlify** (hosting): every page load — IP, user agent, URL (including `?view=landing`, `?gmb_return=…&t=…` once).
- **Google Fonts** (`fonts.googleapis.com`, `fonts.gstatic.com`): every app load — IP and user agent (Baloo 2 / Nunito).
- **Sentry**: crash reports as in §3.
- **Supabase**: none before sign-in (the client library loads only when needed).
- **QR code**: generated on the device (`qrcode-generator`), nothing sent.
- **Anthropic**: none — Time With Ganesha AI is unreachable (button off); `useClaudePersonalisation` has no callers.

---

## Update 2026-12-01: no Supabase project exists

Supabase was never set up (Madhurima; `.env` URL is a placeholder). Sections 2 and the account parts of 4 describe
code that **cannot run today** — nothing has been sent to Supabase, ever. F3's table-drop SQL and F9's Netlify
variables are not needed until a project is created. F8 done: Baloo 2 + Nunito are self-hosted (`@fontsource`),
so the app no longer contacts Google Fonts. Remaining outbound: Netlify hosting, Sentry crash reports.

## Corrected conclusion (Madhurima's review)

**No child profile or gameplay data is intentionally uploaded before sync, according to the code. Some device and
diagnostic information still leaves the device** (Netlify hosting logs, Google Fonts, Sentry crash reports).
Agreeing to the in-app notice is a product control, **not** verified parental consent.

## Decisions and implementation (2026-12-01)

| # | Decision | Implemented | Still open |
|---|---|---|---|
| F1 | Switch off the daily feedback email (P0) | ✅ `netlify.toml` schedule removed (note: the function was also aborting because its form URL was still a placeholder, so no feedback emails had been sent) | Verify in Netlify → Functions that no schedule shows after deploy |
| F2 | Delete `send-continuation` (P0) | ✅ function deleted; the unreachable email view in `DeviceChoiceModal` no longer calls it | Verify `/.netlify/functions/send-continuation` returns 404 on staging |
| F3 | Remove `scene_plays` completely (P0) | ✅ `sceneAnalytics.js` deleted; App + Modak entry pings removed; progress totals unchanged | **Existing rows**: run `drop function if exists increment_scene_play; drop table if exists scene_plays;` in Supabase (needs access). Deletes still clear any leftover rows until then |
| F4 | Don't keep Google photo/name (P1) | ✅ after every Google sign-in, `avatar_url`, `picture`, `full_name`, `name` are cleared from the parent's `user_metadata` | Supabase still stores them in `auth.identities.identity_data` (server side) — needs a Supabase auth hook or admin clean-up; Google still asks for the default `email profile` scopes |
| F5 | Strip `age` before upload (P0) | ✅ removed from every `profiles` upload | Existing cloud rows with `age` are overwritten on the next upload; one-off SQL clean-up optional |
| F6 | Legacy keys (P1) | ✅ live app never writes `childBirthday` (only the retired Name & Birthday game did); deleting a child now removes every key naming them (`<id>_…`, `temp_session_<id>…`, `replay_session_<id>…`, `ganeshaStoryShown_<id>`) and, for the active child, `childName`, `childBirthday`, `childFavorites` | — |
| F7 | Scrub child-entered text from Sentry (P0) | ✅ at send time, nicknames, the onboarding name, parent email and every string in About Me scene state / `childFavorites` are replaced with `[child-text]` (Unicode-aware, tested with English + Devanagari names) | **Sentry project settings** (Prevent storing IP, Data Scrubber) + inspect a real staging test event |
| F8 | Self-host Baloo 2 + Nunito (P1) | ✅ `@fontsource/baloo-2` + `@fontsource/nunito` (same weights) imported in `main.jsx`; Google Fonts links removed from `index.html` and `CleanMapZone.css`; build bundles 55 font files, no Google Fonts reference in the built site | Dormant/unused files still reference Google Fonts (PrintableGenerator print window in dormant Time With Ganesha, flipbook, obsolete Cave) |
| F9 | Full parent-account deletion (P0) | ✅ new `netlify/functions/delete-account.js` (verifies the parent's own token, deletes `profiles`, `progress`, `scene_plays`, `beta_signups` for their email, then the Auth user); Parent Dashboard **"Delete parent account"** (separate from "Delete account copy", "Withdraw agreement", per-child delete) | Netlify env `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` must be set (server only); test on staging |

**Do not enable production child cloud sync as part of this work** — the switch stays off.

### Five checks after deploy
1. No daily feedback emails or `send-continuation` endpoint.
2. No `scene_plays` writes (network) and, after the SQL, no table.
3. Old ages and Google name/photo not synced (check `profiles.data` and the parent's `user_metadata`).
4. Sentry test event contains no child information.
5. "Delete parent account" removes `profiles`, `progress`, `beta_signups` rows and the Auth user.

Then the network/database evidence steps below.

## Findings to decide on (original list)

| # | Finding | Suggested fix |
|---|---|---|
| F1 | **`send-feedback-emails` runs daily** and emails parents in `beta_signups` through Resend — an active email flow outside the sync/consent design | Decide: keep (service/feedback email with its own notice + unsubscribe) or switch the schedule off until the privacy notice and unsubscribe exist |
| F2 | `send-continuation` is still a **public endpoint** that stores any email in `beta_signups` and sends a mail | Disable or delete the function (the app no longer uses it) |
| F3 | `scene_plays` is a per-child record of how often and when each scene is played — close to the "behavioural monitoring" the India rules restrict | Decide: drop it, or keep only what the product needs (e.g. no timestamps), and name it in the notice |
| F4 | Google sign-in stores the parent's Google **name and photo URL** in Supabase Auth | Name it in the notice, or request minimum scopes |
| F5 | Old profiles may still contain a numeric `age`, which syncs inside `profiles.data` | Strip `age` before upload (one-line change) |
| F6 | `childName` / `childBirthday` legacy local keys | Stop writing `childBirthday` (legacy game) and clear it on delete; `childName` duplicates the nickname |
| F7 | Sentry does not scrub nicknames that might appear in an error message | Accept (rare) or add the active nickname to the scrub list |
| F8 | Google Fonts sends IP to Google on every load | Self-host the two fonts (also faster offline) |
| F9 | `beta_signups` and the Auth user are not removed by any in-app delete | Server-side deletion (planned step 3) |

## Evidence still needed (turns "per code" into "verified")

1. Fresh install on staging, Play Now, finish a scene, **do not sign in**: network capture (HAR) shows no Supabase, PostHog or Anthropic requests; Supabase tables show no new rows.
2. Sign in, decline consent: still no rows.
3. Agree: rows appear only in `profiles`, `progress`, `scene_plays`, with only the fields above; About Me answers absent.
4. Netlify: `VITE_POSTHOG_KEY` removed (screenshot); search the deployed bundle for `phc_` returns nothing.
5. Sentry: trigger a test crash; saved event shows no name, email, profile id or progress.
