# GMB Product & UX Audit Pack

**Audit date:** 10 November 2026  
**Scope:** Static review of the active React/Vite entry point, view state machine, zone/scene registries, learning catalog, service integrations, deployment files, plus a local browser observation. This is an implementation audit, not a redesign. Historical/backup files are not treated as live features unless referenced by the active app.

## Executive summary

Ganesha My Bestie (GMB) is a child-facing interactive learning app that uses Ganesha’s symbols and the Vakratunda Mahakaya shloka as anchors for practical values, culture, and emotional learning. The app is built as a React 19/Vite single-page app, with scene-based mini-games, onboarding and child profiles, a map, progress tracking, audio/voice support, a parent area, PWA/offline infrastructure, and analytics/error-monitoring integrations.

The codebase does **not** support a claim that five complete zones are currently implemented. The active scene registry wires four zones (Modak Mountain, Shloka River, Lotus Square, Lambodara Lodge); its own comments call the Cave/Wonder Caves obsolete. Several map/zone configs are legacy or inconsistent with active scene mapping. The project also contains many old scene iterations and prototypes, so presence in the repository is not proof of live availability.

A full screenshot set was **not produced**: Playwright’s bundled browser executable is absent, and launching installed Edge headlessly exits under this sandbox. The in-app browser can render the local app, but its screenshot interface returned image bytes without a supported way to save those bytes as files. The requested screenshot folder was created but is empty. Mobile inspection did verify the portrait lock message (“Turn me sideways to play!”).

## 1. Product overview

### What it does

GMB presents a playful journey through a Ganesha-themed world. Children select or create a profile, enter a map, visit zones, open scene/mini-game experiences, and receive completion feedback. Source content covers Ganesha’s symbols, a Sanskrit shloka, cultural stories/family context, and everyday emotional or social skills.

### Audience and value proposition

- **Intended audience:** children ages 5–12; caregivers are addressed through a parent dashboard and parent-facing learning prompts.
- **Core value proposition:** make Indian mythology and cultural learning experiential by pairing Ganesha stories/symbols and shloka vocabulary with child-sized actions and real-life values (focus, persistence, flexibility, asking for help, inclusion, and emotional awareness).
- **Evidence boundary:** age range is supplied by the project brief and content design; the repository does not show age-banded difficulty or validated learning outcomes.

### Implemented feature families (wired or visibly referenced in active code)

- Welcome/onboarding, returning/new adventure paths, parent gate, optional sign-in/skip, profile creation/selection, and intro story.
- World map and zone welcome/landing screens; scene selection and scene loading with fallback placeholder for a missing scene module.
- Interactive games, scene completion/continue/replay/map paths, celebrations, progress and zone unlock services.
- Parent dashboard and child-profile settings path.
- Voice clips, Howler audio/SFX/ambience, speech guidance and Sanskrit chant/recording-related modules.
- PWA install/update handling, offline asset recording/precache support, and landscape orientation lock.
- Supabase client/cloud sync, PostHog analytics, and Sentry error monitoring are present in source; runtime success/configuration is not established by this audit.

## 2. App structure and navigation

### Primary navigation model

`Loading → Main welcome → (new/continue adventure) → profile welcome / parent gate → profile creation or selection → intro story (first visit) → world map → zone welcome → scene/activity → completion → next scene / replay / zone / map`.

The parent path branches from the welcome/profile screens into a parent gate and dashboard. Dashboard actions include child profile/settings flows. Returning users can continue a saved adventure; session/progress managers keep current profile/scene state. The app uses internal view state rather than a URL router, so most child screens are not addressable by standalone route URLs.

### Five-zone request vs verified implementation

The project’s active registry and map terminology do not resolve to five consistently available zones. “Wonder Caves” (internally `cave-of-secrets`) is explicitly described as obsolete in App.jsx and its scene mapping is commented out. `ZONE_CONFIGS` still contains it. The fifth intended/presented map destination cannot be verified as a fifth active complete zone from current source; treat that as **unknown / inconsistent** rather than inventing a name.

