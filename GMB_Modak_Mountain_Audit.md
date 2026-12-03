# GMB — Modak Mountain Product & UX Audit

**Audit date:** 10 November 2026  
**Scope:** Current active implementation, verified against the running local app and active scene registry. This is a read-only product audit; no application code or behavior was changed. Screens described as “live verified” were observed in the running app. Other details are labeled as source-level when the corresponding flow could not be entered or completed.

## Executive summary

Modak Mountain is the currently active first zone in the map. It introduces Ganesha’s symbols through short interactive stories and embodied mini-games. The verified live order is:

1. **Keep Going, Mooshika!** — hold Mooshika, gather flowers through increasingly effortful actions, make a garland, carry it to Ganesha, and reveal symbols.
2. **Find a Way to the Lotus** — remove a rock, move flowers aside, then hold the lotus bud to bloom.
3. **Ganesha’s Eyes, Ears & Tusk** — find a mango and feather, listen for water and grass, then use imperfect materials to rebuild a nest.
4. **Ganesha’s Symbol Challenge** — match eight symbols to Ganesha’s body/hand positions by meaning; this card was disabled in the audited profile and could not be opened from the live journey.

The zone’s product idea is to connect an illustrated symbol with a small action children can try themselves. The live intros name the activity and its key concept. Voice guidance, animations, progressive hints, and completion celebrations are wired in source. The child-facing prompts for several interaction beats are primarily spoken; individual internal scene screens do not consistently expose those spoken prompts in the accessibility tree.

## 1. Zone overview

### Purpose and theme

The active zone config calls it **Modak Mountain** and describes it as a place to “Learn about Ganesha’s sacred symbols.” The live map presents a purple modak-shaped mountain and calls the zone Modak Mountain. A separate older configuration uses “Symbol Mountain,” and internal components still have Symbol Mountain names; the current visible title is Modak Mountain.

### Central idea

Ganesha’s symbols can act as practical reminders for handling everyday moments. The child is invited to notice, listen, guide, persist, create, and reflect through a story. The symbols appear as a collection/sidebar across scenes; the activities gradually reveal them and their meanings.

### Concepts introduced

- **Mooshika** — the mouse associated with Ganesha; in this activity, his attention is darting and he needs help staying with a task.
- **Modak** — a traditional sweet associated with Ganesha; in the activity it is a reveal/payoff after gathering flowers and making a garland.
- **Big Belly** — explicitly connected by the scene’s own voice line to having many feelings and continuing.
- **Trunk** — the pond activity explicitly contrasts strength for moving a heavy rock with gentleness when moving flowers.
- **Lotus** — the bud blooms after the route for water is cleared; the scene’s completion line says the water reaches the lotus.
- **Eyes, Ears and Tusk** — presented in the third scene as symbols to discover through looking, listening, and helping a bird with a nest.

### Values stated by the content

Only values present in the scene or learning copy are treated as intended outcomes here:

- Mooshika: “I can keep going, one small step at a time.”
- Belly: “I can have lots of feelings and keep going.”
- Modak: “I can learn, keep trying, and find joy.”
- Trunk: “I can be strong and gentle.”
- Eyes: “I can focus on what matters.”
- Ears: “I can listen for what helps me.”
- Tusk: “I can use what I have for something important.”
- Lotus: “I can keep growing when things are hard.”

These lines are confirmed in the active final-symbol association list / learning catalog; the first three scenes’ runtime completion copy only reinforces some of them at each step.

## 2. Activity audits

### Activity 1 — Keep Going, Mooshika!

**Availability:** Live verified. The current profile displayed this as the first card and showed the activity in progress. I opened the live gameplay screen but did not complete it.

**Purpose / context**

The intro card reads **“Help Mooshika Keep Going”** and **“One small step at a time.”** The scene-local narration says Mooshika’s thoughts keep jumping around and asks the child to press and hold to help him focus. The activity frames a busy/restless mouse and a journey toward Ganesha.

**Step-by-step gameplay (active component comments/state flow)**