| Zone name in current config/source | Active scene mapping | Screen/activities listed in current zone config | Status |
|---|---|---|---|
| Modak Mountain (active ID `symbol-mountain`; a separate stale config calls it Symbol Mountain) | Yes | Keep Going, Mooshika!; Find a Way to the Lotus; Ganesha’s Eyes, Ears & Tusk; Ganesha’s Symbol Challenge | First three map to active components; finale maps to Sacred Assembly V8 and is configured locked pending progress. |
| Shloka River | Yes | Make Way for Everyone; Bring Back the Light!; Clear the Way Together!; Ganesha All Day; Build the Shloka! | First four have active mappings; finale points to a scene import whose target presence/runtime loading was not confirmed. |
| Lotus Square (stale/other label: Festival Square) | Yes | Festival Beats; Sparkly Rangoli; Modak Party; Mandap Magic | Four scene imports are wired. Whether map currently exposes this zone and whether every flow completes was not confirmed. |
| Lambodara Lodge (also called About Me Hut) | Yes | Our Families; Our Favorite Things; Our Wishes & Dreams; My Indian Story | Four scene imports are wired; config marks only first scene unlocked initially. Name/story content is discoverable in code. |
| Wonder Caves / Cave of Secrets | **No** | Build the Strength; Spread the Light; Cross the Bridge; Choose with Ganesha; You Did It | Legacy config and scene files remain; active mapping is commented out, so inaccessible via normal zone flow. |

**Other discrepancy:** `src/lib/config/zones.config.js` is a generic older sample containing eight unrelated placeholder zones (Rainbow Valley, Ocean Depths, Sky Kingdom, Forest Haven, Desert Oasis, Ice Palace, Volcano Peak). It is not evidence of the production map. `src/lib/components/zone/ZoneConfig.js` is the more relevant content index but also contains obsolete/older names and progress assumptions.

### Screen inventory

Inventory below includes active view states and their meaningful sections. “Verified” means observed in active source wiring; detailed visual presentation or end-to-end behavior may still be unverified.

| Area | Screens / sections | Notes |
|---|---|---|
| Startup | Loading, initialization error/reload | Custom Mooshika/modak progress loader; runtime startup was attempted locally. |
| Welcome | Main welcome; optional landing page | Both are conditionally rendered; landing has a separate component. |
| Onboarding | Continue/new adventure; parent gate; install-first (conditional iOS/PWA); sign-in or skip; profile create/select; handoff/pick-character | Branches depend on device, profile and return state. |
| Intro | Ganesha intro story | Shown on first map arrival per profile, with return-to-map behavior. |
| World | Map / zone-selection view | “Map” is active view; full five-zone presentation could not be independently verified in browser. |
| Zone | Zone welcome | Includes zone navigation and activity selection. |
| Activity | Scene/game; placeholder scene; completion/replay/continue/map; daily dare popup/chip; Time With Ganesha hub | A missing scene module can display “Ganesha is still building this one!” fallback. |
| Parent | Parent dashboard, parent gate, child profile picker/settings handoff | Dashboard has tabs/initial settings routing. Detailed options need runtime walkthrough. |
| Profile / rewards | Child profile and progress services, completion celebrations, unlocks/stars in configs | A dedicated child-facing profile/rewards screen is not confirmed from source inventory; progress is represented in services and zone/scene flows. |
| Settings | Parent dashboard settings tab and profile management | Separate standalone settings page not found/verified. |

### Zone activity inventory (active mappings)

**Modak Mountain**

1. `modak` — “Keep Going, Mooshika!”: settle/guide Mooshika, gather offerings, progress through a staged scene.
2. `pond` — “Find a Way to the Lotus”: guide water around a rock and help lotus bloom.
3. `symbol` — “Ganesha’s Eyes, Ears & Tusk”: combined hidden-object, sound/listening, and obstacle-clearing activities.
4. `final-scene` — “Ganesha’s Symbol Challenge”: symbol assembly/finale; gated in config and current availability depends on progress.