1. Press and hold Mooshika until he settles. The scene refers to his darting attention and then reveals the Mooshika symbol.
2. Guide Mooshika across a muddy crossing using safe stepping spots.
3. Swipe leaves apart to uncover two flowers.
4. Pull a flowering branch down and hold it so Mooshika can reach two more flowers.
5. After six flowers have been found, tap the flowers to build a garland.
6. Guide/carry the completed garland to Ganesha.
7. Reveal the Belly and Modak symbols, with the Modak appearing as a sweet reveal rather than a separate interaction mechanic.
8. A celebration/completion experience follows.

The code comments describe seven interaction beats but the gameplay sequence includes symbol reveal/pause beats as well; the exact number of player inputs depends on subgame transitions.

**Interactions**

- Press-and-hold (calm Mooshika).
- Drag/guide (Mooshika over the muddy path and garland toward Ganesha).
- Swipe (open leaves).
- Pull down and hold (branch).
- Tap flowers (automatic threading into a garland).

**Characters and visual elements**

Live screen: illustrated landscape, winding path, Modak Mountain in the distance, Mooshika carrying a basket, scattered acorn and berries, and a vertical strip of Ganesha-symbol icons at the right. Source assets also show flowers, mud, leaves, branch, garland, emotional poses for Mooshika, and Ganesha.

**Audio, voice and animation**

Scene uses the app’s Ganesha voice/audio hooks, guided prompts, replay controls, gesture demonstrations, and idle hints. Source text includes “Press and hold to help him focus,” “Guide Mooshika to the next safe spot,” “Two flowers are hiding in the leaves. Swipe them apart,” “Pull the branch down and hold it,” and the encouragement/affirmation lines listed above. Motion includes darting/settling/walking poses, flower collection, garland assembly/carry, symbol card reveals, sparkles/fireworks and mandala/celebration elements. The live screenshot showed static frame states, so every animation/audio clip was not individually listened to or timed in this audit.

**Feedback and completion**

- Early release while holding gets corrective “Keep holding.”
- Completed hold: “Mooshika stayed with it and made a little progress.”
- Subgame completions confirm flowers found and continue the journey.
- Symbol reveals state the associated affirmation.
- Scene completion line: “Small steps, big feelings, and lots of trying brought Mooshika to Ganesha.”
- Celebration components include fireworks, mandala and a completion modal. The exact reward count/content shown in the current profile was not reached.

**Incorrect actions / retry**

The source defines progressive idle hints and an early-release correction for the hold. Subgames own additional hint/feedback logic. A single consolidated “wrong answer” state is not central to this activity; it teaches through guided movement and retries. Exact feedback for every off-target drag/swipe was not manually tested.

**Replay and navigation**

The app provides a zone-back button during gameplay. In the live Modak Mountain journey, the first activity displayed **Continue** and **Play Again** after it had been entered. Scene completion uses a completion celebration with callbacks for next/map flow. Exact end-modal button labels were not reached in this session.

**Symbol/value evidenced by content**

Mooshika: persist through small steps / guide a busy mind. Big Belly: mixed or many feelings can coexist with continuing. Modak: learning and trying can bring joy. These are explicit in the component voice strings and symbol association content.

---

### Activity 2 — Find a Way to the Lotus

**Availability:** Live verified. I opened its intro and gameplay screen; did not complete the task.

**Purpose / context**

The live intro reads **“Help the Lotus Bloom”** and **“Clear the way for the water.”** The pond scene teaches a heavy/light contrast before the lotus blooms.

**Step-by-step gameplay**

1. Press and hold the heavy rock area to move the rock out of the stream’s way.
2. Gently move the flowers/reeds aside so the water path is clear.
3. Press and hold the lotus bud so it blooms.
4. Receive the lotus/trunk symbol reveals and a completion celebration.

This sequence is also stated in the current component header comment: hold the rock, drag the flowers aside, hold the lotus.

**Interactions**

- Press-and-hold on the rock zone.
- Drag flowers/reeds aside (the visible control is described as “Gently move the flowers aside”).
- Press-and-hold the lotus bud (accessible label: “Press and hold the lotus to let it bloom”).
- A visible “Replay voice” button appears during the activity.

**Characters and visual elements**

Live gameplay shows a stream blocked by a large boulder, small flowers/reeds near it, a muddy pond with a drooping lotus bud, a turtle character, Modak Mountain in the background and the vertical Ganesha-symbol sidebar. Ganesha appears in the pre-activity intro modal.

**Audio, voice and animation**

Voice lines in the active scene include:

- “The rock is blocking the stream. Press and hold to move it.”
- “The flowers are in the water’s way. Gently move them aside.”
- “Hold the bud to help it bloom.”
- Completion: “You used strength, then gentleness, and helped the lotus bloom.”

The voice-cue config aligns gesture demos with the action words Press, Gently and Hold. Source has phase/state animations for rock movement, water/flower clearance, lotus reveal/bloom, symbol auto-reveal, sparkle and completion celebration.

**Feedback and completion**

The scene has phase-specific prompts and progressive hint/replay logic. The completion modal is configured as **“The Lotus Bloomed!”** with subtitle **“You helped the water reach the lotus.”** The source awards/persists scene completion and triggers a scene completion celebration. The specific reward amount is not verified.

**Incorrect actions / retry**

Source includes a corrective hint progression after repeated unsuccessful actions, early-release handling, and recovery when the player returns mid-phase. No punishment language was found in the inspected scene strings. Exact appearance for every wrong touch/drag was not manually checked.

**Replay and navigation**

Back to Symbol Mountain is visible in the live game. The app’s zone journey offers per-scene selection and replay/continue controls. A scene reset/replay path is wired. Exact completion-screen choice labels were not reached.

**Symbol/value evidenced by content**

Trunk: use strength for the heavy rock and gentleness for delicate flowers; the source explicitly says “I can be strong and gentle.” Lotus: bloom after water reaches it; catalog meaning is growth through difficulty (“I can keep growing when things are hard”). The connection is present in the symbol content; whether the child is explicitly told the “mud does not disappear” interpretation in this active scene was not verified.

---

### Activity 3 — Ganesha’s Eyes, Ears & Tusk

**Availability:** Live verified. The intro and Eyes mini-game screen opened. Ears and Tusk are sequential subgames in the same scene and were audited from active components/configuration; I did not complete Eyes to enter them.

**Purpose / context**

The active intro reads **“Ganesha’s Symbols”** and **“The forest friends need your help. Let’s see what they need.”** It displays Eyes, Ears and Tusk icons. The scene sequence is Eyes → Ears → Tusk, with each completing before the next becomes active.

#### 3A. Eyes — look closely and find what is needed

**Instructions**

Scene voice: **“Some things are hiding. Look closely and tap each one you find.”** Subgame narration: Monkey is hungry and Peacock has lost a special feather; look carefully and find what they need. The visible live screen exposes **Find Feather** and **Find Mango** controls.

**Gameplay / interaction**

1. Search the single illustrated forest scene for two camouflaged targets: a feather and a mango.
2. Tap the hidden feather/its bush for Peacock.
3. Tap the hidden mango/its bush for Monkey.
4. Each found item is visually revealed/carried to the corresponding animal; the animal’s worried state changes to happy.
5. After both are found, the game advances to Ears.

No drag-and-drop is used for the targets in the active Eyes game; it is tap-to-find. The actual screenshot showed Monkey at left, Peacock at right, two foliage clusters, a mountain/forest path and Ganesha’s symbol sidebar.

**Feedback**

Correct finds have distinct lines: “Feather found! Peacock will be so happy.” / “Mango found! Monkey is hungry no more.” Completion: “You looked closely and found them both!” The source comments specify a soft visual pulse, with no spoken or written wrong-answer line for background taps; repeated unsuccessful searching can accelerate hints. This means incorrect taps are treated as exploration rather than failure.

**Learning explicitly stated**

Eyes: “I can focus on what matters.” The subgame’s behavior is finding specific needs among foliage and distractions.

#### 3B. Ears — listen and choose the sound source

**Instructions and story**

Two sequential rounds are configured. First: **“Elephant is thirsty. Listen for water.”** Then **“Where did you hear the water?”** Second: **“Cow is hungry. Listen for the grass.”** Then **“Where did you hear the grass?”** Hints include “Listen for the water drip” and “Listen for the grass rustle.”

**Gameplay / interaction**

1. Elephant is the active animal first; Cow waits faded/inactive.
2. Child hears multiple sound sources (the round config includes target plus decoys/ambience) and taps the source area where the target sound originated.
3. Correct source reveals a hidden spring; Elephant drinks and becomes happy.
4. Cow becomes active; child listens for grass rustling and taps the correct source.
5. Grass is revealed; Cow eats and becomes happy; the game advances to Tusk.