**Shloka River**

1. `vakratunda-grove` — “Make Way for Everyone”: active import `VakratundaGroveSimplified`; source description mentions two surprises.
2. `suryakoti-bank` — “Bring Back the Light!”: active import `SuryakotiBankSimplified`.
3. `nirvighnam-chant` — “Clear the Way Together!”: active import `NirvighnamChantSimplified`.
4. `sarvakaryeshu-chant` — “Ganesha All Day”: active import `SarvakaryeshuChantSimplified`.
5. `shloka-river-finale` — “Build the Shloka!”: configured activity to order eight words; import target not verified present.

**Lotus Square / Festival Square**

1. Festival Beats — piano.
2. Sparkly Rangoli — create a rangoli pattern.
3. Modak Party — cooking game.
4. Mandap Magic — decoration game.

**Lambodara Lodge / About Me Hut**

1. Our Families — family tree game.
2. Our Favorite Things — food/friend discovery.
3. Our Wishes & Dreams — obstacle-removal / wishes activity.
4. My Indian Story — cultural identity/story game.

**Wonder Caves:** legacy content includes five configured activity labels, but the active scene registry explicitly disables the zone. Do not count its retained scene code as accessible product functionality.

## 3. Screenshots

Requested folder: `screenshots/gmb-product-audit/` (currently empty).

| Requested capture | Result |
|---|---|
| Home/welcome, zone selection, each landing, key activities/games, progress/rewards/profile/settings | Not saved; browser automation capture could not be persisted in this environment. |
| Desktop, consistent viewport | Local app opened at 1440×900 through the in-app browser; accessibility tree after landscape viewport showed only a Ganesha image and no accessible text, so a visually meaningful screen capture set could not be exported. |
| Mobile | Portrait viewport exposed a full-screen lock: “Turn me sideways to play!” and “Ganesha and Mooshika need a little more room…”; landscape orientation is required for the app. |

**Capture blocker:** Playwright package is installed, but its Chromium headless executable is missing. Installed Edge exits when launched headlessly in this managed environment. The in-app browser screenshot API displayed the image but did not expose a supported local-save operation. No screenshot file has been fabricated or substituted with a mockup.

## 4. Content and learning design

### Content types

- Ganesha’s symbols, with a learning catalog explicitly covering Mooshika, belly, modak, trunk, lotus, eyes, ears and tusk.
- Vakratunda Mahakaya mantra/shloka vocabulary and associated scene content. The canonical line is referenced in app content/design, though the current runtime flow should be checked before claiming complete recitation coverage.
- Mythological/family context and Indian identity content, including a family tree and “My Indian Story.”
- Cultural/festival making activities: music, rangoli, modak preparation and mandap decoration.
- Parent-facing “explored / ask / try / watch for” prompts and daily practice suggestions in the learning catalog.

### Values / emotional intelligence objectives

The catalog associates the symbols/shloka phrases with focus and noticing (eyes), listening/filtering (ears), flexible problem solving (Vakratunda), strength and gentleness (trunk), persistence/small steps (Mooshika), joy in learning (modak), holding mixed feelings (belly), growth through difficulty (lotus), using imperfect things meaningfully (tusk), inclusion/capacity (Mahakaya), hope/light (Suryakoti), checking first impressions (Samaprabha), one obstacle at a time (Nirvighnam), asking for help (Kuru Me Deva), applying wisdom in daily tasks (Sarvakaryeshu), and remembering Ganesha across the day (Sarvada).

### Participation and age suitability

The active design uses tapping, dragging, searching, sequencing, sound matching, tracing/chanting, creation and scene-state changes rather than relying only on text. Audio/voice cues and repeatable activities can support emergent readers. However, age 5–12 spans very different reading, motor and attention capabilities. The source includes a temporary landscape lock, scene-specific interaction patterns, small text-heavy parent/catalog content, and no verified age-based difficulty adjustment or accessibility preference system. Suitability is therefore **promising by intent, not validated across the whole age span**.