The scene source imports separate sound clips for water, rustling and ambient/decoy sounds, and preloads them. Exact decoy roster/audio files are present in implementation but were not all listened to in this audit.

**Feedback**

Wrong choice produces minimal neutral feedback (“Listen again.”), a brief wrong-zone visual state, and escalating hints after repeated wrong selections. Correct lines include “Elephant found water.” and “Cow found grass.” Completion: “You listened carefully and found the sounds.”

**Learning explicitly stated**

Ears: “I can listen for what helps me.” The learning is expressed by listening for a useful sound among other sounds, rather than selecting based on sight alone.

#### 3C. Tusk — rebuild a nest with imperfect materials

**Story / instruction**

The current active implementation replaces an older “give Bunny something it likes” draft. Its current scene comments describe a baby bird whose nest needs rebuilding, Bunny helping, and four animals supplying imperfect-but-useful materials. The full current voice script is data-driven in the Tusk nest flow files; exact complete spoken lines were not independently captured in the live app during this audit.

**Gameplay / interaction (current active component)**

1. Child sees a baby bird and an incomplete/broken nest.
2. Drag a broken twig, short grass bundle, torn leaf and bent feather one at a time into the nest.
3. Nest art advances through states 0–4 as materials are placed.
4. The feather step has a “place gently” interaction cue in the active Tusk flow content.
5. The bird changes from worried/sad to happy as the nest is rebuilt; Bunny helps/celebrates.
6. Tusk mini-game completes and the scene proceeds to the overall completion flow.

The current component maps the imperfect materials to helper animals (Monkey, Cow, Elephant and Peacock). Interactions are drag-and-drop into the nest, not the older concept of choosing food/water for Bunny.

**Feedback, animation, audio**

Data-driven BeatPlayer reads item positions, poses and voice-over from the current flow export. Nest states swap as items are added; baby bird and helper poses change. A Bunny helping GIF is imported. Completion/celebration is coordinated by the parent scene. Wrong-drop response details and every exact voice line were not verified because Tusk was not entered in the live run.

**Learning explicitly stated**

Tusk association: **“I can use what I have for something important.”** The imperfect twig, short grass, torn leaf and bent feather remain useful for creating a safe nest. This meaning is directly supported by active flow comments and final-symbol association text.

**Completion of Activity 3**

When the Eyes, Ears and Tusk phases complete, the parent scene has a combined completion voice line: “You looked, listened, and used what you had to help.” The scene has completion-modal, cultural celebration, mandala/fireworks and completion hooks. A numerical reward amount is not verifiable from the live session.

**Replay/navigation**

Back to Symbol Mountain and Replay voice are present. Scene reset/replay and progress persistence are wired. After full completion, the zone-level journey provides selection and next-step controls; exact completion dialog action labels were not observed.

---

### Activity 4 — Ganesha’s Symbol Challenge

**Availability:** Not accessible in the audited live profile. The Modak Mountain journey displayed card **“4. Ganesha’s Symbol Challenge”** as disabled. The component is actively mapped and source-audited, but the child-facing live screen could not be opened without completing prior activities or altering progress.

**Purpose / introduction**

The zone config says **“Every symbol is ready. Let’s bring them together.”** The opening modal config reads **“Remember Ganesha’s Symbols”** / **“Match each symbol and remember what it means.”** The completion modal is **“You Know Ganesha’s Symbols!”** / **“Use his symbols to help you every day.”**

**Gameplay / interaction**

The current `SacredAssemblySceneV8` defines eight association cards: Eyes, Ears, Trunk, Tusk, Modak, Lotus, Belly and Mooshika. Each presents a symbol and affirmation/association, then the child taps the matching region on a Ganesha illustration to place/attach it. The code uses a card appearance/flip/slide sequence, rounds, hit zones and placed-symbol state. It is therefore tap-to-associate/assemble, not a free drag task.

The associations are:

| Symbol | Child-facing association | Target |
|---|---|---|
| Eyes | “I can focus on what matters.” | Eyes |
| Ears | “I can listen for what helps me.” | Ears |
| Trunk | “I can be strong and gentle.” | Trunk |
| Tusk | “I can use what I have for something important.” | Tusk |
| Modak | “I can learn, keep trying, and find joy.” | Left hand |
| Lotus | “I can keep growing when things are hard.” | Right hand |
| Belly | “I can have lots of feelings and keep going.” | Belly |
| Mooshika | “I can keep going, one small step at a time.” | Base/feet area |

**Feedback / hints**

Source defines correct, wrong, placed and three-level hint states. Wrong/correct sound hooks and per-symbol voice/hint maps are wired. The sequence uses a three-stage reminder model (notice → understand → do) and, after enough waiting, hints can identify the correct target. The exact words of every per-symbol hint and wrong-answer line are stored in the scene voice script, but were not checked against a live run here.

**Animation and completion**

Cards animate into view, flip and slide to the side; symbol placement has flying/transition and celebration states. Six symbols placed has a dedicated milestone voice/celebration, followed by all eight and scene completion. It saves completion/progress and invokes the standard completion/cultural celebration components. The final visible rewards and the completion screen were not observed in the current app session.

**Value/cultural concept**

Recalling the meanings of the eight Ganesha symbols and connecting each to a part of Ganesha’s depicted form. It is a retrieval/association activity based on the prior three activities and the established symbol catalog. No broader claim beyond those explicit associations is made.

## 3. Live navigation and status

Observed journey: map → Modak Mountain → zone journey list → choose activity card → activity-specific intro modal (“Let’s Explore”) → gameplay → back to zone. Live list showed activities 1–3, with card 4 disabled. First was labeled in progress; second showed Up next after selecting it. The map also had persistent profile badge and test/developer-only controls in this local development session.

This means **“all four activities currently accessible” is not verified**. The fourth is mapped in source but gated in the observed profile. The third is a single scene that contains three sequential games, not three separately numbered activities.

## 4. Screenshots / capture record

These are actual screens from the running local app, observed at the browser’s landscape desktop viewport (approximately 1280×720). They were captured during inspection using the browser’s screenshot surface; the environment did not provide a supported path for saving those screenshot bytes as image files in the project folder. They are not mockups.

| Screen captured live | What it showed |
|---|---|
| Welcome back | Test explorer welcome with Continue Adventure, Explore Map and Switch Explorer. |
| World map | Modak Mountain, Shloka River, Lambodara Lodge, other map art and development controls; visible state showed Shloka River disabled and several areas dimmed. |
| Modak Mountain intro | Help Mooshika Keep Going, “One small step at a time,” Mooshika/Modak/Big Belly icons and “Let’s Explore.” |
| Mooshika gameplay | Mooshika with a basket, forest/path scene, scattered objects, symbol sidebar. |
| Lotus activity card | Find a Way to the Lotus selected in the zone journey. |
| Lotus intro | Help the Lotus Bloom, “Clear the way for the water,” Lotus and Trunk icons. |
| Lotus gameplay | Turtle, stream and boulder, flowers/reeds, muddy pond and lotus bud, symbol sidebar. |
| Eyes/Ears/Tusk activity card | Selected third card in journey. |
| Eyes/Ears/Tusk intro | “The forest friends need your help. Let’s see what they need.” and Eyes/Ears/Tusk icons. |
| Eyes gameplay | Worried monkey, peacock, two camouflage bushes, “Find Feather” and “Find Mango” controls. |

**Saved image files:** none. A local Playwright screenshot export could not reach the app under the command-line network sandbox, so no image files are claimed. The screenshots were visible as actual captures in the inspection session but are not packaged as downloadable PNGs.

## 5. Activity inventory at a glance

| Activity | Main mechanic | Characters / setting | Main stated learning | Live status |
|---|---|---|---|---|
| Keep Going, Mooshika! | Hold, guide/drag, swipe, pull-and-hold, tap flowers | Mooshika, Ganesha, forest path and flower/garland objects | Small steps, focus, perseverance, feelings and learning joy | Opened live; in progress |
| Find a Way to the Lotus | Hold rock, drag flowers aside, hold lotus bud | Stream, boulder, flowers, turtle, lotus | Strength + gentleness; lotus growth | Opened live; not completed |
| Ganesha’s Eyes, Ears & Tusk | Find/tap; listen/select; drag materials into nest | Monkey, peacock, elephant, cow, bunny, baby bird | Focus, useful listening, using imperfect things meaningfully | Eyes opened live; ears/tusk source audited |
| Ganesha’s Symbol Challenge | Tap the matching Ganesha body/hand region | Eight symbols and Ganesha illustration | Recall and apply each symbol association | Disabled in observed profile; active source mapping |

## 6. UX observations specific to Modak Mountain

### What is clear in the active experience

- Activities use short, action-oriented names and “Let’s Explore” entry buttons.
- Each of the first three intros names a concrete goal and shows the relevant symbols.
- Gameplay communicates through large illustrations and direct action words, with spoken guidance and replay support.
- A vertical icon collection keeps symbol learning visible across a scene.
- Activity 3 bundles related symbol discovery into one coherent forest story: see a need, listen for a source, use materials to help.
- The final challenge reuses explicit child-facing affirmations, giving the zone a retrieval/recall capstone.

### Friction and risks observed

- **Activity naming mismatch:** the config calls the third item “Ganesha’s Eyes, Ears & Tusk,” while the live intro title is “Ganesha’s Symbols.” That title is broader than the specific three symbols and could weaken expectation-setting.
- **Unlock opacity:** the fourth challenge is disabled in this profile; the screen state does not expose its unlock criteria in the accessibility tree. The source progression can unlock by scene completion, but the child-facing reason was not verified.
- **Spoken instruction dependence:** key directions are defined as voice prompts. For children who cannot hear audio, use the app muted, or are in a noisy environment, visual instruction coverage needs a screen-by-screen check. The third-scene intro is readable, while subsequent interaction instructions may be primarily voice/visual gesture cues.
- **Dense gesture vocabulary:** Activity 1 uses multiple distinct actions (hold, guide, swipe, pull, tap, carry). Gesture demonstrations and progressive hints exist, but this may be a lot for the youngest users in one sequence.
- **Point-of-view handoff:** the third game changes from visual search to listening to drag-building. The gating and animal focus should be checked in a full playthrough to confirm transitions are evident.
- **Age range:** large, high-contrast illustrations and voice-over may aid early readers, but fine motor demands, language level, task duration and complexity have not been tested with age cohorts. No adaptive age mode was verified.
- **Profile state:** live inspection used a persisted “Test” profile with pre-existing in-progress state. This is not a clean first-run walkthrough and limits certainty about first-time unlock presentation.
- **Accessibility:** screenshots show graphical hit targets; the accessibility tree exposed names for many controls on activity screens, but zone art/game hit regions and spoken-only cues still need keyboard/screen-reader and non-audio verification.

## 7. Evidence and limitations

### Evidence inspected

- Active mapping in `src/App.jsx`: `symbol-mountain` maps `modak` → `NewModakSceneV7`, `pond` → `PondSceneSimplifiedV4`, `symbol` → `SymbolMountainSceneV3`, `final-scene` → `SacredAssemblySceneV8`.
- Live zone configuration in `src/lib/components/zone/ZoneConfig.js`.
- Live opening/completion modal content in `src/lib/config/content/openingModals.js` and `completionModals.js`.
- Scene components and subgames in `src/zones/symbol-mountain/scenes/`.
- Symbol/meaning association data in the final scene component and `src/lib/config/learningCatalog.js`.
- Voice cue mapping in `src/lib/config/content/voiceCues.js`; voice-to-clip mapping in `voClipMap.generated.js`.
- Local running app: welcome, map, zone list, intros and live gameplay screens.

### Not verified

- Full completion of any activity, reward amount, and exact final modal buttons.
- Complete audio clip playback quality/coverage, and whether every clip resolves on each device/browser.
- Full ears and tusk gameplay in the live app; findings are based on the active mapped components and data.
- The final challenge in the live app; the current profile showed it disabled.
- Clean-profile unlock timing and precise child-visible unlock criteria.
- User testing, age validation, learning measurement, and accessibility conformance.
- Screenshots as standalone saved image files; only live browser screenshots were displayed during inspection.


## Learning experience by age band

This is a design-readiness assessment based on interaction and text complexity, not measured child outcomes. No child testing or age-specific difficulty configuration was verified.