## 5. UX/UI audit

### Strengths observed in source structure

- A coherent world metaphor joins zones, characters, symbols and games.
- Child profiles and saved-scene/continue paths support shared-device and return sessions.
- Voice/audio guidance, gesture/hint hooks, completion feedback and unlock services can reduce dependence on reading.
- Completion flows include choices such as replay, continue or return to map.
- Landscape lock is explicit, preventing cramped gameplay layouts on portrait screens.

### Risks / friction

- **Zone taxonomy is inconsistent:** Modak Mountain/Symbol Mountain; Lotus Square/Festival Square; Lambodara Lodge/About Me Hut; obsolete Wonder Caves/Cave of Secrets; generic eight-zone config. This can mislead both children and caregivers and undermines a “five-zone” case-study claim.
- **Discoverability is not proven:** the map and zone cards were not visually inspected end-to-end, and most screens are internal view states rather than deep links.
- **Landscape-only gate:** mobile portrait users cannot proceed until rotating the device. That is an intentional requirement but a high-friction first-use moment, especially for younger children.
- **Accessibility-tree gap:** at the tested landscape view the tree exposed a Ganesha image but no screen text or controls. This is a significant accessibility/automation concern; labels/semantics require a direct DOM/accessibility audit.
- **Large age span:** 5-year-olds and 12-year-olds need distinct reading support, challenge and pace. No verified adaptive level system was found.
- **Source hygiene / confidence:** many backups, duplicate versions and dev harnesses coexist with live code. There is an explicit in-app missing-scene placeholder and at least one configured finale import target was not verified. This raises risk of mismatched configs, stale content, and QA ambiguity.
- **Progress/rewards clarity:** progress/unlock/star systems exist, but the exact child-facing reward model and visibility were not established. Avoid promising a complete reward dashboard without runtime evidence.
- **Cultural language and transliteration:** multiple naming variants are present; standardization and pronunciation support should be reviewed by a subject-matter/cultural reviewer.

### Recommendations (audit findings, not implemented)

1. Establish one canonical list of zones and labels that matches the rendered map and active scene registry; tag each zone as live, gated, planned or retired.
2. Document the real navigation state machine and show a visible, child-understandable route back to map/home from every scene.
3. Ensure every visible control and meaningful illustration has accessible names, roles, focus order and adequate contrast; assess touch target sizes and reduced-motion behavior.
4. Validate the landscape instruction on phone/tablet sizes and document supported devices; provide a parent-facing explanation before child onboarding.
5. Audit each zone’s start → interaction → feedback → completion → persistence path on-device; confirm reset, replay, pause, audio mute and offline behavior.
6. Define age bands or adaptable reading/audio/difficulty settings; check text length, motor precision and time pressure separately for ages 5–7, 8–10 and 11–12.
7. Treat a missing module or broken asset as a release blocker; distinguish deliberate locked content from unfinished content in the UI.
8. Make child progress/rewards legible without turning values learning into a score-only loop; state exactly what is saved locally vs cloud.
9. Maintain a source-of-truth screen inventory and retire/archive stale registries after confirming they are unused.

## 6. Technical overview