| Age band | Likely supports in the current design | Questions that remain untested |
|---|---|---|
| 5–7 | Large scene illustrations, spoken directions, concrete actions, repeated gesture patterns, animal needs and visual outcomes | Can children distinguish press-and-hold from tap, execute multi-step gesture sequences, find camouflaged items, and continue when voice is unavailable? The symbol challenge affirmation-to-body mapping may rely on more abstract understanding. |
| 8–10 | Short value phrases, searching/listening tasks, multi-step actions, and later recall across eight symbols | Are hidden targets sufficiently challenging without causing random tapping? Is sound-source selection intuitive without adult help? |
| 11–12 | Symbol associations can support reflection and applying ideas beyond the literal game task | No advanced challenge, choice or deeper reflection mode was verified; the presentation may not feel age-appropriate to all older children. |

**Learning mode:** mostly doing (hold, guide, swipe, tap, drag), supported by observing animation/state changes and listening to spoken prompts/affirmations. Reading is present in intro cards and some labels but does not appear to carry the whole learning interaction. Whether children retain or transfer the values has not been tested.

## Screen inventory and capture status

| Screen/state | Live observation | File capture |
|---|---|---|
| Welcome back | Seen | Not saved |
| World map | Seen; Modak Mountain available, Shloka River disabled in this profile | Not saved |
| Modak Mountain intro / current journey | Seen; first scene marked in progress, second up next, fourth disabled | Not saved |
| Activity 1 intro + gameplay | Seen | Not saved |
| Activity 2 activity card, intro + gameplay | Seen | Not saved |
| Activity 3 card, intro + Eyes gameplay | Seen | Not saved |
| Activity 3 Ears/Tusk states | Not entered; source-level review only | Not saved |
| Activity 4 intro/gameplay/completion | Could not enter: card disabled in observed profile until earlier progress is completed | Not saved |
| Any activity completion/celebration | Not reached | Not saved |
| Interaction states (wrong/correct/resolved) | Individual action states not systematically exercised | Not saved |

The app session was a persisted **Test** explorer, not a clean profile. Starting scenes left them in progress. I did not force unlocks or complete activities because doing so would modify the profile progress and could misrepresent the normal gated journey.

## UX recommendations (not implemented)

1. Align the third activity journey-card title with its intro title or clarify that the scene combines all three symbols.
2. Explain the fourth activity unlock requirement at the disabled card so the child knows what to do next.
3. Keep the core prompt visible as short text/icons alongside speech; test muted and noisy-room use.
4. Demonstrate each new gesture at the point of use, especially in the multi-gesture Mooshika sequence; verify with children ages 5–7.
5. Make phase transitions in Eyes → Ears → Tusk unmistakable by changing the active animal, objective and progress cue together.
6. Review camouflage difficulty and hit-area sizes across phone/tablet screens; tune based on observed child behavior.
7. Audit keyboard/screen-reader semantics, contrast, reduced motion and non-audio alternatives for every interactive target and completion state.
8. Collect child-testing evidence before presenting learning outcomes as achieved; current affirmations establish intended outcomes only.

## Implementation status

| Activity | Active source mapping | Live session status | Audit confidence |
|---|---|---|---|
| Keep Going, Mooshika! | `NewModakSceneV7.jsx` | Opened; current profile already in progress; not completed | High for entry/visual screen; source-supported for full flow; no completion verification |
| Find a Way to the Lotus | `PondSceneSimplifiedV4.jsx` | Intro and gameplay opened; not completed | High for entry/gameplay layout; source-supported for full flow; no completion verification |
| Ganesha’s Eyes, Ears & Tusk | `SymbolMountainSceneV3.jsx` | Intro/Eyes screen opened; Ears and Tusk not reached | High for intro/Eyes; source-supported for Ears/Tusk; no full-scene completion verification |
| Ganesha’s Symbol Challenge | `SacredAssemblySceneV8.jsx` | Journey card disabled in current profile; not launched | Source-level only; inaccessible during observed live flow |

**Screenshot deliverables:** no image files were saved. The requested folder `screenshots/modak-mountain/` is created but has no screenshot files. This is the exact capture limitation, not a claim that the app screens are mockups or that screenshots were saved.