| Area | Evidence from repo | Audit status |
|---|---|---|
| Frontend | React 19, React DOM 19, Vite 6, JSX, CSS; lazy-loaded screens/scenes | Verified from package and active entry point. |
| UI/animation | Framer Motion; custom CSS animation/components | Dependency and component files present. Runtime usage varies. |
| Audio | Howler, custom AudioService/SoundManager, voice clips, speech guidance, Sanskrit-related components | Implemented in source; actual clip coverage/playback not comprehensively validated. |
| Backend/database | Supabase JS dependency, `supabase.js`, `CloudSync` service | Integration code exists. No schema/server policy or successful live connection verified; backend details otherwise unknown. |
| Authentication | Sign-in screen and onboarding flow exist; sign-in has skip path | Provider and security behavior not confirmed; do not claim mandatory auth. |
| Storage | localStorage/sessionStorage used for profile IDs, story state and transient scene/session state; progress manager and cloud sync exist | Local storage usage verified in source. Exact persistence boundaries and sync conflict behavior unknown. |
| Analytics | PostHog initialization/service and scene analytics | Code present; project key/runtime events not verified. |
| Error monitoring | Sentry initialization/service | Code present; deployed reporting not verified. |
| PWA/offline | Vite PWA plugin; update/install managers; offline asset recorder/precache modules | Infrastructure exists; offline completeness/device behavior not verified. |
| Other dependencies | QR code generator, Sharp/image optimization, Sentry, Supabase | Present in package; per-feature live usage not fully traced. |
| APIs/external integrations | Supabase, PostHog, Sentry are the visible intended services | No other live external API verified. Environment variable names/values deliberately not reproduced. |
| Deployment | `netlify.toml`, Netlify-related config/folders, `dist/` present; Vite build/preview scripts | Netlify appears to be the deployment target. Current deployed URL, branch, build status and production environment values are unknown. |
| Tests | Jest and Testing Library configured; numerous unit/component tests exist | Test existence only; tests were not run as part of this audit. |

## 7. Product status

### Fully implemented / clearly wired (source-level)

- Main welcome and app view-state navigation.
- Profile create/select and intro-story gate.
- Map and zone-welcome view states.
- Scene loading mechanism, scene fallback placeholder, and completion navigation.
- Active scene modules for the first three Modak Mountain activities, first four Shloka River activities, four Lotus Square games, and four Lambodara Lodge games (module wiring only).
- Local state/progress services, unlock logic, audio services, PWA update/install/offline infrastructure, and parent-dashboard integration points.

“Fully implemented” here means connected in active source, not a claim that every interaction was manually play-tested.

### Partially implemented / runtime not confirmed

- Fifth-zone experience and map-zone count: no consistent five-zone mapping identified.
- Progress, stars, unlocks, rewards and child-facing profile visualization.
- Parent dashboard settings and detailed caregiver reports.
- Sign-in/cloud sync: code exists but service credentials/backend response and real sync are unknown.
- Sanskrit recitation/voice, clip completeness, microphone/recording behavior and audio fallback.
- Offline use and PWA installation/update behavior.
- Shloka River finale: configured but target module availability not confirmed.
- Scene launch/completion for each of the many wired games: source paths exist, but end-to-end UI verification was blocked.

### Planned, legacy or inaccessible

- Wonder Caves/Cave of Secrets is explicitly obsolete in current App.jsx; its files/config remain, but current mapping is disabled.
- Generic zones in `src/lib/config/zones.config.js` appear template/legacy and are not in active `SCENE_MAPPING`.
- Dev test harnesses, scene previews, layout editors and older App variants are development-only or historical, not regular child navigation.
- Any sixth/other map destination or fifth active zone beyond those identified above: unknown.

### Non-functional / broken

- No confirmed user-facing broken gameplay interaction could be established without a reliable browser session.
- At least one mobile behavior is restrictive by design: portrait orientation is blocked and asks the user to rotate.
- The local browser automation could not produce a saved screenshot set. This is an audit capture limitation, not evidence of an app defect.
- Configured scene imports that point to missing targets may result in a missing-scene fallback or load error; exact runtime result remains unverified.

## Appendix: source references inspected

- `src/main.jsx` — app bootstrap, initialization and deferred services.
- `src/App.jsx` — active view state, onboarding, scene mapping, navigation and runtime gates.
- `src/lib/components/zone/ZoneConfig.js` — zone/scene content config, including legacy/obsolete entries.
- `src/lib/config/zones.config.js` — generic older 8-zone sample config; not the active registry.
- `src/lib/config/learningCatalog.js` — child meanings, affirmations and caregiver prompts.
- `src/lib/services/CloudSync.js`, `supabase.js`, `analytics.js`, `errorMonitoring.js` — integration code.
- `package.json`, `netlify.toml` — framework/dependency/build/deployment clues.

