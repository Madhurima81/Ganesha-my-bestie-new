# CHANGELOG.md

## [2026-12-29] Mahakaya animals cut off on phones
**Touched:** MahakayaRescueGame.jsx, docs/GMB_AUDIT_SUMMARY.md
**Changed:** waiting peacock and cow were below the visible part of the screen on landscape phones; raised there only. Checked at 812x375 on the local harness, and the first animal still boards. Audit summary line about the welcome screen corrected.
**Open:** real phone check.

## [2026-12-29] Dad name hint restored
**Touched:** Familytreegame.jsx
**Changed:** hint is "Papa, Chachu" again. The Dad and Mom pictures can stand for other relatives too, so Chachu and Maasi are intended.
**Open:** none.

## [2026-12-29] Family Tree card above the Continue button on phones
**Touched:** Familytreegame.css
**Changed:** on landscape phones the Continue button covered the text of the "Me" description card; the card now sits above it. Checked at 812x375 and 1024x768 on the local harness.
**Open:** real phone check.

## [2026-12-29] - Lotus Square: grate, pour, pull open, pop steam (branch festival-square-fixes)
**Touched:** ModakCookingGame.jsx/.css, useCookingGesture.js, v2/grater.webp, v2/coconutHalf.webp
**Changed:** grate the coconut, hold to pour water, pull the mould open, pop steam puffs while waiting. Still four steps.
**Open:** new helper text needs approval; grater and coconut are drawn stand-ins; try on iPad.

## [2026-12-29] - Lotus Square: new Modak cooking flow (branch festival-square-fixes)
**Touched:** ModakCookingGame.jsx/.css, useCookingGesture.js, game3-cooking/assets/images/v2/
**Changed:** four steps (filling, dough with side-to-side rub, mould, steam), three modaks offered, new purple picture set. Press-and-hold, rolling mat, dough cup and seal removed.
**Open:** new helper text needs approval; empty bowl, coconut+jaggery bowl, filled mould and full steamer are stand-ins made from the sheet; jaggery, water pot and spoon are still old art; old images not deleted.

## [2026-12-29] - Lotus Square: pastel game backgrounds (branch festival-square-fixes)
**Touched:** the four festival games, four new pastel-*-bg.webp files
**Changed:** piano, rangoli, cooking and mandap use new pastel backgrounds in the style of the other zones.
**Open:** mandap canopy doubles the game's own mandap; rangoli art competes with the choice cards; cooking items sit above the counter; several cooking images have a mouse drawn in.

## [2026-12-29] - Lotus Square badge and game opening backdrop (branch festival-square-fixes)
**Touched:** ZoneBadgeButton.jsx, OpeningModal.jsx, images/zone-badge/icon-lotussquare.webp
**Changed:** pastel lotus badge cropped from the welcome art, labelled Lotus Square; game opening cards use the same lotus scene.
**Open:** iPad check.

## [2026-12-29] - Festival Square: in-game screens in zone orange (branch festival-square-fixes)
**Touched:** the four festival game CSS files
**Changed:** buttons, cards, headings and progress dots use the saffron orange of the opening/closing screens; Segoe UI and generic fonts in mandap replaced with Nunito.
**Open:** CLAUDE.md still lists pink for this zone; iPad check.

## [2026-12-27] Three small About Me fixes
**Touched:** Familytreegame.jsx, MyIndianStoryGame.jsx, Favoritefoodgame.css
**Changed:** Dad name hint now says "Papa, Appa" (Chachu is an uncle). Child's side of the Indian Story summary has Language and Festivals headings. Mooshika and peacock names no longer sit under their pictures. Checked on the local harness at 1024x768.
Also fixed: on landscape phones the Indian Story summary Continue button was off screen; rows are now one line each (MyIndianStoryGame.css), checked at 812x375 and 667x340 with 4 languages and 4 festivals.
**Open:** Mom hint still says "Maasi" (an aunt).

## [2026-12-26] Playthrough tests (local harness, mock audio)
**Touched:** none (testing only)
**Changed:** Full playthrough + Play Again passed for all 13 scenes (some earlier in the day; drags and holds simulated). Welcome "Continue Adventure" fits landscape phones on staging and opens the Modak scene.
**Open:** Sound and real touch not checked. Noticed: Dad name hint says "Papa, Chachu" (chachu = paternal uncle); child's side of the Indian Story summary lacks Language/Celebration headings; Mooshika label overlaps the mouse in Favorite Food.

## [2026-12-26] Welcome screen on landscape phones
**Touched:** CleanGameWelcomeScreen.css
**Changed:** Added short-screen rules for the current layout (the old ones targeted removed class names). Checked at 812x375, 667x340 and iPad landscape; not on a real phone.

## [2026-12-26] Stray "Tap to keep going" button
**Touched:** useGuardedReveal.js (+test)
**Changed:** Shared fix: showing the awaited reveal card now stops the stall watch (affects every scene using the hook).

## [2026-12-26] Parent Dashboard test
**Touched:** GameStateManager.js, ParentDashboard.jsx
**Changed:** Discoveries list and the two sound switches work. Reset progress is broken: a half-finished scene (temp_session_*) survives and resumes, and the discoveries list does not refresh.
**Fixed:** Reset progress now removes every saved entry naming the child (incl. half-finished scenes), childFavorites and the last-scene pointers, and refreshes the discoveries list. Retested locally: pass.

## [2026-12-26] Continue test, Lodge 3-4 and Shloka River 3
**Touched:** -
**Changed:** Progress was kept after a reload in all three (played, not forced; desktop, local test page): Lodge 3 first wish, Lodge 4 map search and home region, Shloka River 3 first obstacle.

## [2026-12-26] Play Again test, Lambodara Lodge
**Touched:** -
**Changed:** All 4 Lodge scenes passed Play Again from the completion screen (game-test harness, desktop, local). That makes all 13 live scenes passed. Completion was forced, not played through.

## [2026-12-26] Play Again test, Shloka River
**Touched:** -
**Changed:** All 5 Shloka River scenes passed Play Again from the completion screen (game-test harness, desktop, local); the next run started fresh. Completion was forced, not played through.

## [2026-12-26] Play Again test
**Touched:** DECISIONS.md (two hint levels only).
**Changed:** Play Again checked on all 4 Modak Mountain scenes (desktop, local): each returned to its opening card with saved flags reset. Completion was forced, not played through.
**Open:** -

## [2026-12-26]
**Touched:** ParentDashboard.jsx, docs/KNOWN_PITFALLS.md
**Changed:** Delete all data now clears all stored data; before, the food game's answers and drawings stayed. Tested locally with seeded entries.
**Open:** -

## [2026-12-25]
**Touched:** App.jsx, PrivacyPolicy.jsx, LandingPage.jsx, DECISIONS.md
**Changed:** Disabled Time With Ganesha so it no longer ships; added microphone wording to the privacy policy and FAQ.
**Open:** Privacy contact email still blank (src/lib/config/contact.js).

## [2026-12-16] - "Zone Mastered" only when the zone is really finished
**Touched:** SceneCompletionCelebration.jsx/.css, SacredAssemblySceneV8.jsx, utils/zoneRemaining.js
**Changed:** finishing Modak scene 4 with other scenes unfinished now says how many are left, and its button goes to the zone screen.
**Open:** full play-through not tried on staging/iPad.

## [2026-12-16] - "Maybe later" no longer leaves a blank welcome screen
**Touched:** MainWelcomeScreen.jsx, MainWelcomeScreen.css
**Changed:** closing the device-choice box now shows the title, Ganesha and a Begin button that reopens it.
**Open:** not committed; check on staging/iPad after push.

## [2026-12-16] - Landing page copy refresh
**Touched:** LandingPage.jsx.
**Changed:** reviewer's copy applied to hero, demo, map, zones, symbols, beyond, family, founder, FAQ, final CTA; "Under 5 min" removed. Privacy FAQ unchanged.
**Open:** Privacy answer names only Netlify: confirm whether VITE_SENTRY_DSN is set on Netlify (crash reports).

## [2026-12-16] - Shloka River finale boats respond again
**Touched:** ShlokaRiverFinale.jsx, docs/KNOWN_PITFALLS.md.
**Changed:** the river ambience hook moved from the boat hit-test into the finale component; tapping a boat threw an error.
**Open:** not pushed; check on staging/iPad, with sound.

## [2026-12-16] - Parent setup works upright; sideways from the child's turn
**Touched:** App.jsx, CleanProfileSelector.jsx.
**Changed:** no rotate screen on welcome, parent gate, install, sign-in, name and "All set" steps; it starts at "Pick your friend". Handover line asks to turn the device; shorter name hint.
**Open:** check on a real phone. Sign-in screen not seen upright (cloud sync off locally).

## [2026-12-16] - Landing page shows on upright phones
**Touched:** App.jsx.
**Changed:** the rotate-device screen is not mounted on the marketing landing page; every other screen still has it.
**Open:** check on a real phone; checked in desktop Chrome at 390x844 only.

## [2026-12-12] - Symbol Mountain ambience (take #1)
**Touched:** ambience.js, useVoiceGuidance.js (startMusic only), mountain-ambient.mp3.
**Changed:** the 4 mountain scenes play their own loop (22s, loud ending cut and crossfaded).
**Open:** listen on device; check on staging preview.

## [2026-12-12] - Shloka River ambience (take #3)
**Touched:** ambience.js, the 5 Shloka River scenes, river-ambient.mp3.
**Changed:** soft river loop in all 5 scenes; follows the Ambience setting.
**Open:** listen under the syllable audio on device; check on staging preview.

## [2026-12-12] - Profile character pick plays the soft tap
**Touched:** CleanProfileSelector.jsx.
**Changed:** generated blip replaced with the shared tap.
**Open:** listen on device; not pushed.

## [2026-12-12] - Mooshika ride sound (take #4)
**Touched:** MooshikaRideTransition.jsx, sfx.js, sfxNames.js, sfx-mooshika-ride.mp3.
**Changed:** recorded paws-and-breeze replaces the generated tone and now follows the Sound effects setting.
**Open:** listen on device; not pushed.

## [2026-12-12] - Map sounds use the recorded set
**Touched:** CleanMapZone.jsx.
**Changed:** generated tones replaced: tap (open zone), wooden tap (locked), discovery (unlock), fireworks (journey complete; closing message now starts after it).
**Open:** listen on device; journey finale not played through; not pushed.

## [2026-12-12] - Favourite Food sounds
**Touched:** Favoritefoodgame.jsx
**Changed:** Ganesha guesses: chime when correct, tap when wrong. No sound between questions. Comparison card Continue taps.
**Open:** listen on staging; colour, activity and friend success lines may overlap the chime.

## [2026-12-12]
**Touched:** MyIndianStoryGame.jsx
**Changed:** Soft discovery sound for the map finds. Correct guesses play the chime only, wrong ones the tap; spoken lines start after the chime. Final Continue plays the tap only.
**Open:** listen on the staging preview.

## [2026-12-12]
**Touched:** sfx.js, sfxNames.js, SarvadaGame.jsx
**Changed:** One discovery sound as each hidden symbol pops out.
**Open:** listen at real volume on the staging preview.

## [2026-12-12]
**Touched:** sfx.js, sfxNames.js, NirvighnamGame.jsx, KurumedevaGame.jsx
**Changed:** Nirvighnam: rock hold and shift, branch scrape, reeds rustle. Kurumedeva: elephant lifts and sets down logs, rope tie, plank placement.
**Open:** listen at real volume on the staging preview.

## [2026-12-12]
**Touched:** sfx.js, sfxNames.js, Vakratunda and Mahakaya rescue games, VakratundaGroveSimplified.jsx, SamaprabhaGame.jsx
**Changed:** New lily pad/log landing sound, completion transition sound and Samaprabha press-and-hold sound. Removed the frog reunion sound and animal calls.
**Open:** listen at real volume on the staging preview, hold sound under the syllable voice especially.

## [2026-12-12] - Family Tree: no chime after a placement
**Touched:** Familytreegame.jsx.
**Changed:** placing a family member (Ganesha tree and "myself") is tap + sparkle only.
**Also:** side-by-side Continue plays tap, not the fireworks sound.
**Also:** Ganesha-tree Continue plays tap, not the chime; Done! keeps its glow; side-by-side line now starts after 1.4s (was 0.5s) so the glow does not mask it.
**Open:** listen on device; not pushed.

## [2026-12-12] - Dreams & Wishes sounds simplified
**Touched:** ObstacleRemoverGame.jsx.
**Changed:** removed the chime on the solving step of all three wishes and the sparkle on the first two forest spots; comparison card Continue now taps instead of chiming.
**Open:** listen on device; not pushed.

## [2026-12-12] - Fireworks sound locked (#3)
**Changed:** `celebration` and `beforeMandala` roles now play sfx-fireworks.mp3 (3.5s with fade, ends as the mandala appears). Mandala stays without sound effects.
**Open:** nothing (Madhurima confirmed by ear); not pushed.

## [2026-12-11] - Longer eating sounds and looping animations; nest levels
**Changed:** new 4s monkey/cow/elephant recordings; their success -anim.webp files now repeat the chew/drink frames (~4.2s). Nest sounds boosted and preloaded, feather lowered.
**Open:** listen and watch on device; not pushed.

## [2026-12-11] - Ear game: louder cow, elephant/cow play twice
**Changed:** both files now repeat once (4s), cow boosted; wait before the next round 2000 -> 2600 ms.
**Open:** Madhurima may record longer 4s takes to replace the repeats; listen on device.

## [2026-12-11] - Nest game: placement sounds
**Touched:** TuskBeatPlayerLive.jsx, sfx.js, sfxNames.js, four new sfx-nest-*.mp3.
**Changed:** one sound as each item settles into the nest (feather quietest); nothing on drag.
**Open:** no baby-bird chirp (no sound chosen yet); listen on device; not pushed.

## [2026-12-11] - Ear game: wrong-bush, elephant and cow sounds
**Touched:** EarsSoundMatchGame.jsx, sfx.js, sfxNames.js, three new files in public/audio/sfx (ear-wrong-bush, elephant-drink, cow-chew).
**Changed:** wrong bush plays a soft rustle; correct choices play drinking / chewing (replacing the old webm animal calls). Files boosted. Eyes game flying sound moved to the leg to the animal.
**Open:** listen on device; not pushed. The listening-clue sounds are unchanged.

## [2026-12-11] - Eyes game: monkey and peacock-feather sounds
**Touched:** EyesPopUpGame.jsx, sfx.js, sfxNames.js, five new files in public/audio/sfx (mango-pluck, feather-rustle, fly-airy, monkey-chew, peacock-happy).
**Changed:** tap plays pluck / feather rustle, flight plays the airy sound, arrival plays chewing / peacock call (these two replace the old webm animal calls). Quiet files were boosted.
**Open:** listen on device; not committed; no production build run. Audio unit tests pass.

## [2026-12-11] - Ear game: wrong tap no longer doubles the sounds
**Touched:** EarsSoundMatchGame.jsx, docs/KNOWN_PITFALLS.md
**Changed:** the idle hint clock stops during the wrong-tap replay and counts again from its end; the automatic "play all three" no longer runs on top of it. Added KNOWN_PITFALLS 80.
**Open:** compile-checked only, not played. Nirvighnam and Mahakaya: a wrong-drop line and a timed hint line could cut each other (rare, not fixed).

## [2026-12-11]
**Touched:** sfx.js, sfxNames.js, FireworksCompletion.jsx, PondSceneSimplifiedV4.jsx, sfx-flowers-part.mp3
**Changed:** Pond: new sound when the flowers part (replaces power unlock there). Fireworks sound is preloaded so the first play is not the synth stand-in.
**Open:** listen to both in the pond scene on the staging preview.

## [2026-12-11] - Eye game mango flight, Flower Journey Mooshika size
**Touched:** EyesPopUpGame.jsx, FlowerJourneyGame2.css
**Changed:** the mango now flies in front of the monkey (it slipped behind and seemed to vanish); Mooshika keeps the marsh size in the belly-feelings scene instead of growing.
**Open:** both checked by code and CSS check only, not played on screen.

## [2026-12-11] - Shared and Modak sounds, chosen by ear
**Touched:** sfx.js, sfxNames.js, SymbolAutoReveal.jsx, FireworksCompletion.jsx, FlowerJourneyGame2.jsx, GarlandGame3.jsx, public/audio/sfx/
**Changed:** new reveal (appear + collect), chime, flower landing, garland petal, Mooshika hold and celebration sounds; shared fireworks now play the celebration; chimes after the six flowers removed; dev-only [sfx] console log. Tap, reveal appear and hold are frozen (DECISIONS).
**Open:** confirm chime, collect, flower, petal and celebration by ear; wrong-tap sound; Mahakaya reveal sound reported silent, not diagnosed.

## [2026-12-26]
**Touched:** Game4-mandapdecor/MandapDecorationGame.jsx + .css, components/MandapItem.jsx
**Changed:** Mandap game cut to three modes (Fix the Mandap, Get Ready for Puja, Free Play) on one screen. Eco Mandap and Light Challenge removed; the diya now lights and brightens the mandap inside Puja. Fixed double progress, hard-coded /5, dragged positions not being kept, and stale timers on mode change. Added Back and Start Over.
**Also:** Phones now get a narrow tray with the mandap beside it. Game4 progress saves when Puja or Fix is finished; the scene celebration shows after the first Fix finish, and its Play Again clears the puja/fix flags. Unreachable pause menu removed from this game.
**Open:** Not tested with real touch or on an iPad.

## [2026-12-26] - Modak cooking: reliability fixes (branch festival-square-fixes)
**Touched:** ModakCookingGame.jsx/.css, useCookingGesture.js
**Changed:** one steaming timer from the saved start time; hooks no longer after an early return; taps counted per item and expire; scribbles no longer stir; sliding off cancels a hold; Start Over clears gestures; items are buttons (80px); unused Pause menu removed; text bubble wraps.
**Open:** voice guidance left reading `phase` (using `currentStep` only adds a nudge sound every 20s: no lines for this game, and it never records interaction); duplicated local state kept; iPad touch check.

## [2026-12-26] - Rangoli: four fixes (branch festival-square-fixes)
**Touched:** FestivalRangoliGame.jsx/.css
**Changed:** two designs offered (Festival Mandala deferred); 60px swatches and buttons, side columns on sideways phones; Play Again starts the finished design blank; completion saves on Done; design name clear of the zone badge; small Back button to the design choice.
**Open:** Inkscape Lotus and Peacock artwork; small regions about 23px on a 667x375 screen; iPad touch check.

## [2026-12-26] - Piano: cream instruction card (branch festival-square-fixes)
**Touched:** FestivalPianoGame.jsx/.css
**Changed:** Ganesha, song title, turn text, progress, lamps and Hear Again now sit in one cream card, smaller on short landscape screens.
**Checked:** desktop browser at 667x375, 812x375 and 1024x768: card and keys fit. Sideways-phone keys made taller (115px cap to 130px).
**Also:** Pause button and pause menu removed from the piano (no other zone has them); a small Back button returns to the three choices.
**Open:** unlit lamp emoji look like grey blobs; real iPad check.

## [2026-12-11] - Piano: two levels, whole-song round, lamps (branch festival-square-fixes)
**Touched:** FestivalPianoGame.jsx/.css
**Changed:** Follow the Lights (next key glows) and Play from Memory; after four parts the child plays the whole refrain; a lamp lights per part; Hear My Tune replays that performance.
**Open:** iPad and sound check by ear. Lamps use the emoji glyph; art may look better.

## [2026-12-11] - Mandap: guided path, item names, aarti (branch festival-square-fixes)
**Touched:** MandapDecorationGame.jsx/.css, AartiMoment.jsx
**Changed:** Puja Prep first (other missions locked until done, per profile); each placed item shows its name and meaning; Puja Prep ends with a three-circle aarti.
**Open:** iPad check. Meanings and new lines are drafts, not voiced. Free Play unchanged. Puja Prep still saves no scene progress unless the game's completion screen is reached.

## [2026-12-11] - Modak cooking: gestures and offering (branch festival-square-fixes)
**Touched:** ModakCookingGame.jsx/.css, useCookingGesture.js, FestivalPianoGame.jsx
**Changed:** circle to stir/mix, press-and-hold to flatten, swipe up to shape (3 taps also works); ends by offering 5 modaks to Ganesha; Start Over/Play Again now reset the cooking steps; piano saves 3 stars, not 0.
**Open:** iPad check of the gestures. New text lines need voice. Existing setState-in-render warning from the steam timer.

## [2026-12-11] - Lotus Square: progress save, 3-2-1 countdown, mandap font (branch festival-square-fixes)
**Touched:** FestivalPianoGame.jsx, ModakCookingGame.jsx, FestivalRangoliGame.jsx, MandapDecorationGame.jsx/.css
**Changed:** piano and modak now save progress on completion; all four games show the 3-2-1 countdown on return (piano also stops and replays its tune); mandap uses Baloo 2.
**Open:** iPad check. Modak steam timer keeps running under the countdown. Rangoli and mandap still save only on Next Adventure. No narration yet.

## [2026-12-11] - Modak natural sound set
**Touched:** sfx.js, sfxNames.js, FlowerJourneyGame2.jsx, NewModakSceneV7.jsx, public/audio/sfx/
**Changed:** bamboo knock per flower, bamboo chimes when all six are in, breeze as the belly glows, kalimba on symbol reveals, new sound before the mandala. No metallic sounds.
**Open:** judge by ear on the iPad.

## [2026-12-10] - Modak sound effects, second pass
**Touched:** FlowerJourneyGame2.jsx/.css, GarlandGame3.jsx, sfx.js, sfxNames.js, public/audio/sfx/
**Changed:** soft chime as flowers land (basket and garland), branch sound on pull (no bowl there), muddy step in the marsh, temple bell when the garland reaches Ganesha, shorter bush rustle; lines follow the sounds; flowers fly 1.5 s with two spins. Fixed bush/branch flowers not flying (refs read before the flowers rendered / flowers removed on success).
**Open:** judge by ear and on the iPad; marsh not rechecked in the harness.

## [2026-12-10] - Opening screens without symbol icons
**Touched:** ModalShell.jsx, OpeningModal.jsx, OpeningModal.css
**Changed:** all opening screens hide the icons and the Suryakoti word buttons; wavy line; bigger title, line, button and Ganesha on tablet. Closing screens unchanged.
**Open:** iPad check.

## [2026-12-09] - Hint pilot: Shloka River scene 4 (Sarvakaryeshu, Sarvada)
**Touched:** SarvakaryeshuGame.jsx, SarvadaGame.jsx, voiceGuidance.js, SarvakaryeshuChantSimplified.jsx, script.csv, voClipMap.generated.js, vo-manifest.json, river-sarvakaryeshu-10/11/12/14/15/16/17/18/20/21/47.mp3
**Changed:** Waiting speaks two reminders (10s, then 8s after the first ends): the short question (cut from the card intros), then the "Think of" clue, then quiet. Waiting never reveals the answer. 2+ wrong picks keep the old help (clue, then "Remember?" and the glow). Sarvada: reminder 1 = clue + broad glow, reminder 2 = clue + exact ring. Trunk/Tusk `_1` text is now "Which symbol can help?" (clip 47, cut from -06).
**Open:** Only the Tusk card checked end to end; Mooshika/Trunk/Eyes, Continue, sidebar, Play Again, iPad not verified. Full Trunk/Tusk questions (-13, -19) stay unrecorded and unused.

## [2026-12-04] - Water bubbles in Sarvakaryeshu and Sarvada
**Touched:** SarvakaryeshuGame.jsx, SarvadaGame.jsx
**Changed:** each syllable and the full word rise as a bubble over the picture.
**Open:** iPad check.

## [2026-12-04] - Trial: press-and-hold sound on Calm Mooshika
**Touched:** sfx.js, sfxNames.js, NewModakSceneV7.jsx, sfxHold.test.js, sfx-hold-bowl.mp3
**Changed:** New `sfx.hold()` (starts after 0.3 s, swells, fades on lift); singing bowl plays while Mooshika is held. Trial, Modak beat 1 only.
**Open:** Judge by ear on the iPad before using it anywhere else.

## [2026-12-04] - Water bubbles in Kurumedeva
**Touched:** KurumedevaGame.jsx
**Changed:** Kuru, me, deva rise left to right along the bridge; the word floats above its middle.
**Open:** iPad check.

## [2026-12-04] - Water bubbles in Nirvighnam
**Touched:** NirvighnamGame.jsx
**Changed:** each syllable rises from the cleared obstacle's spot; the word floats over the nest.
**Open:** iPad check.

## [2026-12-04] - Light orbs in Samaprabha
**Touched:** SamaprabhaGame.jsx, SyllableBubble.css
**Changed:** each syllable rises as a pale blue-white orb from the revealed shadow; the word floats above the fawn.
**Open:** iPad check.

## [2026-12-04] - Golden orbs in Suryakoti
**Touched:** SuryakotiGame.jsx, SyllableBubble.css
**Changed:** each syllable rises as a gold orb above the rubbed spot; the word floats from the sun.
**Open:** iPad check.

## [2026-12-03] - Bubbles appear with the voice
**Touched:** SyllableBubble.css
**Changed:** pop-in took ~0.4-0.5s on clips under a second; now visible in ~0.1s and leaves sooner.
**Open:** iPad check.

## [2026-12-03] - Softer purple bubbles; the words Vakratunda and Mahakaya float too (MahakayaRescueGame.jsx)
**Touched:** SyllableBubble.css, VakratundaRescueGame.jsx
**Changed:** bubbles are smaller, lighter and lavender with title-purple text; a word bubble rises over the frog family.
**Open:** iPad check.

## [2026-12-03] - Hint pilot: Nirvighnam and Kurumedeva
**Touched:** NirvighnamGame.jsx/.css, KurumedevaGame.jsx/.css, NirvighnamChantSimplified.jsx, river-nirvighnam-28.mp3, vo-manifest.json, script.csv, voClipMap.generated.js, docs/HINT_PILOT_PLAN.md
**Changed:** behind the pilot switch: two reminders then quiet; helper never revealed by waiting; recorded rock reminder.
**Open:** Not checked: branch, reeds, planks 2-3, wrong drops, Continue, sidebar, Play Again, iPad.

## [2026-12-03] - Vakratunda syllable water bubbles (also Mahakaya: bubbles rise from each log; style in shared/SyllableBubble.css)
**Touched:** VakratundaRescueGame.jsx/.css
**Changed:** each spoken syllable rises from its lily pad as a water bubble and fades, timed to the audio.
**Open:** iPad check.

## [2026-12-03] - Hint pilot: Suryakoti and Samaprabha
**Touched:** SuryakotiGame.jsx, SamaprabhaGame.jsx/.css, SuryakotiBankSimplified.jsx, docs/HINT_PILOT_PLAN.md
**Changed:** behind the pilot switch: two reminders then quiet; clock waits for the intro; brief touches no longer restart it.
**Open:** Not checked: Samaprabha intro gating in the full scene, later patches and clues, Continue, sidebar, Play Again, iPad.

## [2026-12-03] - Branch drop on the bank, still pond rock, ripples only on the river
**Touched:** scene3LayoutConfig.js, PondSceneSimplifiedV4.jsx, MahakayaRescueGame.css; NirvighnamGame.css filter-off block confirmed working on iPad
**Changed:** branch target moved from the water to the right bank (saved debug-layout key bumped to v4 in NirvighnamGame.jsx so old values cannot override it); removed the throbbing hold effect from the pond rock; Mahakaya and Vakratunda water ripples masked to the river.
**Open:** iPad check.

## [2026-12-03] - TEST 2: Nirvighnam obstacles without CSS filters
**Touched:** NirvighnamGame.css
**Changed:** test 1 (no touch effects) did not help on iPad (clipping shows before any touch), so those were restored; now testing with filters off on rock, branch, reeds.
**Open:** iPad check. Not committed.

## [2026-12-03] - Hint pilot: Mahakaya Rescue
**Touched:** MahakayaRescueGame.jsx/.css, docs/HINT_PILOT_PLAN.md
**Changed:** behind the pilot switch: two reminders then quiet; clock starts after the instruction ends; a missed drop keeps the hint.
**Open:** Not checked: logs 3-4, Continue, sidebar, Play Again, full scene, iPad.

## [2026-12-03] - Quiet Shloka River and About Me Hut lines raised
**Touched:** public/audio/river-*.mp3, hut-*.mp3 (lines below -22 LUFS)
**Changed:** raised to about -20 LUFS to match the other narration (Madhurima, iPad).
**Open:** iPad listen; not pushed. Sanskrit word and syllable clips not measured.

## [2026-12-03] - Scene no longer flashes before the opening screen
**Touched:** OpeningModal.jsx/.css (shared)
**Changed:** removed the overlay's 0.4s fade-in and preload the zone backgrounds (Madhurima, iPad: Modak, Pond, Shloka River).
**Open:** iPad check. If a flash remains, check scenes that set their first phase after the first paint.

## [2026-12-03] - Map Ganesha keeps pointing
**Touched:** src/pages/CleanMapZone.jsx
**Changed:** the pointing animation repeats every 3.5s (about 2.5s still between), not just once; a fresh copy each time so iPad replays it.
**Open:** iPad check.

## [2026-12-03] - Map gold trail reaches Shloka River when it opens
**Touched:** CleanMapZone.jsx
**Changed:** the trail was sized by scenes out of 13, so it stopped short after Modak Mountain; it now reaches the route point beside the river once the river opens.
**Open:** iPad check.

## [2026-12-03] - Zone Mastered reward on the Symbol Mountain ending
**Touched:** SceneCompletionCelebration.jsx/.css
**Changed:** the final badge fades in with a gold glow and twinkling stars, with a "Zone Mastered" ribbon (Madhurima). Shloka finale unchanged.
**Open:** iPad check.

## [2026-12-03] - Nest game: new grass, leaf and feather intro lines
**Touched:** tuskNestFlow.json, tuskNestFlowPhone.json, public/audio/mountain-symbols-39..41.mp3, vo-manifest.json, voClipMap.generated.js, script.csv
**Changed:** the three short questions became Madhurima's recorded lines that say why and what to drag. Twig intro, success and hints unchanged.
**Open:** iPad listen.

## [2026-12-03] - New marsh reminder voice
**Touched:** public/audio/mountain-modak-49.mp3, vo-manifest.json, script.csv, voClipMap.generated.js, FlowerJourneyGame2.jsx, docs/HINT_PILOT_PLAN.md
**Changed:** pilot marsh reminders say "Drag to the next safe spot." (new recording).
**Open:** iPad listen check.

## [2026-12-03] - Gold tap ring removed
**Touched:** src/lib/utils/pressFeel.js
**Changed:** the ring drawn on livelier taps stayed visible over screen transitions (Madhurima, iPad); removed. Squish and bounce stay.
**Open:** none; Madhurima checked on the iPad, the ring is gone.

## [2026-12-03] - Softer map and home ambience
**Touched:** ambience.js, public/audio/ambient/map-ambient-soft.mp3 (new)
**Changed:** map/home bed is 8 dB quieter (baked into the file for iPad).
**Open:** checked on iPad by Madhurima.

## [2026-12-03] - Pond reminders use the recorded voice
**Touched:** public/audio/mountain-pond-33/34.mp3, vo-manifest.json, script.csv, voClipMap.generated.js, PondSceneSimplifiedV4.jsx, docs/HINT_PILOT_PLAN.md
**Changed:** pilot reminders play the second sentence cut from the existing recordings ("Press and hold to move it." / "Gently move them aside."), no TTS.
**Open:** iPad listen check.

## [2026-12-03] - Profile Mandala sizes, closing-screen circles
**Touched:** CleanGameWelcomeScreen.css, SceneCompletionCelebration.css
**Changed:** profile avatar sits inside the centre circle and symbols are a size smaller; closing-screen halo roughly halved with more space between circles.
**Open:** checked on iPad by Madhurima.

## [2026-12-03] - Hint pilot after first iPad check
**Touched:** hintPilot.js, NewModakSceneV7.jsx, FlowerJourneyGame2.jsx/.css, GarlandGame3.jsx, PondSceneSimplifiedV4.jsx, BeatPlayerGame.jsx, docs/HINT_PILOT_PLAN.md
**Changed:** reminders at 10s then 8s after the line ends; old lines no longer shorten the wait; shorter Pond reminders; marsh dotted path and hint clock stops when solved; pilot on by default on local dev.
**Open:** not pushed. Marsh solved-to-belly voice order not replayed in browser. iPad re-check needed.

## [2026-12-03] - Second iPad pass: ear game, profile Mandala, garland tap hand
**Touched:** EarsSoundMatchGame.jsx/.css, three ear_*_loud audio files, InnerMandala.jsx, CleanGameWelcomeScreen.jsx, GarlandGame3.jsx
**Changed:** elephant/cow jump removed; wind, water drip and grass baked louder (iPad ignores volume); profile Mandala uses plain symbols; garland tap hand plays twice, then again with each hint instead of looping.
**Open:** checked on iPad by Madhurima.

## [2026-12-03] - Read-along on all 16 "Say with me" cards (8 symbols, 8 shloka words)
**Touched:** AffirmationCard.jsx, readAlongTimings.js, ProgressPopup.jsx, readAlong.test.js (new)
**Changed:** the highlight now works on every affirmation card (Mandala petal and both sidebars). Word times are keyed by recording name and measured from each MP3; Mooshika keeps its approved values.
**Open:** Madhurima checked read-along on the other cards in iPad Chrome and it works; the installed app is not yet checked, nor switching apps mid-line.

## [2026-12-03] - iPad QA: Modak, Pond, music level, scene 3
**Touched:** FlowerJourneyGame2, GarlandGame3 (in b7395518 / hint pilot commits), pond lotus art + layout + VakratundaLeafWater, ambience.js + bg-ambient-soft.mp3 (in 0d50cb32); InnerMandala, CleanGameWelcomeScreen, EyesPopUpGame, SymbolMountainSceneV3
**Changed:** Mandala hides the zone badge and keeps symbols on earned petals; Pond banks reach the mud, bud upright, hold centred on bud, no ghost frames; calm music 18 dB quieter for iPad; peacock jump removed, feather/mango spin, tusk picture plays only on the card.
**Open:** iPad check of mango spin, tusk card, profile Mandala, music level. Nest game wording awaiting the owner. mountain-pond-09/10/11 not recorded. Modak double "Press and hold" hand. 0d50cb32 also committed parked work (opening modal pilot, loose docs/tools); review before pushing.

## [2026-12-03] - Hint pilot extended to the Tusk nest game
**Touched:** lib/beatPlayer/BeatPlayerGame.jsx and .css, docs/HINT_PILOT_PLAN.md
**Changed:** with ?hints=two the nest game gives two reminders 7s apart, then stays quiet. Default unchanged.
**Open:** Only the twig timing checked in the browser. BeatPlayer unit tests did not run (jsdom missing / "jest is not defined").

## [2026-12-03] - Hint pilot: two reminders in Modak and Pond (behind ?hints=two)
**Touched:** lib/utils/hintPilot.js (new), NewModakSceneV7.jsx, FlowerJourneyGame2.jsx, GarlandGame3.jsx, PondSceneSimplifiedV4.jsx, their CSS, docs/HINT_PILOT_PLAN.md
**Changed:** with the switch, a waiting child gets a spoken reminder 7s after the instruction and once more 7s later, then quiet. Default behaviour unchanged. Pre-pilot Flower Journey/Garland work committed as b7395518.
**Open:** Untested: branch, marsh, garland carry, Pond flowers/lotus, wrong tries, sidebar, tab away, Continue, Play Again, iPad. DECISIONS records a Garland "Tap this flower." line that is not in the code.

## [2026-12-03] - Silent voice on iPad: stored "voice off" is switched back on at startup
**Touched:** src/main.jsx, src/lib/utils/voiceMute.test.js (new)
**Changed:** the iPad voice log showed `voice setting: OFF` in the installed app (506 recordings listed, 4/4 players unlocked). No on-screen control can turn voice back on since the mute removal, and `resetVoiceMuteOnce()` was never called; it now runs once before render. Voice log itself was added in 22124a57.
**Open:** confirm on the iPad that voice plays and the log says ON. Missing ambient sound in the installed app is not explained by this flag: check Settings > Sound > Ambience.

## [2026-12-02 g] - Read-along timing tuner, measured word times, one lead setting; livelier taps; desktop overlay fix

**Touched:** `public/read-along-tuner.html` (new), `docs/READ_ALONG_BRIEF.md` (new), `readAlongTimings.js`, `AffirmationCard.jsx`, `pressFeel.js` (new), `main.jsx`, `PortraitLockOverlay.jsx`, `CleanMapZone.jsx`, `ZoneWelcome.jsx`, `CleanProfileSelector.jsx`, `ModalShell.jsx`, `SceneCompletionCelebration.jsx`, plus drag/hold/swipe markers across the live scenes.
**Changed (all pushed to staging, last `a31a1ca6`):**
- Global tap / drag / hold / swipe feel (`pressFeel.js`) with markers in the scenes; iPad has no vibration, so this is visual only.
- Livelier taps (squish + gold ring) on map zones, avatars, Zone Welcome and opening/closing modals (`6acd6c48`).
- Desktop touch screens no longer stick on "Turn me sideways" (`5399e8c9`).
- Read-along tuner page `/read-along-tuner.html`; word times measured with a forced aligner and checked against the waveform; delay now ONE setting `READ_ALONG_LEAD_S = 0.12` that the card subtracts (`a31a1ca6`). The old 80 ms baked into the times is gone.
**How to tune on iPad:** open `<staging site>/read-along-tuner.html` in Safari, press Play with Loop ticked, move the Shift slider until the gold word changes exactly as you hear it (late = more negative), then Copy result and put the lead number (e.g. 0.16) into `READ_ALONG_LEAD_S`.
**Open:** nothing tested on a real iPad (version should read `a31a1ca6` or newer in Parent Dashboard → Settings). Mandala petals (SVG) have no tap effect; About Me Hut drag items not fully audited; modal open/close animations unchanged; other cards need their own aligner pass.

## [2026-12-02 f] - First read-along word highlight pilot

**Changed:** The Mandala petal's Mooshika `AffirmationCard` now highlights the affirmation word by word when its recorded “Say with me” line plays. It uses the exact MP3 path even before the clip manifest is ready, samples the MP3 clock with requestAnimationFrame, groups the quick phrase “at a,” clears when playback ends or the card closes, and uses reduced-motion-safe gold styling. Other symbols and sidebar cards keep their existing behavior.

**Timing adjustment:** After Madhurima reported that the highlight lagged, moved all Mooshika cues 80 ms earlier; the grouped “at a” cue remains together.

**Validation:** `npm run check:css` passed. The timing tokens and order were checked; `npm run build` transformed the app and emitted existing duplicate-key and missing-asset warnings, then stalled in chunk rendering and was interrupted. The iPad playback/close check and by-ear timing review are still pending.
Append one entry per work session. Newest on top.
## [2026-12-02 e] - iPad QA round 2: swipe direction, finished scenes stay finished, symbol card, "bounce" pass
**Touched (pushed to staging up to 7db18a53):** Modak FlowerJourneyGame2 (bush swipe), NewModakSceneV7 (Play Again resets garland checkpoints), pond PondSceneSimplifiedV4 + PondScene.css + lotus-bloom webp, NirvighnamGame (reeds), SamaprabhaGame (fawn), EarsSoundMatchGame(.css/.jsx), SymbolAutoReveal + symbolGifs.js + 8 `*-first.webp`, tusk flow JSONs + TuskBeatPlayerLive (bunny blink), GameStateManager + SceneCompletionCelebration (finished-once mark), KNOWN_PITFALLS #70-#72, DECISIONS (Mooshika hand PENDING).
**Touched (committed locally f63affd3, NOT pushed; waiting for the other session):** TuskNestSettle.css (bird cheer), GarlandGame3.css/.jsx (flower flight + landing bounce + string wobble), docs/IPAD_CHECK_2026-12-02_NEW_CHANGES.md.
**Touched (uncommitted):** InnerMandala.css (symbol landing bounce), PondSceneSimplifiedV4.jsx + PondScene.css (lotus settle after the rise), EyesPopUpGame/EarsSoundMatchGame .css/.jsx (animal cheer).
**Changed:**
- Swipes are one-way (left to right, matching the hint hand): Modak bush, Pond flowers, Nirvighnam reeds (leftward = wrong-way pulse). Modak bush hand now moves left to right.
- Modak Play Again now clears `garlandBuilt` + `flowersSuccessDone`, so the garland no longer starts "ready" ("Drag it to Ganesha").
- A finished scene stays finished: `<profile>_completedOnce` mark in GameStateManager (written by the completion card and every completed save; `getGameProgress()` restores `completed` from it). Fixes zone not Mastered / Shloka River stays locked after a replay. KNOWN_PITFALLS #72. Cause on the device not reproduced.
- Samaprabha: the fawn stays (happy) and walks off 1.5s into the success line instead of 1.25s after the 4th clue.
- Ears: the three bushes stay through the success line (no fade/removal).
- Symbol reveal card (all 8 symbols): lone icon + card front start on the animation's first frame, the animation plays ON the card, the flip waits for it.
- Pond lotus bloom: removed the old 0.9s scale pop, frames 110 -> 75ms (~1.0s), no crossfade between identical lotus pictures (it dipped the brightness).
- "Bounce" pass (CSS, no pointer code): bird cheers when it turns happy; garland flower lifts/turns in flight, lands with a bounce, string wobbles; mandala symbols bounce onto their petal; pond lotus settles after the rise; Monkey/Peacock/Elephant/Cow cheer when happy. Tusk nest/bunny/bird/final-scene sparkles were PASS on iPad.
**Open:** Mooshika "Press and hold" hand shows TWICE on the first play only (DECISIONS PENDING, waiting for Madhurima's recording). All "bounce" items after the nest one are untested on iPad. Eyes/Ears animal cheer not yet checked in the browser. "Home" after the 4th scene does not directly open Shloka River (only unlocks it); ask if direct open is wanted. New checklist: docs/IPAD_CHECK_2026-12-02_NEW_CHANGES.md.

## [2026-12-02 d] - Tap press + drag lift (global add-on)
**Touched:** new src/lib/utils/pressFeel.js, main.jsx, FreeDraggableItem.jsx, GarlandGame3.jsx, FlowerJourneyGame2.jsx (branch + marsh Mooshika), BeatPlayerGame.jsx (one attribute).
**Changed:** every button squishes to 93% on touch and springs back; items marked data-gmb-drag lift (+10%, soft shadow, slight tilt) and settle on release. Marked so far: FreeDraggableItem (Indian Story, Mandap), Garland, Flower Journey branch + Mooshika, Tusk BeatPlayer hold/drag items. Cleans up on up/cancel/tab hide/blur; off for reduced-motion. Not committed.
**Later in the same session:** (a) hold effect: items marked `data-gmb-hold` sink in, throb softly with a warm glow while held, pop on release (stops if the finger slides off). Marked: Pond lotus + rock, Modak Mooshika hold, Nirvighnam rock. (b) `data-gmb-feel-target` points a hit area at the real picture (Pond lotus -> .pond-trunk-lotus, rock -> .pond-strength-rock-wrap, Ears hitboxes -> [data-ears-source=zone]). (c) bug fixed before it shipped: effect now multiplies onto an item's own CSS `scale` (Nirvighnam mirrors pictures with it). (d) opt-outs: Pond reeds, Flower Journey bush (swipes). Also marked drag: Nirvighnam branch, Mahakaya log, Kurumedeva help token. Read-along brief saved: docs/READ_ALONG_BRIEF.md.
**Final additions:** swipe items (`data-gmb-swipe`: lean with the finger, small grow, settle) on Pond reeds, Flower Journey bush, Nirvighnam reeds; Vakratunda frog lifts while dragged and Samaprabha's current hold shadow sinks/throbs/glows while held (scene calls `liftWhile` / `holdWhile` from pressFeel.js because the stage, not the item, gets the touch); About Me Hut taps marked (Dreams bubbles, park spots, trunk helper, Family Tree circles/avatars).
**Open:** untested on a real iPad. Not yet marked: Pond holds (reeds/rock), Shloka River and About Me Hut scenes with their own drag code, KidsDraggable (already lifts its own clone). Non-button tappables (modak, lotus, Ears animals, mandala petals) need data-gmb-press added.

## [2026-12-02 c] - Ideas parked for later (no code changed)
**Touched:** DECISIONS.md, CHANGELOG.md only.
**Noted for later:** (1) Haptic feedback on taps - iPad currently gives no touch feedback; iOS browsers don't support web vibration, so the approach needs deciding. (2) Read-along word highlight - start with cards opened from the Mandala petal or sidebar: highlight each word as the voice speaks it; needs word timings per recorded line.
(3) Tap press effect (squish) - code audit found no consistent press effect; proposed one shared rule + touch handler, see DECISIONS.md.
(4) Drag pick-up feel (lift/shadow/tilt/settle) - drag items feel flat on iPad; build with the tap press effect, see DECISIONS.md.
**Open:** all four are waiting for Madhurima's go-ahead; see DECISIONS.md (PENDING, 2026-12-02).

## [2026-12-01 e] - Symbol animations replay everywhere; Forest Friends nest/bush/bird; pond lotus; subtler final sparkles
**Touched (all pushed on staging: 1d10efae, 81ff7437, 325d8411, de67bef7, a8a54ee8, ce8da2cf):** new `lib/hooks/useFreshAnimSrc.js` + `lib/components/animation/FreshAnimImg.jsx`; SymbolAutoReveal, AffirmationCard, InnerMandala, ProgressPopup, OpeningModal, ParentDiscoveries, SceneCompletionCelebration; tusk/EyesPopUpGame, EarsSoundMatchGame(.css), TuskBeatPlayerLive + new TuskNestSettle.css, tuskNestFlow.json + tuskNestFlowPhone.json; pond/PondSceneSimplifiedV4 + 5 new lotus webps; final scene/SacredAssemblySceneV8.
**Changed:**
- Play-once animations (symbol cards, mandala petals/cards, sidebars, opening-card icons, Parent Dashboard, completion pop-up, Monkey/Peacock/Elephant/Cow happy animations) now restart from frame 1 every time they are shown on iPad: each showing gets its own blob: copy (fetched once per session via the SW cache; only `-anim` files). Pond lotus and final-scene card use their own equivalent.
- Pond: lotus rise (water arrives) and bloom (hold) play once, cut from "Animated Golden Lotus Bloom" aligned on the stem base, with matching stills; preloaded so no flash. Checked in the browser pane.
- Tusk nest: baby bird no longer vanishes during the last item (missing from beat 3 'before'); happy bird now sits where the sad bird was (face change only, no jump into the nest). Each placed item makes the nest dip and spring back with a small gold sparkle burst (scene only; BeatPlayerGame untouched).
- Ears: spring / grass bush reveal crossfades over 0.5s with a leaf-parting wiggle and soft glow (live reveal only; replays after Play Again).
- Final scene: placement sparkles toned down (gold 15 -> 6, magic 10 -> 4, smaller, shorter); no glow added (Madhurima: one effect, subtle).
- Scene-wise animation lists done for Modak, Pond, Forest Friends, final scene (in chat).
- Tusk bunny (8caa95f4): new `bunny-blink.webp` (from Madhurima's blink, resized to the old bunny's size/position, 2.5s rest loop) in beats 1-3 before the last item; the happy `bunny-helping` loop now only from the "You did it!" beat on. iPad + phone flows. Docs: `docs/SYMBOL_MTN_IPAD_CHECK_2026-12-01.md` (db8f80b4).
**Open:** all of this untested on a real iPad (nest settle could not be triggered by a scripted drag; check it first). New bunny blink has an open smiling mouth in every frame - ask if a neutral-mouth version is wanted. Old pond lotus pictures (trunk-lotus-*-aligned / bloomed-new) now unused but still in the folder. Baby bird sad -> happy is still an instant face swap.

## [2026-12-01 d] - Parent Dashboard + Mandala Daily Dare card; Symbol Mountain iPad QA fixes
**Touched (committed on staging: 538fd31e, 74e0b42a, b0925cb1, e251cb28):** ParentDiscoveries.jsx/.css, navigation/parent-icons/ (lotus, try, notice, reflect webp), ProgressPopup.jsx, affirmation/AffirmationCard.jsx/.css, App.jsx.
**Touched (later committed in 1d10efae):** NewModakSceneV7.jsx, FlowerJourneyGame2.jsx/.css, tusk/SymbolMountainSceneV3.jsx, final scene/SacredAssemblySceneV8.jsx, docs/KNOWN_PITFALLS.md (#70, #71).
**Changed:**
- Parent Dashboard "For Parents": symbol cards in a left column, purple heading bars, affirmation in a lavender pill with lotus icon, "Today's Daily Dare" box (intro + TRY / NOTICE / REFLECT with the user's icons), "Ask your child" with speech bubble. Content from DAILY_DARE_64_TRANSCRIPT (already matched learningCatalog).
- Mandala petal tap opens one card: symbol picture + name, intro, lotus affirmation, one Daily Dare that rotates TRY -> NOTICE -> REFLECT per visit per profile (localStorage `gmb_mandala_dare_<profile>_<symbol>`), also after the symbol is complete. Card 640px wide, alignment CSS from Madhurima; speaker plays intro -> "Say with me" affirmation -> dare (seqRef-guarded).
- Daily Dare pop-up removed from the main map (auto-open, "Share a happy moment" chip, DEV test button).
- iPad QA (recording 2026-12-01): (1) Mooshika "Press and hold" hand was ~3s late — old 3300ms idleDelay stacked on the word cue, removed. (2) Big Belly feelings emojis ran up to 2s early — timings re-measured from the recorded line mountain-modak-34. (3) Eyes intro repeated until the mango tap — first-line watchdog armed after the child had already reported its line, remounting the game every 10s; now skipped when already heard (Ears too). (4) Final scene card GIF didn't replay after Continue — each card show now uses its own blob: URL so play-once webp restarts (works offline via SW cache).
- Big Belly emojis pop in with a bounce; Mooshika keeps blinking while the side panel is open (still only behind a reveal card).
**Open:** all QA fixes untested on iPad and uncommitted. Locked mandala petal also advances the dare rotation. Tagline / "About the Symbol" / "Parent Tip" waiting for Madhurima's text. `showDareChip` state in App.jsx now unused. Same play-once GIF replay risk in symbol cards / mandala / mooshika-satisfied elsewhere. Pond: consider a bloom effect on the lotus swap. Scene-wise GIF list done for Modak + Pond; Forest Friends and final scene next.

## [2026-12-02 b] - iPad stays silent on the Netlify "Preview" address (old stored copy suspected)
**Touched:** `vite.config.js` (build version `define`), new `src/lib/utils/appVersion.js`, `src/main.jsx`, `ParentDashboard.jsx` (version line), `UpdateManager.jsx` (self-refresh).
**Found:** voice silent on the iPad when opened through Netlify's Preview link (the stable `staging--…` address) but fine on the permalink (a fresh address) and on Android. Headless test of the latest build: recorded voice plays, voice manifest + clips served correctly by staging, today's changes do not touch voice → per-address stored data on the iPad (old app copy, or an old voice-mute flag: `resetVoiceMuteOnce()` in `voiceMute.js` is defined but never called). Cause NOT confirmed.
**Changed:** (1) Parent Dashboard → Settings footer shows "Version <git sha> · built <date>" (also `__gmbBuild` in the console) so a device's real build is visible. (2) A device holding an older copy now refreshes itself ONCE on the first screens (loading, landing, welcome, profile welcome) when a new version is found; a 10-minute sessionStorage stamp prevents loops; elsewhere the Refresh banner/safe-view rules are unchanged.
(3) Setup "Almost there! Add GMB to your Home Screen" now says "Not now? You can add it later in the Parent Dashboard: Settings → Install GMB." (`CleanProfileSelector.jsx`). Reference: no browser on iPad/iPhone (Chrome or Safari) shows an install icon (Share → Add to Home Screen); Android Chrome has a one-tap install; desktop Chrome shows the address-bar icon.
**Launch list:** added item 1b to `docs/COMPLIANCE.md` — pick the final public address (domain) before real families play (local-only progress is tied to one web address). `prod` is 857 commits behind `staging` (still the 21 Aug build), so merge staging → prod before sharing any link.
**Open:** on the iPad: clear Chrome site data (or use the permalink), open the Preview link, check the version line matches the newest commit and whether voice plays; if still silent, wire in `resetVoiceMuteOnce()` (call at startup) after confirming a stored mute flag.

## [2026-12-02] - "Turn me sideways" screen did not come back after returning to the app
**Touched:** `src/components/PortraitLockOverlay.jsx`.
**Changed:** the portrait lock was CSS-only (`@media (orientation: portrait)`); on iPad/phone browsers that setting can be stale after switching tab/app and coming back, so a child could play upright (seen in Chrome on iPad). It is now decided in JS (`isPortraitNow`): iOS `window.orientation` (physical, not stale) first, then `screen.orientation`, the media query, and width vs height on desktop; re-checked on resize, orientationchange, visibilitychange, pageshow, focus and a few short follow-up checks after a return. Logic tested with 8 stubbed devices (iPad upright with a stale landscape viewport, stale portrait, Android, desktop). iPad Split View in landscape is no longer covered (the physical orientation is landscape). Screenshot from Chrome on iPad (staging, old code) showed the screen staying up after rotating AND the page laid out at the old portrait width (white strip on the right): after an orientation change or a return, the overlay now also re-applies the viewport meta tag and fires a resize (twice, ~150 ms and ~700 ms) so the page re-measures.
**Also changed (setup felt pushy):** on iPhone/iPad Safari a parent was asked three times in a row — "Add to Home Screen first" (Continue here instead), "Almost there! Add GMB to your Home Screen" (Maybe later), then "Getting Ganesha ready" (Skip for now). Now a "no" counts once: "Continue here instead" is remembered for the rest of setup (`sessionStorage gmb_install_declined`) so the install ask and the visible download screen are not shown again, and "Maybe later" goes straight to "All set!" instead of the download screen. The quiet background download (OfflineReadyManager) still runs on the calm screens afterwards. Accepting the install still shows "Getting Ganesha ready" inside the installed app. Files: `InstallFirstStep.jsx`, `CleanProfileSelector.jsx`.
**Also changed (3-2-1 return countdown not visible in some scenes):** all 13 live scenes already render `<ResumeCountdown>` in their main screen, but it was drawn inside the scene at z-index 5000, below many popups and mini-games (modals/discovery cards/Shloka games 10000–10020, Tusk rhythm game `BeatPlayerGame.css` and Pond `PondScene.css` 100000). When one of those was on screen the child saw no 3-2-1 while voice and timers waited silently. Now `ResumeCountdown` is rendered through a portal into `<body>` at z-index 100050, with unique class and animation names (`resumeCd-*`; the old `.pause-overlay`/`.countdown-number` names were shared by several pause-menu stylesheets); the "turn me sideways" screen is raised to 2147483000 so it stays above the countdown. Files: `ResumeCountdown.jsx/.css`, `PortraitLockOverlay.jsx`.
**Open:** device test on the iPad (Chrome and Safari): (1) play, switch tab/app for a while, return holding it upright → the "turn me sideways" screen must show; rotate to landscape → it must go. (2) Switch away and back while each kind of popup is open (opening modal, discovery card, Tusk rhythm game, Shloka games, Pond, completion modal): the 3-2-1 must show on top and voice/timers must wait for it — if any scene still misses it or the game does not wait, name the scene (KNOWN_PITFALLS #19).

## [2026-12-01 c] - Privacy and launch readiness: local-only first release (India first)
**Touched:** onboarding (`DeviceChoiceModal`, `SignInScreen`, `CleanProfileSelector`, `ExplorerManager`, new `ParentConsentPrompt`, `ProfileMergePrompt`), `ParentDashboard`, `App.jsx`, `main.jsx`, `index.html`, `CloudSync.js`, `supabase.js`, `GameStateManager.js`, `errorMonitoring.js`, new `src/lib/config/contact.js`, `PrivacyPolicy.jsx`, `LandingPage.jsx`, `NewModakSceneV7.jsx` (analytics ping only), `CleanMapZone.css`, `netlify.toml`, `netlify/functions` (new `delete-account.js`; `send-continuation.js` deleted), `sceneAnalytics.js` deleted, `package.json` (+ `@fontsource/baloo-2`, `@fontsource/nunito`), docs `COMPLIANCE.md`, `DATA_FLOW_AUDIT.md`, `DECISIONS.md`. Commits a6ba8e40 … 4ac5176d (staging).
**Changed:**
- Onboarding: age screen removed; "What should we call your adventurer?" (name or nickname); Send to iPad = "Scan a QR code…", email-the-link removed; Pond opening modal shows Trunk before Lotus.
- Accounts/sync (built, **switched off**): `VITE_CLOUD_SYNC_ENABLED` production switch (off = no sign-in, nothing uploaded); no anonymous cloud account; parent login screen ("Your child's adventure, wherever you go."), Google + email magic link, Apple hidden; Google/email return to the right screen; parent consent gate (draft notice) before any sync; merge rule (max 4 explorers, parent chooses, nothing deleted); "Who's playing today?" picker; Parent Dashboard account section (sync on/off, sign out keeps local progress, withdraw agreement, delete account copy, delete parent account via server function, optional updates opt-in, nothing sent).
- Data minimisation (audit F1–F9): daily feedback email schedule off; public email endpoint deleted; `scene_plays` play tracking removed; Google name/photo cleared; age stripped from uploads and from the explorer edit card; child delete clears all its local keys; PostHog init disabled; Sentry sends crash data only (no PII, traces, breadcrumbs, request data; ids, emails, nicknames and About Me text scrubbed); Baloo 2 + Nunito self-hosted (no Google Fonts).
- Privacy copy for the local-only launch: Privacy Policy rewritten (gameplay stays on the device, Netlify hosting logs named, no ads/tracking/chat/selling, how to delete); landing FAQ privacy answer rewritten; "Delete all data" says "this device" while sync is off.
- Findings: Supabase was never set up and Netlify only holds `RESEND_API_KEY` (kept for later) — PostHog, Sentry, AI and Supabase have never been live; no child data has ever reached a GMB server.
- Docs: `COMPLIANCE.md` (release gate, 12-step tracker, v2 India-first working checklist, 7-item launch list, full official checklist v1 as Appendix B), `DATA_FLOW_AUDIT.md`, lawyer brief (Claude Doc "GMB — Brief for Legal Review"), `DECISIONS.md` (local-only, India first).
**Open:** **3-2-1 return countdown missing in some scenes** (Madhurima, 2026-12-02): switching tab/app and coming back should show the 3-2-1 countdown and keep voice, hints and timers paused until it ends (KNOWN_PITFALLS #19). Code check: all 13 live scene files already import `useResumeCountdown` and render `<ResumeCountdown>`, so the gap is in specific mini-games/phases or in the pause (`resumeDelay` on `useVoiceGuidance` / `usePauseAwareTimeout`) — scenes still to be named and tested on a device. Also: privacy contact email (after buying the GMB domain → `src/lib/config/contact.js`); iPad + phone test with `docs/LAUNCH_TEST_SHEET.md` (incl. QR on a real iPad and the turn-sideways prompt after "Continue here" on a phone); lawyer review; final production check after merging `staging` → `prod` with cloud sync off. Nothing tested on staging yet; `npm test` still can't run (jsdom missing).

## [2026-12-01 b] - Launch prep: landing page, launch test sheet, privacy/data flow, cloud delete
**Touched:** src/pages/LandingPage.jsx/.css, docs/LAUNCH_TEST_SHEET.md (new), src/lib/services/CloudSync.js, src/lib/components/navigation/ParentDashboard.jsx, DECISIONS.md. Commits eec23309, 7fb07525, da737b13 (all on staging).
**Changed:** Landing page: new hero ("Discover the wisdom of Ganesha through play."), First Families copy says open to all (no "small circle"), slimmer sticky Start Free bar + page bottom padding, FAQ rewritten to match the app (Zone 1 always free, what data is saved and which services, ages). Parent Dashboard Delete now deletes the cloud copy first (profiles, progress, scene_plays), and deletes nothing if the cloud delete fails (otherwise the next start pulled deleted profiles back). Data-flow audit: About Me answers/drawings stay on the device; child name/age/avatar + progress + scene_plays go to Supabase under an anonymous account created at app start (before any parent consent); PostHog gets scene events with a persistent device id; Sentry has user stripped; Resend gets parent emails; Time With Ganesha AI chat is dormant (button off) and the staging bundle has no Anthropic key. Proposed data-minimisation policy recorded in DECISIONS.md as PENDING legal review. Age is NOT used by any live content.
**Open:** end-to-end delete test with a test account + 2 child profiles (Supabase RLS must allow delete); remove VITE_POSTHOG_KEY on Netlify; children's-privacy lawyer review, then build "no upload before parent consent", nickname instead of name, drop age; rewrite PrivacyPolicy.jsx last (still says local-only and has privacy@example.com); beta_signups email removal is manual; npm test can't run (jsdom missing); openingModals.js still uncommitted (not this session's).
## [2026-12-02] - Success lines that dropped the chanted word; idle hints; shorter Samaprabha reveals
**Touched:** public/audio/river-grove-13/18-nolead, river-bank-11/12-nolead, river-nirvighnam-09-nolead, river-sarvakaryeshu-42-nolead (new), mountain-symbols-15/16 (new), river-bank-18..21 (replaced), mountain-pond-14/15 (re-recorded with "Say with me"), vo-manifest.json, voiceover/script.csv + voClipMap.generated.js, SuryakotiBankSimplified.jsx.
**Changed:** The Shloka mini-games say the chanted word first and then play the success line with that word stripped (`stripLeadingText`), so the stripped text had no clip and fell back to TTS (Vakratunda, Mahakaya, Suryakoti, Samaprabha, Kurumedeva, Sarvakaryeshu). Added `-nolead` clips cut from the existing takes, with rows for the stripped text. Eyes/Ears idle hints (L2) recorded. Samaprabha reveal lines shortened ("Just a branch." / "Just reeds and leaves." / "A tree stump." / "Just rocks and grass.").
**Open:** AutoPlayModeV2 (old MemoryGameEngine) also strips the word on its final round; not live, left alone. Samaprabha reveal timing with the shorter lines not played yet. Pond earlier-game switch still uncommitted in the other session.

## [2026-12-01] - Daily Dare: new recorded set (16 intros + 48 dares)
**Touched:** learningCatalog.js (dareIntro + dailyTries per symbol/word), DailyDarePopup.jsx/.css (intro shown above the dare, spoken first, then the dare), voiceover/script.csv + voClipMap.generated.js (old dare-01..48 rows removed; new rows dare-<symbol>-intro, dare-<symbol>-1..3), public/audio/dare-*.mp3 (64 clips), vo-manifest.json.
**Changed:** Daily Dare uses the new script: each symbol/word has an intro line + 3 dares, all recorded. Voice still plays once per day (first opening); the intro plays every time before the dare.
**Docs:** docs/DAILY_DARE_64_TRANSCRIPT.md - the final 64 lines (symbol, intro/dare, exact text, clip name, ElevenLabs source file), plus the 2 dropped dares (Mooshika "Thoughts hopping...", Modak "Try one tricky thing...") and the batch files used elsewhere (Pond petals, Tusk lines).
**Open:** decide if the intro should play only the first time a child gets each symbol. Popup still has the "I'll try it" button; replay icon not added. Device test pending.

## [2026-11-30] - Tusk affirmation reworded; Pond and Daily Dare voice
**Touched:** discoveryContent.js, voiceGuidance.js, learningCatalog.js, symbolCardContent.js, SymbolMountainSceneV3.jsx, SacredAssemblySceneV8.jsx, voiceover/script.csv + voClipMap.generated.js, public/audio/mountain-symbols-38.mp3 (new take), mountain-final-05 + mountain-symbols-20 removed (old wording, kept locally in public/audio/superseded/), vo-manifest.json.
**Changed:** Tusk affirmation is now "I can use what I have to finish what I started." everywhere (card, sidebar/Mandala text, final-scene blessing, Daily Dare catalog); Tusk petal line, symbol-card gift and parent-guide question reworded to match.
**Open:** record "Tusk. I can use what I have to finish what I started." (mountain-final-05) and "You used what you had to finish what you started." (mountain-symbols-20) - both speak with Web Speech until then. Daily Dare moving to the new set (intro + dares per symbol): 8 symbols recorded in Downloads, waiting for full text. Pond earlier-game switch still uncommitted in the other session.

## [2026-11-23 c] - App-level recorded voice: zone welcome, map, Mandala, journey end, fun facts, ride
**Touched:** public/audio/app-zone-01..03,07, app-map-01..07, app-progress-01..02, app-journey-01..02, app-ride-01, hut-family-tree-17..20 (new clips), vo-manifest.json (430 clips), voiceover/script.csv + voClipMap.generated.js (rows by hand), voiceover/build-manifest.mjs (path fix for folders with spaces), ZoneWelcome.jsx, CleanMapZone.jsx, ProgressPopup.jsx, Familytreegame.jsx.
**Changed:** Zone welcome and map, Mandala and the Ganesha-family fun-fact cards speak recorded lines. The map says each zone's finished line once per profile (before the next unlock line); ZoneWelcome uses the same finished line unless the map already said it (replaces "You finished X!"). Mandala line plays only the first time a profile opens it. After all 3 zones: two recordings in sequence ("You did it!..." then "...wisdom to carry"), replacing "Look how much we've explored together". Fun fact is spoken on card flip, "Tap anywhere to close." now waits until it ends.
**Open:** app-zone-04..06 and app-map-04 now unused. Pre-existing failing test: GaneshaIntroStory.test.jsx watchdog (not yet checked against HEAD). Device test pending. Not committed.

## [2026-11-23 b] - Shloka words and syllables re-recorded (chant style), Deva, Ganesha intro story recorded and wired
**Touched:** public/audio/words/*.mp3 (8 replaced), public/audio/syllables/* (31 replaced/new: kurumedeva-kuru/me/de/va/deva, sarvakaryeshu-kar/yeshu new), public/audio/app-intro-01..07.mp3 (new), vo-manifest.json (410 clips), src/lib/config/content/voiceGuidance.js (syllable path map), src/components/GaneshaIntroStory.jsx (+ GaneshaIntroStory.recordedVoice.test.jsx).
**Changed:** the 8 shloka words and their syllables are now in the same ganesha young voice (chant style, from the user's named takes). Syllable path map: Kurumedeva is kuru / me / de / va / deva (the live game plays Kuru, me, deva) and Sarvakaryeshu is sar / va / kar / yeshu, each with its own clip (before, 'yeshu' played the 'shu' clip and 'kar' lived in another folder); rye / shu are kept only for the older 5-syllable lists. The Ganesha intro story opening greeting and the six pages play their recordings through voClip (fallback: Web Speech); the clip stops on page back, leaving and unmount.
**Verified:** 4 new intro-story voice tests plus ride and audio tests pass (24); all 33 syllable paths in the map exist; vite build run. Syllable cuts for Vakratunda were set by hand from the pauses; Sarvada syllables cut from the ElevenLabs file (3 sounds, tiny gaps). NOT played on a device.
**Open:** listen to the replaced words/syllables on a device (the old files were overwritten in place, they are in git history). Intro page 6 has a second take saved aside (not committed). Zone welcome, map and progress popup lines still to record and wire; fun-fact cards (decision pending); Pond leaf lines (other session).

## [2026-11-23] - Mooshika ride plays a recorded line; Family Tree fun-fact rows
**Touched:** src/lib/components/navigation/MooshikaRideTransition.jsx (+ .test.jsx), voiceover/script.csv + voClipMap.generated.js (rows app-ride-01 and hut-family-tree-17..20 added by hand).
**Changed:** the ride looks for a recording of "Hold on tight! Let's go!" (no child name, app-ride-01) and plays it through voClip; with no recording it speaks the old line with the name as before. The recording stops on unmount without finishing the transition. Fun-fact rows for the four Family Tree flip cards are added but the facts are still only shown, not spoken.
**Verified:** 4 new tests (clip plays and the ride ends after it, fallback keeps the name, leaving early stops the clip, muted still ends on time); lint unchanged. NOT played on a device.
**Open:** record app-ride-01 (the clip does not exist yet, so the old line is still what plays). Word and syllable recordings for Shloka River, intro / zone welcome / map / progress blocks (then wire their own helpers), fun facts (decision pending), Pond leaf lines (other session). Previews in public/audio/words-new and syllables-new are not pushed.

## [2026-11-17 e] - About Me Hut recorded (Family Tree, Food, Dreams, Indian Story + names/cheers), Tap to collect, rows for intro/zone/map
**Touched:** public/audio/hut-family-tree-01..16, hut-food-01..53, hut-dreams-01..45 (minus 5 unspoken rows), hut-story-01..62, hut-shloka-01, mountain-pond-16 (Tap to collect), vo-manifest.json (403 clips), voiceover/script.csv + voClipMap.generated.js (rows added by hand: Family Tree 13..16, Food 23..53, Dreams 19..45, Story 21..62, and app-intro/zone/map/progress 18 rows for lines NOT yet recorded).
**Changed:** About Me scenes speak through useVoiceGuidance / useGaneshaVoice / OpeningModal (all clip-aware), so no wiring was needed. Extras recorded: Food option names (30), Dreams kind-action words (4) and 18 'cheer + wish-done' combinations, Story place/region/language/festival names (35). The reveal card 'Tap to collect.' (mountain-pond-16) is now recorded; it plays on the first symbol card of every scene. Unrecorded on purpose: hut-dreams-02 (runtime template), 06/09/12 (wish-done lines are only spoken after a cheer) and 18 ('Great job!' alone).
**Verified:** Food, Family Tree and Dreams takes checked against transcripts; Indian Story and the three extras takes cut by pause structure (word counts matched: 20, 22 items, 35). Clip map loads as JS; vite build run. NOT played on a device.
**Open:** intro story / zone welcome / map / progress popup (18 lines) need recording AND their direct-Web-Speech helpers wiring (GaneshaIntroStory speakSlide + OPENING_VO, ZoneWelcome speakZoneLine, CleanMapZone speakMapVoEvents at volume 0.55, ProgressPopup). Shloka words: previews in public/audio/words-new and syllables-new (not wired, not committed). Typed names (child, friend) stay computer voice. iPad checks for About Me.

## [2026-11-17 d] - Shloka River scenes 4 and 5 recorded (Sarvakaryeshu 27, Finale 25); scene 4 wired; Family Tree rows
**Touched:** public/audio/river-sarvakaryeshu-01..08,24..26,29..44 and river-finale-01..25 (52 new clips), vo-manifest.json (230 clips), voiceover/script.csv + voClipMap.generated.js (rows hut-family-tree-13..16 added by hand), SarvakaryeshuChantSimplified.jsx.
**Changed:** Shloka River is now fully recorded (Grove 17, Bank 23, Nirvighnam 27, Sarvakaryeshu 27, Finale 25) with ganesha young (50/64). SarvakaryeshuChantSimplified.speakWebSpeech plays a recording for an exact-text match, falling back to Web Speech; like Nirvighnam, a cancelled line is stopped WITHOUT firing its callback; a stalled clip ends after max(8 s, 130 ms/char). The Finale needs no wiring (shared useVoiceGuidance). Family Tree rows added for 'Tap anywhere to close.', the scene-complete comparison line and the two Continue lines.
**Verified:** vite build OK; lint unchanged (13 problems before and after). Scene 4 block 2 words checked against a transcript; block 1 transcribed; Finale cut by silence pattern only. NOT played on a device, no scene-level tests.
**Open:** iPad checks for all five Shloka River scenes (Sanskrit lines, hints, sidebar, Play Again). About Me Hut (Family Tree 16 lines ready to record; Food, Dreams, My Indian Story to read; some lines carry the child's name or choice). Pond is on hold (new gameplay).

## [2026-11-17 c] - Shloka River: Bank (23) and Nirvighnam Chant (27) recorded; Nirvighnam wired
**Touched:** public/audio/river-bank-01..23, river-nirvighnam-01..27 (new clips, 50 files), vo-manifest.json (178 clips), voiceover/script.csv + voClipMap.generated.js (rows nirvighnam-25..27 and sarvakaryeshu-41..44 added by hand), NirvighnamChantSimplified.jsx.
**Changed:** Bank and Nirvighnam lines recorded with ganesha young (50/64), [warmly]/[gently] tags. NirvighnamChantSimplified.speakWebSpeech now plays a recording for an exact-text match and falls back to Web Speech. Unlike the Grove/Bank helpers, this one never fires a cancelled line's callback, so the recording is stopped WITHOUT firing its end on a new line, mute and leaving the scene (a cancelled line is not a finished line); a stalled clip ends after max(8 s, 130 ms/char). Rows added for the live 'Something's still blocking Turtle's way.', the Sarvakaryeshu 'Tusk reminded him...' / 'Sarvakaryeshu! You chose...' lines and the 'Say with me' cards; dead rows (nirvighnam hints, sarvakaryeshu-10..21, 09, 22, 23, 27, 28) are not recorded.
**Verified:** vite build OK; lint unchanged (20 problems before and after). Bank words checked against a transcript (all 23 lines in order; the quick model heard 'Rob' for 'Rub', listen to bank-02/13). Nirvighnam block 1 transcribed; block 2 cut by silence pattern only. NOT played on a device, no scene-level tests.
**Open:** iPad: Nirvighnam and Bank end to end (sidebar, 15 s hints, Play Again, Sanskrit lines 'Kurumedeva!' and 'Suryakoti!'). Scene 4 (Sarvakaryeshu, 27 lines in 2 blocks) and scene 5 (Finale) to record; their wrappers to wire.

## [2026-11-17 b] - Grove and Suryakoti Bank play recordings (wired)
**Touched:** VakratundaGroveSimplified.jsx, SuryakotiBankSimplified.jsx.
**Changed:** speakWebSpeech (the scenes' own direct Web Speech helper) now looks up a recording for the exact line (getVoClipUrl/playVoClip) and falls back to Web Speech. The recording stops on a new line (callback fires, like a cancelled utterance), on mute (silent timer carries the callback) and on leaving the scene (stopped WITHOUT firing its callback); a stalled clip ends after max(8 s, 130 ms/char). Grove clips play now; Bank has no clips yet.
**Verified:** vite build OK; lint adds no new errors (only old unused-var errors). NO scene-level tests (the scenes are too heavy to load in jest). NOT played on a device.
**Open:** iPad: Grove start to mandala, sidebar mid-line, 15 s hints, Play Again, and the Sanskrit lines ('Vakratunda!', 'Mahakaya!'). Tab hide mid-line has no special handling (same as the old computer-voice path). Wire scenes 3 and 4 wrappers the same way; record Bank (23 lines).

## [2026-11-17] - Shloka River scene 1 (Vakratunda Grove) recorded voice: 17 clips; script rows for scenes 1 and 2
**Touched:** public/audio/river-grove-01,11,12,13,15..21,23..28.mp3 (new), vo-manifest.json (128 clips), voiceover/script.csv + voClipMap.generated.js (rows grove-26..28 and bank-18..23 added by hand).
**Changed:** Grove lines recorded with ganesha young (50/64) with [warmly]/[gently] delivery tags; the 8 shloka words' pronunciation was listened to and accepted. The Grove's live text is its own webSpeechMap, not voiceGuidance.js: 'Look for another way through.' is spoken (old row grove-14 'Try going around it.' is dead, plus grove-02..09 round lines, 22 and the bare affirmations 05/10). Rows added for that hint and the two 'Say with me' reveal cards; Bank rows added for the four Samaprabha reveal lines and the two 'Say with me' cards.
**NOT wired yet:** the Grove and Bank speak through their own speakWebSpeech (direct Web Speech), so these clips do NOT play in those scenes until it gets the clip branch (same as Eyes/Ears, KNOWN_PITFALLS #67). The shared reveal card already plays recordings.
**Open:** wire speakWebSpeech in VakratundaGroveSimplified.jsx and SuryakotiBankSimplified.jsx (and scenes 3, 4 wrappers), with fake-Audio tests; record Bank (23 lines), then scenes 3 to 5.

## [2026-11-16] - Kurumedeva: Elephant, Monkey and Beaver help beats use the new GIFs
**Touched (all on staging, pushed):** 784800d7, 2f6d263a, 59313f37, f0eb1498 - Scene3/KurumedevaGame.jsx/.css, scene3LayoutConfig.js, bridge/Characters + bridge/Bridge assets
**Changed:**
- Elephant help beat: lift GIF (300ms/frame, ~2.4s) -> carry + set-down GIF (plays once) -> stacked-logs bundle flips into the step 1 bridge -> THEN Elephant walks back to where he landed after the help-bubble drop. Sprite swaps remount `PoseImage` (key) so there is no crossfade and no "two elephants".
- Bank logs are now one stacked-logs image (`logs-stacked.webp`, 13% wide, moved to 28.9/69.2). Old static `elephant-carry-logs.webp` removed.
- Monkey uses the vine-knot GIF (`monkey-tie.webp`) for the whole tie (1.8s), then goes back to his wait spot.
- Beaver: worried idle pose (not the strained lift) while Elephant works. Plank round opens with the pick-plank GIF at BEAVER_PICK_SPOT; planks (and the drag hand cue) unlock only after it ends (1.32s). Walking Beaver width 6.5 -> 11.2 so he matches the play size.
- Layout Debug: new markers for Elephant carry stop, log-bundle flip spot, Beaver pick spot; Phase 1a shows Elephant start + bank logs. Copy Layout JSON exports ELEPHANT_DROP_SPOT, ELEPHANT_FLIP_SPOT, BEAVER_PICK_SPOT. Layout values updated from the pasted JSON (Elephant start 22, Beaver start 37/56.8, help token home 44.1/48.3).
**Verified:** eslint 0 errors; Elephant, Monkey and plank-round beats traced in the browser pane (phase order and timings match). NOT verified: Beaver walking size after the width change, plank drag after the pick GIF, iPad.
**Open:** (1) Elephant "place" and Monkey rope timing are guesses; rope appears when the Monkey GIF starts. (2) Blink for Elephant/Monkey at start not done (no blink files). (3) Beaver tie pose during the Monkey beat unchanged. (4) Pond/Modak/other-session files still uncommitted.
## [2026-11-16 c] - Scene 3 Tusk + mandala and scene 4 (Sacred Assembly) recorded voice
**Touched:** public/audio/mountain-symbols-18..29,38 + mountain-modak-46..48 + mountain-final-01..21 (new clips; scene 3 now fully recorded), vo-manifest.json (111 clips), voiceover/script.csv + voClipMap.generated.js (rows modak-46..48 by hand), lib/beatPlayer/BeatPlayerGame.jsx, tuskNestFlow.json + tuskNestFlowPhone.json (cueMs 7100 on 'Drag'), BeatPlayerGame.recordedVoice.test.jsx, docs/KNOWN_PITFALLS.md #69.
**Changed:** The Tusk nest game (BeatPlayerGame speakAndWait) plays recordings for an exact-text match and stops them on pause, tab hide, state change, grab and unmount; the teaching hand lands on 'Drag' at 7.1 s of the first clip. Scene 3 mandala lines, the Modak reveal-card 'Say with me' lines and all 21 Sacred Assembly lines are recorded (ganesha young, 50/64). Scene 4 needs no wiring (shared voice hook). Pond is on hold (new gameplay).
**Verified:** 6 BeatPlayer recorded-voice tests with a fake Audio (full jest: 25 suites pass, same 4 failing as before); vite build OK. NOT played on a device.
**Open:** run docs/VOICE_MP3_CHECKLIST.html on the iPad for scenes 3 and 4. Listen to mountain-final-20 (a quick transcript heard 'remember', script says 'remembered'). Eyes game still uses the 1.5 s success rule (clips over 3 s). Pond recordings (09, 12, 13) wait for its new gameplay.

## [2026-11-16 b] - Scene 3 (Eyes/Ears/Tusk) recorded voice: opening, Eyes, Ears clips + games wired (branch voice-scene3, NOT committed)
**Touched:** public/audio/mountain-symbols-02..14,30..37 (new, 21 clips), vo-manifest.json, voiceover/script.csv + voClipMap.generated.js (rows symbols-30..38 added by hand), EyesPopUpGame.jsx, EarsSoundMatchGame.jsx, lib/audio/successLine.js (new), tests (successLine, EarsSoundMatchGame, SceneResetConfigs.symbolScene), jest.config.js + jest.viteTransform.cjs + __mocks__/styleMock.js.
**Changed:** Eyes and Ears speak recordings for an exact-text match (TTS fallback) and stop them on sidebar open, tab hide and unmount. Ears counts a recorded success line as done when it started and ended normally; the 1.5 s rule stays for the computer voice only (the 1.66 s clips were too close to it). jest now maps .webp/.wav/.mp3/.css to stubs (identity-obj-proxy was never installed) and substitutes import.meta.env, so game components can be loaded in tests; BeatPlayerGame.test and PoseImage.test now pass.
**Verified:** 7 new Ears tests with a fake Audio (sidebar, tab hide, leave, Continue after an interrupted success line, short clip counts, blocked clip does not); full jest 24 suites pass, 4 fail as before (InteractiveElement, GaneshaIntroStory, prana try-it-today x2). vite build OK. NOT played on a device.
**Open:** Eyes game still uses the 1.5 s rule (its success clips are over 3 s). Tusk (BeatPlayerGame) not wired and its clips not recorded yet; "Say with me" lines for Tusk are symbols-38. Play Again, sidebar, tab-hide checks still need the iPad.

## [2026-11-16] - Opening flow: profile -> Mooshika -> sunray story, brand welcome -> device choice
**Touched (all on staging, pushed):** e1361b90 App.jsx, CleanProfileSelector.jsx; c4b4e8e7 GaneshaIntroStory.jsx/.css/.test.jsx, MainWelcomeScreen.jsx, DeviceChoiceModal.css, public/images/welcome/ganesha-welcome.gif + ganesha-welcome-still.png.
**Changed:**
- New profile from the profile picker: after the Mooshika ride it goes straight to the intro story and map (`onProfileSelect(id, { isNew: true })`), no second "Start Adventure" on the welcome screen. Existing-profile picks still go to profile-welcome.
- Intro story: "Tap to begin" removed. After the sunray opening (or Skip) page 1 starts by itself with its voice. Opening says "Hi! I'm Ganesha. Come, let me tell you how my story began!" (computer voice for now) and the title "How My Story Began" fades in at ~5.2s (Baloo 2, dark purple, static).
- First-run welcome: Begin button removed. Title + Ganesha show ~1.5s, fade out 350ms, then the device-choice modal fades in 300ms. Returning visits skip the splash (localStorage `gmb_brand_welcome_seen`). Device modal card bounce replaced by a 300ms fade (also affects the landing page).
- New welcome Ganesha GIF (from Downloads) and its still replaced with the GIF's last frame so the swap does not jump. Old files saved in scratch/.
**Verified:** `vite build` passes. NOT verified: in a browser or on iPad (splash timing, title over sunlight, first voice line on iOS). GaneshaIntroStory.test.jsx fails to load at baseline (jest/CSS import), so the removed "Tap to begin" clicks were never run.
**Open:** (1) Record the opening line with ganesha young (still computer voice). (2) Tune title timing (5.2s guess) against the 8s video. (3) Pond files modified by another session, left uncommitted. (4) Fix or retire the broken intro-story jest suite.
## [2026-11-14] - Session wrap: recorded-voice fix, test checklist, voice reference
**Touched (all on staging):** 08d14f9b shared pre-unlocked audio players (voClip.js, useVoiceGuidance.js, sfx.js, main.jsx, tests, KNOWN_PITFALLS #68); 57278789 docs/VOICE_MP3_CHECKLIST.html (62 tick boxes: iPad browser/app, Android browser/app, Desktop) plus changelog; 2185280f changelog entry for the ganesha young ElevenLabs voice plus docs/voice-refs/elevenlabs-my-voices-ganesha-young.png.
**Changed:** see entries 2026-11-13 (iPad voice fix) and 2026-11-13 b (voice prompt, ganesha young is in use). Nothing else in app code.
**Verified:** voice and shared tests pass (the only failing suite, InteractiveElement.test.jsx, imports a file that no longer exists and is unrelated). iOS tap rule simulated in a local run: opening line, later lines and idle hints all played, 0 refused.
**NOT verified:** on a real iPad, Android or the installed apps. Not checked: recordings offline; the first-tap unlock when the very first touch is a drag; Pond and Shloka River recorded-voice behaviour on iPad.
**Open:** (1) Run docs/VOICE_MP3_CHECKLIST.html on the iPad on a fresh load; if a line is silent, send the line and window.__voClipLog. (2) Symbol reveal lines ("Say with me, ...", "Tap to collect.") and the long "Do you know why I ride Mooshika?" card have no recordings and still use the computer voice: add them to voiceover/script.csv and record with ganesha young. (3) Keep one fixed ElevenLabs setting per voice; modak-01..33 and 34..45 differ. (4) Untracked: deliverables/parent-for-parents-after-mooshika.jpg and parent-settings.jpg (not committed). (5) Terms and Copyright pages still carry draft wording.

## [2026-11-13 b] - New Ganesha voice "ganesha young" created in ElevenLabs
**What:** a new voice, **ganesha young**, was created in ElevenLabs (Text to Speech > Voices > My voices) in the **rimscal** account. It sits beside two earlier voices in that library, "ganesha young less expressive" and "ganesha cartoon young" (both English). Reference screenshot: docs/voice-refs/elevenlabs-my-voices-ganesha-young.png (the My voices list, taken in the ElevenLabs web app).
**Voice description used (the prompt to recreate or tune it):**
> A bright, youthful Indian male animated-character voice, sounding around 22-28 years old. Light-to-medium pitch, clear and airy vocal texture, naturally cheerful and expressive. Soft, friendly, slightly mischievous personality with a gentle smile in the voice. Natural, neutral Indian English with authentic pronunciation of Hindi names, Indian cultural words and festivals.
>
> Speaks like a lovable young friend sharing little adventures with children aged 5-10. Curious, affectionate, spontaneous and playful, with lively pitch variation and effortless conversation. Gentle and reassuring in quiet moments, delighted during discoveries.
>
> Avoid deep, heavy, bass-rich, booming, gravelly or mature voices. No theatrical storytelling, exaggerated cartoon squeaks, sing-song delivery, commercial narration or artificial excitement.
**Status:** **ganesha young is the voice currently in use** for the recordings (confirmed by Madhurima, 2026-11-14). The 45 Modak and 8 Pond clips were made with it (ElevenLabs settings s50_sim64 for modak-01..33 and s68_sim56 for modak-34..45; see entry 2026-11-12 c). "ganesha young less expressive" and "ganesha cartoon young" are older voices kept in the same library.
**Open:** keep every new recording on ganesha young with one fixed set of settings, so all clips sound like one voice (modak-01..33 and 34..45 already differ: listen for it, and re-record the shorter set if it stands out). Check Sanskrit and Indian names (Mooshika, Ganesha, Modak, Vakratunda...) before using it for shloka lines. Re-run docs/VOICE_MP3_CHECKLIST.html on the iPad after new clips land.

## [2026-11-13] - Recorded voice on iPad: shared pre-unlocked players
**Touched:** src/lib/audio/voClip.js, src/lib/hooks/useVoiceGuidance.js, src/lib/audio/sfx.js (guardAudio attaches once), src/main.jsx, src/lib/audio/voClip.test.js, docs/KNOWN_PITFALLS.md #68.
**Changed:** On iPad Chrome only the first Modak recording after a tap played; idle hints and most later lines stayed silent. iOS WebKit only starts an audio element inside a tap and every new `Audio()` needs its own tap, while our lines start on timers. voClip.js now keeps 4 reusable players, unlocks them in the first tap (`installAudioUnlock`, called from main.jsx), and playVoClip plus the three `new Audio(path)` calls in useVoiceGuidance take one via `acquireVoiceAudio`. A refused clip now logs `[voClip] clip blocked or failed` and records it in `window.__voClipLog`.
**Verified:** audio/hooks/shared tests (20 pass, 2 new). Local run with an iOS-style rule simulated (play() refused when not inside a tap and the element was never unlocked): opening line, later lines and idle hints 44/45 all played, 0 refused.
**NOT verified:** on a real iPad (the simulation is not Safari). Whether the opening modal's first clip plays on a cold start there.
**Open:** the symbol reveal lines ("Say with me, ...", "Tap to collect.") and the long "Do you know why I ride Mooshika?" card have no recordings, so they still use the computer voice (unreliable on iPad); they need script lines and clips. Direct-TTS scenes (Ears/Eyes, Tusk BeatPlayer, Shloka River wrappers) are untouched.
**Session summary (13 November):** reported on iPad Chrome: only the first Modak recording played, idle hints silent, later lines patchy. Not reproducible on desktop (every clip played, including idle hints 44/45; recordings and manifest served fine from staging). Cause found as the iOS one-tap-per-player rule (above); fixed in 08d14f9b on staging. The diagnosis is a strong match, not yet confirmed on the iPad.
**To check on the iPad (fresh load, private tab or relaunch the installed app):** opening line, later Modak lines, idle hint after about 15 s of waiting, Play Again. If a line is still silent, read `window.__voClipLog` (reason NotAllowedError = still locked) and send it. Also not yet done: a recorded-voice check of Pond and the Shloka River scenes on iPad.

## [2026-11-15] - Opening animation, intro story, Modak Mooshika GIFs, cards (branch staging)
**Touched:** WelcomeLayers, GaneshaIntroStory, NewModakSceneV7, GarlandGame3, AffirmationCard, SymbolSidebar, Shloka AppSidebar, ProgressPopup, SymbolAutoReveal, gifDuration.js
**Changed (since the opening-animation work below, c3367b90):**
- Modak scene: Mooshika calming GIF after the settle walk (reveal waits for it); satisfied GIF with the Modak glow; Mooshika no longer disappears while the garland is offered.
- Shared AffirmationCard: no Back button, tap anywhere closes, speaker top-right, centred text, "Tap anywhere to close" hint.
- Symbol Mountain sidebar, Shloka River sidebar and the map popups (meaning card, chant practice) show the animated symbols/words on the opened card; tiles stay still.
- SymbolAutoReveal waits for a play-once GIF to finish before flipping (gifDuration.js reads the GIF's frame delays).
- Animal calls (cow, elephant, monkey, peacock) added as shared SFX roles: played with the Tusk success GIFs (Ears: elephant, cow; Eyes: peacock, monkey) and when each animal boards the Mahakaya raft (after the syllable, never over Sanskrit; skipped if the finale word has started). The 8 Tusk/Mahakaya animal GIFs now play once.
- New Mooshika symbol GIF (mouse walks to the Modak, 3.9 s, plays once). Last frame of each of the 16 symbol GIFs saved as `*-still.webp` and used wherever a picture cannot animate: sidebar tiles and phone drawer, map popup grids, closing-modal tiles/trophies, opening modal, Shloka finale orbs, Sarvada/Sarvakaryeshu answer buttons (opening a card still plays the GIF).
- Calm Mooshika GIF (eye expressions only) now loops and is Mooshika in the flower-collecting and garland games too; it freezes to a still (last frame) while a symbol reveal or the side panel is up.
- Three new blinking Ganesha GIFs: sitting baby Ganesha (closing modal, loading screens, garland + flower games), standing pointing (opening modal), prayer pose (intro story end screen). Blink GIFs (these, calm Mooshika, favourite-food Ganesha) rest 2.5 s on the last eyes-open frame between blinks (delay baked into the GIF). `GANESHA_POSE_ASSETS` gains sitModakBlink / standPointBlink / standNamasteBlink.
- Flower and garland games: Mooshika is now the plain blink GIF (`mooshika-blink.gif`, 2.5 s rest) and Ganesha is the original open-palm Ganesha blinking (`ganesha-garland-blink.gif`); the calm Mooshika GIF is only used for the calming moment in beat 1. Frozen still while a reveal/panel is up = last frame of the blink GIF.
- Mahakaya: the four boarded animals (cow, elephant, monkey, peacock) loop again, with a 2.5 s rest on the last frame between loops (baked into the GIFs), until the raft arrives and the reveal card shows. (They had been play-once.) Tusk success GIFs stay play-once.
- Idle animals blink (animated WebP, fitted to the old stills' size/position, 2.5 s rest between blinks): Mahakaya waiting elephant/cow/monkey/peacock, Tusk nest game monkey/cow/peacock (elephant still static), Samaprabha worried fawn, Nirvighnam sad turtle. Old stills left in place. No blink yet for frog, bunny, beaver, Kurumedeva, or About Me animals (different art).
- Pond: the decorative sad turtle is now the Nirvighnam turtle, blinking (`pond-turtle-blink.webp`, 2.5 s rest), fitted to the old picture's box. The old brown-shell picture is still in the folder.
- More idle blinks (eyes-only WebP fitted to the old stills, 2.5 s rest): Suryakoti sad bunny, Tusk nest elephant (all 4 nest animals blink now), Kurumedeva elephant-with-banana, monkey-with-twig and beaver-asking. Samaprabha: worried fawn blinks until the game is done, then the happy fawn-walk GIF plays once (no loop) and rests on its last frame. Script: scripts/fit_blink_to_static.py.
- Tusk Eyes game worried monkey/peacock and Ears game thirsty elephant/tired cow now blink (cow_hungry has no blink yet). Vakratunda: sad frog and waiting family blink; the frog's happy GIF and the family's happy GIF now start together only when the frog reaches his family (previously the frog went happy at the 4th syllable). Nirvighnam: turtle-walk plays once, turtle-swim still loops. fit_blink_to_static.py now ignores faint specks when measuring content size.
- GIF to animated WebP swap: 57 of 64 GIFs replaced by `*-anim.webp` twins (11.4 MB to 4.2 MB, same frame delays and loop/once/rest settings), references rewritten (scripts/gif_to_webp_swap.py, scripts/rewrite_gif_refs.py); gifDuration.js reads WebP frame delays so the symbol card still waits for the animation. 7 flagged GIFs stay GIFs until the artist's WebP versions arrive: intro story family, Kartikeya, Parvati, Mahakaya peacock aboard, Sarvakaryeshu eyes After boy, Samaprabha symbol, Tusk peacock happy. Old GIFs of the swapped files are still in the folders (unused).
- About Me: idle Ganesha now blinks (ganesha-favorite-idle-blink.webp, fitted to the old idle picture, 2.5 s rest) in Favourite Food, Dreams and My Indian Story. Family Tree: Shiva (WebP), Parvati and Kartikeya (GIFs) loop with a 2.5 s rest (were play-once). Dreams: the bottom-left Ganesha is raised (about-me-ganesha-host--left-bottom).
- About Me: the idle Ganesha is now the blink GIF (the same as the wrong-answer blink, `ganesha-favorite-blink-anim.webp`) instead of the separate idle-blink picture (left in public/images, unused). AboutMeGaneshaHost has an optional restartKey; Favourite Food and My Indian Story pass the current reaction so a wrong tap replays the blink.
- About Me Ganesha: new waving happy GIF (Animated Ganesha Blessing Loop) replaces ganesha-favorite-happy-anim.webp and plays ONCE everywhere (Favourite Food, Dreams reveal, Indian Story, Family Tree celebration). Idle and wrong-answer Ganesha are both the new idle blink (ganesha-favorite-idle-blink.webp, 2.5 s rest); the old wrong-answer blink GIF is no longer referenced.
- Blinks added (eyes-only WebP fitted to the old stills, 2.5 s rest): Ears game hungry cow (Cream Cow Blink); About Me "friends" mouse, cow, peacock in Favourite Food (favourite friend) and Dreams (wishes), one copy per game folder. docs/GIF_INVENTORY.md rewritten to the current state.
**Open:** none of this has been play-tested end to end; Jest cannot run here (identity-obj-proxy missing); ZoneConfig Tusk icon and the garland Modak glow still static.

## [2026-11-13 c] - Opening animation + Ganesha intro story (committed c3367b90)
**Touched:** WelcomeLayers.jsx/.css (new), MainWelcomeScreen.jsx, GaneshaIntroStory.jsx/.css, public/videos/welcome-bg.*, public/images/welcome/*, public/intro-story/story-garden-bg.webp, story-s1/s3/s5 files
**Changed:**
- Opening animation is now two layers: background video (welcome-bg.mp4/.webm, plays once, holds last frame) + transparent Ganesha GIF that swaps to a still after 2.3s. Used by the welcome screen and the intro story's opening. The supplied MP4 was MPEG-4 Part 2 (browsers can't play it), so it was re-encoded to H.264 + VP9. Old ganeshawelcome-new.* / ganesha-welcome-new.* files are no longer referenced (left in public/videos).
- Intro story pages 1, 3, 5 share one garden background: p1 Parvati-makes-Ganesha GIF, p3 Parvati + Shiva PNG with the bare beige patch drawn in CSS, p5 family GIF (all GIFs play once). Pages 2 and 4 keep their old pictures. Voice lines replaced with the final script.
**Open:** pages 2 and 4 still old art; old welcome video files can be deleted; Jest cannot run here (identity-obj-proxy not installed) so the intro tests were not run.

## [2026-11-13] - Symbol Mountain 8 symbols, Kurumedeva beaver, Sarvada layered scenes, Family Tree GIFs (branch staging)
**Touched:** new src/zones/symbol-mountain/shared/symbolGifs.js + shared/images/symbol-gifs/*.gif; ProgressPopup.jsx, parentDiscoveryImages.js, NewModakSceneV7.jsx, PondSceneSimplifiedV4.jsx, SymbolMountainSceneV3.jsx, SacredAssemblySceneV8.jsx; KurumedevaGame.jsx + Characters/beaver-walking.gif, beaver-hugging.webp; SarvadaGame.jsx/.css + assets/images/sarvada/layers/*; Familytreegame.jsx + assets/images/ganesha-gifs/*; scene4 Sarvakaryeshu Before boys. Commits: bdf3046c, 96dbdfbf, 969f8814, e912add2, c8d0d7fd (+ the Family Tree Ganesha commit).
**Changed:**
- Symbol Mountain symbols (Mooshika, Trunk, Belly, Eyes, Ears, Tusk, Lotus, Modak) are animated, each plays once and rests on its last frame, in the auto-reveal, mandala, closing modal, sidebar/mandala cards (ProgressPopup prefers the GIF) and For Parents. One module holds them: symbolGifs.js. Tusk uses "Crayon Heart and Broken Tusk"; the newer "Even a Broken Crayon Finishes the Heart" is not used.
- Kurumedeva: beaver walking GIF on the bridge crossing (loops, it is a walk cycle); the reunion uses a hug that plays once (background cut out, saved as animated WebP).
- Sarvada: morning, afternoon and night are layered scenes (background + animated characters; Before, then After once the symbol is found). Morning is 4:3 (foyer; Ears hidden in the big plant; mother + boy), afternoon and night are 16:9 (Belly = the slide, Modak = the lamp). Tap spots re-estimated for the new pictures; tap maths uses 9/16 for 16:9. All GIFs play once.
- Sarvakaryeshu Before boys now play once (c8d0d7fd).
- Family Tree: Shiva, Parvati and Kartikeya are GIFs (play once, Shiva background cut out); Ganesha uses the shared celebration GIF public/images/ganesha-favorite-happy.gif, the same as Favourite Food, Dreams & Wishes and My Indian Story. The old baby-Ganesha SVG stays for the animated GaneshaCharacter.
- Tusk voice and on-screen line say "him" (voice is TTS, no MP3s).
**Verified:** vite build OK after each step. NOT played in the app: only still composites and builds.
**Open:** play every changed scene in the harness. Check the Sarvada tap spots (plant, slide, lamp) and card size on phone landscape; Family Tree sizes (new characters fill about 90 to 96% of the old height); the 8 GIFs in the For Parents grid may look busy. Not done: opening modal, zone welcome cards, Shloka River finale orbs, Sarvakaryeshu and Sarvada answer buttons (kept as stills by choice), Pond/Modak/Final scenes have no in-scene GIFs. Nothing pushed. voClipMap.generated.js and voiceover/script.csv were modified by someone else and left out.

## [2026-11-12 d] - Animated GIFs across Symbol Mountain, Shloka River and the 8 word symbols (branch staging)
**Touched:** EarsSoundMatchGame.jsx, EyesPopUpGame.jsx, TuskBeatPlayerLive.jsx (Symbol Mountain); MahakayaRescueGame.jsx/.css, VakratundaRescueGame.jsx/.css, SuryakotiGame.jsx, SamaprabhaGame.jsx, NirvighnamGame.jsx, SarvakaryeshuGame.jsx/.css, SarvakaryeshuChantSimplified.jsx (Shloka River); new zones/shloka-river/shared/shlokaSymbolGifs.js + shared/images/symbol-gifs/*.gif; chantCardContent.js, ProgressPopup.jsx, parentDiscoveryImages.js, VakratundaGroveSimplified.jsx, SuryakotiBankSimplified.jsx, NirvighnamChantSimplified.jsx; voiceGuidance.js, webSpeechScripts.js (Tusk "him"). Commits: e64b7b02, 49fe51ed, 0d796bf1, 43bd0d53, f9f3a379.
**Changed (where the GIFs are used):**
- Symbol Mountain success animals: Ears game (elephant, cow; the old drinking/eating frame no longer shows first), Eyes game (monkey, peacock), Nest game (bunny). Widths trimmed so the GIFs match the old visible size (peacock 12.5).
- Vakratunda: happy frog and the reunion frog family. Mahakaya: each of the 4 animals switches to its own GIF once on the raft. Both scenes also have a tiled water-ripples overlay (smaller, 32% tiles, off for reduced motion).
- Suryakoti: happy bunny. Samaprabha: fawn walking (width 11 to 8.7). Nirvighnam: turtle swims after the first obstacle, walks after the reeds, then rests happy.
- Sarvakaryeshu rounds (Eyes, Trunk, Tusk, Mooshika) rebuilt as layers: one background plus an animated boy before and after (per-state backgrounds for Trunk). Before and After boys both play once and hold on their last frame (Before boys were first looped, changed in e291d7eb). Eyes Before = distracted boy (background cut out), After = puzzle victory. Mooshika After = red block in the bin. Tusk on-screen and voice text now say "him" (the voice is TTS).
- The 8 Shloka River word symbols (Vakratunda, Mahakaya, Suryakoti, Samaprabha, Nirvighnam, Kurumedeva, Sarvakaryeshu, Sarvada) now come from one module and play once, resting on the final frame. Used in: symbol auto-reveal, mandala petals and the scene completion (closing) modal (via the four chant scenes), sidebar/mandala cards (ProgressPopup now prefers chantCardContent.icon; ChantCardModal too) and the For Parents thumbnails and detail art.
**Not changed:** opening modal, zone welcome cards and the finale orbs still use the old stills.
**Verified:** vite build OK after each step. NOT played in the app: only still composites checked.
**Open:** play every changed scene in the harness for sizing and timing (cow, peacock, bunny, Samaprabha fawn, Mooshika After boy is large). My guess for which GIF is which symbol, Samaprabha most uncertain. Auto-reveal must stay up 2.5 to 3 seconds for the play-once GIFs. Eight GIFs in the For Parents grid may look busy. Trunk: boy is larger in After. Tusk After text previously said "her" (voice recording did not exist; text changed in voiceGuidance.js/webSpeechScripts.js, the generated clip map entry is stale and harmless). Nothing pushed.


## [2026-11-12 c] - Modak recorded voice (45 clips) wired in
**Touched:** public/audio/mountain-modak-01..45.mp3 + mountain-pond-01..08.mp3 (new), public/audio/vo-manifest.json, voiceover/script.csv + voClipMap.generated.js (2 hand-added rows: modak-44/45), FlowerJourneyGame2.jsx, GarlandGame3.jsx, docs/KNOWN_PITFALLS.md #67.
**Changed:** All 45 Modak lines and 8 Pond lines are recordings cut from the ElevenLabs takes. The two mini-games spoke through window.speechSynthesis directly and ignored clips; they now play the recording for an exact-text match (falls back to TTS) and stop it on sidebar open, tab hide and unmount. "Press and hold Mooshika." / "Keep holding until Mooshika settles." were live in NewModakSceneV7 but missing from the script, so they are modak-44/45 (added by hand: generate_script.py inputs content.json/inline.json no longer exist, do not re-run it blindly).
**Verified:** vite build OK; lint shows only old errors in the two game files. NOT played in the app.
**Open:** play Modak end to end on staging (calm, swipe, pull, safe spots, garland, mandala): no TTS voice anywhere, no overlapping lines, sidebar/tab-hide mid-line, Play Again. "Small steps, big feelings..." (modak-12) is recorded but the scene no longer speaks it (Mandala line removed 2026-10-10). Pond: lines 09-13 still to record; scene itself not yet checked for direct-TTS use. Voice settings changed between takes (s50_sim64 for modak-01..33, s68_sim56 for 34..45): check they sound like one voice.

## [2026-11-12 b]
**Touched:** CleanMapZone.jsx, CleanMapZone.css, public/images/ganesha/ganesha-map-point-left(.gif / -idle.png)
**Changed:** Main Map Ganesha now uses the left-pointing GIF once (first-ever map visit, per profile flag gmb_map_point_gif_intro_seen_*; first unlock after the 1.2s move) then a matching still. Removed the walking transform jump and the infinite bob/float. ZoneWelcome untouched.
**Open:** Not tested on iPad/phone. Check pointing direction toward the river/lodge (image-only scaleX(-1) if it points the wrong way), no replay on return/refresh, and celebrate pose unaffected.

## [2026-11-12]
**Touched:** RotatingOrbsEffect.jsx (new optional className prop), ShlokaRiverFinale.jsx, ShlokaRiverFinale.css
**Changed:** Shloka River finale orb celebration: centre Ganesha now uses ganesha-poses/sit-full.webp, about 22% larger; symbol halos about 17% smaller and softer. Scoped under .srf-orbs so Symbol Mountain is unaffected. No GIF, no new effects.
**Open:** Not checked on the iPad viewport yet: confirm crown, lotus and axe are not clipped and Ganesha does not crowd the symbol ring.

## [2026-11-05] - For Parents: learnings count as soon as they are found, and stay
**Touched:** src/lib/services/LearningProgress.js, LearningProgress.test.js (new), ParentDashboard.jsx.
**Changed:** the For Parents tab said "Nothing discovered yet" until a whole scene was finished, because it only read finished scenes. It now also reads each scene's live saved state the way the Inner Mandala does (Symbol Mountain `discoveredSymbols` / `symbols`; Shloka River `chantedVerses`), so a symbol or word shows once found. Every learning seen is remembered per child in `<profileId>_learningsUnlocked`, so Play Again or an unfinished scene cannot take it away; Reset progress, delete explorer and Delete all data clear it. Replay sessions and other children's scenes are ignored.
**Verified:** LearningProgress and navigation tests (28 pass).
**NOT verified:** on an iPad or phone. Other callers of getUnlockedLearnings (Daily Dare) now also see mid-scene learnings; not checked in the app.
**Session summary (4-5 November), all on staging:** freeze checklist docs/FREEZE_CHECKLIST.html (4ebe5b7a); Settings simplified (bd8a6d9c); explorer tiles that switch who plays, pencil to edit, New explorer tile (af78d259); For Parents learnings fix (9ba1ee7f). The grey footer's Privacy link replaced the Privacy row in App.
**Open:** Terms and Copyright wording is a draft (see entry g). Check on iPad and phone: the tile row with four explorers, tapping a tile then the pencil, and For Parents after finding a symbol mid-scene then Play Again. Daily Dare not rechecked. Switching explorer from Settings now needs a tile tap; the old Child profile row is gone. A blank staging tab on a laptop was a stale cache: reopen in a private window if it recurs.

## [2026-11-04 g] - Parent Settings simplified; explorer tiles choose who plays; freeze checklist
**Touched:** src/lib/components/navigation/ParentDashboard.jsx, ParentDashboard.css, ExplorerManager.jsx, ExplorerManager.css, ExplorerManager.test.jsx, ParentDashboardResume.test.jsx, docs/FREEZE_CHECKLIST.html (new).
**Changed:** Settings now reads Sound (Sound effects, Ambience only; the Voice switch is gone because voice is always on, and Help no longer mentions it), Explorers, App (Install GMB hidden once installed, Help, About), Danger zone (Reset progress and Delete all data together, each still asks to confirm), and a small grey footer "Terms and conditions, Privacy policy and Copyright" (each name taps open a page). The Child profile / Switch explorer rows are removed: the Explorers row shows every child as a tile; tapping a tile makes that child the one playing (ring + "Playing now"), the pencil on the tile opens the Edit Explorer card, and a dashed "+ New explorer" tile opens the profile picker to add one. Row subtext lost its faded opacity (low contrast on cream). docs/FREEZE_CHECKLIST.html: tick-box iPad and phone checklist (85 boxes, ticks saved per browser).
**Verified:** navigation tests (17 pass) before the final rebase.
**NOT verified:** layout on an iPad or phone; four tiles in a row. A blank staging page seen on a laptop was a stale cached copy (assets load fine from staging), not a build fault, unconfirmed after a clean load.
**Open:** the Terms and Copyright pages are DRAFT placeholder wording (and use the [SUPPORT EMAIL] placeholder); they need Madhurima's or legal review before release. PinScreen.jsx, the PIN helpers and the old long-press delete CSS are still unused.

## [2026-11-06] - For Parents: thumbnail grid + one inline detail card (branch festival-square-fixes)
**Touched:** lib/components/navigation/{ParentDashboard.jsx, ParentDiscoveries.jsx, ParentDiscoveries.css, parentDiscoveryImages.js}
**Changed (handoff section E only):** the For Parents tab now shows a thumbnail grid of the current explorer's unlocked discoveries and one inline card (What your child discovered / Their words / Ask your child), replacing the 5-section card + pill buttons. Text comes from learningCatalog.js (the handoff's ParentDiscoveries.data.js was not in Downloads, and the catalog already holds the 16 entries); catalog ids (bigBelly/mahakaay/kuruMeDeva) are used, so the existing PROGRESS_KEY_TO_CATALOG_ID mapping still applies. Art reuses the symbol-card icons and Shloka River app icons.
**Changed (Chant Now, parent):** shloka cards in For Parents get a secondary "Chant Now" button that opens the existing ChantCardModal then SanskritVoiceRecorder. Symbol cards and thumbnails have none.
**Changed (one review card, Symbol Mountain + Shloka River only):** new lib/components/affirmation/AffirmationCard (+ lib/config/affirmationLookup.js, text from learningCatalog). Tapping an unlocked item in SymbolSidebar, AppSidebar (Shloka River) and the Mandala popup (ProgressPopup, symbols and chants) now opens this same card (icon, name, affirmation, "Hear it" replay, Back / Back to Mandala). Shloka words add "Chant Now" -> SanskritVoiceRecorder. Nothing is spoken until the child taps "Hear it"; the long per-symbol detail VO and old SymbolCardModal / DetailCard / ChantCardModal-as-first-card paths are no longer used for unlocked items (files left in place). No progress is written on review. Collect flow (SymbolAutoReveal) untouched.
**Verified:** lint (only old errors remain). Build running, not confirmed. NOT run in the app.
**Open:** handoff sections A-D and F (single collect card, review-mode AffirmationCard from Mandala/sidebar, removal of the long "Do you know why I ride Mooshika?" dialog in symbolCardContent.js, no auto-opened sidebar) NOT started: need Madhurima's go-ahead on scope. Parent "Try" and "Watch for" text is no longer shown (handoff says three sections only); the unused GuidanceSection helper is still in ParentDashboard.jsx. Handoff flags several parent questions as proposed wording needing a meaning-fidelity review.

## [2026-11-04] - Voice mute removed; replay button + hint-clock hardening (branch festival-square-fixes)
**Touched:** lib/utils/voiceMute.js, main.jsx, pages/CleanMapZone.jsx, lib/components/navigation/{ParentDashboard,CleanGameWelcomeScreen,CleanProfileSelector}.jsx, lib/components/feedback/VOReplayButton.jsx, new lib/hooks/useOnVoiceReplay.js, lib/hooks/useRepeatedHintCycle.js, scenes Pond (PondSceneSimplifiedV4), Tusk (SymbolMountainSceneV3), Modak (NewModakSceneV7), CLAUDE.md, DECISIONS.md.
**Changed (voice mute removed, DECISIONS 2026-11-04 supersedes 09-29 and 10-09):** voice is always on; parents use device volume. Home HoldMuteButton, Parent Dashboard "Voice & pronunciation" toggle and the welcome/profile AudioToggles are commented out (not deleted, marked "uncomment to restore"). One-time `resetVoiceMuteOnce()` in main.jsx (marker gmb_voice_mute_removed_v1) forces ganesha_audio_enabled back to 'true' so nobody stays muted. Settings help text now points at device volume. Music/SFX controls unchanged. Reason: app is fully voice-guided; Khan Academy Kids, Duolingo ABC, Sesame Street, Toca Boca and Sago have no voice mute.
**Changed (replay button):** VOReplayButton blocks double-taps with a ref, and a scene's replay function that takes a `done` argument keeps the button locked until its line really ends (10s failsafe); no-argument handlers keep the 2.5s lock; timers cleared on unmount. Each accepted tap fires window event `ganesha:vo-replay`. Pond opts into `done` and resets its idle baseline at replay start and end.
**Changed (hint clock on replay):** new hook useOnVoiceReplay. useRepeatedHintCycle treats a replay as markAttempt (restarts the idle clock only when no hint is showing; never clears a visible hint), which covers every Shloka River game on that hook. Tusk and Modak reset their idle baseline on replay.
**Verified:** esbuild syntax check on every changed file only. NOT run in the app, no build.
**Open:** (1) Favorite Food, Obstacle Remover (Dreams & Wishes), My Indian Story, Family Tree and Sacred Assembly have their own idle timers and were NOT wired (Favorite Food's resetIdleHints cancels timers without re-arming, so it needs its own design). (2) Only Pond locks the button to the real line end. (3) Test in the app: replay mid success line must not advance the scene (a cancelled line's onEnd may fire early); no hint over a replayed line in Pond, Tusk, Modak and a Shloka River game; iPad silent switch is now the only way to silence the app. (4) Silent-timer code in useVoiceGuidance/useGaneshaVoice left dormant, strip in a separate pass. (5) Ignoring replay taps during success/transition lines not done.

## [2026-11-01] - Rangoli replaced with the supplied simplified version (branch festival-square-fixes)
**Touched:** Game2-Rangoli/FestivalRangoliGame.jsx and .css (from Downloads/FestivalRangoliGame.updated.*).
**Changed:** Three SVG designs (Lotus 16, Peacock 20, Mandala 24 regions), 8 colours, recolour, Undo (stack of 50), I'm Done, per-design save/resume in localStorage (gmb-rangoli-progress-<profile>), no stars or hint ladder, input blocked while paused, simpler completion overlay (Done / Start Over / Make Another). Done leads to the scene celebration.
**Fixed in the supplied JSX:** one stray </div> in DesignCompletionOverlay (would not compile).
**Verified:** build passes; harness: recolour + Undo restore the previous colour, save/reopen restores colours, pause blocks taps, region counts 16/20/24, Done -> scene celebration; no console errors.
**Open (measured at 360px):** colour swatches 36px and Undo 48px tall (below the 60px rule); smallest regions Lotus 25px, Peacock 29px, Mandala 16px (inner petals overlap); design cultural notes are never shown; no tap sound; the completion screen still passes stars=8 to the celebration; unused dead code (design confirmation modal).

## [2026-10-31] - Piano background: Festive Diwali ground (branch festival-square-fixes)
**Touched:** Game1-piano/FestivalPianoGame.css, new assets/images/festive-diwali-ground-bg.webp.
**Changed:** Piano background switched from pianogame-bg.png to "Festive Diwali Ground with Rangoli and Diyas" (supplied PNG 2.1 MB converted to 55 KB WebP, 1672x941). Old pianogame-bg.png left in place (unused by the live scene now).
**Verified:** challenge screen in the harness: title, status, Hear Again and keys read clearly on the new background. Build not re-run.
**Open:** only Piano uses it; Rangoli still has rangoligame-bg.png. The same image would also suit Rangoli if wanted.

## [2026-10-30] - Piano: bigger keyboard (CSS only, branch festival-square-fixes, uncommitted)
**Touched:** Game1-piano/FestivalPianoGame.css.
**Changed:** Keyboard max width 640 -> 820px with an ivory platform, taller keys (clamp 110-175px), bigger Sa/Re/Ga labels; phone and short-landscape overrides updated. Hint animation, JSX and gameplay untouched. Phone side padding trimmed to 8px so the keys are 61px wide at 360px (they were 57px).
**Verified:** measured in the harness: desktop keyboard 820px, keys 144x156; 360px keys 61x126, no sideways scroll. `npm run build` not re-run after this CSS-only change.

## [2026-10-29] - Piano melody: published Jai Ganesh Deva refrain (branch festival-square-fixes)
**Touched:** Game1-piano/FestivalPianoGame.jsx (from Downloads/FestivalPianoGame.aarti.jsx). CSS unchanged (kept the 60px min-height rule).
**Changed:** Placeholder melody replaced by the 15-note opening refrain in four parts: C C D D | E E E E | E E F E | D E D, with per-note gap/hold timings and "Part n of 4". Notes checked against the cited Synthesizer Notes page (C~ CD~ D E~ EE~ E / E~ EF~ E DE~ D). Tune playback keeps the new spacing.
**Verified:** in the harness: demo, four parts (4/4/4/3 dots), completion dialog, Hear My Tune; no errors.
**Open:** timing is an approximation of the page's sustain marks - check against the chosen vocal recording; confirm pitches match the family version; test whether E E E E (Part 2) works for ages 5-7; stars still 0 in the celebration.

## [2026-10-28] - Piano replaced with the supplied FestivalPianoGame.updated files (branch festival-square-fixes)
**Touched:** Game1-piano/FestivalPianoGame.jsx and .css (replaced from Downloads/FestivalPianoGame.updated.*), plus a 60px min-height rule.
**Changed:** Minimal rewrite: 5 pitched keys (Sa-Re-Ga-Ma-Pa, no instrument art), one song with 3 phrases, auto demo then child's turn, 2 misses replay the phrase, 3-step hint ladder (10s/18s/26s), pause-safe timers, Hear Again, Free Play with timed record/playback, completion dialog. Replaces the 4-song list, animals, stars, orchestra payoff and idle voice hints from commit 5956b389 (still in git history).
**Verified:** build passes; in the harness: modes, demo -> your turn, miss replay, three phrases, completion dialog, Done -> scene celebration; no console errors; 360px keys 59x141 (Hear Again was 44px tall, now min 60).
**Open:** the melody is the old placeholder, not verified Jai Ganesh Deva notation; stars/totalStars are 0 in the celebration; Downloads also has lotus_colouring_page.svg and Symmetrical Lotus Coloring Page.png (not yet used, for Rangoli).

## [2026-10-27] - Piano gameplay: phrases with auto-listen (branch festival-square-fixes)
**Touched:** Game1-piano/FestivalPianoGame.jsx, FestivalPianoGame.css.
**Changed:** Challenge songs are split into 3-note phrases: Ganesha plays a phrase, the game then listens automatically (Hear Song / Record buttons removed; status shows Listen / Your turn plus Phrase n of N). 2 misses pulse the right key, 3 misses replay the phrase; wrong notes are no longer recorded. Try Another returns to the song list; Play Again and the replay button restart from the current phrase. Free Play: finding all 5 instruments plays an orchestra with all animals dancing; cultural note stays 3s; dancing animals use a ref (stale-state fix). Song cards show note count, not difficulty stars. A reloaded mid-phrase song restarts that phrase.
**Verified:** built; driven in the game harness (phrase flow, misses and hint, replay, song complete, Try Another, orchestra). Audio not heard.
**Also:** audio context resumes on first tap; keys are centred on their x% and sized with clamp(60-100px) plus a phone breakpoint (checked at 360px: five 60x72 keys, no overlap, no sideways scroll); the Save-as-JSON button and its function are removed.
**Open:** real aarti vocal clips (needs recordings); FestivalPianoMusicalChallenge.jsx and FestivalPianoModeSelection.jsx are unused dead code.

## [2026-10-26] - DrawingPad rebuilt (branch festival-square-fixes)
**Touched:** about-me-hut/components/Drawingpad.jsx + .css, food/Favoritefoodgame.css, enjoy/DreamsWishesGame.css.
**Changed:** The text tool was broken (typed text lost on canvas tap, no confirm button, saved text twice the preview size, drifted on phone layouts), so the whole pad was rebuilt. Fixed 900x600 canvas, pointer events with smoothed strokes, 9 colours, brush/eraser/text, 3 sizes, Undo + Redo, big Done. Text is a typed box with a green tick; it is drawn onto the canvas at the size shown, so Undo, eraser and the saved PNG treat it like any stroke. All classes are `dpad-` prefixed (the old `.done-btn`/`.undo-btn` leaked globally). Removed the Food pad overrides and the Dreams scale(0.8/1.3) transforms; the pad sizes itself. Props unchanged (prompt, onSave, onCancel, initialData, onAutoSave). Save file is now my-drawing.png.
**Verified:** build passes. Checked in a throwaway page (1180x820 and 812x375): stroke, text via Enter, Undo, Redo, Done returns the PNG. Not tested on a real iPad, inside the Food/Dreams scenes themselves, or with a restored draft.
**Layout (later):** Undo/Redo, Done and Save moved under the tools in the left column; thinner frame and desk strip so the paper fills the pad. Short phone-landscape screens (height <= 520px) keep a right-hand action column because the left one cannot fit.
**iPad:** landscape (1024x768) keeps tools + actions on the left with a thin wood frame on the paper; portrait iPad and phones stack paper on top, tools and actions underneath. Checked 1024x768 and 820x1180 in a test page.
**Text simplified (2026-10-29, after staging feedback):** tapping Aa puts a text box straight on the paper (no tap-then-place, no tick). It is one box: move handle, your words at the size they will be drawn, delete. Drag it from anywhere except the typing field; recolour/resize while it floats; it is drawn onto the picture when a tool, the paper, Done or Save is tapped. Removed the placed/editing split and the cream bubble with the browser focus box. Not yet pushed to staging.
**Open:** play Food and Dreams drawing steps on device. Text stays floating (draggable, tap to edit, recolours) after ✓/Enter until the child taps a tool, the canvas, Done or Save, which draws it onto the picture. No audio feedback on pad buttons.
## [2026-10-26] - Festival Square chrome matched to live zones (branch festival-square-fixes)
**Touched:** FestivalPianoGame/RangoliGame/ModakCookingGame/MandapDecorationGame .jsx, GamePauseMenu.jsx/.css (reverted to pre-trigger state), src/dev/GameTestHarness.jsx.
**Changed:** Added fs-piano/fs-rangoli/fs-modak/fs-mandap to the game harness. Removed TocaBocaNav, HomeButton, per-scene AudioToggle, BackToMapButton and the shared pause trigger from the four scenes; ZoneBadgeButton now uses variant="gameplay" like Pond. Live-zone chrome is zone badge + voice replay.
**Verified:** build passes. Modak opening modal and font checked in the harness; other scenes not viewed.
**Open:** no VOReplayButton: Festival scenes only use useVoiceGuidance for idle hints and play no per-phase VO line to replay. Modak and Mandap pause menus now have no trigger (Piano keeps GameLayout pause, Rangoli Esc only). Replace with useSidebarPause if wanted.

## [2026-10-22] - Festival Square gameplay: untimed Light Challenge, Rangoli Finish (branch festival-square-fixes)
**Touched:** MandapDecorationGame.jsx/.css, FestivalRangoliGame.jsx/.css.
**Changed:** Light Challenge had no win path (lightsPlaced never incremented; only a time-up fail). It is now untimed: counts each of the 5 lights once, header shows 💡 n/5, finishes with 5 stars, or 8 plus a "Lightning fast" message if under 60s (hidden count-up clock, starts after the intro). Rangoli: completion overlay gets a Finish! button that sets completed and opens SceneCompletionCelebration (previously unreachable).
**Verified:** `npm run build` passes. Not played in a browser.
**Open:** test both flows on device; Rangoli Replay after Finish; other gameplay suggestions (Piano phrases, Modak steam puffs, Mandap eco/free-play/scene win) not started.

## [2026-10-21] - Festival Square systemic fixes (branch festival-square-fixes, committed 86df4e3a)
**Touched:** src/zones/festival-square/ (GamePauseMenu.jsx/.css, FestivalPianoGame.jsx, FestivalRangoliGame.jsx, ModakCookingGame.jsx, MandapDecorationGame.jsx, 8 CSS files).
**Changed:** Rangoli and Mandap now import the ProgressManager, GameStateManager and SimpleSceneManager they already called. Added BackToMapButton to Piano, Rangoli and Mandap and useSceneReset (on Replay) to Rangoli and Mandap. GamePauseMenu renders its own touch ⏸️ trigger (`onOpen`), wired into Rangoli, Modak and Mandap; Piano keeps the GameLayout pause button. Every Comic Sans font-family replaced with Baloo 2. Mandap `PHASES.CHOOSING` (undefined) became `PHASES.DISCOVERY`.
**Verified:** `npm run build` passes. Not tested in a browser: pause/back button placement, Replay flows.
**Open:** Piano not given useSceneReset (default config would set phase 'initial'; its own Replay already resets its keys). Modak's `game3` has no SceneResetConfigs entry. Piano logic patches, Light Challenge untimed rewrite, Rangoli fixes and audio still to do. Duplicate global `.game-pause-button` rules remain in 4 CSS files.
## [2026-11-04 f] - Asset recorder no longer stays on in the browser
**Touched:** src/lib/offline/assetRecorderCore.js, assetRecorderCore.test.js.
**Changed:** `?recordassets=1` used to switch the recorder on for good in that browser or installed app, which left its panel (folded into a small draggable dot) on every test device and kept the offline download switched off there. It now runs only while the address has `?recordassets=1`; any load without it turns it off and clears the old stored `gmb_record_assets` switch, so devices heal themselves on their next launch (installed apps: after two launches of the new build). Supersedes the "?recordassets=0" instructions in entry e. To record again, keep `?recordassets=1` in the address for the whole session; a reload without it switches the recorder off.
**Verified:** assetRecorderCore tests (9 pass), including a device left on by the old switch.
**NOT verified:** on a device after the new build is live.

## [2026-11-04 e] - Session notes: the small draggable dot, what shipped today, open items
**Explained, no code change:** the small grey-purple dot that shows in screenshots (top of the screen, can be dragged) is the asset recorder's panel folded up. Its Hide button turns the panel into a dot. The recorder turns itself on with `?recordassets=1` and then stays on in that browser or installed app (localStorage `gmb_record_assets`), so it is still on wherever it was used for the offline-list recordings. While it is on it records every file fetched, and the offline download is skipped ("recording" in OfflineReadyManager / OfflinePrepareStep), so those devices will not have prepared offline files. To switch it off on a device: open the site once with `?recordassets=0` (for example `https://staging--ganesha-my-bestie-new-jan.netlify.app/?recordassets=0`), then reload.
**Shipped today (4 November):** Home on a completion card shows the next scene as Start on Zone Welcome (e6cf87cc); Parent Settings Explorers row and Edit Explorer card (34da7d17); long-press delete removed from the child picker (ce909b58); grown-up check replaces the parent PIN (e4a7f150). Earlier today and yesterday: Pond ring and cues, Vakratunda layout, Rangoli, drawing pad, install-first step, Nirvighnam safety net, mandala backdrop experiment (see the entries below).
**Open:** the Home fix was reported not working on scene 4 while the app was probably still on the old copy; recheck after two fresh launches (the new code is in the deployed bundle). Explorers card, the grown-up check and the picker are not yet seen on an iPad. PinScreen.jsx and the PIN helpers in dashboardData.js are now unused; the CSS for the old long-press delete (.clean-delete-trigger, .manage, .manage-done-btn, .clean-delete-card) is unused. Pairing code still waits on 4 decisions (docs/PAIRING_CODE_PLAN.md). Nirvighnam freeze and the Symbol Mountain mandala line: causes still unknown.

## [2026-11-04 d] - Parent area: grown-up check replaces the 4-digit PIN
**Touched:** src/lib/components/navigation/ParentDashboard.jsx, ParentDashboardGate.test.jsx (new), ParentDashboardReset.test.jsx, ParentDashboardResume.test.jsx, ExplorerManager.jsx and src/App.jsx (comments only), DECISIONS.md.
**Changed:** the parent dashboard asked for a 4-digit PIN the parent had to create and remember (no forgot-PIN way out), and editing or deleting a profile needed it. It now shows the same grown-up check as onboarding and Add Friend (ParentGate: 4 random digits spelled out, typed back on a keypad; wrong answer = new digits; Back leaves). Nothing is stored or remembered. The "Change PIN" row is gone. Coming back from the profile picker still reopens Settings without asking again. Old saved PINs are ignored; Delete all data still clears them. PinScreen.jsx and the PIN helpers in dashboardData.js are left unused.
**Verified:** 15 jest cases in the navigation folder pass (4 suites, run with a temporary local jest config: this checkout lacks identity-obj-proxy and the stock config cannot run modules using import.meta.env), including 3 new ones for the gate; parse checks.
**NOT verified:** on a device.
**Trade-off:** weaker than a private PIN; a child who can read the spelled-out digits can open the parent area (same bar as Add Friend). Chosen by Madhurima over keeping a PIN.

## [2026-11-04 c] - Child profile picker: long-press delete removed
**Touched:** src/lib/components/navigation/CleanProfileSelector.jsx.
**Changed:** a child could erase a profile by pressing and holding it for 0.9 s (an "x" and a confirm box, no PIN). Removed the long-press, the manage mode, the delete "x", the Done button and the delete confirm. Tapping a profile just opens it. Deleting now happens only in the parent area (Settings, Explorers, Delete explorer). The picker's help text and the "could not be created" message (4 profiles already) now point to that place. The now-unused CSS (.clean-delete-trigger, .manage, .manage-done-btn, .clean-delete-card) is left in place.
**Verified:** parse check; read the diff.
**NOT verified:** the picker on a device; nothing else in the app deleted profiles through this screen.

## [2026-11-04 b] - Parent Settings: Explorers row and Edit Explorer card
**Touched:** src/lib/components/navigation/ExplorerManager.jsx, ExplorerManager.css, ExplorerManager.test.jsx (new), ParentDashboard.jsx, src/lib/services/GameStateManager.js (updateProfile), src/lib/utils/explorerAvatar.js (EXPLORER_AVATARS).
**Changed:** profiles could not be renamed or re-aged anywhere, and the only way to delete one was a 0.9 s long-press on the child-facing picker (no PIN). Settings (behind the PIN) now has an Explorers row (avatar, name, age per child); tapping one opens an Edit Explorer card: avatar with a pencil badge (20-friend picker), name (max 12, clear button), age stepper 3-14, Cancel / Okay (Okay disabled while the name is empty), and a two-step Delete explorer (confirm, then remove only that explorer and its data). GameStateManager.updateProfile changes name, age and avatar only and keeps childName in step for the active child; the dashboard re-reads the active child after an edit. All controls 60px; Baloo 2 / Nunito; `pdex-` prefixed CSS.
**Verified:** 7 jest cases for the card and updateProfile, the two existing ParentDashboard suites still pass (all run with a temporary local jest config: this checkout lacks identity-obj-proxy and the stock config cannot run modules using import.meta.env); looked at the tiles, card and avatar picker on a local test page.
**NOT verified:** on an iPad with a finger, behind the real PIN screen, or end to end in the full app.
**Open:** the long-press delete on the child picker (CleanProfileSelector) is still there; adding an explorer is not part of this screen (still Add Friend on the picker).

## [2026-11-04] - Home on a completion card shows the next scene as Start on Zone Welcome
**Touched:** src/lib/components/celebration/SceneCompletionCelebration.jsx, src/lib/utils/zoneNavigationState.js (+ homeFromCompletion.test.js, new), src/App.jsx, DECISIONS.md.
**Changed:** Home on a non-final scene's completion card landed on Zone Welcome showing the finished scene with Play Again (the one-visit return focus meant for the zone badge); after Vakratunda it should show scene 2 as Start. The card's Home now marks `gmb_home_from_completion` (sessionStorage, 4 s); App consumes it in handleSceneComplete and handleNavigate('zone-welcome') and skips the return focus, so the next scene is featured. The zone badge on the completion screen still shows the finished scene once with Play Again. Final scenes' Home still goes to the map. DECISIONS 2026-11-04 narrows the 2026-10-11 rule.
**Verified:** 3 jest cases for the mark (once, expires, empty); parse checks; Zone Welcome shows the next scene as Start when no return focus is seeded.
**NOT verified:** a full run through a scene's completion card and Home on a device.

## [2026-11-03 l] - Map: phone Ganesha no longer covers the Lodge label
**Touched:** CleanMapZone.jsx.
**Changed:** Rendered stage 1, 2, 3 on phone (844x390) and stage 3 on iPad (1194x834). On phone, when the Lodge is active, Ganesha stood on top of the "Lambodara Lodge" label. Moved the phone Ganesha spot (ganeshaHut 32/67 -> 25/77), so he stands left of the Lodge below the label. iPad unchanged.
**Verified:** Playwright renders; desktop browser only.
**Open:** not pushed to staging yet; not seen on a real iPhone/iPad.

## [2026-11-03 m] - Session notes: investigations with no code change, branch state, open items
**Investigated, nothing changed:**
- Shloka River Zone Welcome showed a blank white screen with only Home and the profile chip (first visit after the zone unlocked; narration "Welcome to Shloka River" played). Seen on the Windows app, iPad app and Safari, then gone on every device without a code change. Not reproduced locally in dev or in a production build, with a new profile, a half-finished zone, a finished zone, and a newly unlocked zone with no progress. No Zone Welcome commit was pushed in that window. Best guess: a stale or half-loaded copy right after a deploy (KNOWN_PITFALLS 577), not confirmed. If it returns: run `document.elementsFromPoint(innerWidth/2,innerHeight/2)` in the console before reloading and note the time.
- Nirvighnam freeze (entry h) and the Inner Mandala iPad line (entry i): causes still unknown; see those entries and the test-results entry k.
- Pairing code: plan only (docs/PAIRING_CODE_PLAN.md); 4 decisions still waiting on Madhurima (child name on a server for 10 min, short address, where the code shows, whether Supabase is set in Netlify production). The install-first step (entry c) covers the common case.
**Branch state:** festival-square-fixes (main folder) holds the Rangoli commit 3c9cf241 (its two Rangoli files were copied to staging in f4c39545) and an About Me Hut commit ccb49e6b whose four files are identical to staging's. That branch is far behind staging and not on its line; do not merge or push it to staging as it is. The edited VakratundaRescueGame.jsx in that folder is an older copy; only its layout numbers were taken (entry j).
**Pushed to staging this session (2 and 3 November):** one Ganesha voice, iPad audio ranges, Home goes to the map on three final modals, iPad skips the device-choice screen, Inner Mandala scroll lock and iOS backdrop experiment, Pond fixed stage and then lotus ring placement, iOS "Add to Home Screen first" step, Nirvighnam completion safety net, Vakratunda layout, Festival Square Rangoli files, drawing pad movable words with lighter text box, changelog test results.
**Open:** Pond ring and Vakratunda layout not yet seen on the iPad; Rangoli CSS needs scoping before Festival Square goes live; drawing pad not yet tried with a finger or inside the two games; untracked docs/PNG-Comparison.html, docs/RECORDED_LIVE_FILES.md, docs/recorded-live-files.json still uncommitted.

## [2026-11-03 n] - Pond: lotus ring and cues placed on the bud (editor values)
**Touched:** src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx (DEFAULT_POND_LAYOUT only).
**Changed:** the lotus hold ring sat left of and above the bud on iPad. Values set with the Pond Layout editor (?debug=1) and checked on the local server: lotus hold zone 61.9,57 -> 63.1,57.3 (ring, glow and hold area follow it); flower group 49.8,63.4 -> 49.4,63; lotus hand cue 64.9,62.8 -> 65.1,62.8; reeds cue level 2 60.5,66.7 -> 58.4,66.2.
**NOT verified:** on the iPad itself. Set by eye, so a small nudge may still be needed.

## [2026-11-03 k] - Map: next-locked fade + quieter labels, no lock badge
**Touched:** CleanMapZone.jsx, CleanMapZone.css.
**Changed:** Per Madhurima's map brief. Next-locked art (Lodge, and the river's 3 pieces): saturate(0.65) brightness(1.08); Lodge also opacity 0.78; the river uses the wash only (opacity stays 1 so no bush shows through). Future-locked Lodge fainter: opacity 0.6, saturate(0.55). Next-locked label: opacity 0.48, desaturated, no shadow. Completed label: opacity 0.55, no shadow. Art transitions 450ms. Removed the lock badge (brief: no locks on the map).
**Kept on purpose:** locked taps still play the gentle "not yet" buzz and label pulse (the JS guard stays), instead of pointer-events none.
**Verified:** Playwright renders at 1194x834 for stage 1 (Modak active) and stage 2 (Shloka River active). Desktop browser only.
**Open:** stage 3 (Lodge active) and phone size not re-rendered; completed-zone glow not changed (Modak completed art is 0.82 with no glow in the render).

## [2026-11-03 j] - Map: Shloka River tap area follows the moved waterfall
**Touched:** CleanMapZone.css.
**Changed:** After the river art moved, the tap oval still sat about 5% right and 7% below the waterfall. Moved it onto the waterfall/rocks (tablet top 4% left 51.5%; phone top 6% left 53.5%). Label and Ganesha were already close enough and are unchanged.
**Verified:** Playwright renders at 1194x834 and 844x390 with tap areas outlined; no bush visible through the river. Desktop browser only, not iPad.
**Open:** Lotus Square and Tusk Treehouse tap areas overlap each other (both locked, existing); the river art itself is still not restricted to the waterfall for taps beyond this oval (the art is pointer-events none, so only the oval responds).

## [2026-11-03 i] - Map: Madhurima's editor layout applied (river moved, 2 props removed)
**Touched:** CleanMapZone.jsx.
**Changed:** Applied the exported map-editor layout: Shloka River stream/waterfall/bridge moved (51.9/62.1, 58.9/16.8, 55.7/49.6); removed props grass-39 and flower2-67.
**Open:** river tap area, label and Ganesha/Mushika overlays not yet compared against the moved art; not rendered or checked on iPad; staging not updated.

## [2026-11-03 h] - Parent Dashboard: Child profile picker has a way back to Settings
**Touched:** App.jsx, ParentDashboard.jsx, CleanProfileSelector.jsx, ParentDashboardResume.test.jsx (new).
**Changed:** Madhurima: Settings > Child profile opened the profile picker whose only exit was "Map", so a parent could not return to Settings. When opened from the dashboard the picker now shows "← Settings" (instead of Map) and returns to the dashboard on the Settings tab, already unlocked (no PIN again). The map-chip path is unchanged (still Map).
**Verified:** 5 dashboard tests pass; Playwright walk on the real app (desktop browser, not iPad): PIN, Settings, Child profile, picker shows Settings, back without PIN, Settings tab, no page errors.
**Open:** not checked on the iPad.

## [2026-11-03 g] - My Indian Story closing modal: no "Home" link
**Touched:** SceneCompletionCelebration.jsx, SceneCompletionCelebration.sharedShell.test.jsx.
**Changed:** Madhurima: "In Indian story home doesn't make sense". In that scene the big button "See My Journey" goes to the map, while the quiet "Home" link went to the About Me Hut zone welcome (onExploreZones -> 'zone-welcome'), so it was neither the home page nor the map. On the shared card a FINAL scene now never shows the quiet Home link, only "Play Again" (this also covers Sacred Assembly and the Shloka River Finale, which already had none). Non-final scenes keep "Home".
**Where the quiet "Home" link actually goes (audit, not changed):** Modak, Pond, Symbol, the four Shloka River scenes, Family Tree and Favourite Food: the zone welcome screen (these scenes pass no home destination, so it falls back to completing the scene, which opens the zone welcome; Family Tree and Favourite Food pass 'zone-welcome' themselves). Dreams & Wishes: onExploreZones goes to the map ('zones'), onBackToMap to 'zone-welcome'. So "Home" is a loose label for "back to this zone's journey screen".
**Verified:** 11 tests for the shared card (the My Indian Story case now expects no Home link).
**Open:** decide whether the quiet link on the other scenes should be renamed (for example "Back to Zone") or sent to the map.

## [2026-11-03 f] - About Me Hut and Sacred Assembly closing modals on the shared card; Ganesha-tree Continue = the modal's Continue
**Touched:** Familytreegame.jsx + .css, Favoritefoodgame.jsx, MyIndianStoryGame.jsx, ObstacleRemoverGame.jsx, SacredAssemblySceneV8.jsx (`sharedShell` flag), SceneCompletionCelebration.jsx, SceneCompletionCelebration.sharedShell.test.jsx.
**Changed:** (1) The four About Me Hut closing modals (Our Families, Our Favorite Things, Our Wishes & Dreams, My Indian Story) and Sacred Assembly (zone badge) now use the shared card. With this every live scene's closing modal uses it. Icon keys without any info (about-me icons like `wish-heart`, `story-home`) show the picture only, no name label (as in the classic card); a name appears only for symbols that have a popup. A final scene whose big button has its own label ("See My Journey") keeps its Home link; a final scene whose big button says Home shows only Play Again under it. (2) Family Tree: the Continue button after Ganesha's tree now has the same size and text as the Continue in the "Your Turn!" modal between the two trees. Measured on the iPad, the tree button was 121x72 with 13px text and the modal button 180x60 with 17.6px; on the Pro 13 the tree button was a third size. One `!important` rule (`.tree-done-btn.profile-cta-btn-unified.profile-cta-btn-md`) copies the modal button's size; position and colour untouched.
**Verified:** the two Continue buttons measure identical (180x60 / 17.6px on iPad 11 and Pro 13, 16.4px on iPad 9.7, 152x60 / 14.4px on phone). The new closing modals rendered at 1194x834, 1024x768 and 844x390: title on one line, pictures load, card inside the viewport, links inside the card; Sacred Assembly shows the badge with Home and Play Again. 11 tests for the shared card; build OK.
**NOT verified:** on the iPad; the real scene flows (Play Again in each of the five, the Dreams / Food / Family Home link: each passes its own onExploreZones or onBackToMap, unchanged); the transition modal's real button colour next to the tree's (both use the same About Me theme style, not compared on screen).
**Open:** the whole closing-modal rollout is waiting on an iPad pass. Remove the `?debug=1` tap probe once the mandala line is solved.

## [2026-11-03 e] - Shloka River: all five closing modals use the shared card; the shared card now covers the zone-final badge
**Touched:** SceneCompletionCelebration.jsx, ModalShell.css, the 5 Shloka River scenes (VakratundaGroveSimplified, SuryakotiBankSimplified, NirvighnamChantSimplified, SarvakaryeshuChantSimplified, ShlokaRiverFinale: `sharedShell` flag), SceneCompletionCelebration.sharedShell.test.jsx.
**Changed:** (1) Vakratunda, Suryakoti, Nirvighnam and Sarvakaryeshu closing modals now use the same card as the opening modal (title on one line, the two chant trophies still tappable for their popup, one button with the next scene's name, Home and Play Again quiet links). (2) The shared card learned the zone-final badge: `ShlokaRiverFinale` (and Sacred Assembly later) show the zone badge in the icon slot instead of trophies. (3) On a FINAL scene the quiet "Home" link is gone (the big button already says Home); only "Play Again" stays under it. The classic card remains for badgeImage, a custom primary action and recorder trophies, and for scenes without the flag.
**Verified:** rendered all five with real titles and chant pictures at 1194x834, 1024x768 and 844x390: title on one line, pictures load, card inside the viewport, the links inside the card (70px under them on the iPads, 18px on the phone). Tests: 9 for the shared card (new: zone-final badge shows with no trophies and Home calls complete + continue once; badgeImage or primaryAction keeps the classic card); build OK.
**NOT verified:** on the iPad; the real scene flows (Play Again in each, the symbol popups, the mandala reveal that comes before the closing modal in the first four); Ganesha's size.
**Open:** About Me Hut (4 scenes) and Sacred Assembly (zone badge, now supported) are the last ones. The Finale passes its own long subtitle (the eight Sanskrit words) instead of the short one in completionModals.js ("All eight words now flow together."): content, left as is.

## [2026-11-03 d] - Closing modal: title always on one line + room under Home / Play Again; Inner Mandala tap probe
**Touched:** src/zones/shared/components/ModalShell.jsx + ModalShell.css, SceneCompletionCelebration.jsx, src/lib/utils/tapProbe.js (new), InnerMandala.jsx.
**Changed:** (1) iPad screenshot (Symbol scene, shared card): "The Forest Friends Are Happy!" wrapped to two lines, which filled the card and pushed "Home • Play Again" onto the curved bottom edge. `ModalShell` now has `fitTitle` (used by the closing modal): the title stays on one line by shrinking its font (floor 20px; below that it wraps rather than clips), re-checked on resize and when the fonts load. The closing card also got more bottom padding on tablet/desktop (`.game-modal-card--closing`, min-height 501px only). Titles and subtitles were NOT changed; the shorter wording proposed earlier still waits for approval. (2) Inner Mandala stray line: new debug aid. With `?debug=1` in the URL, tapping while the mandala is open shows a panel listing the elements under the finger (tag.class, size, position). Off without the flag.
**Verified:** rendered the Symbol closing modal with real trophy pictures: the real title fits on one line at 36px (iPad 11), 29px (iPad 9.7), 41px (Pro 13), 26px (phone landscape); a 46-character title also fits on one line (26px on iPad); 70px under the links on the iPads; card inside the viewport everywhere. Tap probe: on with ?debug=1 (lists petal, rings, svg, mandala div), absent without it.
**NOT verified:** on the iPad; the mandala line itself (not reproducible here: the mandala alone has no outlined/half-bordered element and no focused element). What we know: it moves between the left, top and right edges as the mandala rotates, shows only on the iPad, and a tap on it makes it vanish. That fits a WebKit painting artifact or an iOS scroll indicator, not a drawn element; the page-scroll lock and removing the blur (2026-11-02) did not fix it.
**Open:** on the iPad open the mandala with `?debug=1`, tap exactly on the line and screenshot the panel: it names the element under the finger. Remove tapProbe.js once the line is solved.

## [2026-11-03 c] - One compare frame for the four About Me compare screens
**Touched:** AboutMeComparisonCard.jsx/.css, ObstacleRemoverGame.jsx + DreamsWishesGame.css (Dreams), Favoritefoodgame.jsx/.css (Food), MyIndianStoryGame.css (phone block), Familytreegame.css (Family Tree).
**Changed:** the Indian Story sizing (`--u`) is now THE shared frame: same title/subtitle, 20px cards, avatar BESIDE the heading (new `column-head` row), tile grids via `gridClass` (`is-two-up`, `is-single`), group centred, Continue always a 60px target. Dreams now renders the shared card (own `friendship-*` markup removed). Food lost ~150 lines of overrides and got a subtitle. Family Tree keeps its tree artwork but its outer frame (title, subtitle, card, avatar, Continue) follows the same `--u` tokens. Removed the dead `family-size` and `story-connect` blocks from the shared CSS.
**Verified:** rendered Food, Dreams, Story on a temporary harness and Family Tree with its real CSS at 1194x834 and 844x390: cards line up at the same x, Continue is 60px, nothing overlaps. check:css clean for these files.
**NOT verified:** on the iPad / in the real games (the harness used placeholder pictures); the Food subtitle line "We can like different things and still be friends." is new text and needs Madhurima's approval. Open: old `friendship-*` rules in DreamsWishesGame.css are now dead (DreamsWishesGame.jsx may still use them); Family Tree still carries older !important rules under the new block.
## [2026-11-03 b] - One card for the opening and closing modal (ModalShell); Modak closing modal is the first to use it
**Touched:** src/zones/shared/components/ModalShell.jsx + ModalShell.css (new), OpeningModal.jsx, src/lib/components/celebration/SceneCompletionCelebration.jsx, NewModakSceneV7.jsx, src/dev/CelebrationPreview.jsx, SceneCompletionCelebration.sharedShell.test.jsx (new).
**Changed:** (1) New shared `ModalShell`: Ganesha, lotus, title, subtitle, icon row, then children (primary button, a subtext, two ghost links). `OpeningModal` now renders through it with identical DOM and classes (the card, fonts, iPad and phone rules still live in OpeningModal.css, the single source). (2) `SceneCompletionCelebration` got an opt-in `sharedShell` prop: title, subtitle, the trophy icons (still pop in one by one; tapping one with info still opens its popup), a primary button (Next Adventure / Home on a final scene) with the next scene's name under it, and two quiet links, Home and Play Again. The old card is untouched for every scene that doesn't pass the flag; the flag falls back to the old card for layouts the shared card doesn't cover yet (zone badge picture, recorder trophies, custom primary action). The primary-button logic and the symbol popup are now shared code between both layouts. (3) Turned on for Modak only (and the Symbol Mountain closing preview).
**Verified:** opening modals before vs after the refactor, pixel diff on 4 scenes (Pond, Modak, Vakratunda, Symbol) at 1194x834 and 844x390: 0 pixels differ. Closing modal (shared card) rendered at 844x390, 932x430, 1024x768, 1194x834: card inside the viewport, Home / Play Again inside the card, same card width as the opening. 7 new tests: it uses the opening card; the classic card is unchanged without the flag; Play Again calls onReplay and does not mark the scene complete; Home marks complete and goes to the map; Next Adventure fades out then completes and continues exactly once (double tap ignored); a trophy with info opens its popup and "Got it!" closes it; a final scene shows Home as the main button. 36 tests pass in total; vite build OK.
**NOT verified:** on the iPad (Safari, installed app); the real Modak closing flow end to end (the preview has no real trophy pictures); the Ganesha size (the sitting pose is a little larger than the opening's pointing pose); Sacred Assembly (zone badge) and the 12 other scenes are NOT switched yet.
**Update (same day):** Pond and Symbol (eyes, ears, tusk) also switched (`sharedShell` flag in PondSceneSimplifiedV4 and SymbolMountainSceneV3). Rendered both with their real trophy pictures at 1194x834, 1024x768 and 844x390: pictures load, card inside the viewport, Home / Play Again inside the card; "The Forest Friends Are Happy!" fits on one line on the iPad. Also fixed garbled dashes in the child-visible popup titles of the Symbol scene ("Eyes â€” Ganesha's..." now "Eyes — Ganesha's..."; 4 strings; comments with the same garbling left alone).
**Open (remaining):** switch the other live scenes one by one (Shloka River, then About Me Hut, then Sacred Assembly with its badge); check Play Again in each (DECISIONS 2026-10-13 rule). Shorter closing titles / subtitles proposed in the chat, not applied (content needs Madhurima's approval).

## [2026-11-03] - Parent PIN screen: same keypad as the login "Grown-ups only" gate; dots centred
**Touched:** src/lib/components/dashboard/PinScreen.jsx.
**Changed:** the Parent PIN keypad had no fixed width and shrank to its digits (about 37px wide by 60px tall on the iPad, so it looked squished). It now uses the login gate's `.pg-keypad` / `.pg-key` styles (ParentGate.css): 240px grid, wide rounded keys, same order (1-9, then Clear, 0, backspace). Added a Clear key (empties the PIN being typed or confirmed). The four PIN dots were not centred (they sat about 60px left of the title); they now are. The short-landscape phone rules for the PIN screen are unchanged.
**Also (Madhurima: "remove the brown, keep the UI purple"):** the whole Parent PIN screen is purple now: page background soft lavender #F7F2FD, title #5B4A8A, subtitle #6D5A99 (full opacity), dot outline #8872B8, filled dot #9B7DD8; no brown left (checked every text, border and background colour on the page).
**Verified:** rendered on a temporary preview page at 1194x834 and 844x390: keypad 240px wide with 75x44px keys on the iPad size, dots, title and keypad share one centre line; typed a PIN, used Clear, created and confirmed it (success fired); phone landscape fits.
**NOT verified:** on the real iPad; the Enter-PIN (returning) and wrong-PIN states (same code path, not rendered); the Settings > Change PIN flow.
**Open:** the keys are 44px high on iPad (same as the login gate), under the 60px touch rule; the gate has always been 44px, so both are unchanged in that respect. Say if both should grow.

## [2026-11-02 m] - Map first visit: only Modak Mountain in full colour; Shloka River washed out; Ganesha closer to Modak
**Touched:** src/pages/CleanMapZone.jsx.
**Changed:** (1) Shloka River's three pieces (river, waterfall, bridge) were not part of the map's colour hierarchy (ZONE_ART_TO_ZONE_ID has only `river`, which has no art), so they were always full colour while the label was dim. They now get `saturate(0.5) brightness(1.12)` (no transparency, no scale change) until Shloka River is the current or a completed zone, so on the first visit only Modak Mountain is in full colour. A first try with opacity 0.72 (like the Lodge) let a bush painted into the map background show through the river, hence the filter. (2) Ganesha's first-visit spot moved from 31%/50% to 29%/45% (ganeshaSymbol overlay default and MAP_GANESHA_ZONE_POS), right under Modak's door.
**Verified:** rendered the map at 1194x834 for a fresh child and for a child with Symbol Mountain finished (real ProgressManager data): fresh = river pieces washed, Lodge/Festival/Treehouse unchanged, Modak full; finished = Shloka River back to no filter (full), Modak at the "completed" look, Lodge at "next".
**NOT verified:** on the iPad; the phone-landscape map (its Ganesha position `PHONE_MAP_OVERLAYS.ganeshaSymbol` 39%/49% was left alone); a device that saved its own map layout through Edit Map keeps its own Ganesha position (localStorage gmb_map_zone_art), only the defaults changed.
**Also (same session, at Madhurima's request):** Lambodara Lodge is now washed out (72% opacity, saturate 0.82) when it is the *next* zone too, i.e. while Shloka River is current (it was 92% there), so only the current zone is ever in full colour. Verified with real progress data: Shloka River full, Modak at the completed look, Lodge 72%.
## [2026-11-02 f] - Vakratunda Rescue: new layout on every screen
## [2026-11-02 l] - Drawing pad: placed words can be moved again; lighter text box
**Touched:** src/zones/about-me-hut/components/Drawingpad.jsx, Drawingpad.css (Favourite Food and Dreams & Wishes both use it).
**Changed:** typed words used to be painted onto the picture as soon as the child tapped away, so they could not be moved. They now stay a movable layer (drag any time, kept inside the paper) and are drawn into the picture only on save, auto-save and download. Undo moves a word back, a second Undo removes it. Text box restyled lighter: thin soft-coral outline and shadow instead of a dashed border, smaller quieter move icon, delete is a small 28px disc (60px touch area kept).
**Verified:** local run of the pad with a mouse: place, drag, saved image matches the dragged position, Undo x2. Not tested on iPad with a finger, or inside the two games.
**Limits:** words in a reopened saved draft are part of the picture (not movable); tapping a placed word does not reopen it for editing; the eraser cannot rub out placed words.

## [2026-11-02 k] - iPad / laptop test results for the 2 November fixes (no code)
**Tested by Madhurima after the staging builds:**
- Modak: opening voice line and the "Press and hold" line now play. Working.
- Ears game sounds: working.
- Press-and-hold image menu (Save to Photos / Search inside image): gone in the installed Home Screen app. (Seen earlier in the Google app browser; that app is not the target.)
- Home Screen app has its own storage, separate from the Safari tab: confirmed (setup started again after installing). Added the "Add to Home Screen first" step (entry c).
- Inner Mandala thin line: STILL shows on iPad in every Symbol Mountain scene when the second symbol flies to its petal; never in Shloka River; not on desktop. Not reproducible at 1180x820 in a local browser. The iOS-only backdrop change (entry i) is untested; if the line stays, revert it and look at symbolToPetal animating left/top.
- Nirvighnam froze once on the success line (muted run); fine after a reload; cause not found. Safety net added (entry h) and writes `completion:safety-net-fired` to __sceneLog() if it ever acts.
**Open:** pairing code (docs/PAIRING_CODE_PLAN.md, 4 decisions pending); Festival Square Rangoli CSS needs scoping before that zone goes live; the festival-square-fixes branch is far behind staging (its About Me Hut files equal staging's).

## [2026-11-02 g] - Festival Square Rangoli: simplified coloring layout (parked zone)
**Touched:** src/zones/festival-square/Game2-Rangoli/FestivalRangoliGame.jsx, FestivalRangoliGame.css.
**Changed:** the two Rangoli files from the festival-square-fixes branch (3c9cf241) copied onto staging as they are there: simplified coloring layout, completion sparkles and title removed, plus that branch's earlier Rangoli edits. Staging had not changed these files since the branch split, so nothing was overwritten. Festival Square is parked, not live.
**NOT verified:** not played. The branch's other Festival Square files (scene reset config, harness, etc.) were not brought over. The new CSS uses generic global class names (.design-card, .rangoli-canvas) that need scoping before the zone goes live.

## [2026-11-02 j] - Vakratunda Rescue: new layout on every screen
**Touched:** src/zones/shloka-river/scenes/Scene1/VakratundaRescueGame.jsx.
**Changed:** new frog start, family spot, water area and stone / log pile / reeds positions (authored in the Trace Debug editor). Phones no longer override the positions, only the sizes (stone, logs, reeds, frog), so the water area matches on phone, iPad and desktop. The syllable bands still derive from the start and family spots. The edited copy in the main folder was on an older branch and would have reverted the phone code and the ?debug=1 gating, so only the layout numbers were taken.
**NOT verified:** not played; phone layout not checked.

## [2026-11-02 n] - Hold-to-mute: feedback bubble above the button (a finger covers the speaker)
**Touched:** src/lib/components/ui/HoldMuteButton/HoldMuteButton.jsx, HoldMuteButton.css (new), HoldMuteButton.test.jsx (new). Used on the map (CleanMapZone, bottom-left).
**Changed:** the progress ring and the icon swap were drawn on the button itself, exactly where the finger sits, so a child could not see the mute happening. Now a bubble appears ABOVE the button while holding ("Keep holding to turn voice off" + a filling bar) and, when the hold completes, says "Voice is off" for about 2 s; tapping to unmute says "Voice is on". The ring stays as a backup. Hold time, tap-to-unmute and the "click after letting go must not unmute" guard are unchanged.
**Verified:** 5 jest tests; real render on the map (1194x834, mouse held): bubble above the button, never overlapping it, bar filling, "Voice is off" after the hold and still shown after release; parse and build OK.
**NOT verified:** with a real finger on the iPad (how far the thumb reaches above the 36px button); phone sizes; the bubble over other map elements on smaller screens.
**Open:** no sound feedback on mute (SFX keeps playing by design); the button measures 36px wide on tablet-size screens in this render, which is under the 60px touch rule unless a larger invisible hit area exists: not checked.
## [2026-11-02 i] - Inner Mandala: iOS-only backdrop change (experiment for the thin line)
**Touched:** src/lib/components/celebration/InnerMandala.css.
**Changed:** a thin dark line shows across the mandala on iPad while the second symbol flies to its petal, in every Symbol Mountain scene and never in Shloka River; not reproducible on desktop (mandala draws cleanly at 1180x820). Guess: WebKit seam from animated children over backdrop-filter. On iOS only (`@supports (-webkit-touch-callout: none)`) the blur is replaced by a slightly darker plain wash. Desktop/Android unchanged.
**NOT verified:** that it removes the line (iPad only). If it still shows, revert this and look at symbolToPetal animating left/top (will-change left, top) instead.

## [2026-11-02 h] - Nirvighnam: completion safety net
**Touched:** src/zones/shloka-river/scenes/Scene3/NirvighnamGame.jsx.
**Changed:** Nirvighnam froze once on the success line (muted run, cause not found; fine after reload). Added a last-resort timer when the swim starts: if the game has not completed about 14.5 s plus the swim time later, it marks swim and success line done and completes the scene once, and logs `completion:safety-net-fired`. Pausable, cancelled by clearTimers; no shared voice or timer code touched.
**NOT verified:** the freeze itself was not reproduced; the net was only parse-checked, not exercised in the scene.
**Open:** if the log entry ever appears, read __sceneLog() around it to find the lost timer (suspects: swim effect cleanup without re-arm; stopVoice clearing a muted line's silent timer).

## [2026-11-02 e] - Closing modal: same size as the opening modal on iPads, Home / Play Again stay inside the card
**Touched:** src/lib/components/celebration/SceneCompletionCelebration.css (scale token + the 1024-1366px landscape card rule).
**Changed:** (1) On iPads (landscape, 1000px+ wide, up to 900px tall) the closing card was zoomed 0.66 while the opening card is 0.8, so it looked about 17% smaller. `--gmb-completion-short-ipad-modal-scale` is now 0.8, the same as the opening's `--gmb-short-ipad-modal-scale`. This reverses the 2026-10-13 choice to make the closing card "visibly smaller" (0.72, later 0.66), at Madhurima's request after iPad testing. (2) In the 1024-1366px landscape rule the card had `max-height: 88dvh` + `overflow: hidden`; both removed so a two-line title or extra row grows the card instead of pushing Home / Play Again past its edge.
**Verified:** headless render of the closing preview (?game=cel-sm) with a two-line title at 1194x834, 1180x820, 1024x768, 1133x744 and 1366x1024: Home / Play Again inside the card every time; side by side with the Pond opening modal at 1194x834 the two cards are the same width.
**NOT verified:** on the real iPad in Safari and the installed app (Chromium here, not WebKit). I could NOT reproduce Home / Play Again outside the card on the old CSS in Chromium (they stayed inside); the clip/zoom/max-height combination is the suspect, so the card now simply grows. If it still happens on the iPad, send a screenshot with the scene name. Not checked: Pro 13 and phone sizes beyond the existing rules (unchanged by this edit).
**Open:** other scenes' closing modals share this CSS, so every scene's closing card is now larger on 1000-1366px iPads: eyeball a Symbol Mountain, a Shloka River and an About Me Hut one.

## [2026-11-02 d] - In-app browser banner (parents only)
**Touched:** PwaInstallManager.js (isInAppBrowser, shared IN_APP_UA), InAppBrowserBanner.jsx/.css + test (new), App.jsx.
**Changed:** inside an in-app browser (Google app, Facebook, Instagram, Line, WeChat; iOS and Android) the first two screens (main welcome, landing) show a dismissible banner: "Open in Safari/Chrome for the best experience", why (progress does not follow the child to the Home Screen app) and how, with Copy link and Got it (remembered in localStorage gmb_inapp_banner_dismissed). Never shown in Safari/Chrome/desktop, in the installed app, or during play. Never blocks.
**Verified:** 6 jest tests (Google app iPad, Instagram Android, Safari, desktop, installed app, dismiss remembered, copy link); headless render with the Google-app user agent at 1024x670 and 844x390: banner shown, Got it hides it and it stays hidden after reload; with a normal user agent it never appears; it does not cover Begin.
**NOT verified:** on the real iPad Google app; Android in-app browsers; the wording with a parent.
**Open:** the Google app's own image menu on press-and-hold cannot be suppressed from the page; the banner steers parents to Safari / the installed app.
## [2026-11-02 c] - iOS setup: "Add to Home Screen first" step
**Touched:** src/lib/components/onboarding/InstallFirstStep.jsx (new), src/App.jsx.
**Changed:** the Home Screen app on iPhone/iPad has its own storage, so a profile made in the Safari tab is not there in the installed app and setup starts again. After the grown-up check, iOS visitors outside the installed app now see an "Add to Home Screen first" card (Share steps from getInstallGuide plus "then open Ganesha from your Home Screen and set up there"), with a "Continue here instead" link to the old flow. Android, desktop and the installed app skip it.
**Verified:** production build passes.
**NOT verified:** the card's layout and wording on a real iPad (not opened in a browser).
**Open:** pairing code to carry a profile across (docs/PAIRING_CODE_PLAN.md, 4 decisions pending).

## [2026-11-02 b] - Image menu on press-and-hold: scene picture moved off the touched element (Samaprabha, Pond)
**Touched:** SamaprabhaGame.jsx/.css, PondSceneSimplifiedV4.jsx, PondScene.css, docs/KNOWN_PITFALLS.md (#66 rule 4). Docs also on staging (40de0ff), after merging staging's Pond fixed-stage commit c7304ec.
**Changed:** the iPad still opened "Search inside image / Save to Google Photos" on press-and-hold after the first fix. Cause: the stage the finger presses (shadow pieces and hit zones are pointer-events none or plain divs) carried the scene picture as its own CSS background-image, and that browser menu does not honour -webkit-touch-callout or cancelled touchstart. Samaprabha and the Pond now draw the picture on a separate untouchable layer (.sama-bg-layer, .pond-bg-overlay--base, z-index -1, pointer-events none) behind everything. useNoLongPressMenu, callout CSS and release-on-lost-touch stay as defence in depth.
**Verified:** esbuild parse; headless render of both scenes via game-test.html (?game=samaprabha, ?game=sm-pond) at 1024x670: before/after screenshots identical (0 pixels differ by more than the threshold) and the picture sits behind the sprites; document.elementFromPoint at Samaprabha's stage and shadow, the Pond's rock hit zone and lotus hold target returns a plain DIV with background-image none (before, the stage itself returned the picture).
**NOT verified:** the menu actually stops on the iPad (cannot run the Google-app or Chrome iOS browser here). Not pushed to staging yet. If it still opens: test the same hold in Safari and in the installed Home Screen app. The family flow is the installed app, and a third-party in-app browser may not be fixable from the page.
**Open:** other hold mechanics (search HOLD_) not yet checked; other scenes that put the scene picture as a CSS background on the pressed element.

## [2026-11-02 a] - iPad test round 2: welcome popup, avatars, long-press menu, stuck holds, dev buttons, name/age spacing, story auto-advance, Parent Dashboard reset
**Touched:** CleanGameWelcomeScreen.jsx/.css, ProfileChip.jsx, src/lib/utils/explorerAvatar.js (new), Favoritefoodgame.jsx, MyIndianStoryGame.jsx, Familytreegame.jsx, ObstacleRemoverGame.jsx, index.css, src/lib/hooks/useNoLongPressMenu.js (+ test, new), SamaprabhaGame.jsx/.css, PondSceneSimplifiedV4.jsx, PondScene.css, VakratundaRescueGame.jsx, CleanProfileSelector.css, SyllableHighlight.css, GaneshaIntroStory.jsx/.css (+ test, new), ParentDashboard.jsx (+ ParentDashboardReset.test.jsx, new), docs/KNOWN_PITFALLS.md (#65, #66), DECISIONS.md. Branch claude/ipad-bugs-i8dueg, merged into staging (fast-forward, 3c5be50).
**Changed:**
- Zone profile popup (profile chip in a zone welcome) now uses the same layout as the login welcome ("Tap a petal to see your powers.", Continue Adventure, Explore Map, Switch Explorer). The old modal-only layout (Home, "Not X? Switch Explorer", Start Over) is gone; the fullscreen CSS rules now apply to the modal too. Start Over is no longer reachable from the popup.
- Parent Dashboard (behind the PIN): Settings > Child > "Reset progress" for the active child (confirm, then GameStateManager.resetGame(); profile kept). Does not replay the intro story (same as the old Start Over). The old reset confirm dialog in CleanGameWelcomeScreen.jsx is now dead code.
- Avatars: ProfileChip only knew 4 animals, so owl/turtle etc. printed their raw id ("rt", "OW"). Shared getExplorerAvatarId() (any [a-z0-9-] id or {id}, emoji map kept) now used by ProfileChip and the 4 About Me Hut games that had their own 4-animal list. ProfileChip also falls back to the .png.
- Long-press: index.css blocks -webkit-touch-callout, text selection and image drag app-wide (inputs, textareas, .allow-select stay selectable). Press-and-hold games: new useNoLongPressMenu hook (cancels touchstart default + contextmenu on the stage, buttons keep working) wired into Samaprabha and the Pond, plus holds now release on lostpointercapture / touchcancel / blur / pagehide / visibilitychange so the game cannot freeze when the OS menu steals the touch (KNOWN_PITFALLS #66).
- Dev panels hidden unless the URL has ?debug=1: Pond "Layout", Vakratunda "Trace Debug". Other dev panels keep their own flags (debugTusk, debugModak, ...).
- Name and Age steps: name box and its text centred; heading/subtitle/field/arrow spacing rebalanced; block 18px lower (landscape, min-height 501px only; phone landscape unchanged). Portrait is intentionally the rotate overlay (DECISIONS), so no portrait layout work.
- Ganesha intro story: auto-advances 2.5 s after the page's voice line ENDS (muted/no speech: 5.5 s; voice that never reports its end: 8 s + 90 ms/char watchdog; cancelled lines and manual Next never double-advance; hand replay holds the page; end screen never auto-finishes). Replay is the shared VOReplayButton (top-right); Skip moved top-left (also on the opening video).
- Shared syllable row (--syl-row-top) moved down about 14px so it clears the zone badge in the 4 Shloka River scenes that use it.
**Verified:** vite build OK after the final commit; 18 jest tests pass (hook 3, intro story 7, dashboard reset 2, plus the other tests under src/lib/hooks); edited files parse with esbuild; Name/Age steps rendered headless at 1027x560, 1024x768 and 844x390 (phone landscape unchanged). Tests need a temporary jest config outside the repo: the repo's jest.config.js maps CSS to identity-obj-proxy, which is not in package.json, and GameStateManager uses import.meta.
**NOT verified:** any of it on a real iPad or on the staging deploy; that the long-press block works on Chrome for iOS (the menu in the screenshots is Chrome's, and only CSS plus touchstart/contextmenu cancelling is applied); that Samaprabha/Pond holds now recover after the menu; the lowered syllable row; the story timing with a real iPad voice; the profile popup on a phone.
**Open:** iPad screenshots not yet looked at: stray dark line over the Inner Mandala petals (staging has a scroll-lock guard, unconfirmed), Pond rock position jumping + green smear at the left edge, "Add to Home Screen" Done button overlapping the card bottom, "Send to iPad" label (staging now skips that screen on iPad, unconfirmed). Other hold mechanics not yet given useNoLongPressMenu (check any HOLD_ constant). Unify the dev-panel flags under ?debug=1 (offered). Delete the dead Start Over confirm code and the unreachable portrait CSS in CleanProfileSelector.css (offered). Add identity-obj-proxy so `npm test` can run CSS-importing tests (offered). Sidebar/Wisdom Step 2 of T52 untouched.

## [2026-11-02] - iPad test fixes: one Ganesha voice, Ears audio on Safari, Home goes to the map, no device-choice screen on iPad
**Touched:** PondScene.css, PondSceneSimplifiedV4.jsx, src/lib/audio/ganeshaVoiceProfile.js (+ test, new), useGaneshaVoice.js, useVoiceGuidance.js, OpeningModal.jsx, vite.config.js, DeviceChoiceModal.jsx, SacredAssemblySceneV8.jsx, ShlokaRiverFinale.jsx, MyIndianStoryGame.jsx (commits 2a8e2c6d, d6dd13f1).
**Changed:**
- One Ganesha voice: the voice pick, rate/pitch and text prep (pauses, name and Sanskrit respellings) moved out of useGaneshaVoice into ganeshaVoiceProfile.js, and useVoiceGuidance's Web Speech fallback plus the opening modals now use it. Before, the Modak calm game and the opening modals used the browser default voice (en-IN, rate 0.95) while the later games and scene 3 used the Ganesha profile, so the voice changed mid-scene. Default is age 7, 'child' style; the parent's volume setting still wins in scenes. The hand cue is timed against the text actually spoken. Opening modals still stay silent on iPad/iPhone (existing UA check).
- Ears sounds on iPad: the audio cache rule now has rangeRequests: true. The offline download stores whole files, and answering an audio range request with a whole 200 from the cache breaks playback in Safari. Unconfirmed as the cause of the silent Ears sounds.
- Home on the completion modal of Sacred Assembly (scene 4), the Shloka River Finale and My Indian Story now goes to the map; 'home' from inside a scene opens the profile welcome page (App.jsx handleNavigate). The Finale's in-scene TocaBocaNav Home and Pond's modal Home still use 'home'.
- Inner Mandala (iPad thin line): page scroll is locked while the overlay is open (InnerMandala.jsx effect + overflow hidden / overscroll-behavior none in InnerMandala.css). Guard for a suspected scroll indicator, not a confirmed cause.
- Pond alignment on iPad: the lotus hold ring sat ~11 px left of the bud and the flowers/pebbles drifted off their spots. Cause: positions were % of the SCREEN while sizes were vw and the art is a 4:3 image cropped with cover, so everything slid against the art when the screen was not 1024x670 (the shape the layout was tuned on). Fix (PondScene.css + the --pond-*-size vars in PondSceneSimplifiedV4.jsx): .pond-background is now one fixed 1024x670 stage scaled to COVER the screen (centred, the container clips the overhang), and all Pond sizes use --pond-u (1% of the stage width) instead of vw. Layout numbers are unchanged, so at 1024x670 nothing moves; on other screens the elements now stay on the art. Phones shift slightly (their layout was tuned at the phone shape); the symbol flight to the rail still uses its old % spots. Not browser-tested.
- DeviceChoiceModal: on an iPad it skips "Where would you like to begin?" and continues at once (Send to iPad only makes sense from a laptop or phone). Covers the welcome Begin button and the landing page Start Free.
**Verified:** vite build OK (893 files in the offline list, built sw.js contains RangeRequestsPlugin); jest: 4 new profile tests + voClip tests pass; edited files parse and lint with no new errors. NOT verified: any of it on the iPad or in a browser; voice sound on a real iPad (no named male voice is guaranteed there; the fallback is en-IN); whether the Ears sounds were the range-request problem.
**Open:** thin brown vertical line on iPad only, shown after the symbols animate in the Inner Mandala, then vanishes (also seen once beside Mooshika in the Pond); not on desktop. Madhurima thinks it is a scroll indicator. I found no line in InnerMandala.jsx/.css and could not locate the scroller by reading, so the fix is a GUARD, not a confirmed cause: while the mandala overlay is open the page (html/body) is locked and the overlay has overflow hidden + overscroll-behavior none. If the line still shows after this, it needs an iPad screen recording or a reproduction at iPad size. Still open from before: first Modak opening line sometimes silent and "Press and hold" only (needs __sceneLog() from the iPad); real offline playback test; whether the Home Screen app keeps the Safari storage (suspect not).

## [2026-11-01] - Voiceover: spellings fixed, recorded-clip wiring applied, TTS cut for Sanskrit
**Touched:** voiceGuidance.js (6 lines), VakratundaGroveSimplified.jsx, NirvighnamChantSimplified.jsx, MahakayaRescueGame.jsx + KurumedevaGame.jsx (stripLeadingText only), useGaneshaVoice.js, useVoiceGuidance.js, OpeningModal.jsx, main.jsx, src/lib/audio/voClip.js (+test), voiceover/ (script.csv now 320 rows, excluded-cave.csv, generator), docs/KNOWN_PITFALLS.md #64.
**Changed:** Mahakaay/Kuru Me Deva/Sarva Karyeshu -> canonical Mahakaya/Kurumedeva/Sarvakaryeshu. Recorded clip plays if listed in public/audio/vo-manifest.json (empty now). Lines with a Sanskrit word never use Web Speech: silent timer instead. English keeps TTS; zone-by-zone cut via VO_TTS_DISABLED_ZONES in voClip.js.
**Verified:** vite build OK; jest: new voClip tests pass, 4 suites fail identically before/after (prana try-it-today, BeatPlayerGame, PoseImage, InteractiveElement); headless load of built app: manifest fetched once, 0 page errors. NOT tested: any scene playing a real clip, mute/sidebar/tab-hide with a clip, iPad.
**Open:** test on a staging preview with real mp3s; direct-TTS files still unwired (Modak FlowerJourney/Garland, Ears/Eyes, BeatPlayerGame/Tusk, 4 Shloka River wrappers); only 5 opening modals have a voiceover line.

## [2026-10-29] - Offline download (recorded lists, 78.7 -> 38.8 MB), asset recorder, PNG to WebP, muted-voice fixes, watchdog rollout, share/install/keyboard work
**Touched:** src/lib/offline/ (liveAssetsPlugin.js, recordedFilter.js + test, recordedAssets.json, precacheLive.js, assetRecorder.js, assetRecorderCore.js, env.js), OfflineReadyManager.jsx, OfflinePrepareStep.jsx, ChunkErrorBoundary.jsx, CleanProfileSelector.jsx, vite.config.js, main.jsx, App.jsx, App.css, DeviceChoiceModal, PwaInstallManager.js, ParentGate.jsx, PinScreen.jsx, HoldMuteButton.jsx, BeatPlayerGame.css, TuskPathGame.css, SacredAssemblySceneV8.jsx, ShlokaRiverFinale.jsx, ObstacleRemoverGame.jsx, MyIndianStoryGame.jsx, PondSceneSimplifiedV4.jsx, 6 live files + recordedAssets.json for the slim Ganesha SVG, 24 files re-pointed to -opt.webp, 47 new -opt.webp files, public/images/ganesha-final-new-opt.svg.
**Changed:**
- Offline download "like an app": list builder from the bundle graph (live scenes + screens), background downloader with retry/progress, visible setup step with Skip, calm-view-only background manager, offline refresh card restyled. Then the picture list was cut to what the asset recorder SAW while all 13 scenes, the map and the zone welcomes were played (two exports, 2026-10-28 and 10-29); audio untouched. 78.7 MB (1024 files) -> 42.7 MB -> 38.8 MB (893 files) after PNG to WebP and the slim SVG. recordedAssets.json is a SNAPSHOT: new or changed art is not in the download until the recorder is run again.
- Asset recorder (?recordassets=1, sticky; ?recordassets=0 off): per-scene fetch log with Export; panel now top-centre, draggable, Hide button; the offline downloader stays off while recording (it polluted the screen buckets).
- Service worker: ignoreURLParametersMatching so /?recordassets=1 and the Send-to-iPad link /?start=parent-gate no longer fall back to offline.html when online.
- PNG to WebP: 48 pictures 4.1 MB -> 1.5 MB under new -opt names (cached copies never reused); PWA icons stay PNG. ganesha-final-new.svg carried a hidden 1.07 MB tracing PNG (display:none): ganesha-final-new-opt.svg is 49 KB and renders pixel-identical.
- Muted voice: Home hold-to-mute no longer unmutes on release (the click after a finished hold is ignored, HoldMuteButton). Sacred Assembly final fireworks/orbs stay at least 8 s when voice is muted or a line is cancelled. Shloka Finale opening show and recap now light the 8 words on a silent timer (2 s each) instead of being skipped.
- Tusk nest game on wide desktops: stage fills the screen (was a 4:3 box taller than the window, so cow and peacock fell off the bottom); cow picture dropped 12% on windows 3:2 or wider (BeatPlayerGame.css).
- Earlier in this stretch: guarded-reveal/watchdog rollout across all 13 scenes (Finale and My Indian Story reveals guarded); Dreams Continue replay fix; Finale resume line restored; My Indian Story place-name voice no longer repeats; Pond preload trim and dead Help config removed; kid-test shortcut (localStorage gmb_kidtest); Send-to-iPad share (copy link, QR, email); PWA install steps for Android, iPad, iPhone and in-app browsers; keyboard entry for the grown-ups check and PIN; app-wide focus-bar fix (purple bar after a tap).
**Verified:** vite build OK on every step (final list 893 files, 38.8 MB); jest offline + onboarding suites 49/49 pass (run alone: two jest runs at once crash both); SVG pixel-compared; recorder exports checked per scene. NOT verified: any of this on a real device or the Netlify preview unless Madhurima said so; real OFFLINE playback (never tested; the embedded browser cannot register a service worker and localhost wipes caches by design); mute-hold, nest layout, fireworks 8 s and Finale muted show were written to her reports but not browser-tested by me; the last push was rebased onto the voiceover commits and not rebuilt locally.
**Open:** run the offline test on the Netlify preview in Chrome; look at docs/PNG-Comparison.html (soft edges on shadow-*.png, word cards); audio is about 20 MB of the 38.8 MB and untouched (the voiceover session's clips will add to it); ~44 referenced public files do not exist (e.g. /audio/fx/fx_*.mp3) and /ganesha-outline.svg is requested but missing; Pond thin line beside Mooshika unconfirmed; iPad install/storage checks; pairing-code feature planned only (docs/PAIRING_CODE_PLAN.md, 4 open decisions); old unused public/ images (~171 MB) await cleanup; 5 old jest suites fail (PoseImage, BeatPlayer, InteractiveElement, 2 prana copies). docs/RECORDED_LIVE_FILES.md and recorded-live-files.json are untracked analysis, not pushed.

## [2026-10-15] - My Indian Story completion voice and journey button
**Touched:** src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx, src/lib/components/celebration/SceneCompletionCelebration.jsx (commit e3b34569).
**Changed:** The existing completion screen now says "I loved learning about you!" aloud. Its primary button reads "See My Journey" and saves completion before opening the main map. Added an optional primaryLabel prop to the shared celebration component; a custom-labelled final CTA uses onContinue when supplied. Existing scenes retain their default labels and navigation. The original subtitle, three story icons and secondary actions remain unchanged; no additional Lodge celebration screen was added.
**Verified:** Both edited JSX files passed Babel syntax checks. Full browser flow and spoken playback still need testing. The separate map celebration changes are not part of this commit.

## [2026-10-15] - PWA update flow: failed lazy chunk after a deploy, update banner only on safe views, stale images/sound
**Touched:** src/lib/components/offline/updateGuard.js (new), ChunkErrorBoundary.jsx (new), UpdateManager.jsx, src/main.jsx, src/App.jsx (3 lines: publishes the current view as window.__gmbView; outside the agreed file list), vite.config.js (images cache renamed ganesha-images-v2), src/lib/audio/sfx.js + src/lib/config/content/voiceGuidance.js (sound renamed), public/audio/sfx/ and sfx-role-mapping-2/ (sfx-soft-wrong.wav -> sfx-soft-wrong-2.wav), src/dev/stillToTestChecklists.js ("PWA update" list), docs/KNOWN_PITFALLS.md (60).
**Changed:** (1) A failed lazy chunk (vite:preloadError / unhandled rejection) reloads ONCE on a safe view (map, Home, Zone Welcome; 30 s sessionStorage guard), and shows a big "Tap to refresh" card mid-scene or on a second failure. (2) UpdateManager records "update pending" (waiting / installed / controllerchange, plus registration.update() on visibility and online) and shows its Refresh banner only on safe views; never mid-scene, never an automatic reload. (3) Images runtime cache renamed ganesha-images-v2 (old cache purged once); only sfx-soft-wrong.wav renamed to -2 (both copies). skipWaiting, clientsClaim, cleanupOutdatedCaches and the offline fallback unchanged.
**Verified:** vite build OK (private outDirs). Headless Chromium on 127.0.0.2 (main.jsx unregisters service workers on localhost, so localhost cannot test this): fixed build A -> B: one reload on the map = Refresh banner and no lazy-chunk error; update found mid-scene = no banner, no reload, banner on the map, Refresh loads B; chunk failure busy = card and no reload, safe = one reload, second within 30 s = no reload; old build -> fixed build: same-name changed image served fresh, new sound name 200. Not run: Netlify preview, real device.
**Open:** Apps installed BEFORE this fix still get one broken first load on their first update. Run the "PWA update" tester list on a Netlify preview with two deploys. Uncommitted by me: other sessions' CleanMapZone.jsx, Namebirthdaygame.jsx, NewModakSceneV7.jsx.

## [2026-10-15] - Map progression and editor fixes
**Touched:** src/pages/CleanMapZone.jsx, src/pages/MapEditorFull.jsx, src/lib/components/zone/ZoneWelcome.jsx, public/images/map/shloka-*.png.
**Bugs → solutions:**
- Zones stayed available until a scene was completed → record actual scene entry and show in-progress immediately; browsing Zone Welcome does not start a zone. One launch helper handles Start, Continue and Play Again, preserving active-scene state.
- Unlock feedback was skipped after returning to the map → persist River/Lodge unlock acknowledgement per profile and celebrate once, including after map remount.
- Opening invitation repeated after starting Modak → check whether the zone has started, rather than zero completed scenes.
- Future zones blocked Ganesha's final celebration → guidance and completion use only Modak → River → Lodge.
- Map editor showed too many characters → retain five destination Ganesha positions, preview only the selected character, and hide unused Mooshika placeholders.
- First-time users lacked a tap cue → show the pointing hand on Modak until the first tap, saved per profile; suppress it after the zone starts.
**Layout:** split River, Waterfall and Bridge into independent editable pieces; applied supplied sizes, positions, rotations, title layout and 12 decoration defaults.
**Verified:** JSX syntax and focused checks for progression, final celebration, launch modes, locked-scene guards and storage-failure handling. Full visual flow still needs browser testing.

## [2026-10-14] - Symbol Mountain Eyes voice hardening
**Touched:** src/zones/symbol-mountain/scenes/tusk/EyesPopUpGame.jsx, src/dev/stillToTestChecklists.js.
**Changed:** Eyes now uses the shared Web Speech start-watch helper and one local speech owner, with scene-log entries for request/start/end/cancel/drop, stale callback protection, hint-priority behavior, and `eyesSuccessDone` saved only after a real finished success line while mounted (>= ~1.5 s). Target-found checkpoints and animation beats are unchanged.
**Verified:** Eyes esbuild syntax check; scoped fake-speechSynthesis helper test (5 cases); private Vite build to `../ganesha-my-bestie-s3-dist`; Madhurima tested Eyes Continue loops, feather/mango cut-vs-finished success lines, both-found leave, tab switch, and Play Again.
## [2026-10-14] - Symbol Mountain Ears voice hardening
**Touched:** src/lib/utils/speechStartWatch.js, src/lib/utils/speechStartWatch.test.js, src/zones/symbol-mountain/scenes/tusk/EarsSoundMatchGame.jsx, src/dev/stillToTestChecklists.js.
**Changed:** Ears now uses a shared Web Speech start-watch helper: if a spoken line does not fire `onstart` within 1.4 s, the stuck utterance is dropped with handlers detached and spoken fresh once. The Ears game now has one speech owner, logs line request/start/end/cancel/drop events to the scene log, ignores stale/cancel callbacks, keeps hint lines from cutting active lines or sound chains, and only marks `earsSuccessDone` when the success line really finished while mounted (>= ~1.5 s).
**Verified:** Ears esbuild syntax check; scoped fake-speechSynthesis helper test (5 cases); private Vite build to `../ganesha-my-bestie-s3-dist`; Madhurima tested all 7 Ears rows (fresh start, badge + Continue x3-4, success cut/finished, hint not cutting, tab switch).
## [2026-10-14] - About Me Hut sparkle cleanup, game 4 of 4: My Indian Story
**Touched:** `indian-story/MyIndianStoryGame.jsx`, `indian-story/MyIndianStoryGame.css`, `src/dev/stillToTestChecklists.js`
**Changed:** the four sparkles (answer overlay, per-spot sparkle, celebration hearts, "correct" screen) use `AboutMeSparkle` (burst / big / linger). The per-spot sparkle was cyan (not deliberate): now gold. The sparkle timers (`triggerSparkle` 1200/1500/2000 ms, `triggerPhase1SpotSparkle` 1200 ms, defaults 1500/1200) now match the presets (1700 / 2400 ms) so a sparkle is not cut short. Dead CSS removed: `.mis-correct-burst` and `@keyframes burstIn` (never rendered). Kept: `spotPop` (a reveal pop). The comparison card sparkle comes from the shared `AboutMeComparisonCard` (added with Food).
**Not touched:** game logic, voice, resume/Continue, save keys, `hintGlow` / `glowPulse` / `shake` (generic-name clashes are for the next CSS session).
**Open:** (1) Test the sparkle rows of all four games (checklist "About Me Hut sparkle cleanup"). (2) REPORTED, UNRESOLVED (Madhurima, 2026-10-14): the game intro voice-over does not play on Play Again; which game was not stated. NOT caused by this work: no voice, `speakLine`, `stopVoice` or `onEnd` line was changed (only sparkle rendering, sparkle unmount timers and CSS). Suspect: another session's uncommitted edit in `src/lib/hooks/useGaneshaVoice.js` (new `speakGenRef`: `stop()` / `mute()` / a newer `speak()` drop a pending start-watch retry). Next step: ask which game, reproduce, read that game's Play Again path (KNOWN_PITFALLS 11d). (3) `CleanZoneCompletionCelebration` renders `.card-sparkles` with no CSS of its own (it may rely on Familytreegame.css leaking); needs its own CSS in a separate session. (4) DECISIONS item 5 (the PENDING list) still to update.

## [2026-10-14] - About Me Hut sparkle cleanup, game 3 of 4: Family Tree
**Touched:** `family-tree/Familytreegame.jsx` (3 hunks of mine), `family-tree/Familytreegame.css`, `components/AboutMeComparisonCard.jsx`, `components/DiscoveryFlight.css`, `src/dev/stillToTestChecklists.js`
**Changed:** the all-placed glitter is `AboutMeSparkle big`; the "Our Families!" stars are `AboutMeSparkle persist` (stays, as before). Added after Madhurima's test (she saw no sparkle in play): a small `AboutMeSparkle burst` when a member is placed, when Ganesha fills himself in, and for every member the child adds (`placeSparkleKey`); a `big` shower (`completeSparkleKey`) on BOTH the Ganesha-tree Continue (first tap only, not a resumed Continue) and the child-phase Done! button. All local counters, visual only, nothing saved. The all-placed shower still waits its existing 5 s. Dead CSS removed (about 370 lines, each class searched across `src/` first): `.confetti-piece`, `.tree-avatar-appear`, `.sparkle-dot`, `.correct-checkmark`, `.checkmark-circle`, `.checkmark-icon`, `.circle-sparkle`, `.you-got-it-text`, `.celebration-overlay`, `.idle-sparkle` (on choice images, never set), the `display:none` rule for `.circle-celebration-sparkles`, and keyframes fall-confetti, treeAvatarPop, checkmarkAppear / Pop / Draw, circleSparkleOrbit, youGotItPop, celebrationFadeIn. Also (from Madhurima's test of Food): the flight's extra sparkle emoji is gone from `DiscoveryFlight`; Food and My Indian Story's shared comparison card now has the soft gold sparkle.
**Kept on purpose:** `.card-sparkles`, `.sparkle-1..` and one `sparkleFloat` in Familytreegame.css. `CleanZoneCompletionCelebration` (Symbol Mountain / Shloka zone completion) renders `.card-sparkles` and has no CSS of its own for it, so it may be picking these up. Fixing that is a shared-code change (KNOWN_PITFALLS 10); flagged for a separate session.
**Not touched:** game logic, voice, resume/Continue, save keys, the other session's `openingButtonVisible` removal in the same file (do not stage it).
**Open:** test the Family Tree rows. My Indian Story not started. Nothing committed.

## [2026-10-14] - About Me Hut sparkle cleanup, game 2 of 4: Favourite Food
**Touched:** `food/Favoritefoodgame.jsx`, `food/Favoritefoodgame.css`, `src/dev/stillToTestChecklists.js`
**Changed:** the answer sparkle uses `AboutMeSparkle` (burst / big); the wish-icon flight uses the shared `DiscoveryFlight` (size lg, 3200 ms from the game, child / Modak / name-label variants kept). The 11 `triggerSparkleFx` calls now pass 2400 / 1700 ms (they passed 1700 / 1500, which cut the old sparkles off early; it only times the sparkle's own unmount). `AboutMeSparkle` now fades during the last 500 ms of its duration. Dead CSS removed (about 150 lines): `.legacy-sparkle`, `.connector-heart` and `.friend-connector-hearts` (never rendered), keyframes sparkleFloat, sparklePop, heartsPopIn / PulseOnce / IdlePulse, the private discovery-fly rules and its 3 keyframes. `celebrate` renamed `foodCelebrate` (name clashed with other scenes). Kept: `correctPop` (a tap pop, not a sparkle).
**Not touched:** game logic, `speakLine`, event log, voice timing, resume/Continue, save keys, `DISCOVERY_CENTER_REACH_MS`.
**Open:** test the Food rows of "About Me Hut sparkle cleanup". Family Tree and Indian Story not started. Nothing committed.

## [2026-10-14] - About Me Hut sparkle cleanup, game 1 of 4: Dreams
**Touched:** `components/AboutMeSparkle.jsx` (new), `components/DiscoveryFlight.jsx` + `.css` (new), `enjoy/ObstacleRemoverGame.jsx`, `enjoy/components/Wish2PlateDropGame.jsx`, `components/AboutMeSparkle.css`, `enjoy/DreamsWishesGame.css`, `src/dev/stillToTestChecklists.js`
**Changed:** All 7 Dreams sparkles use the shared gold-star `AboutMeSparkle` (presets burst / big / linger / persist; no game passes its own numbers). The hand-made looping sparkle ring around the revealed dream is now a one-shot ~3 s burst. The three floating-emoji showers on the wish-complete screens are now the big gold shower. The wish icon flight is the shared `DiscoveryFlight` (Dreams passes 2200 ms; reduced-motion shows a plain fade). The two Wish 3 sparkle unmount timers (2200/1500 ms) now match the presets (2400/1700 ms). Dead CSS removed (about 300 lines): wish1-intro-sparkle(s) and corner classes, heart-fall, reveal-sparkle(s), sparkles-container, sparkle-float(+soft), overlay-sparkles, bg-sparkle, sparkle-ring, floating-element, the private discovery-fly rules, and keyframes sparkleFloat, softSparkleFloat, revealSparkle, twinkleFloat, heartRain, floatUp, sparklePop, discoveryFlyPath, discoveryCenterPulse, discoveryCenterSparkle. Each was searched across all of `src/` first. Side effect: the Dreams completion modal now uses the shared `softSparkleFloat` like every other scene.
**Found in test (Madhurima):** the shared SparkleAnimation loops its stars forever (it only calls onComplete, never removes itself), so comparison-card stars stayed on screen; `AboutMeSparkle` now fades and removes itself after its duration (persist excepted; hidden under reduced motion). Wish 2 is drawn by `enjoy/components/Wish2PlateDropGame.jsx`, a second Dreams file missed in the audit; now on `AboutMeSparkle` too.
**Not touched:** game logic, voice timing, resume/Continue, save keys. Generic names (pulse, float, popIn, bounce, glowPulse) are left for the next CSS session. `celebrate-scale` kept (unique name).
**Open:** Test the new "About Me Hut sparkle cleanup" checklist (Dreams rows). Food, Family Tree, Indian Story not started. Nothing committed: the dead-CSS deletion should be its own commit; `Familytreegame.jsx` and `namebirthdaygame.jsx` still carry another session's edits.

## [2026-10-14] - Symbol Mountain Eyes/Ears/Tusk: idle hint played before the Ears intro; "Say with me" came too late
**Touched:** src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx, docs/KNOWN_PITFALLS.md (58).
**Changed:** (1) Ears intro was preceded by "Listen again - where did it come from?". The scene-level idle ladder is off during the Eyes game; when it switched on for the Ears phase its clock still counted from the last interaction before the Eyes game, so the first tick reached L2 and spoke the idle line while the Ears game was still mounting (1.2 s). The ladder's baseline is now set to NOW whenever it (re)starts (also covers the Eyes and Tusk steps). (2) The Eyes/Ears/Tusk symbol cards passed `sayWithMeDelayMs: 3200`, so "Say with me, ..." came about 4.9 s after the card appeared; it is now one setting, `REVEAL_SAY_WITH_ME_DELAY_MS = 1000` (about 2.7 s after the card appears, ~0.5 s after the flip). No other line plays during the card (`tuskSetup` is empty). Raise it if a success line is ever cut by the card.
**Verified:** esbuild syntax check; Madhurima tested (Ears intro and the card timing). Not run: vite build.
**Open:** if "Listen again." (short form, the Ears game's own L1 hint) ever plays BEFORE the intro, look in EarsSoundMatchGame.jsx, not the scene.

## [2026-10-14] - CSS clash batch 1: Symbol Mountain scene-only keyframes
**Touched:** scripts/css-clash-triage.cjs, scripts/check-css-clashes.cjs, src/zones/symbol-mountain/scenes/{eye-ear-tusk/EyeEarTuskScene.css, final scene/SacredAssemblyScene.css, modak/ModakScene.css, pond/PondScene.css, tusk/SymbolMountainScene.css, tusk/SymbolMountainSceneV2.css}, src/dev/stillToTestChecklists.js, DECISIONS.md, docs/KNOWN_PITFALLS.md.
**Changed:** Renamed Symbol Mountain scene-local `@keyframes` variants so they no longer collide with shared/global names or other scene files. Shared canonical keyframes were left unchanged. `npm run check:css` now delegates to the loaded-and-used triage script, which also reports JS/JSX heuristic animation-name users.
**Verified:** `node scripts/css-clash-triage.cjs` and `npm run check:css` now report 38 real CSS-used clashes, down from 57 after the updated triage. `npm run build` completed successfully: final line `✓ built in 4m 38s`.
**Open:** Madhurima to run the new "CSS clash batch 1" checklist rows for Pond, Tusk, Eye/Ear/Tusk legacy, Sacred Assembly, and Modak legacy fade-out if reachable. Do not start A2 until this batch is checked.
**Also open (Batch D, generic names):** `shake` is still defined in 4 files (Family Tree, Festival Piano, My Indian Story, ObstacleRemoverGame) and two of them (Family Tree `.wrong-shake`, ObstacleRemoverGame `.shake`) use the bare name, so the last-loaded chunk decides their look. Not A1. PinScreen has its own inline `shake` and is unaffected.
**Tooling:** `scripts/css-clash-triage.cjs` now cross-checks "used" against built dist CSS (37 -> 33 used, orphaned-by-change 0), takes `--dist=<folder>` (default `dist`) and `--before-dist=<folder>`, and prints the dist folder and its newest CSS timestamp on the first line.
**Sidebar bloom (batch 1b, untested, uncommitted):** `symbolBloom` was defined in SymbolSidebar.css and AppSidebar.css under the same `.ganesha-icon.animating` rule. Added root classes `symbol-mountain-sidebar` / `shloka-river-sidebar` (JSX, additive), scoped only that rule under them, renamed the keyframes `symbolSidebarBloom` (0.9 s) / `appSidebarBloom` (1.2 s). Other `.ganesha-icon` / `.ganesha-sidebar` rules still collide (see DECISIONS PENDING 11). Modak: unused `UnifiedModal` import removed from NewModakSceneV7.jsx (iconBounce no longer clashes). Triage script: reachability basis, inline `@keyframes`, body normalisation (from/to, whitespace, 0deg); `spin` was a false clash.
**CSS clash work CLOSED (2026-10-14):** about 20 real clashes accepted as near-identical or harmless; see DECISIONS. Tools kept: `scripts/css-clash-triage.cjs` (live = reachable AND used, inline keyframes, `--dist`, `--before-dist`, `--without` what-if, body normaliser), `docs/DEAD_FILE_CANDIDATES.md`, `docs/DEAD_CODE_REPORT.md`; KNOWN_PITFALLS 59 "Reachable is not rendered". Nothing renamed beyond A1 + symbolBloom. **To test:** the symbolBloom rows and a Modak play-through.
**Shloka River:** A2: no Shloka scene-only clashes remain; Vakratunda `fadeIn`/`popIn`/`floatUp` and Vakratunda+Nirvighnam inline `buttonFadeIn` go to the generics batch.

## [2026-10-14] - Shared voice engine: start-watchdog for a wedged Chrome speech engine (first line after Play Again silent)
**Touched:** src/lib/hooks/useGaneshaVoice.js, docs/KNOWN_PITFALLS.md (57), DECISIONS.md (PENDING item 10).
**Changed:** after Play Again in Family Tree, Favourite Food and My Indian Story the opening line played but the game's first line did not (the voice stayed silent for a while, then a later line played; one or two more Play Agains were needed). Same symptom in three games = the shared engine: Chrome's speech engine can wedge after repeated `cancel()` and never start the queued line. `speak()` now watches for `onstart`: if a line has not started within 1.4 s it drops the stuck utterance (handlers detached first, so its cancel cannot run `onEnd`) and speaks a fresh copy ONCE. A per-request counter makes `stop()`, `mute()` and a newer `speak()` cancel a pending retry. The end callback still runs exactly once.
**Verified:** fake-speechSynthesis test, 7 cases pass (normal line, wedged line retried once with one onEnd, stuck forever stops after one retry, stop and replace do not retry). Madhurima tested in Family Tree, Favourite Food and My Indian Story: works. Not run: vite build (shared hook; build was avoided while another session's build could be running).
**Open:** shared hook, so spot-check one or two other scenes. `OpeningModal.jsx` speaks its opening line straight through `window.speechSynthesis` (no watchdog), and scenes with their own `SpeechSynthesisUtterance` (Ears) have none either. If the symptom returns, follow KNOWN_PITFALLS 57.

## [2026-10-14] - Favourite Food: drawing pad inline text, draggable text, undo
**Touched:** src/zones/about-me-hut/components/Drawingpad.jsx, Drawingpad.css, src/zones/about-me-hut/food/Favoritefoodgame.jsx.
**Changed:** (1) Favorite Food's "My own" food/activity path now opens one drawing pad flow instead of separate Draw and Type buttons. (2) DrawingPad has an `Aa` tool: tap canvas, type up to 80 characters, Enter makes another line, and saved text wraps to ~10 characters per line. (3) Text stays as a draggable layer above the canvas while the pad is open, so later brush strokes do not visually cover it. (4) Done/Save flatten drawing + text into one PNG. (5) Added Undo for the last stroke, text placement, or text drag move. (6) Old saved `food-type` / `activity-type` modal states reopen the drawing pad so in-progress sessions are not stranded.
**Verified:** `git diff --check` passed for touched drawing pad files. Targeted eslint on Drawingpad.jsx passed with one pre-existing exhaustive-deps warning and no errors. Full build was attempted earlier but lingered during chunk rendering and was stopped.

## [2026-10-14] - About Me Hut: Dreams comparison fix, Family Tree Continue button, Food voice follow-ups
**Touched:** zones/about-me-hut/enjoy/ObstacleRemoverGame.jsx (commit 01c4eb87), family-tree/Familytreegame.jsx (button fix, uncommitted), food/Favoritefoodgame.jsx, docs/KNOWN_PITFALLS.md.
**Tested (Madhurima):** Dreams: everything fine except the comparison card on Continue. Family Tree: third-member replay order and the "Tap Continue" line working.
**Bugs found and fixed:** (1) Dreams: Continue on the comparison card said "The... Everyone can dream about something different." because the saved `dreamRevealed` flag made the phase-VO effect speak "There it is - your dream!" at the first instant and the resume line cut it; the comparison and ending resume branches now mark it spoken. (2) Family Tree: the Ganesha-tree Continue button was disabled while the all-placed sparkle showed (about 2.5 s, overlapping "Tap Continue"); it stays active. Its `onClick` also passed the click event as `resumed`, so a normal tap ran in resume mode (no chime, line delayed); now `onClick={() => handleGaneshaTreeDone()}`. (3) Favourite Food, from Madhurima's tests: after a finished child answer Continue showed the answered question for half a second before the next one (now goes straight to the next question, its line after the 500 ms wait); a drawn activity/food is labelled "My Activity"/"My Food"; the 10 s "repeat the question" timer no longer fires after an answer or while the drawing pad / typing box is open (it repeated "Choose your favorite food" after "Yummy!"). Those Food changes were swept into the other session's commit 2cad15a7 (shared working tree); they are in HEAD.
**Not done / handed over:** the success line cutting the tapped name ("Gr... Nice choice!") - drafted as `speakPickThenSuccess`, NOT applied; the other session fixed Food voice (waits for the current line). The shared-voice migration of Food (named `playVoice` keys) was discussed, not started.
**Pitfalls added:** 11g (extended: saved flags speak at the first instant of a resume), 54 (optional parameter handler wired straight to onClick), 55 (button disabled while its own line plays). The cut tapped word and hints cutting lines are already pitfall 50.
**Open:** Family Tree button fix is uncommitted (needs a hunk-only commit: the file still holds another session's `openingButtonVisible` removal). Re-test Dreams comparison Continue, Family Tree Continue button, Food Step 2, Step 1b tab-switch, Play Again in all four scenes.

## [2026-10-14] - Favourite Food: voice bugs (cut / skipped / overlapped), typing moved into the drawing pad
**Touched:** zones/about-me-hut/food/Favoritefoodgame.jsx, components/Drawingpad.jsx + .css (the other session's change: a Type tool inside the pad replaces the separate Type box; Food's `food-type` / `activity-type` modals are gone and an old saved one reopens the pad).
**Voice fixes (tested by Madhurima):** (1) Continue on a Ganesha or child QUESTION, then a correct answer: the success line never played. Cause: the "first run after mount" check in the phase-voice effect was never consumed by the run that the resume guard blocked, so it fired on the child's first real answer and treated it as a reload landing in a celebration. Now marked on the blocked run. (2) The word the child taps ("Pizza") was cut by the success line ("Yummy!"): success lines now wait up to 3.5 s for the line that is speaking. (3) Idle hint lines never cut a line that is speaking. (4) Safety release if the resume guard stays on for 2 s.
**Diagnostics:** every `speakLine` now writes to the scene event log (`speak:start/end/cancelled/cuts/dropped-before-start/hint-skipped/waiting-for-current`, `phase-vo:blocked-by-resume-guard`, `resume-guard:force-released`). Read it in the console: `__sceneLog().food`.
**Other session's changes in the same file (committed together):** next question shown at once after a finished solve (no flash of the answered one), repeat-question timer no longer fires after an answer or while a pad is open, "My Food"/"My Activity" labels, opening button always shown.
**Open:** Play Again from the completion modal once repeated the comparison line over the opening modal (twice for Madhurima, not reproduced, not seen in the log). Keep it open: if it happens again, paste `__sceneLog().food` straight after. Unconfirmed idea: Chrome's speech engine can stay wedged after repeated cancels.

## [2026-10-13] - About Me Hut: Family Tree test round, Food opening fix, Continue lines
**Touched:** zones/about-me-hut/family-tree/Familytreegame.jsx + .css, food/Favoritefoodgame.jsx, lib/components/zone/ZoneWelcome.jsx (shared, one line, Madhurima approved), src/dev/stillToTestChecklists.js, DECISIONS.md, docs/KNOWN_PITFALLS.md.
**Tested (Madhurima, Family Tree list):** PASS at first run: Done tap saved and replayed after leaving during the line, leave within 1 s, leave after the line (no replay), family member added then leave, name modal open then leave, Play Again. FAIL at first run, fixed, then re-tested OK: opening line twice (row 1), no line when all 4 met (row 3), Play Again on the comparison screen (rows 7, 10), icons too small and no line on Continue while adding members (row 8). Re-tested: replay of the interrupted member line works for the first two members; the third member played Ganesha's line instead (fixed below, to re-test). Not run yet: Step 1b tab-switch rows, Food Step 2 list, Dreams Play Again, Family Tree tab-switch and F5 rows.
**Bugs found and fixed:** (1) Opening modal line spoken twice (shared OpeningModal + the scene's own welcome effect cut the first): removed the scene copy in Family Tree and Favourite Food (Dreams already done). (2) Double chime after a member line: the finish function ran from onEnd and again from the 4 s failsafe; now one-shot. (3) "Our family trees are different..." never played: the effect re-ran from its own state change and its cleanup cancelled the timer; cleanup removed. (4) Zone Welcome counted the side-by-side comparison screen as completed (showed Play Again): Family Tree is completed only on completed/showingCompletionScreen. (5) Child-tree pictures were ~24 px inside a ~58 px circle (12 px base padding): padding reduced, circle size unchanged. (6) Ganesha's auto-fill ("And that's me, Ganesha!") cut the replayed third-member line after Continue: the auto-fill now waits for the pending member line.
**Added:** Continue in the Ganesha tree replays the member line the child left during (`pendingMemberLine`, saved at the placement, cleared when the line really ends), then "Continue tapping."; with all 4 met and Continue not tapped: "You've met my whole family. Tap Continue."; Continue while adding family replays the existing childStart line. Food opening: removed the scene's own opening playVoice. New VO lines to add to the VO handoff: "Continue tapping." and "You've met my whole family. Tap Continue." (the PDF cannot be regenerated here, no Python).
**Pitfalls added:** 4 (effect cleanup cancels its own one-shot), 11g (effect that acts on mount cuts a resume line), 11h (opening line twice), 11i (finish function called from two paths), 11j (Zone Welcome counts a leave point as completed).
**Open:** Family Tree "Done needed two presses" not reproduced. Re-test the Family Tree member-line rows (third member), Food Step 2, Step 1b, Dreams Play Again. Indian Story Step 3 is in another session.

## [2026-10-13] - My Indian Story: Step 3 (one source of truth) + Continue/voice fixes, tested and signed off
**Touched:** zones/about-me-hut/indian-story/{MyIndianStoryGame.jsx, MyIndianStoryGame.css}, src/dev/continueChecklists.js, docs/KNOWN_PITFALLS.md (commits 9b7a41ef, d63294f5, 46568a63).
**Tested by Madhurima (browser, iPad Safari 1024x670):** intro VO in Ganesha home, child languages, Ganesha and child festivals (worked); Ganesha language Play tap; comparison card; success lines in every phase; Continue/leave behaviour. Bugs found and fixed: (1) child-home intro VO not playing: it started the instant Ganesha Home's closing line ended, and browser speech started that instant is dropped; the entry line now always waits 500 ms. (2) Purple button shadow stuck after tapping See Our Story / Continue: App.css `button:focus` gives every focused button a purple shadow; scoped `:focus` override on `.mis-continue-btn-uniform`. (3) Empty child side on the comparison card and the success part restarting the phase on Continue: picks lived in local state and the guess phases had no solved marker; now fixed by Step 3 below. (4) Blank "Reload Scene" screen after Step 3: the resume effect read `playLangSuccess` before it was defined (TDZ); moved below the handlers. (5) Child-home success line cut to one word on Continue: Continue unlocked after 900 ms and the next step's voice cut the line; Your home now works like languages/festivals (name on tap, Continue plays "This is the place you chose.", then advances). (6) "Yes - Ganesh Chaturthi!" kept playing on Zone Welcome after leaving: `useGaneshaVoice` reports an unmount cancel as onEnd and the scene's `aliveRef` cleanup ran after the hook's; `aliveRef` now declared before `useGaneshaVoice` (KNOWN_PITFALLS 43).
**Changed (Step 3):** region/languages/festivals live only in `sceneState` via `checkpoint`; the private `gmb_indian_story_<profile>` key is removed and cleared once. New saved markers, all in `initialState` and the Play Again reset: `homeSolved/homeSuccessDone`, `langGuessSolved/langGuessSuccessDone`, `festGuessSolved/festGuessSuccessDone`, `homeChildConfirmed/homeChildConfirmDone`, `langChildConfirmed/langChildConfirmDone`, `festChildConfirmed/festChildConfirmDone`. Continue into a solved phase shows the finished state, replays only an unfinished line, skips a finished one. A cancelled line no longer advances (Ganesha Home closing line and the three child confirm lines now use ignoreCancel). Continue checklist for My Indian Story rewritten in play order with rows for every new case.
**Verified:** esbuild and eslint (no undefined names) after each step, vite build clean once. Madhurima's browser pass found the bugs above and reported "otherwise done" after the fixes. The checklist rows in the Continue panel have not been ticked off one by one.
**Status:** My Indian Story is DONE for Continue/Replay/voice. Items 3, 8, 9 from the QA list (Play tap not playing at times, comparison icons, success restarting the phase) were parked mid-session and then covered by Step 3 (8 and 9); item 3 (intermittent Play tap) was never investigated.
**Open:** Tick through the My Indian Story rows in the Continue panel. Investigate item 3 if it recurs. Not pushed to staging yet.

## [2026-10-13] - About Me Hut Continue/Replay: voice + timer fixes (tested), Dreams/Food/Family Tree save-at-solve (built, to test)
**Touched:** zones/about-me-hut/{enjoy/ObstacleRemoverGame, food/Favoritefoodgame, family-tree/Familytreegame, indian-story/MyIndianStoryGame}.jsx, src/dev/stillToTestChecklists.js (commits 34998eac, 5da199c1).
**Changed:** (1) Step 1, all four scenes: speech callbacks ignore a cancelled/interrupted line and an unmounted scene; StrictMode-safe resume (flags set when the timer fires); resumed lines wait 500 ms; Food clears its timers on any exit and no longer speaks the resume question twice; Food comparison line plays after Continue; a drawn food shows the drawing in the header; Family Tree all-placed sparkle after Continue, one chime per member, comparison line plays; Indian Story advances ignore cancelled lines. (2) Dreams Step 2: wish solves saved with checkpoint(), `wish1/2/3SuccessDone`, Continue shows the solved board, replays an unfinished success line or skips a finished one, full intro (intro + instruction) on resume of wish 1/3. (3) Built, NOT yet tested: Food Step 2 (save at solve for Ganesha and child beats, eight `*SuccessDone`/`child*Done` markers, header rebuilt from finished beats, child content kept), Family Tree Step 2 (`ganeshaDoneTapped` saved at the Done tap, line replays then transition), Step 1b (Food + Family Tree idle-hint timers cleared on tab hide, re-armed on return). (4) Indian Story Step 3 (one source of truth) is in another session, untested.
**Verified:** vite build after each step. Madhurima tested Step 1 on all four scenes (Indian Story fine; Dreams, Food and Family Tree failures found and fixed above) and the Dreams success-line/intro fix report. Commit 34998eac left Familytreegame.jsx with a syntax error (zero-context patch shifted lines when another session's hunks were excluded); fixed in 5da199c1.
**Open:** Test Food Step 2, Family Tree Step 2, Step 1b and Play Again in all four scenes (checklists in the panel). Family Tree "Done needed two presses" not reproduced. Requested, not started: bigger icons in the child tree. Header/discoveries and success-line replay for Food are untested.

## [2026-10-13] - Opening CTA agency, completion modal scale, Sacred Assembly final VO timing
**Touched:** src/zones/shared/components/OpeningModal.css, src/lib/components/celebration/SceneCompletionCelebration.css, Shloka River scene wrappers, About Me Hut opening-modal scenes, src/zones/symbol-mountain/scenes/final scene/SacredAssemblySceneV8.jsx.
**Changed:** (1) Opening modal CTA now relies on the shared `OpeningModal` default so "Let's Explore" is visible/usable immediately; scene-level delayed-button state was removed from active Shloka River scenes and redundant always-true About Me scenes. (2) Short-iPad opening modal scale was named as `--gmb-short-ipad-modal-scale`; completion modal short-iPad card scale was made visibly smaller with `--gmb-completion-short-ipad-modal-scale: 0.72`. (3) Sacred Assembly final all-8-symbols VO now plays during the orbs/fireworks celebration, with `finalYouFoundAll` flowing directly into `finalAlwaysWithYou`; the celebration visual stays up through the VO and clears one second after the second line, then opens the completion modal directly.
**Verified:** Scoped whitespace checks passed for touched files. Full lint/build were attempted but remain blocked/noisy by existing repo-wide lint debt and a build that lingers after chunk rendering.

## [2026-10-13] - Shloka River sidebar/audio rhythm audit; Symbol Mountain Flower Journey live-during-VO fix
**Touched:** src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx, Scene2/SuryakotiBankSimplified.jsx, Scene3/NirvighnamChantSimplified.jsx, scene4/SarvakaryeshuChantSimplified.jsx, scene4/SarvadaGame.jsx, scene4/SarvakaryeshuGame.jsx, src/zones/symbol-mountain/scenes/modak/FlowerJourneyGame2.jsx.
**Changed:** (1) Shloka River side rail now keeps earlier earned words active in later/current scenes, including Scene 1 game 2 Mahakaya, Scene 2 Suryakoti/Samaprabha, Scene 3 Nirvighnam/Kurumedeva, and Scene 4 Sarvada/Sarvakaryeshu, even for older saved progress where `unlockedApps` could be stale. (2) Sarvada search now becomes tappable while intro/setup VO is still playing; finding the symbol cancels pending search prompts. (3) Sarvakaryeshu card choices are live while the setup VO speaks; picking a card stops the VO. (4) Audited the other Shloka River games: Vakratunda, Suryakoti, Samaprabha, Nirvighnam, and Kurumedeva already let real actions proceed while VO plays; remaining gates are hint/teaching timing or intentional sequence locks. (5) Audited About Me Hut and Symbol Mountain for the same pattern. About Me Hut's live scenes looked sorted; Symbol Mountain's Flower Journey had Bush/Branch/Marsh actions gated by intro-done flags, so those controls now accept input during VO and cut the VO on real action.
**Audio rule confirmed:** Shloka River completion rhythm should be syllables -> full word once -> success VO -> card reveal -> affirmation VO. Full-word replay should be child-requested only, not automatic between success and affirmation.
**Verified:** Build reached transform/rendering with no new code errors; existing unrelated warnings remain (duplicate object keys in co-reg components / GuidedExperienceScene and unresolved runtime image refs for `ganesha-small.png` / `mooshika-small.png`). The build process lingered after rendering chunks and was stopped manually. Not browser-tested after the final Symbol Mountain patch.
**Open:** Browser/tablet pass still needed for Sarvada, Sarvakaryeshu, Flower Journey Bush/Branch/Marsh, and the side rail active-state cases. Existing unrelated edits in the touched Shloka River wrapper files were preserved, not reverted.

## [2026-10-12] — Symbol Mountain finished: Pond, Ears, Sacred Assembly fixes; checklists archived
**Touched:** pond/PondSceneSimplifiedV4.jsx, lib/components/feedback/GestureDemo.jsx, lib/config/SceneResetConfigs.js, tusk/EarsSoundMatchGame.jsx, final scene/SacredAssemblySceneV8.jsx, src/dev/stillToTestChecklists.js, TEST_CHECKLISTS.md (commits e41468d5, b3e9d3ce, ec4aa42a).
**Changed:** (1) Pond: lotus success line only counts as done if the line really played (leaving mid-line no longer skips the replay); Play Again resets the flags Pond draws from plus local visuals; layout debug shows draggable dots for hand cues, new `rockCue`, reeds swipe lengthened past the 68px threshold; GestureDemo gained opt-in `anchor="fingertip"`; lotus wake glow centred on the hit zone. (2) Ears: fresh-start intro flag set when its timer fires (StrictMode), voice callbacks ignored after unmount, cancelled lines not treated as finished. (3) Sacred Assembly: Play Again clears fireworksFinished/sceneCompleteVOFinished so the completion modal does not re-open.
**Verified:** Madhurima tested; all four Symbol Mountain scenes signed off. Symbol Mountain still-to-test lists removed.
**Open:** Tab switch / F5 / voice-off / slow-load rows never run in any scene. Same shared-reset gap (config missing the scene's real flags) may exist in other scenes using useSceneReset.

## [2026-10-12] — Symbol scene: Eyes Continue voice spill, opening VO after Let's Explore
**Touched:** src/zones/symbol-mountain/scenes/tusk/EyesPopUpGame.jsx, src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx (commit 6321e90a).
**Changed:** (1) Eyes game: `speakFallback` treated a cancelled/interrupted utterance (`onerror` 'canceled'/'interrupted') as finished, so Continue chained "Now find the mango/feather" over a cut-off found line and saved the success line as heard; a line ending after the game unmounted did the same. Now a cancelled line does not advance, and callbacks are ignored once the game has unmounted (`aliveRef`, StrictMode-safe). (2) The opening modal's Let's Explore only stops Web Speech and DOM `<audio>`; the scene's own 'opening' line runs through the Ganesha voice engine and kept playing into the scene. The Symbol scene's `onStart` now calls `stopSpokenVoice()`. Same cause class as the Flower Journey fix (KNOWN_PITFALLS: cancelled speech reported as finished).
**Verified:** esbuild syntax check OK. Not browser-tested; Madhurima to re-test Continue between "feather found" and "mango found", and tapping Let's Explore mid-voice. Ears game freeze reported earlier is working now; its likely StrictMode cause (fresh-start path sets `introStartedRef` before the timer, EarsSoundMatchGame.jsx ~721) was NOT changed.
**Also:** Audited the other live scenes' Let's Explore handlers by reading the code: Sacred Assembly had the same gap (its opening line runs through the Ganesha voice engine); `onStart` now calls `stopGaneshaVoice()`. All others already stop their voice or only have the modal's own Web Speech line; Finale is probably fine (inferred, not confirmed).
**Open:** The shared OpeningModal still does not stop the Ganesha voice engine (the `ganesha:stop-all-audio` event it dispatches has no listener); each scene must do it. Sacred Assembly fix not browser-tested. Not pushed.
**Note:** commit cdf0e753 also contains another session's uncommitted Sacred Assembly final-celebration edits (new `FINAL_CELEBRATION_VISUAL_DURATION_MS`; closing VO now plays `finalAlwaysWithYou` right after `finalYouFoundAll`, then a 1s hold before the completion modal, replacing the 700ms gap and the `fireworksFinished` wait). They were swept in by `git add` of the whole file; Madhurima chose to leave the commit as is. Look there if that celebration timing needs reverting.

## [2026-10-12] — Modak Flower Journey: Continue replays a cut-off success line
**Touched:** src/zones/symbol-mountain/scenes/modak/FlowerJourneyGame2.jsx (commit 31e112a0), src/dev/stillToTestChecklists.js.
**Changed:** `flowersSuccessDone` was saved even when the child left mid-line: (1) cancelled speech fired `onerror`, which `speakAsync` treated as "finished"; (2) the line kept speaking after the scene unmounted and its `onend` then saved the checkpoint. `speakAsync` now resolves `true` only on a natural end (`false` on error/cancel/superseded) and the bush/branch/marsh success checkpoints (2/4/6) save only on `true`; `onSuccessDoneRef` is cleared on unmount. Continue now replays a cut-off success line, and skips it when it had finished.
**Verified:** Madhurima re-tested: rows 1 and 3 pass (plus rows 2, 5, 6, 7 passed earlier); rows removed from the Modak still-to-test list. esbuild syntax check OK.
**Open:** Row 4 (leave within 1s of the bush solve) left FAIL; Madhurima said to leave it, interpretation unconfirmed. Rows 8-11 (tab switch, F5, voice off, blank Continue) NOT RUN. Not pushed.

## [2026-10-12] — Symbol card popup: single Done action
**Touched:** src/zones/symbol-mountain/shared/components/SymbolCardModal.jsx, src/zones/symbol-mountain/shared/components/SymbolCardModal.css.
**Changed:** Removed the top-right X and the "Tap anywhere to close" affordance from the Symbol Mountain symbol popup card. The card now uses one explicit bottom action labeled `Done`, matching the fact that this popup dismisses the reflection card rather than advancing the child to a new scene step. Backdrop tap no longer closes the popup, so the child's flow is read/hear takeaway -> Done.
**Verified:** Focused eslint on `SymbolCardModal.jsx` passed.

## [2026-10-12] — Dev unlock, CSS clash check, Suryakoti freeze, Mahakaya resume line, pitfalls doc
**Touched:** lib/utils/devUnlock.js (new), main.jsx, pages/CleanMapZone.jsx, lib/components/zone/ZoneWelcome.jsx, scripts/check-css-clashes.cjs (new), package.json, CLAUDE.md, docs/KNOWN_PITFALLS.md (new), shloka-river Scene1/VakratundaGroveSimplified.css, scene4/SarvakaryeshuGame.css, Scene1/MahakayaRescueGame.jsx, Scene2/SuryakotiBankSimplified.jsx, Scene2/components/SuryakotiGame.jsx, dev/continueChecklists.js.
**Changed:** (1) Dev-only `?unlockall=1` opens every zone and scene and shows the checklist panel (never active in a production build). (2) CSS: Sarvakaryeshu's unused `stageHintGlow/Pulse` keyframes were hijacking Vakratunda's `.hint-glow` (Kurumedeva's elephant jumped and glowed as a rectangle); renamed to `sarva*` / `vak*`. New `npm run check:css` (scripts/check-css-clashes.cjs) lists animation names defined in several files with different content (86 remain, many in old files); CLAUDE.md now forbids unprefixed global animation/class names. (3) Mahakaya: Continue with 1-3 logs no longer replays the full intro (1 log: "Keep adding logs to the raft"; 2-3: "Drag the next log"). (4) Suryakoti: the bunny-hop effect in SuryakotiGame re-ran on every wrapper re-render, cancelling its hop timers while doneAnnouncedRef blocked the retry, so the scene froze after the success voice in normal play; the effect now depends on phase only and uses callback refs. The duplicate reveal effect in the wrapper no longer depends on the whole sceneState/sceneActions. (5) docs/KNOWN_PITFALLS.md: 12 recurring bug classes (StrictMode flag-before-timer, first-instant speech, cancel-then-speak, unstable effect deps, counters, resume overwrites, save-at-solve, autosave, global CSS clashes, shared-code ripples, mixed commits, tooling). (6) Voice no longer spills onto Zone Welcome: Suryakoti (Samaprabha) and Sarvakaryeshu wrappers get abortAllVoice() (detaches the in-flight utterance callbacks before cancel) for the zone badge, scene-complete Continue and unmount; stopAllVoice stays cancel-only because it is handed to the games as their stopVoice. Not browser-tested.
**Verified:** vite build OK. Madhurima confirmed the Suryakoti freeze is fixed. NOT verified by me: Vakratunda/Kurumedeva/other `.hint-glow` users after the keyframe rename, the Mahakaya resume lines, dev unlock on a clean profile. SuryakotiGame.jsx also carries the other session's uncommitted 7s failsafe.
**Open:** 86 CSS animation-name clashes remain (fix in small batches, start with live scenes); BeatPlayerGame.test.jsx cannot run (jest vs no local runner); Shloka River per-scene success-line work continues in the other session. Nothing pushed.

## [2026-10-12] - Kurumedeva, Nirvighnam, Sarvakaryeshu, Sarvada, Samaprabha, Finale Continue fixes (from the Continue checklists)
**Touched:** Scene3/KurumedevaGame.jsx, KurumedevaGame.css (c4aac087); Scene3/NirvighnamGame.jsx, NirvighnamChantSimplified.jsx (68c69acb); scene4/SarvakaryeshuGame.jsx, SarvadaGame.jsx (3c889cd8); Scene2/components/SamaprabhaGame.jsx, SuryakotiBankSimplified.jsx, dev/continueChecklists.js, DECISIONS.md (8d383ddd, 07fb32e3); scene5/ShlokaRiverFinale.jsx, symbol-mountain final scene/SacredAssemblySceneV8.jsx (181440b4, 1f76743d)
**Changed:** (1) Kurumedeva plank instruction VO was fired on mount on Continue (before the scene was live), dropped, and flagged as played so it never retried; it now waits for isActive/introComplete/!isPaused/play phase. (2) Kurumedeva hint glow/pulse: other scenes define global `@keyframes stageHintGlow`/`stageHintPulse` (Sarvakaryeshu: no translate, box-shadow) that overrode ours, so Elephant/Monkey jumped by half their size and glowed as a rectangle; renamed to kuruHintGlow/kuruHintPulse and scoped to `.kuru-friend`; plank slot glow is now a steady soft halo. (3) Nirvighnam #5: the last obstacle (reeds) never checkpointed, so leaving during the swim / "nam" / word / success line replayed the reeds; it now saves obstaclesCleared 3, the game seeds all three cleared and runs the normal swim -> word -> success line -> card sequence. (4) Sarvakaryeshu #5 / Sarvada #10 (same cause): progress was saved only after the long reveal/voice sequence, so a quick leave replayed the card / time of day; now saved at the correct answer / the find, and a saved count equal to the total (last card, night) seeds the game as finished and runs the normal ending (`runEnding`: word + success line; `runFinal`: boat + word + success line). (5) Samaprabha is now a per-clue beat (supersedes the whole-game note, Samaprabha only; DECISIONS 2026-10-12): `cluesRevealed` 0-4 + `cluesVoDone` saved with checkpoint() at each hold; Continue lights N syllables, fades N shadows, starts at clue N+1 with no intro line, replays the last clue's line only if cut off (clue 1's line includes "find another"; if it finished, the "find another" prompt still plays); N=4 resumes into the ending; a half-filled hold restarts empty. Suryakoti checklist rows updated; Suryakoti checklist run 13 pass, 0 fail. (6) Shloka River Finale (checklist #2 fail): a saved `introDone` flag (false at Start, true when the opening show ends); Continue with 0 boats restarts the opening show if it was cut off, otherwise shows the board at once and plays "choose the first symbol boat" (not the target word's audio, which would give the answer away). 1+ boats unchanged. (7) Zone badge hidden during the zone-completion fireworks/orbs in the Finale (`showOrbsCelebration`) and Sacred Assembly (`isCelebrationRunning`).
**Open:** Not pushed; Nirvighnam reeds resume and Kurumedeva plank VO/glow not re-run through the full checklist (#14, #16-19 NOT RUN). Same global `.hint-glow`/`stageHintGlow` name clash can hit Sarvada, Sarvakaryeshu, Vakratunda (Pond already scopes it). Nirvighnam resume replays the swim + word + success line but not the "nam" syllable; Sarvakaryeshu/Sarvada last-item resume replays the whole ending (boat for Sarvada). Sarvakaryeshu #5 / Sarvada #10 not re-tested; Sarvakaryeshu/Sarvada checklist #14, #16-19 NOT RUN. Finale: only the 0-boats cases were re-tested by hand; checklist #9-15 NOT RUN. Samaprabha: #4 (2 clues revealed) and #15-18 NOT RUN, the #7 "find another" fix is untested; the word "samaprabha" plays in the game ending and again on the reveal card (existing shared design in every scene, kept; Madhurima checking). Failed vite build output seen once (rollup stack trace, cause not read); esbuild syntax check passes on the touched files.
## [2026-10-11] - Zone Welcome: persisted active scene, one-visit return focus, Continue/Play Again, Continue Adventure fix
**Touched:** lib/utils/zoneNavigationState.js (new), lib/components/zone/ZoneWelcome.jsx, App.jsx, lib/components/navigation/CleanGameWelcomeScreen.jsx, ZoneWelcome.css (committed as-is, edited outside this session).
**Changed:** Active scene (unfinished scene the child entered, `gmb_active_scene_<profile>_<zone>`, localStorage) is set in App whenever a scene opens by any route and drives the featured card + journey "In progress" marker; featured = browsed > active > progression. Active means status is not `completed` (getSceneStatus already holds each scene's completion rule; a mid-replay reads in-progress). Return focus (sessionStorage, one visit): set on scene completion and on zone-badge exit from a finished scene, seeds the temporary featured card only, cleared for Home/Map/next scene. A finished active scene is shown once with Play Again, then its record is cleared. Featured CTA: Continue + ↻ for active/in-progress, Play Again for completed, Start for available. Play Again (`mode: replay`) now also clears `replay_session_*`, which was reloading old progress. Continue Adventure: final-scene with all 8 symbols placed counts as complete even with a stale `final_fireworks` flag (it resumed into a frozen scene); lands on the map. Commits 6c9c45ed, ac31eca3, 8f1bf7f0, ced054b4, 2d185251 on staging.
**Causes -> fixes found while testing:** (1) Finished scene 4 kept Continue + replay instead of Play Again: my own "finished" check only read completed/phase/showingCompletionScreen, but Sacred Assembly counts as done via 8 placedSymbols/stars, so it stayed active. Fix: active = getSceneStatus is not `completed` (single source of truth). (2) Zone badge on a completion screen showed no return focus: it calls onNavigate('zone-welcome') directly and skips handleSceneComplete. Fix: handleNavigate('zone-welcome') detects a finished session and sets it; a finished active scene also seeds it on Zone Welcome mount. (3) Pond showed Start after play, Next Adventure never made it active: that route skips Zone Welcome. Fix: App marks a scene active whenever it opens, by any route. (4) Play Again behaved like Continue: replay cleared temp_session_* but not replay_session_*, which status and scenes prefer. Fix: also clear replay_session_*. (5) Continue Adventure opened a frozen scene 4: stale `final_fireworks` flag forced a fireworks resume although all 8 symbols were placed. Fix: 8 placed symbols = completed, goes to the map. (6) White circle and faded CTA over the card: `.cards-wrapper::after` halo (z-index 1) painted over the focus-journey container, which had a transform but no z-index. Fix: z-index 2 on `.focus-journey-layout` and `--phone`. Not a bug: the `?checklist=1` view looked like a reset because it uses its own `gametest_` storage with no profile. All six locked in DECISIONS.md.
**Open:** Not pushed. Pond showed Start after play because getSceneStatus did not count rock progress as in-progress (old, untouched). Return focus could linger if a scene calls `onNavigate('home')` before `onComplete` (shared celebration modal is fine). ZoneWelcome.css only has `.tablet-featured-card` rules but the JSX emits `zone-featured-card`; check if the corner-squashed featured card returns. Testing in `?checklist=1` uses a separate `gametest_` storage sandbox with no profile.
## [2026-10-10] - Suryakoti: syllable thresholds 25/50/75/95%
**Touched:** SuryakotiGame.jsx
**Changed:** ZONE_CLEAR 0.42 per band replaced by SYLLABLE_AT [0.25,0.5,0.75,0.95] of the whole canvas; hint 'almost there' uses the same fraction. Measured lit at 26/48/72/95% cleared.
**Open:** slow-pace listen on tablet.
## [2026-10-10] - Mandala: one symbol at a time, line finishes before next symbol; no repeated scene-complete line
**Touched:** lib/components/celebration/InnerMandala.jsx, lib/utils/speakWithRetry.js (new), NewModakSceneV7.jsx, SymbolMountainSceneV3.jsx (Tusk), PondSceneSimplifiedV4.jsx, VakratundaGroveSimplified.jsx, SuryakotiBankSimplified.jsx, NirvighnamChantSimplified.jsx, SarvakaryeshuChantSimplified.jsx, DECISIONS.md.
**Changed:** InnerMandala has an opt-in `waitForVoice` prop (all 7 mandala scenes pass it): symbol i flies in and glows, its petal line plays, and symbol i+1 starts only after the line calls `done` (0.5s gap, 14s safety net); auto-close starts 2.2s after the last line. The petal lines were being cut by the next symbol's timer. The extra `sceneComplete` line that played inside the Mandala after the last petal line is removed in all 7 scenes (it repeated the petal lines); River scenes still play it once on the completion screen, Modak/Pond/Tusk no longer have one. Tusk reported Eyes/Ears lines silent, Tusk line played: a cancelled-before-start line fired onEnd and advanced the sequence. `speakWithRetry` replays a line once if it ends without starting (Modak, Tusk, Pond only; Sarvakaryeshu's speech fn has no onStart so it has no retry; River Vakratunda/Suryakoti/Nirvighnam not wired yet).
**Open:** Not tested in a browser; not pushed. Retry helper is TTS scaffolding, delete when the lines become MP3s (then call `done` from the MP3 `ended` event). Pond/Tusk/Modak have no scene-complete VO at all now; decide if the completion screen needs one.
## [2026-10-10] - Syllable sequence extended to Suryakoti, Samaprabha, Nirvighnam, Kurumedeva
**Touched:** SuryakotiGame.jsx, SamaprabhaGame.jsx, NirvighnamGame.jsx, KurumedevaGame.jsx
**Changed:** Fast-interaction tests confirmed Sanskrit cut-offs in these four (Suryakoti: "keep rubbing" line and quick rubs cut sur/ya/ko; Samaprabha: pressing the next clue cut the syllable; Nirvighnam: grabbing the branch cut "nir"; Kurumedeva: plank instruction clipped "me"). Each now plays syllables in order from the previous onEnded (3.5s watchdog), touches never stop a syllable, English cues are held until it ends, final word waits for the last syllable. Re-tested: all syllables full length. Sarvakaryeshu and Sarvada tested fine, unchanged.
**Open:** tablet listening check; not pushed.
## [2026-10-10] - Mahakaya Rescue: bounded in-order syllable sequence
**Touched:** zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx, DECISIONS.md.
**Changed:** Mahakaya's syllables no longer clip each other. Placement/highlight stay instant; the 4 syllables' audio plays one at a time, each starting from the previous one's real end (3.5s watchdog); the raft crossing + full word + completion VO start only after "ya" ends (and not earlier than the original +2.0s); grabbing a log no longer stops a speaking syllable; English cues (first-log "keep adding", hint ladder, wrong-drop lines) are held or skipped while Sanskrit plays. Tested at relaxed / quick / very quick paces in the real-audio harness: all syllables heard in full and in order, no overlaps, word starts 1ms after "ya" ends (2.05s / 2.9s / 5.9s after the last log). Other Shloka games untouched.
**Open:** In the extreme "all four logs in 2s" case the finish waits ~6s for the speech (inherent to letting every syllable finish); tablet listen. Not run on a real tablet.
## [2026-10-10] - `place` dropped (not held) during Sanskrit; Mandala chime removal confirmed
**Touched:** lib/audio/sfx.js, dev/SoundLab.jsx (test text only), DECISIONS.md. (The Mandala change in InnerMandala.jsx was made earlier today, see the entry below.)
**Changed:** `place` is now dropped while a syllable/word is speaking, exactly like `tap`/`select`/`softWrong`; the hold-and-replay code (`DEFER_*`, `_deferred`, `flushDeferred`) was deleted from `sfx.js`. Sound Lab "Sanskrit guard" test text updated to match. Tested in Mahakaya (real-audio harness): attach with no Sanskrit = `place` plays; a second attach during "ma" = dropped, nothing late afterwards. Mandala: the chime before each symbol's voice-over stays removed (no other Mandala sound exists).
**Open:** Mahakaya still clips "ma" when logs are placed ~1.4s apart (existing behaviour; decision pending, see DECISIONS.md). Not committed (no instruction this time): InnerMandala.jsx, sfx.js, SoundLab.jsx, soundUsage.generated.json, DECISIONS.md, CHANGELOG.md.
## [2026-10-10] - Mandala: chime before each symbol's voice-over removed
**Touched:** lib/components/celebration/InnerMandala.jsx, dev/soundUsage.generated.json (regenerated), DECISIONS.md.
**Changed:** Removed the `playCardRevealChime` call (and its import) that fired as each earned symbol was highlighted, just before its voice-over. Nothing replaces it; glow, timing and the voice sequence are unchanged. No scene has a separate Mandala completion sound (audited all six), so nothing else changed. Shared component, so every scene's Mandala is affected. Verified in `mandala-capture.html`: highlights still appear at about 2s and 3s and the page requests no SFX file; calling the old chime by hand does request `sfx-chime.mp3`, so the check can see it.
**Open:** Not played with the real VO inside a scene (only the Mandala test page); not committed (no instruction to). The usage list in the Sound Lab no longer shows the Mandala as a sound user.
## [2026-10-10] - Vakratunda stuck-help guard; audio system committed for the tablet listen
**Touched:** zones/shloka-river/scenes/Scene1/VakratundaRescueGame.jsx (guard only; the syllable sequencer was written by a parallel session and is unchanged), DECISIONS.md. Committed together with the verified audio work of the last two days (see the two earlier entries today and the 2026-10-09 audio entries): lib/audio/{sfx,sfxNames,ambience}.js, AudioService, useGameSounds, useVoiceGuidance, SyllableHighlight, useWarmSanskritAudio (new), Mahakaya/Vakratunda/Finale/Pond/Obstacle Remover scene edits, the two welcome screens' ambience wiring, soft-wrong wavs, and the Sound Lab files and scripts.
**Changed:** The once-per-game stuck-help voice line is held while Sanskrit is playing/queued and spoken only if the child is still stuck when the sequence ends, else discarded. Verified in the harness (held then spoken after "tun"; discarded when the child moved on). Syllable sequencer NOT extended to other games (decision).
**Open:** Final tablet listen for Vakratunda (and Pond). The engine still holds/replays `place` outside Vakratunda. Rebuild sound-source-bundle.zip / sound-lab-export.zip if re-shared. Other sessions' unrelated edits were left uncommitted: ZoneWelcome, EarsSoundMatchGame, and the six other Shloka games' `useWarmSanskritAudio` imports.
## [2026-10-10] - Vakratunda syllable sequencer reviewed, re-tested and recorded
**Touched:** zones/shloka-river/scenes/Scene1/VakratundaRescueGame.jsx (written by a parallel session; this session reviewed it, did not edit it), DECISIONS.md.
**Changed:** Syllables now play through a bounded in-order sequence (max 4, one at a time, each to the end) while the frog/highlight stay instant; the reunion starts when "da" ends, then the 1.1s cue and the full word; `place` is dropped (not deferred) if a syllable is playing or queued; 3.5s watchdog per syllable. Independent real-audio-harness test at 250/400/800 px/s: order va > kra > tun > da > word, all heard in full, no overlaps, one `place`, reunion right after "da". (My first run here was a rig error: this tab's window was 1280x720, so my pixel route missed the water; fixed by expressing the route as stage fractions.)
**Open:** Other Shloka scenes keep the old 320ms stagger and can still cut syllables; the engine still holds/replays `place` (Mahakaya); stuck-help English lines can cut a syllable; tablet listen. See PENDING in DECISIONS.md. Not committed by me.
## [2026-10-10] - Wooden tap on the 3rd frog bump, syllable timing fix, finger-speed test, Finale played through
**Touched:** lib/audio/sfx.js, lib/audio/sfxNames.js, dev/SoundLab.jsx, dev/soundUsage.generated.json, zones/shloka-river/scenes/Scene1/VakratundaRescueGame.jsx, DECISIONS.md.
**Changed:** (1) 3rd bump now plays the approved wooden tap (`softWrong`); the `softWrongTwoNote` role and its file copy were removed (copy kept in the session scratchpad). (2) Fixed a bug from the earlier beat change: previous syllable was cut at band-crossing time while the next started 450ms later, and the final "da" cut "tun" early; every syllable now has the same 450ms offset and `stopVoice` runs inside the delayed callback. (3) Finger-speed test (real-audio harness): quick movement still cuts syllables 1-3 (details in DECISIONS.md PENDING); "da" and the full word always play whole. (4) Finale played through in the real-audio harness: wrong pick = tap + wooden tap (no Sanskrit playing); 8 correct words = one boat tap then the word alone, no sparkle/chime incl. the final word; one celebratory sparkle ~5s later clear of Sanskrit; recital played with no sound effects; no SFX started while Sanskrit was playing anywhere in the run.
**Open:** Syllable queueing (recommended) and the late-`place` overlap are undecided; tablet listen still to do; sound-source-bundle.zip and sound-lab-export.zip are stale. Not committed by me.
## [2026-10-09] - Sound Patch v2: soft-wrong wooden tap, Vakratunda bump/reunion fixes, Pond duplicate, Finale chimes
**Touched:** lib/audio/sfx.js, lib/audio/sfxNames.js, public/audio/sfx/sfx-soft-wrong.wav, public/audio/sfx-role-mapping-2/sfx-soft-wrong.wav, public/audio/sfx/sfx-soft-wrong-twonote.wav (new), zones/shloka-river/scenes/Scene1/VakratundaRescueGame.jsx, zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx, zones/shloka-river/scenes/scene5/ShlokaRiverFinale.jsx, dev/SoundLab.jsx, DECISIONS.md.
**Changed:** (1) Wooden tap installed as `softWrong` (level 0.55); dropped (never queued) during Sanskrit. (2) Vakratunda: wobble on every bump; the two-note plays once on the 3rd distinct failed attempt, resets after real progress (new role `softWrongTwoNote`, +8 dB copy of the supplied file). (3) `frogReunion` cue capped to 1.1s with a fade (`maxMs`/`fadeMs`); the full word starts 1.16s after it. (4) Pond: removed the duplicate second `powerUnlock` (same achievement as the first). (5) Finale: removed the sparkle on each word placement and the chime on the final word (the word audio is the reward). Audit of the other Shloka scenes: their chimes are welcome-ended and reveal-card chimes, not on syllables/words, so kept. (6) Tested in the real-audio harness at normal pace: bump counting (plays once, on attempt 3), place then syllables, reunion cue ends before the word, Pond unlock once, Soft Wrong silent during Sanskrit.
**Open:** Not listened to on a tablet (soft-wrong levels are estimates from measurements). Finale change verified by code/compile only. See PENDING in DECISIONS.md. sound-source-bundle.zip and sound-lab-export.zip are stale. Not committed by me.
## [2026-10-09] - SFX audio patch integrated (GMB_Sound_Minimal_Patch.zip) and tested in the game harness
**Touched:** lib/audio/sfx.js, public/audio/sfx/sfx-soft-wrong.wav, public/audio/sfx-role-mapping-2/sfx-soft-wrong.wav, dev/SoundLab.jsx (idleHint label only), DECISIONS.md.
**Changed:** (1) Patch read first (4 files, no unsafe paths); the patched sfx.js differed from the live one only by the 3 stated edits, applied as targeted edits (now byte-identical to the patch). (2) `idleHint` silent; `discovery` 0.37 -> 0.30; reward roles dropped (not deferred) while a Sanskrit syllable/word speaks. (3) New gentle two-note `soft-wrong` WAV installed in both folders (originals backed up in the session scratchpad). (4) Tested in the browser: engine rules (all as specified), Pond (Trunk/Lotus) through to completion, and Vakratunda Rescue with real audio (syllables, place, softWrong, reunion).
**Open:** See the PENDING entry in DECISIONS.md: new soft-wrong is ~20 dB quieter than the old file and is not covered by the Sanskrit guard; Vakratunda's reunion chime (3s) starts 2ms before the full word and plays under it; softWrong repeats ~every 0.5s against an obstacle; `GMB_Soft_Wrong_Wooden_Tap.wav` supplied but not installed. Not listened to by ear. The harness has no preload, so its first plays use synth stand-ins; the real app preloads at start. sound-source-bundle.zip and sound-lab-export.zip are now stale (rebuild if re-shared). Not committed by me.
## [2026-10-10] - Shloka River Sanskrit audio audit + fixes for syllables that sometimes didn't play
**Touched:** zones/shloka-river/shared/SyllableHighlight.jsx, lib/hooks/useVoiceGuidance.js, lib/hooks/useWarmSanskritAudio.js (new), the 8 Shloka River games (Mahakaya, Vakratunda, Samaprabha, Suryakoti, Kurumedeva, Nirvighnam, Sarvakaryeshu, Sarvada), DECISIONS.md.
**Changed:** (1) Audit: all 8 games call `playSyllable` per syllable and `playWord` at the end; all 8 word MP3s and 31 syllable keys exist on disk with no duplicate clips. (2) Fix: `SyllableHighlight` used to clear pending syllable timers on every `litCount` increase, so a fast second increment dropped the first syllable (lit but silent, timing-dependent, seen in Suryakoti). It now queues syllables 320ms apart and only clears on reset/unmount. (3) Fix: `playSyllable`/`playWord` swallowed every `AbortError` and logged `NotAllowedError` without a clean release; deliberate stops (`stopVoice`, hidden tab) stay silent, unexpected aborts and `NotAllowedError` now warn and fire `onEnded` once. (4) New `useWarmSanskritAudio` fetches a word's syllables + full word once per session (also fills the SW audio cache); replaces Vakratunda's inline warm-up and is called in all 8 games.
**Verified:** vite build OK (exit 0); eslint shows no new findings in the touched files. NOT verified by ear or in a browser.
**Open:** (a) Play Suryakoti and one more scene with fast taps; the console should warn if a clip is cut off or blocked. (b) Not fixed: any scene VO line that starts while a syllable is playing still cuts it off (every `onSyllableLit` calls `stopVoice()` first). (c) `syllables/kurume -kuru.mp3` has a space in its name; renaming is safer. (d) Not committed; `useVoiceGuidance.js` also carries earlier uncommitted SFX edits.
## [2026-10-09] - Home map: zone hierarchy, new River art, oval tap areas, phone recomposition
**Touched:** pages/CleanMapZone.jsx, pages/CleanMapZone.css, public/images/map/shlokariver-new.webp (new), lib/components/navigation/CleanProfileSelector.jsx. Commits: bd51aac7 (checkpoint of earlier work), 19a9a5fe, dcf23bd2 on staging. Not pushed.
**Changed:** (1) Four map states on all devices, derived from progress (`PRIMARY_MAP_JOURNEY` = Modak, River, Lodge): CURRENT (scale 1.10, big label), NEXT (River scale 0.84, smaller label), LATER real zone = Lambodara Lodge (scale 0.92, 72% opacity, small quiet label + lock badge), WIP = Lotus Square / Tusk Treehouse (faded, no label, no lock, no tap; they are `coming-soon`, not locked). Completed zones keep a small label. (2) New Shloka River art replaces the old wide scene; a saved `gmb_map_zone_art` river entry is deliberately ignored so the new asset shows. (3) Tap areas are ovals sized to each landmark (Modak, River cave+falls, Lodge); the landmark images no longer take taps (`pointerEvents: none`), so the ovals are the real hit areas. Locked zones are still tappable (buzz) with no hover lift. (4) Phone landscape recomposed: new `PHONE_MAP_ZONE_ART` / `PHONE_MAP_OVERLAYS`, hierarchy label sizes, grass/flower props hidden (`map-decor-prop`). (5) Applied Madhurima's pasted tablet layout (Modak, River 59.4/58.4 74x104, Lotus, Treehouse), `MAP_PROPS` (29 -> 16) and the Modak title position. (6) Fixed a stray `*/}` shown on the create-profile screen (duplicated comment lines in CleanProfileSelector.jsx, left by the welcome-mute removal).
**Open:** (a) Tap ovals are fixed percentages, not tied to the art values; they need re-checking if the art moves or a zone's scale changes (current 1.10 vs next 0.84). (b) Phone ovals were sized from a headless screenshot, not tapped on a real device. (c) Dev buttons (Test Daily Dare / Test Intro Story / Game Test / Edit Map) still show on the map and crowd phone; production visibility not decided. (d) Shloka River label overlaps the top of the cave on tablet. (e) Lodge lock badge sits on the house on phone. (f) Portrait phone shows only the "turn sideways" prompt, so no portrait map was checked. (g) Welcome-screen, sound-lab and audio files were left uncommitted.
## [2026-10-09] - SFX + ambience audit, one shared SFX engine, one ambience player, Sound Lab
**Touched:** lib/audio/sfx.js (new), lib/audio/sfxNames.js (new), lib/audio/ambience.js (new), lib/services/AudioService.js, lib/hooks/useGameSounds.js, lib/hooks/useVoiceGuidance.js, lib/components/navigation/MainWelcomeScreen.jsx, CleanGameWelcomeScreen.jsx, pages/CleanMapZone.jsx, zones/about-me-hut/enjoy/ObstacleRemoverGame.jsx, zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx, VakratundaRescueGame.jsx, dev/SoundLab.jsx + soundLabMain.jsx + sound-lab.html (new), dev/soundUsage.generated.json (new), scripts/sound-usage.mjs (new), package.json (`sound-usage` script), dev/README.md, DECISIONS.md.
**Changed:** (1) Audit found two parallel SFX systems (`AudioService`/Howler vs `useVoiceGuidance.playSfx`/HTMLAudio) so the same action sounded different per scene (e.g. Pond "chime" = success, About Me Hut "chime" = sfx-chime), sparkle+chime stacked on every right answer, `soft-wrong` and `emotional-glow` are the same file, and two different `sfx-tap.mp3`. (2) New `sfx.js`: scenes ask for a ROLE; one file/level/priority per role; honours Settings; ducks 30% under VO; one reward at a time (400ms window, stronger replaces weaker); tap guard; synth fallback. Both old systems now delegate to it and every old name (playChime, playGlow, 'success', 'error' ...) aliases to a role, so no scene needed rewriting. (3) Sanskrit safety net: while a syllable/word speaks, tap/select/idleHint are dropped and `place` is held until it ends (`sfx.guardAudio` in playSyllable/playWord). (4) New `ambience.js`: one audio element for welcome/home/map/scene music (no stacking), cross-fade or glide, Settings switch, VO duck (0.5), tab-hide pause, autoplay unlock, `release()` ownership token. Replaced four copies of the same fade/visibility code. (5) `idleHint` plays before the hook's spoken idle hint; `place` wired to the Obstacle Remover plate drop, Mahakaya log attach (was the `correct` chime), and Vakratunda lily pads (syllable now held 450ms after the pad). (6) Sound Lab (`/sound-lab.html`, dev only) + `npm run sound-usage`: hear every sound, one-click rule tests incl. the Sanskrit guard, ambience readout, and a per-sound list of the live scenes that use it.
**Open:** Not listened to on a real scene by ear (Sound Lab and engine rules were verified in a browser; Mahakaya/Vakratunda timing not played). `softWrong` still uses a copy of the emotional-glow file; `select` and `zoneComplete` borrow existing files; pick the canonical `sfx-tap.mp3`. First-nudge `idleHint` not yet wired into each scene's own L1/L2/L3 hints. Shloka syllable/word audit (PENDING in DECISIONS.md). Dead code not deleted (lib/utils/SoundManager.js, SoundEffects.js, old scene backups). Not committed by me; an auto-commit script and other sessions also committed these files.
## [2026-10-09] - Wrapper VO audit, all 13 live scenes
**Touched:** SymbolMountainSceneV3.jsx, NewModakSceneV7.jsx, PondSceneSimplifiedV4.jsx, VakratundaGroveSimplified.jsx, SuryakotiBankSimplified.jsx, NirvighnamChantSimplified.jsx, SarvakaryeshuChantSimplified.jsx, Familytreegame.jsx, Favoritefoodgame.jsx, ObstacleRemoverGame.jsx, MyIndianStoryGame.jsx, lib/config/content/voiceGuidance.js, build_vo_handoff_v2.py, VO_Artist_Handoff_v2.pdf (regenerated), DECISIONS.md.
**Changed:** (1) Audited each scene's parent/wrapper VO against the handoff (rule now LOCKED in DECISIONS.md). Sacred Assembly and the Shloka River finale needed no change. (2) Scene-complete line no longer plays over the fireworks: it now plays inside the Mandala, right after the last petal line, in Modak, Pond, Symbol, and Shloka River 1-4 (Mandala autoCloseMs +5500). (3) Removed dead VO entries nothing played: unused keys in the Modak/Symbol/Shloka River 1-4/Favourite Food/Dreams/My Indian Story wrappers, ten finale entries and 28 Family Tree entries (incl. the 11 name-audio entries) in voiceGuidance.js. (4) Handoff corrected to what the app plays: Shloka River 2 power-reveal lines are 'I can find hope inside me.' / 'I can see what is really there.'; Family Tree unspoken rows removed and 'Tap anywhere to close.' added; Dreams cheers and kind-action words added; My Indian Story tapped-name list and first idle hint added. (5) Two stale Family Tree fallbacks aligned to the live lines. (6) DECISIONS.md: VO audit scope LOCKED; Ganesha Home first idle hint 'Move the magnifying glass around the map.' LOCKED as spoken.
**Open:** Mandala timing checked by speaking the lines in the browser (2.4-3.5s to spare in all 7 scenes) but not by playing the scenes. Re-check on a slow device voice. Not committed. Many files also carry earlier uncommitted edits.
## [2026-10-09] - Voice mute moved out of scenes: one flag, Home + Parent Dashboard
**Touched:** lib/utils/voiceMute.js (new), lib/components/ui/HoldMuteButton/HoldMuteButton.jsx (new), lib/hooks/useAudioPreference.js, pages/CleanMapZone.jsx, lib/components/navigation/ParentDashboard.jsx, the 13 live scene files (AudioToggle render commented out), CLAUDE.md, DECISIONS.md.
**Changed:** (1) One flag, `ganesha_audio_enabled` ('false' = muted), voice only. `utils/voiceMute.js` is the single read/write/subscribe helper; `useAudioPreference` now follows it live. (2) Home (CleanMapZone) has a hold-~1s-to-mute button with a progress ring; a plain tap while unmuted does nothing, a tap while muted unmutes. (3) Parent Dashboard Settings > Voice now reads/writes the same flag (before, it wrote `gmb_parent_sound_voice`, which nothing read); the two stay in sync both ways, and an old Voice=off value is migrated once. (4) Home mute is voice-only: the map ambient loop, unlock chime and zone-click SFX no longer follow it. (5) Per-scene AudioToggle renders in all 13 live scenes are commented out, NOT deleted; the AudioToggle component, `handleAudioToggle`, `muteVoicePlayback` and the unmute-replay effects are untouched. VO replay button stays in scenes. If a per-scene mute is wanted later, uncomment the marked `[per-scene mute removed 2026-10-09]` lines.
**Why:** unmuting inside Calm Mooshika replayed the scene-start line over the opening modal; kids could also tap mute by accident and silence every scene.
**Also (later same day): Settings > Sound effects and Ambience are now wired.** New `lib/utils/soundPrefs.js` (isSfxOn / isAmbientOn / setSoundPref / subscribe, keys `gmb_parent_sound_sfx` / `_ambience`, '1'/'0', default on). SFX gate: `AudioService.playSfx` (every playChime/playUiTap/etc.), `useVoiceGuidance.playSfx`, and the map's unlock chime + zone-click. Ambience gate: `useVoiceGuidance.startMusic` (+ live pause/resume), the map ambient loop, CleanGameWelcomeScreen and MainWelcomeScreen ambient (these were tied to the voice toggle before; now they follow Ambience). Settings and Home update each other live. Welcome-screen toggle now writes via `setVoiceMuted`.
**Open:** (a) NOT gated by SFX/Ambience: scene-local game audio (`new Audio` for Sanskrit words, Ears instrument sounds), MooshikaRideTransition and CleanProfileSelector raw WebAudio sounds, SoundManager synth ambient (`playAmbient`, no live callers found). (b) DONE: the plain AudioToggle was also commented out (marker `[welcome mute removed 2026-10-09]`) on CleanGameWelcomeScreen, CleanProfileSelector (2 places) and MainWelcomeScreen, so Home map is the only mute; uncomment to restore. (c) Raw-TTS paths (OpeningModal, ZoneWelcome) read the flag themselves; fine until recorded MP3s replace TTS. (d) Not browser-tested by me: hold-to-mute, Settings sync, mute-then-enter-scene progression. Nothing committed or pushed.

## [2026-10-08] — Symbol Mountain: Continue resumes at the next unfinished beat
**Touched:** modak/NewModakSceneV7.jsx, modak/FlowerJourneyGame2.jsx, modak/GarlandGame3.jsx, tusk/SymbolMountainSceneV3.jsx, tusk/EyesPopUpGame.jsx, tusk/EarsSoundMatchGame.jsx, tusk/TuskBeatPlayerLive.jsx, pond/PondSceneSimplifiedV4.jsx, lib/beatPlayer/BeatPlayerGame.jsx (shared, new opt-in props), lib/config/SceneResetConfigs.js, lib/components/zone/ZoneWelcome.jsx, zones/shared/components/OpeningModal.jsx (shared), dev/continueChecklists.js.
**Changed:** Resume rule applied to Symbol Mountain (see DECISIONS). All checkpoints are written with `sceneActions.checkpoint()` (immediate, not the 1s autosave). (1) Modak: Flower Journey resumes at Bush/Branch/Marsh/belly from the saved `flowers` count (2 per beat, odd = restart that beat) via a new `initialFlowers` prop that seeds phase, flags and emotion traces; the scene no longer resets `flowers` to 0 on resume. Garland: `garlandBuilt` is saved when the build finishes and Continue opens at the carry step (`initialBuilt`). (2) Eyes: `eyesDone` (finished feather/mango, either order); Continue keeps them done and says "Now find the ..." instead of the intro. Ears: `earsRoundsDone`; after Elephant, Continue starts at Cow with no intro. Nest game: `nestBeatsDone` (0-4) via new `initialBeatPos`/`onBeatComplete` on BeatPlayerGame. (3) Pond: leaving during the reeds success line now replays it before the trunk card; the lotus "hold" prompt no longer plays at BLOOMED (lotus card on Continue); hand cues re-measured against the new layout (lotus (69.5,52.5), reeds swipe y=58.5). (4) Zone Welcome: a completed scene with a half-played session shows Continue + Replay (`completedBefore`; still counts as completed for zone progress). (5) Voice fixes: OpeningModal voiceover flag set when its timer fires (StrictMode no longer swallows it); Flower Journey intros wait 500ms before speaking and use a StrictMode-safe guard. (6) Reset config + Tusk/Modak checklist rows updated.
**Update 2026-10-10:** after QA, (1) Eyes: the scene re-rendering from a checkpoint cancelled the game completion timer (reveal never played) - completion now uses a callback ref with no cancelling cleanup; a saved "all found" list skips the intro. (2) Ears: the Cow resume ran on a game timer that StrictMode cancelled (frozen, silent) - now a plain timer with the started flag set when it fires. (3) Beats are now saved at the moment the child solves them, not when the ending finishes (Ears round, Eyes target, nest item via BeatPlayerGame completeInteraction + new initialStateName, Flower Journey bush/branch/marsh), and Continue replays that beat's success line then moves on (nest resumes in the beat's 'after' state). Not browser-tested by me. (4) Pond: Continue at the lotus-bloomed phase now replays "The lotus bloomed..." before the card (rock has no success line; reeds fixed earlier). (5) Sacred Assembly: resume starts at max(currentRound, symbols placed) (currentRound advances seconds after a placement, so leaving in that gap re-presented the placed symbol); the placement is saved with checkpoint(); the resume effect now uses a plain timer with the handled-flag set when it fires (StrictMode had cancelled the next card -> Ganesha with no card); the next round after a placement = symbols placed, and a resume sets currentRound (otherwise the 3rd card repeated the 2nd). Madhurima tested: PASS. All 4 Symbol Mountain scenes signed off 2026-10-11. (6) 2026-10-11: success-line rule - replay the success line only if the child left DURING it; if it had finished, Continue goes straight to the next thing. New saved fields flowersSuccessDone / eyesSuccessDone / earsSuccessDone / nestSuccessDone (BeatPlayerGame onBeatSuccessDone) / lotusSuccessDone (Pond). Not browser-tested.
**Verified:** vite build OK after each step. Madhurima browser-tested Pond (7 pass) and the Modak Continue checklist 2026-10-10 (14 pass, 2 fail; the 2 fails were Garland intro/carry voice, fixed by the 500ms intro wait + cancel/speak delay in GarlandGame3 and since retested: PASSED). The Flower Journey intro voice is confirmed fixed. Madhurima called Symbol Mountain Continue DONE and FROZEN on 2026-10-10. Madhurima tested Eyes, Ears and the nest game after the save-at-solve change and signed off scene 3 (2026-10-10). Not browser-verified by me: Zone Welcome Continue+Replay, the Pond lotus-success resume.
**Open:** (a) Sacred Assembly: no code change, not re-audited. (b) Pond: layout (flowers/lotus) was moved by Madhurima in Layout debug; the hand cues were measured from screenshots against it. (c) `lib/beatPlayer/BeatPlayerGame.test.jsx` uses `jest.mock` but there is no local test runner - cannot run. (d) Not browser-tested: tab-switch countdown, refresh, mute, Replay clearing the new fields (checklist rows 17-20). Nothing committed or pushed.

## [2026-10-08] — About Me Hut: resume forward + instant phase saves
**Touched:** lib/components/scenes/SceneManager.jsx (new opt-in `flushKeys`), about-me-hut Familytreegame / Favoritefoodgame / ObstacleRemoverGame / MyIndianStoryGame, src/dev/continueChecklists.js, DECISIONS.md.
**Changed:** (1) A finished beat is never redone: Favourite Food `food/color/activity-correct` now resume at the next question, `friend-correct` at the child intro; Dreams `wish1/2/3-complete` resume at wish 2 / wish 3 / all-wishes-complete. (2) `SceneManager flushKeys`: an update touching a listed key is written immediately (Family Tree: gamePhase, placedGaneshaMembers, childFamily; Food/Dreams: gamePhase; Story: phase). Start states (intro/initial/opening) and finished/completed states still use the normal autosave, so a fresh or replayed scene never looks like progress. (3) Continue checklists for the four scenes extended (forward resume, instant save, Replay).
**Verified:** vite build OK. Dev server, 740x360, injected state: Food at food-correct -> colour question with Modak collected, saved as color-choice; Dreams at wish1-complete -> wish 2 with plates, saved as wish2-active.
**Open:** The instant write itself (leave <1s after a beat) is not timed in a browser; Family Tree and My Indian Story resume not re-tested after the flush change; Replay not browser-tested. Nothing committed or pushed.

## [2026-10-08] — Shloka River: Continue resumes at the next unfinished beat
**Touched:** lib/components/scenes/SceneManager.jsx (new `sceneActions.checkpoint()`), lib/config/SceneResetConfigs.js, Scene1 VakratundaGroveSimplified + MahakayaRescueGame, Scene2 SuryakotiBankSimplified, Scene3 NirvighnamChantSimplified + NirvighnamGame + KurumedevaGame, scene4 SarvakaryeshuChantSimplified + SarvakaryeshuGame + SarvadaGame, scene5 ShlokaRiverFinale, NAVIGATION.md, DECISIONS.md.
**Changed:** Resume rule locked (DECISIONS). `checkpoint()` merges state AND writes the session immediately (the 1s autosave is cancelled on unmount). New saved fields: `logsPlaced`, `obstaclesCleared`, `roundsDone`, `cardsDone`, `timesDone`, `wordsPlaced`, `finalCardCollected`; games take `initialLogs/Cleared/Rounds/Cards/Times` (applied when the game mounts active, i.e. Continue) and `onBeatComplete`. Resumed games skip the scene intro and speak the next beat's own line. Final-card fix (Scenes 1-4): Continue never re-shows the last card. Zone badge hidden during final fireworks + mandala (Scenes 1-4). Reset configs clear the new fields. Vakratunda trace, Suryakoti rub, Samaprabha clues stay whole-game beats.
**Verified:** vite build OK. 740x360 headless Chrome with injected temp_session: Mahakaya 2 logs, Nirvighnam at branch, Kurumedeva after round 1, Sarvakaryeshu card 3, Sarvada afternoon, Finale 3 boats; production build: final-card Continue goes to the completion screen, control state still shows the card. Screenshots in screenshots/shloka-resume/ (untracked).
**Open:** Replay NOT browser-verified (production page came up blank in that run; code path unchanged: App.jsx deletes temp_session). Dev server (StrictMode) cancels the once-per-mount timer, so card restores and the final-card branch only show on a production build. Kurumedeva round 2 and Mahakaya log 3 seeds, mid-beat leave, and Scenes 3/4 early `persistCompletion` (left as is) not tested/changed. Nothing committed or pushed.

## [2026-10-07] — Pond layout, mandala tweak, Continue/resume audit + fixes
**Touched:** pond/PondScene.css, pond/PondSceneSimplifiedV4.jsx, celebration/InnerMandala.css, celebration/SceneCompletionCelebration.jsx, tusk/SymbolMountainSceneV3.jsx, about-me-hut/food/Favoritefoodgame.jsx, about-me-hut/enjoy/ObstacleRemoverGame.jsx, about-me-hut/family-tree/Familytreegame.jsx. Commits b97fbce3 (Pond), eb42d742 (celebration/mandala), 31cc668f (Tusk); About Me Hut fixes in the commit that carries this entry.
**Changed:** (1) Pond phone landscape: removed the hard-set widths for rock/reeds/lotus so the Layout Debug sizes apply on phones; new tuned default layout (rock, reeds, lotus, stream overlay, flowers, pebbles, turtle); layout panel scrolls on short viewports, hit zones show while editing, turtle lifted above other layers, new "Flowers + pebbles (all 8)" group control. (2) Completion modal: removed "These powers are growing inside you." (shared — all scenes). InnerMandala enlarged 15% (scale + 8px up; caption unchanged; shared). (3) Continue/resume audit, back-to-map then Continue: resume code gated on `isReload` (true only for a browser refresh) left Tusk blank at eyes/ears/tusk-complete and all_complete and a half-played Eyes game, and lost the Favourite Food / Dreams drawing pads, the Dreams wish2-complete rollback and Family Tree's stale-modal clear. Tusk now resumes on mount; Favourite Food and Dreams decide "resuming" once at mount from saved state (`lastSaved` and not at 'intro') so a fresh game never triggers a restart or cuts the OpeningModal VO; Family Tree drops the `isReload` gate (its run-once ref still guards).
**Verified:** headless Chrome at 740x360 against the dev server, injected temp_session states, Continue (normal visit) vs browser reload, screenshots in screenshots/continue-audit-tusk, -zones, -rest. After the fixes Continue matches reload for Tusk and the three About Me Hut scenes. Modak (7 phases), Pond (5), Sacred Assembly (3), Suryakoti, Nirvighnam, Sarvakaryeshu, Finale, Vakratunda and My Indian Story resume correctly on Continue (no change needed). Fresh games still open normally.
**Open:** States were injected, not played through; tab-switch 3-2-1 countdown not tested; dev-server first load can take ~20s before the resumed state shows (not tested on a production build). Shloka River memory-game engine only restores a half-played round after a browser reload, but the live scenes no longer pass a saved round (rounds restart by design). Results not yet written into NAVIGATION.md / TESTCASES.md (TESTCASES.md does not exist). Pond layout turtle/reeds values are locked as defaults; paste new Layout JSON to change them. Nothing pushed — staging has unpushed commits.

## [2026-10-07] — Compact CTA modifier (phone landscape)
**Touched:** src/App.css, CleanProfileSelector.jsx, ProgressPopup.jsx + .css, ChantCardModal.jsx + .css.
**Changed:** New opt-in `.gmb-compact-cta` in App.css (phone landscape only): 36px painted pill, 13px text, `overflow: visible`, `::after` hit area (12px top/bottom, 6px sides = ~60px touch). NOT a global size — `PrimaryBtn` / `ProfilePillBtn` / `Button.css` / `.onb-btn` unchanged. Applied to Pick Friend "Let's go" (previously had no hit area), Practice Chanting, petal popup Continue + Play Sound (their duplicated size/::after rules removed). Rule of thumb locked with Madhurima: child compact CTA 36-40px visible, child one-clear-action CTA 48-60px, parent controls 44-48px+; touch target is separate from painted size. Keep >=12px between adjacent compact CTAs so hit areas don't overlap.
**Open:** ZoneWelcome keeps its own compact layout (not on the modifier). Verified at 740x360: popup Continue 90x36, Pick Friend 92x36, chant 140x36 (all 13px, hit area extends). The chant/game-test harness page does not import App.css (the real app does) — modal CSS now depends on the global modifier. Button audit rows (162 CSS rules) not written to a file.

## [2026-10-07] — Mahakaya display spelling
**Touched:** src/lib/config/learningCatalog.js, src/lib/config/content/discoveryContent.js, src/zones/shloka-river/shared/AppSidebar.jsx, src/zones/shloka-river/shared/components/chantCardContent.js.
**Changed:** Visible title/label "Mahakaay" -> "Mahakaya" in the learning catalog (Parent Dashboard, Daily Dare), discovery content, sidebar and chant card. Internal id `mahakaay` and the progress-key map in sceneLearningMap.js are unchanged on purpose (saved data uses them).
**Open:** Spoken/VO lines still spell "Mahakaay" (voiceGuidance.js, Scene1 success lines, MahakayaRescueGame strip text) — possibly a deliberate phonetic spelling for TTS; left as is. `SUPPORT_EMAIL` in ParentDashboard.jsx is still `[SUPPORT EMAIL]`.

## [2026-10-07] — Parent PIN + Parent Dashboard: phone landscape tune, final Help/About copy
**Touched:** src/lib/components/dashboard/PinScreen.jsx, src/lib/components/navigation/ParentDashboard.jsx + .css.
**Changed:** (phone = landscape, max-height 500, max-width 1023; iPad/desktop layout untouched)
- **PinScreen:** phone landscape is two-column (lock/title/subtitle/dots/error/"For parents only" left, 210px keypad right, 50px keys, no scroll). Info block wrapped in `.pin-screen__info`; error row reserves height so nothing jumps. PIN logic unchanged. Verified at 740x360: Create, Confirm, mismatch, Enter, wrong PIN.
- **ParentDashboard (minor tune, not a reflow):** header/tab/panel/setting-row padding moved from inline to `ParentDashboard.css` classes (`pd-*`). Short landscape: header subtitle hidden, tighter header/tabs/panel, tabs stick at 48px. Parent-facing touch targets: Close, tabs, setting actions, switches (hit area only; switch stays 46x26) and Help/About Back are >=44px. Scrolling kept (reading/settings content).
- **Help/About copy finalized:** new Help items (stale "Home button inside the scene" line removed), Help subtitle, About intro + Explore/Play/Remember/Use it, "let your child discover first" note, and a clearer on-device storage footer.
- Verified at 740x360 and 1024x768 with sample progress; screenshots in screenshots/mobile-parent-flow/ (not committed).
**Open:** `SUPPORT_EMAIL` in ParentDashboard.jsx is still the literal `[SUPPORT EMAIL]` — replace before release. Catalog title shows "Mahakaay" vs CLAUDE.md "Mahakaya" (content, not changed — needs Madhurima's call). Tabs `top: 48px` vs 49px header leaves a 1px overlap when scrolled. Parent Dashboard has no `.gmb-compact-cta`/button-audit changes (decided not to apply the 36px audit globally).

## [2026-10-07] — Phone-landscape modals: map profile popup + uniform modal size
**Touched:** CleanGameWelcomeScreen.jsx + .css, ProgressPopup.css, ChantCardModal.css, SymbolCardModal.css.
**Changed:** (phone = landscape, max-height 500, max-width 1023)
- **Map profile popup** (`displayMode="modal"`) now renders the same "Welcome back, X!" card as the fullscreen welcome (mandala, Continue Adventure / Home, Switch Explorer, Start Over) but stays an overlay (dim backdrop, map visible) with the shared small X. Old "Your Journey" title + popup-only layout removed; phone reflow selectors extended to `--modal`. Before, the modal overflowed at 740x360 (mandala cut off, Switch Explorer off-screen).
- **Petal-tap detail card** (`ProgressPopup` `.pp-detail-card`) had no phone-landscape rules (515px tall, X off-screen). Now image-left / text-right, 60px X inside the corner, small Continue pill.
- **Uniform modal size** on phone landscape: petal popup, ChantCardModal and SymbolCardModal are all 600px wide, min-height 240px. Chant was being shrunk by a `scale: .78` (max-height:900 rule) on phones; forced to scale 1 there. Practice Chanting / Continue / Play Sound are now 36px-high pills (like the Pick Friend CTA) with a ~60px invisible touch area (::after).
**Open:** 36px painted CTAs are under the 60px child rule (touch area covers it) — Madhurima asked for it; confirm on device. Map popup not checked over the real map; petal popup's non-direct list view and tablet/desktop not rechecked; Pond modal measured (600x240) but no clean screenshot. "Shloka River modal" assumed = chant modal. Dev harness (`onb-capture.html`, `src/dev/onbCaptureMain.jsx`, `screenshots/`) untracked. ParentDashboard.*, PinScreen.jsx and docs/GMB_MANUAL_QA_CHECKLIST.html have uncommitted changes that are not from this work.

## [2026-10-07] — Add Friend parent flow in phone landscape (Parent Gate, Name, Age, All Set)
**Touched:** src/lib/components/onboarding/ParentGate.jsx + .css, OnboardingCard.css, src/lib/components/navigation/CleanProfileSelector.jsx + .css (commit 971fc2da on staging).
**Changed:** (phone = landscape, max-height 500, max-width 1023; portrait first-run and Pick Friend untouched)
- **Parent Gate:** challenge is now always 4 digits (was random 3 or 4; stale comment fixed). Short landscape is two-column: prompt, digit boxes and Back on the left, 3x4 keypad on the right (50px keys, parent-only so under the 60px child rule on purpose). No scrolling.
- **OnboardingCard.css:** short-landscape shell (no scroll, shallow wide card, lotus hidden, `box-sizing: border-box` on input/buttons). Only Gate and Sign In use this shell.
- **Name / Age / All Set** are NOT on OnboardingCard — Name/Age render inline in CleanProfileSelector, All Set via `renderHandoffCard()`. Scoped with new classes `create-flow-screen` (while the create modal is open) and `allset-screen` (the three All Set variants). All three share one 600x234 card. Back is light/secondary at top-left (heading padded only when Back exists); CTA hierarchy: Name arrow 130x50, Age Next 230x50, Start Adventure 280x52 with ~60px touch area. Name input is centred; with the input focused the card stays centred and scrolls from the top if the keyboard leaves too little height (an earlier top-align version pinned the card to the top because the input is autoFocus).
- Verified at 740x360 in the browser with Baloo 2 + Nunito loaded (Gate, Name, Age, All Set: no scroll, controls inside card).
**Open:** install-steps and "Almost there" All Set variants not captured (tallest, likeliest to overflow); no real-phone software-keyboard test; portrait regression not checked in a browser; dev harness `onb-capture.html` + `src/dev/onbCaptureMain.jsx` left untracked; not pushed/merged (staging only).

## [2026-10-07] — Phone landscape: Intro story, Welcome screen, Profile selector (+ Add Friend flow audit)
**Touched:** src/components/GaneshaIntroStory.jsx + .css, src/App.jsx (preload path), public/intro-story/story1-img2-transition.webp (new), src/lib/components/navigation/CleanGameWelcomeScreen.jsx + .css, src/lib/components/navigation/CleanProfileSelector.jsx + .css.
**Changed:** (phone = landscape, max-height 500, max-width 1023; iPad/desktop untouched)
- **Intro story:** end-screen Ganesha capped by height (`max-height: clamp(110px, 42dvh, 420px)`) so the "Let's go" button is no longer pushed off a short screen. New short-landscape block (the old `max-width: 700px` rules never fire on a 740x360 phone): 60px next/back/begin buttons, safe-area insets on every control, enlarged invisible hit areas on Skip and Replay, lighter end-screen map blur. Video-intro autoplay failure now skips straight to the story. Skip hidden on the end screen. `story1-img2-transition.png` (1.6 MB) -> `.webp` (99 KB); the PNG is still in `public/intro-story/`, now unreferenced.
- **Welcome screen:** bright fullscreen background (overlay 0.25 -> 0.04; modal tint removed). Heading shortened to "Welcome, X!" / "Welcome back, X!", unused subtitle copy emptied. Petal tap + "Tap a petal…" hint only when the child has collected something (`hasMandalaCollection`). `getAnimalId` accepts any ASCII avatar id or `{id}` (was a 4-animal list; the picker offers 20). Phone landscape is a real two-column reflow (mandala left, actions right, cream card instead of the tall `welcomeback.svg`, no scrolling). Bigger mandala (`clamp(170px, 56dvh, 220px)`, lotus hidden), avatar slot 18% -> 24% (27% phone) scoped to `.profile-mandala` so `InnerMandala.css` is untouched, hint on one line inside the card.
- **Profile selector:** four slots in one row (was 2x2), 60px `?`/delete targets, slots ~47px lower, softer + lower "Add Friend" circles. The same commit carries earlier uncommitted work in those files: friend-picker avatars are real buttons, no default avatar, Create needs a choice, page dots non-interactive, `pick-friend-screen` class.
**Verified:** built-in browser at 740x360 (use the `zoom` action for true-framing captures; plain screenshots were cropped). Walked Welcome, Profile selector, intro story (start/page 1/end) and the whole Add Friend flow; screenshots saved in `screenshots/phone-landscape-740x360/` (untracked). Intro video autoplay fallback NOT verified (preview pane shows a blank frame). Nothing run on a real phone.
**Open:**
- **Add Friend steps do not fit on phone landscape (not fixed):** Grown-ups gate keypad bottom row (Clear/0/delete) is cut off and the card scrolls; name-step input, age-step Next button and handoff Start Adventure button are wider than their cream card; Cancel/Back overlap the headings. Friend picker step is fine.
- Stale "Test" profile in the `localhost` origin shows a broken avatar image (stale stored avatar value, not a code bug).
- Elephant edges slightly overspill the yellow avatar circle (slot is `overflow: visible`); shrink or re-clip if it looks off on device.
- Real-profile names sit ~17px higher than "Add Friend" labels; acceptable as secondary slots, align if preferred.
- Two Vite servers were running (localhost 404 vs 127.0.0.1 OK) and one restarted outside the session — preview now uses http://127.0.0.1:5173 (separate localStorage from localhost).

## [2026-10-07] — Zone Welcome: phone landscape row/carousel, compact CTAs, Replay logic
**Touched:** src/lib/components/zone/ZoneWelcome.jsx, src/lib/components/zone/ZoneWelcome.css
**Changed:** Phone landscape (canonical query) reflows the scene cards from the absolute pyramid into one centred row (4 scenes) or a snap-scroll carousel with 60px arrows (Shloka River, 5 scenes; reuses `scenes-horizontal-container`, no new component). Old phone `top` overrides removed; one final phone block at the end of the CSS. Ganesha guide and critters hidden on phone. CTAs are thin (36px painted, 2px press edge); Continue + small replay circle (60px hit area, 36px painted, negative margins so the row fits). Phone label `↻ Replay` (tablet keeps `↻ Play Again`). Logic: a permanently completed scene is always `completed` (Replay) even with a half-played replay session — no Continue once a zone is complete; Replay (pill and whole-card tap) always restarts fresh (`mode: 'replay'`). Replay styled quiet cream with a zone-coloured edge (not grey).
**Verified:** built-in browser at 740x360 — Modak 4/4 (all Replay) and Shloka River carousel/arrow. Replay-restart and the in-progress (one Continue) state NOT run in the browser.
**Open:** Replay restart + in-progress zone state still to check; 44->36px CTAs are under the 60px rule (whole card is tappable); iPad/desktop Zone Welcome unchecked after the Replay colour change.

## [2026-10-06] — Mobile: compact phone CTA (OpeningModal + Completion) and plain 'Tap to collect'
**Touched:** src/zones/shared/components/OpeningModal.css, src/lib/components/celebration/SceneCompletionCelebration.css, src/lib/components/reveal/SymbolAutoReveal.css (CSS only).
**Changed:** Phone-landscape primary button on the opening modal and completion screen is narrower and softer: 158px min width, 18px text, 52px painted pill in a 60px tap box, 3px base edge, tighter gaps. SymbolAutoReveal 'Tap to collect' is now plain quiet text on tablet and phone (the yellow pill is gone); the whole card remains the tap target. Replaced an in-progress 5px-edge variant left uncommitted by another session.
**Verified:** not run in a browser (Madhurima is testing). CSS-only; tablet CTA untouched.
**Open:** on-device look at both buttons and the reveal hint; Vakratunda Grove 4:3 stage (VakratundaGroveSimplified.css) still uncommitted pending her test.

## [2026-10-06] — Shloka River phone-landscape pass (Vakratunda, Mahakaya, Samaprabha, Finale) + Symbol Mountain 60px fixes
**Touched:** shloka-river/scenes/Scene1/VakratundaRescueGame.jsx, shloka-river/scenes/Scene1/MahakayaRescueGame.jsx, shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx, shloka-river/scenes/scene5/ShlokaRiverFinale.jsx + .css, symbol-mountain/scenes/modak/GarlandGame3.jsx, symbol-mountain/scenes/tusk/EyesPopUpGame.jsx, symbol-mountain/scenes/final scene/SacredAssemblySceneV8.jsx.
**Changed:** (phone = landscape, max-height 500, max-width 1023 — the same query as the rest of the app; iPad/desktop untouched unless marked)
- **Vakratunda Rescue (phone only):** `PHONE_OBSTACLES` overrides applied in `cloneObstacles()`: stone l 36.45 / t 26.97 / w 26.6 (Madhurima's debug export); logpile w 30 -> 26.6; reeds l 53.59 / t 77.26 / w 15.3; reeds2 l 47.04 / t 77.65 / w 13.05 (swapped to the left of reeds); hit zones scaled with the art. Frog 6 -> 6.4 (`startFrogW()`).
- **Mahakaya Rescue (phone only):** `adaptLayoutForPhone()` builds `PHONE_PHASE_LAYOUTS` + `PHONE_CROSS_TARGET_RAFT` from the base layouts. Bridge (raft, logTarget*, waitingLog*) x0.85 x0.9, bridge nudged -1.5 l / -1.5 t; animals elephant x0.88, peacock x0.97, cow x0.9, monkey x0.95; animals on the bridge follow the shift and drop by half their shrink so feet stay on the logs. DROP_RX/RY unchanged.
- **Samaprabha (phone only):** `withPhoneMinHit()` floors each clue's hold zone at 31px half-axis (>= 62px); the old 5% x 6% zone was ~85x47px at 852x393.
- **Shloka Finale (ALL sizes, by request):** `placed` is now a horseshoe fleet; phone/iPad get slightly different outer positions (phone Vakratunda 14.5 / Sarvada 85.5; iPad-desktop 17/28/72/83), chosen once at load by `IS_PHONE_FINALE`. CSS: parade inset 10% 12% 18% 12%, boat width clamp(72px,8vw,104px), recap symbol left 50 / top 60, plus a phone block (inset 9% 7% 16% 7%, boats 64-74px, word 8-10px, recap top 66 / 125-155px).
- **Garland (all sizes):** removed the "Tap a flower to thread it" caption (VO covers it); `.g3g-instruction` CSS left in place. The dev preview `src/dev/modakGame3Preview/Game3Garland.jsx` still has its own copy.
- **Eyes (phone only):** hidden mango tap target gets `min-width: 62px` while not found (was 6% of width = ~51px at 852, ~40px at 667).
- **Sacred Assembly (phone only):** `PHONE_ZONE_OVERRIDES` (also feeds hint/sparkle anchors via `ANCHOR_ZONES` and seeds `zonePositionOverrides`): tusk box height 8.5% -> 12% on the same centre; Mooshika (base) target bottom 10% -> 22% so it is on screen.
**Verified:** read/measured only; no full playthroughs. Looked at Modak (3 games), Pond, Symbol (Eyes start) and Sacred Assembly opening at 844x390 in the in-app browser — nothing changed in Modak/Pond. Eslint: no new errors from these edits (old unused-var errors remain in SacredAssemblySceneV8.jsx and ShlokaRiverFinale.jsx; SamaprabhaGame.jsx has an old unused `effShowDoneline`). Checked by code: Ears hit zones, Tusk drag items/nest (all >= 60px at 667x375-932x430).
**Open:**
- Madhurima to re-check Mahakaya phases 1-4 (animals on the bridge, bridge position) and Vakratunda on screen after the final numbers.
- Sacred Assembly: the Mooshika ARTWORK (78-91% down the square Ganesha) is still off-screen on phone — only its tap target moved; fixing needs the whole Ganesha moved up on phone.
- Finale: saved tuner values in localStorage override the new boat positions (clear storage); `placed` position set is chosen at load, so rotating mid-scene does not re-apply it. Mark Shloka Finale DONE after Madhurima's phone + iPad check.
- Mahakaya/Vakratunda background: Madhurima is getting a new phone background; the shared Grove stage (VakratundaGroveSimplified.css, 4:3 width-fit) and the separate banyan image were left alone. Re-place objects when the new art lands.
- Modak/Pond/Symbol bottom-edge clipping seen in the harness is partly the harness (header + ~44px offset) — needs the real-device check. Ears tap zones are 59px tall at 740x360 (rock), Eyes 59px (min-height 60 covers it).
- Nothing committed. The other session's About Me Hut / Pond / Modak / Tusk edits are in the same working tree — stage by file when committing.
## [2026-10-06] — Symbol Mountain Tusk: nest-game phone layout + Ears elephant/cow tune
**Touched:** scenes/tusk/tuskNestFlow.json (unchanged vs HEAD), scenes/tusk/tuskNestFlowPhone.json (NEW), scenes/tusk/tuskNestFlowSelect.js (NEW), scenes/tusk/TuskBeatPlayerLive.jsx, scenes/tusk/TuskPathGame.css, src/dev/beatPlayerPreview/tuskNest/TuskNestBeatPlayerPreview.jsx, scenes/tusk/EarsSoundMatchGame.jsx.
**Changed:**
- **Nest game phone layout (phone only; iPad/desktop untouched).** Phone = short side <= 500 and long side <= 1023 (same rule as KURUMEDEVA_LAYOUT), chosen once at mount by `getTuskNestFlow()`. Phone gets `tuskNestFlowPhone.json` (same beats/VO as the default; only item layout differs): monkey 16.31/29.48, cow 82.23/66.87, elephant 65.95/40.08 @80, peacock 12.12/65.47, twig/grass/leaf/feather 20.3/41.96, 75.12/71.18, 64.79/50.16, 19.8/74.7, nest 50.17/58.32, sad bird 44.55/68.15, bunny 37.31/60.34. Every item has ONE position across all 5 beats x 3 states (no glide/jump on drop), drop target 50.53/53.89 in all four drag beats. Happy bird (beats 3-4) left at the iPad position 48/58 @24 — confirmed fine. Built from the layout-debug "Copy beat JSON" exports of beat 0.
- **Phone stage fill.** `.tusk-giving-game` was forced 4:3, taller than a ~2:1 phone stage, so everything below ~50% height was clipped. New phone-landscape block at the END of TuskPathGame.css: absolute, 100% x 100%, `aspect-ratio: auto` (like the Eyes/Ears games). The DEV layout-debug preview (`?game=sm-tusk-nest-debug`) had its own hard-coded 4:3 wrapper; it now uses the same `tusk-giving-game` class so the harness matches the live scene.
- **Ears sound-match (DEFAULT_LAYOUT, all screens):** elephant w 24 -> 21 (-12.5%), x 30.51 -> 28.5, y 73.53 -> 75; cow x 57.52 -> 60.5, same width. Sprites are non-interactive, hit zones untouched.
**Verified:** nest phone layout and stage fill seen by Madhurima in the harness at 740x360 (all animals/nest/bunny on screen). Not run by me: the live Symbol Mountain Tusk scene on a phone, the full 5-beat playthrough, iPad after the JSON split, Ears elephant/cow on screen.
**Open:**
- The phone stage now crops the background top/bottom (cover) — eyeball animals vs the dirt path in the live scene.
- Layout-debug edits at phone size land in tuskNestFlowPhone.json (iPad size -> tuskNestFlow.json); the harness picks the file at load, so remount after resizing.
- Ears layout editor: a saved `symbol_mountain_ears_layout_v2` in localStorage overrides the new defaults — clear it to see the change.
- Nothing committed; the prior commit 70c002cc does not include any of this.

## [2026-10-06] — Sacred Assembly: phone-landscape pass (Ganesha 560 -> ~420px, compact card)
**Touched:** scenes/final scene/SacredAssemblyScene.css (phone block appended at END), scenes/final scene/SacredAssemblySceneV8.jsx (SymbolFlipCard sizes + side-card `left`, both gated on `IS_PHONE_LAYOUT`).
**Changed:**
- Ganesha container `min(58vw, 96dvh, 420px)` at top 50% / left 65% on phones (was 560px from the 768px and 769-1023px rules). Sized to the screen height so the baked-in Mooshika at the bottom of the art is visible (740x360: 346px at y 7-353; base target 68px at y 251-319). Placed-symbol images scaled ~x0.64 (width + translate) to match. The phone `base` zone override was removed (art is no longer cropped); the tusk override stays.
- Phone card 190x200 (art 100px, title 20px, text 15px, padding 12px, radius 20px); side-card position 13% -> 5%. Flip kept (symbol -> meaning -> find it on Ganesha).
- iPad / desktop untouched. Phone Tusk/Mooshika zone overrides kept: they are percent-based so they scale with the art; base target still sits clear of the cropped bottom.
**Verified:** 740x360 in harness — Ganesha 420px at (271,-23) (~37px of transparent bottom cropped), all 9 tap zones inside the viewport (smallest 78x61), card 190x200 at left 37px; scene screenshot shows the whole figure with the card beside it.
**Open:** 667x375 / 844x390 / 932x430 not checked; placed-symbol positions not checked after placing all 8 (full playthrough); real-device `?hitzones` marker check for tusk vs trunk overlap (tusk 78x61 overlaps trunk/belly boxes by design).

## [2026-10-06] — Symbol Mountain (Modak, Garland, Pond): phone hierarchy pass at 740x360
**Touched:** scenes/modak/ModakScene.css, scenes/modak/FlowerJourneyGame2.css, scenes/modak/FlowerJourneyGame2.jsx (one className), scenes/modak/GarlandGame3.css, scenes/pond/PondScene.css.
**Changed:**
- **Mooshika art -11% in all four Modak phases** (calm/hold, marsh, bush+branch walking, belly) via `--mooshika-art-scale: 0.89` on the character IMAGE only — the button/wrapper is untouched, so the hold target, hold rings and marsh drag target keep full size (>=60px). Marsh and bush/branch scale from bottom-centre so feet stay planted; belly scales from centre. Applies at ALL screen sizes (not phone-gated). Grapes, background and the reaction keyframes untouched.
- **FlowerJourneyGame2 phone landscape:** bush wrapper `clamp(150px, 21vw, 165px)` (~155 vs 190px at 740, ~18% smaller; all phases). Root gets `fjg2--belly-focus` when `isBellyPhase`; in the belly beat the bush, tree/branch and marsh fade to `opacity .18 / saturate .55` (450ms) instead of staying full strength. `animation: none` is needed on those three because the reveal animation's `both` fill-mode would pin opacity at 1.
- **GarlandGame3 phone landscape (CSS only):** workspace `min(63vw, 470px)` centred at top 67% (was 76% wide at 72% — its bottom fell off a 360px screen); Ganesha `clamp(108px, 17vw, 126px)` at top 25%; Mooshika `clamp(72px, 11vw, 82px)`; string 58%, finished garland 54%, snapped flowers `clamp(44px, 6.5vw, 52px)`. Loose flowers stay 60px. Flower coordinates unchanged. `top` uses `!important` because position is an inline style from LAYOUT.
- **Pond phone landscape (CSS only):** rock `clamp(82px, 13.5vw, 108px)` (~100 vs 111), reeds `clamp(60px, 9.7vw, 78px)`, lotus `clamp(68px, 9.5vw, 82px)` with min 68x72, lotus hit zone `max(68px, 9.5vw)` (was 40px min). Turtle deliberately not touched (its width is an inline style, so a CSS rule would do nothing).
**Verified:** nothing run in a browser — CSS selectors and sizes were checked against the source only. Not seen on screen: any of the above at 740x360, 667x375, 844x390, 932x430.
**Open:**
- Eyeball at 740x360: bush/branch emoji badges (anchored by % of the full-size wrapper, may sit ~10% further from the smaller head); belly emotion arc looser around the smaller Mooshika; belly fade at 0.18 (try .12-.15 if the faded scenery still competes); Garland board vs Ganesha overlap.
- Phone overrides bypass layout-editor controls: Garland `top` on workspace/Ganesha (inline + !important) and Pond rock/reeds/lotus size (`--pond-*-size` vars) can't be edited on phones via the debug panels.
- The 11% Mooshika shrink is not phone-gated — confirm iPad/desktop are fine with it or gate it to the phone media query.
- Nothing committed; the working tree still holds earlier uncommitted work (incl. GarlandGame3.jsx, PondSceneSimplifiedV4.jsx).

## [2026-10-06] — Eyes (Symbol Mountain): calmer layout, iPad AND phone (by Madhurima's choice)
**Touched:** src/zones/symbol-mountain/scenes/tusk/EyesPopUpGame.jsx (DEFAULT_LAYOUT + LAYOUT_PRESET_VERSION only).
**Changed:** monkey w 12 -> 10.5 (x 17.2, y 40); peacock w 20.16 -> 16.5, y 43.58 -> 39.5, z 15 -> 13 (between the back bush z12 and the front bush z14, so greenery overlaps him); feather bushes 24/21.6 -> 20.5/18.5; mango bush 24 -> 20.5; yellow flowers 11.28 -> 9.5. Clue positions/sizes (feather, mango + found variants) and the phone minimum-target logic (PHONE_MIN_TARGET_PX = 62) untouched. LAYOUT_PRESET_VERSION bumped to 2026-10-06-eyes-mobile-depth-layout-8 so any saved debug layout in localStorage is dropped (otherwise the old saved layout wins and nothing seems to change).
**Verified:** 740x360 in the harness — peacock higher and partly behind the front bush, bushes smaller, monkey smaller. NOT viewed on an iPad size, and the child interaction (tapping the feather / mango) was not re-run.
- Follow-up (phone only): the two feather bushes + the hidden feather (and its found state) move 4% lower on small phones (short side <= 500, long side <= 1023 — orientation-independent) via BASE_LAYOUT -> DEFAULT_LAYOUT in EyesPopUpGame.jsx; peacock, mango bush and monkey unchanged. LAYOUT_PRESET_VERSION -> ...-layout-9. Measured at 740x360: bushes y 183/190 -> 198/204 (~+15px), peacock unchanged.
**Open:** check the iPad composition once (this one changes iPad); not re-run: tapping the feather after the bush move.

## [2026-10-06] — Sarvada (Shloka River): bigger hidden-symbol picture on phones
**Touched:** scenes/scene4/SarvadaGame.css (new phone block at the END, no JSX change).
**Changed (phone only):** the shorter-iPad cap (44vh, ~211px wide at 740x360) is replaced by `min(52vw, 62dvh * 4/3, 360px)` -> 298px wide at 740x360 (~40% larger). Frame padding 10 -> 6px, radius tightened; boat 128-155px wide (was 130-210), bottom 1%; boat-Ganesha 31-42px; picture top 5% so the frame clears the children's heads. Aspect ratio 4:3, `object-fit: cover` and the %-based tap coordinates are untouched, so tap zones still map 1:1.
**Verified:** 740x360 — frame 286x214 (ratio 1.336), children's faces visible above the boat, hint ring shows on the picture. Not run: an actual symbol tap, 667 / 844 / 932.

## [2026-10-06] — Sarvakaryeshu: slimmer answer rail on phones
**Touched:** scenes/scene4/SarvakaryeshuGame.css (edited the existing phone block, no duplicate block).
**Changed (phone only):** right rail 112 -> 104px, column gap 14 -> 10, card padding 8px 10px 8px 12px; visible symbol circles 58px (touch area kept at 64 x 76 min); labels 11px / line-height 1; feedback 12px. Picture size, right-aligned card position (beside the syllable strip) and boat-behind-card kept as before.
**Verified:** 740x360 — circles 58px, card 251px tall, picture unchanged, nothing clipped.

## [2026-10-06] — Syllable strip smaller on phones (all Shloka River scenes)
**Touched:** shloka-river/shared/SyllableHighlight.css (new phone block at the END), scenes/scene4/SarvakaryeshuGame.css.
**Changed (phone landscape only):** `.syl-row` / `.syl` — left 10, top 52, 13px text, 2px 7px pills, 3px gaps (shorter-iPad treatment is 15px / 3px 8px, untouched). Applies to every scene using SyllableHighlight (Vakratunda, Mahakaya, Suryakoti, Samaprabha, Nirvighnam, Kurumedeva, Sarvakaryeshu, Sarvada). Sarvakaryeshu: fly-to-syllable anchors moved to the same left/top/gap (34x24 each) and the card now reserves 185px instead of 215px beside the strip.
**Verified at 740x360 in the harness (13px text, strip 30px tall, at left 10 / top 52, nothing crowded):** Vakratunda 139px wide, Mahakaya 131, Suryakoti 128, Samaprabha 145, Nirvighnam 123, Kurumedeva 129, Sarvada 103, Sarvakaryeshu 159 (card widened). No other scene has anchors tied to the strip's position.
**Open:** none for the strip itself; not re-checked at 667 / 844 / 932.

## [2026-10-06] — Sarvakaryeshu (Shloka River): phone two-column card
**Touched:** src/zones/shloka-river/scenes/scene4/SarvakaryeshuGame.css (new phone block at the END; no JSX change).
**Changed (phone landscape only):** the situation card is now a 2-column grid — picture, "So much to do." and the question on the left, the 3 powers stacked on the right (60px circles, 76-83px hit rows). The iPad `zoom: 0.8` rescue is cancelled on phones (`zoom: 1`) because the content is laid out for the phone instead. Card is right-aligned beside the syllable chips (so the chips never cover the picture), boat is smaller and BEHIND the card (it used to sit in front of the text / middle option). When the options disappear the card collapses to one column via `:has()`. The flying-symbol animation measures the option's real rectangle, so it needed no change.
**Verified in the harness:** 740x360 — card y21-303 fully in view, picture ~185px tall, wrong pick keeps the layout and shows the gentle line, right pick flies the symbol from the right-hand option and shows the "After" image; 667x375 — card x203-655, y28-310, chips clear. Not measured: 844x390 / 932x430 (card is capped at 640px wide, right-aligned, so it only gets more room), later situations (Trunk / Tusk rounds), hint L1/L2/L3 on phone.
**Open:** the "after" state shows the same sentence twice (situation line + feedback) — existing behaviour, not layout; confirm the card height with the longest situation text.

## [2026-10-06] — Kurumedeva (Shloka River): phone layout tuned at 740x360
**Touched:** src/zones/shloka-river/scenes/Scene3/scene3LayoutConfig.js (KURUMEDEVA_LAYOUT is now DEFAULT + PHONE, chosen at load by short side <= 500 and long side <= 1023 — orientation-independent so a phone that loads in portrait still gets it; every iPad short side is >= 744).
**Changed (phone only):** finished bridge ~9% smaller (46.5 -> 42.3), 2% lower, 3% further left so it clears the beaver family on the right bank; elephant ~7% smaller (13 -> 12.1); beaver 5% smaller (10 -> 9.5); the two beaver-path points that walk on the bridge move with it (-3 l, +2 t). Monkey and baby beaver unchanged.
**Verified:** first state at 740x360 — elephant 90px (was 96), beaver 70px (was 74), monkey 70px, nothing clipped; module values confirmed in the browser.
**Not verified:** the FINISHED bridge on screen — the harness Layout Debug phase preview doesn't draw the bridge and Elephant taps don't advance the scene there. The 3% left shift is from the supplied completed-state screenshot (bridge end ~86% vs beaver family ~78-86%), so please eyeball one full playthrough at 740x360 and adjust `bridge` / `beaverPath` in KURUMEDEVA_LAYOUT_PHONE if needed.
**Open:** the Layout Debug panel stores its own layout in localStorage and overrides this — "clear storage" first.

## [2026-10-06] — Nirvighnam (Shloka River): obstacle cluster nudged left on phones
**Touched:** src/zones/shloka-river/scenes/Scene3/scene3LayoutConfig.js (new NIRVIGHNAM_LAYOUT_PHONE), Scene3/NirvighnamGame.jsx (picks it via the phone media query).
**Changed:** on phone landscape only, the stone / branch / reeds, their hit zones, the turtle's stepping nodes and the bank spots move 4% left (turtle start, nest, swim path unchanged), giving the turtle room beside the rock at 740x360. iPad/desktop use the original NIRVIGHNAM_LAYOUT. Hit-zone outlines only show with ?hitzones and the Layout Debug panel only in the harness / ?debug, so neither ships.
**Verified:** harness at 740x360 after clearing storage: objects stay on the river, ~30px gap rock -> turtle. NOT run: the full stone/branch/reed interaction and the hint ring after the shift; Replay/Sound aren't mounted in the harness (turtle's right edge touches the Replay hit box corner at 740 wide by ~9px).
**Open:** the harness "Layout Debug" panel saves a layout in localStorage that overrides this one — use "clear storage" before judging.

## [2026-10-06] — Suryakoti (Shloka River): phone regression check, no code changes
**Touched:** none (CHANGELOG only).
**Verified in the harness at 667x375, 740x360, 844x390:** stage + dark rub canvas fill the viewport; syllable chips (~37px tall, top-left), bunny (53-68px) and burrow (93-118px) stay inside the screen and don't overlap each other; rubbing the first patch clears the dark layer there (alpha ~232 -> ~0) while untouched areas stay dark. Layout call: keep as is, no phone changes.
**Not checked:** the 10-step hint checklist (hints are drawn on the canvas, not in the DOM) and the corner Replay/Sound/zone buttons (the harness does not mount them for this scene) — run the checklist on a real phone or in the full app.

## [2026-10-05] — My Indian Story: phone-landscape pass
**Touched:** src/zones/about-me-hut/indian-story/MyIndianStoryGame.css (new phone `@media` block at the end), MyIndianStoryGame.jsx (one className hook: `mis-language-child-phase` on the Language Child wrapper).
**Changed:** Inspected every phase in the harness first; Ganesha Home, Language Ganesha and Festivals Ganesha already fit, so only the broken screens were touched.
- Wrapper: 16/80px padding + each phase's own min-height made every screen ~100px taller than the viewport (it scrolled). On phone `.mis-wrapper` is exactly one screen, no padding.
- Child Home: map enlarged (0.84 x height), the 7 region pins nudged apart (they overlapped at any size; now 76x70, no overlaps), Continue moved to the right of the map instead of covering the bottom pins.
- Language Child + Festivals Child (12 cards each, bottom row was cut off): "most common" 2x2 beside "more" 4x2, centred; the fixed count line and Continue were overlapping, now stacked; every card >= 62px tall (single-line festival cards were 59px).
- Origin card: avatar + "<name>'s Story" on one line, shorter rows, title/subtitle compacted, Continue 60px (was 28px).
**Verified:** harness at 844x390, 667x375, 740x360 through all 8 phases (scripted checks: on-screen, >=60px taps, no overlaps). NOT run: 932x430, real device, shared opening/completion at phone sizes, iPad regression screenshot (everything is gated by max-height 500px).
**Open:** pins are moved from their geographic spots on phone only (e.g. West is further left) — Madhurima to confirm that's acceptable; changes uncommitted.

## [2026-10-05] — Dreams & Wishes: phone-landscape pass (plan: GMB_Dreams_Wishes_Mobile_Audit_and_Code_Plan.md)
**Touched:** src/zones/about-me-hut/enjoy/ObstacleRemoverGame.jsx, enjoy/DreamsWishesGame.css (new phone block at the END), enjoy/components/Wish2PlateDropGame.jsx, components/Drawingpad.css (shared; new phone block at the END), CHANGELOG.md.
**Changed (iPad/desktop untouched — every CSS change is inside the phone media query; JSX changes are class hooks or gated on the same phone query):**
- Wish 1: decorative face orbit hidden on phone, Earth ~203px, bubbles ~93px, max 4 live bubbles (phone only). Empty StoryProgressHeader hidden until a first discovery — PHONE ONLY for now (the plan calls it a general UX fix; iPad would also benefit, left for Madhurima's call).
- Wish 2: phone position maps + phone animal sizes inside Wish2PlateDropGame (foods 3 over plates 3, animals beside plates, nothing near Replay/Sound); drag verified end to end.
- Wish 3: reveal wrappers/art/butterfly/bird sized as % of the forest frame (inline px kept for iPad, overridden in the phone block); frame sized by height; hotspot tap areas grown to >= 60px with ::after.
- All Wishes Complete: Ganesha left + compact card right (copy unchanged — shortening it needs approval).
- DrawingPad (SHARED): phone layout = 3-column tool grid (56px cells), canvas at native 3:2, close / Done / Save column on the right, clear of Replay/Sound. An iPad `scale(0.8)` on the pad (Dreams, max-height 900) is cancelled on phone. Favorite Food uses the same pad — re-check it there.
- Dream clouds: canvas 445x296 fits, Ganesha moved to the lower-left (124px), away from the bottom-right audio buttons.
- Comparison: flat side-by-side, no scroll; had to beat base rules (grid flex:1, 768px column stack, dream box 259px).
**Verified:** harness at 844x390 through Wish 1, Wish 2 (drag), Wish 3 (all reveals), All Wishes Complete, drawing, dream clouds, comparison; comparison also at 667x375.
- Stress-size pass (667x375, 740x360, 932x430): Wish 1 phone spawner now re-rolls spots under the zone badge / Replay+Sound / Ganesha host (bubbleFloat replaces the inner centring transform, so the box is top-left-origin); Wish 2 plate drop zones are 0.5 x width on phone (were 58px tall at 740x360, now >= 60px).
**Verified at all four sizes:** Wish 1 (max 4 bubbles, 0 overlaps over ~150 samples per size, wrong bubble does not count, hint highlight on-screen), Wish 2 (miss drag returns, 3 correct drops = 3/3, nothing under audio buttons), Wish 3 (frame fits, hit areas extend ~9px, art within 7px of its hotspot, tap outside does nothing), drawing (fits, no scroll, controls clear of audio), dream clouds (taps on canvas / cloud / Replay clear nothing; one Ganesha tap = one cloud), reveal state, comparison (no scroll).
**Open:** not measured at 667/932: the "All Wishes Complete" card (its entrance animation was stalled in the hidden preview; width is capped at min(65vw, 480px) and fits by arithmetic; measured OK at 844 and 740); two Ganesha taps ~80ms apart clear two clouds (existing behaviour on every device — decide if it should be throttled); the first bubble right after Wish 1 mounts may ignore the avoid-zones (one 8-sample hit at 667, 190 clean samples after); Favorite Food + other DrawingPad users need a look; empty-StoryProgressHeader fix is phone-only (iPad decision pending); changes are uncommitted.

## [2026-10-05] — Favorite Food: phone-landscape pass (same approach as Family Tree)
**Touched:** src/zones/about-me-hut/food/Favoritefoodgame.css only (one new `@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px)` block appended at the end; no JSX change).
**Changed:** Built from GMB_Favorite_Food_Mobile_Audit_and_Exact_Code_Plan.md but adapted to the real DOM, which differs from the doc (e.g. "My own" is the 8th grid card, not a `+` button; Draw/Type is a popup; activity positions are inline styles).
- Ganesha rows: one compact row, nth-child offsets reset; reveal cluster re-spaced (mouse no longer overlaps Ganesha).
- "Your turn!": Ganesha left + card right (the card was falling off the bottom).
- Child food / activity: 4x2 grids (activity overrides the inline left/top with scoped !important, so iPad is untouched); colour: 4x2 grid replacing the 980x420 canvas (earlier `!important` width/height needed matching).
- Draw/Type popup on the bottom edge; DrawingPad (shared) recomposed *scoped to this scene* as [3-col tool rail | canvas | Done/Save] using `display: contents`, canvas out of flow so its intrinsic size can't size the row; strokes verified at both corners + centre.
- TextInputModal (shared, scoped here): wide + shallow grid, 60px Continue/Cancel; ~211px tall (was 342).
- Comparison card: avatar header is a row (was stacked ~90px), title/columns/Continue no longer overlap.
**Verified:** harness at 844x390, 667x375, 740x360 through every phase (script checks on-screen + >=60px taps + overlaps). NOT run: 932x430, real device + software keyboard (TextInputModal autofocus still on), shared opening/completion at phone sizes, iPad regression screenshot (rules are gated by max-height 500px).
**Open:** Done + Save both kept (Save = download to device; audit suggests Done only - Madhurima's call); changes uncommitted.

## [2026-10-05] — Family Tree: phone-landscape (844x390) verification + fixes
**Touched:** src/zones/about-me-hut/family-tree/Familytreegame.css, Familytreegame.jsx.
**Changed:** The Family Tree phone plan (GMB_Family_Tree_Mobile_Audit_and_Code_Plan.md) was already in the code from an earlier checkpoint; this session ran every phase in the harness at 667x375 / 844x390 / 932x430 and fixed what was off. All CSS is inside the phone media block (iPad untouched).
- Ganesha 2x2: an iPad `:nth-of-type` margin rule beat the phone `top/left`, pushing the top row off-screen. Phone rule now doubled-class (no !important). Continue lowered to the bottom edge (it covered the lower labels).
- Child tray: border-box (was ~312px wide), ends above Replay/Sound, rows flex 55-60px so all 10 fit at 360-430px high; toggle moves to the tray's left edge while open; tray now closes on member pick (it covered the name modal + its X) and reopens on cancel.
- Done button was unreachable: the transformed / backdrop-filter tray was its fixed-position containing block, so it rode off-screen. Tray now slides with `right` + `visibility`, no transform/backdrop-filter. Done at left 22%, Remove pill / Undo toast on the same bottom row.
- Child tree avatars sized from height (60-68px) so 3 rows + Done fit.
- Name modal: no autofocus on phone-landscape (keyboard no longer jumps up before the question is seen) via PHONE_LANDSCAPE_QUERY in the JSX.
- Our Families comparison: rebuilt phone layout (title + two panels + Continue fit, no scroll, names >= 11px, location chip top-right; header left-aligned <= 740px wide). Uses scoped !important only where the base rules pin the same property.
- Follow-ups (same day): info card on phone now closes on any tap (X removed, "Tap anywhere to close" hint back, card click bubbles to the overlay on phones only); Ganesha-phase Continue moved to the right side, vertically centred (a bottom placement is cut off whenever browser bars shrink the viewport); Sound was a 48px box (iPad `.audio-toggle` !important leaking into phones) so it sat off-centre from Replay — phone block restores the shared 60px hit / 22px icon.
- Child phase pass 2 (all inside the phone block, no iPad rule edited): Done and Remove pill smaller (46px) and stacked in the left column (Remove above Done, Undo toast in Remove's slot); child tree bigger/lower (an iPad rule was lifting it 100px and shrinking it to 78% on phones); "Tap a member to remove" hint moved off row 3. Checked with 10 members at 844x390.
**Verified:** harness at 667x375, 844x390, 932x430 through Ganesha tree, info card, transition, child tray, name modal, 6-member tree + remove pill, comparison. NOT run: real device + software keyboard, shared opening/completion regression, 8-10 member tree, 740x360.
**Open:** test the name modal with a real phone keyboard; check 8-10 members (rows can hold 4+); shared SceneCompletion at phone sizes; changes are uncommitted.

## [2026-10-05] — Zone 1 hint flows: Sacred Assembly fix, Eyes / Ears / Tusk nest simplified
**Touched:** src/zones/symbol-mountain/scenes/final scene/SacredAssemblySceneV8.jsx, tusk/EyesPopUpGame.jsx, tusk/EarsSoundMatchGame.jsx, tusk/tuskNestFlow.json, src/lib/beatPlayer/BeatPlayerGame.jsx + .css, src/dev/GameTestHarness.jsx, src/dev/testChecklists.js.
**Changed:**
- Sacred Assembly: hint ladder re-armed mid card-VO and stale timers from earlier cards fired on later cards (card 3+ went straight to the glow). The ladder effect no longer depends on playSceneVoice (read via ref) and every timer carries a per-card generation token.
- Eyes: 2 steps — ~13s clue + bush-only cue for the next object, then that one object glows (no VO). Misses: 3 = clue, 6 = glow. Wrong taps are visual only; removed the "interesting" and "Tap the glowing bushes" lines.
- Ears: kept replay-all (10s) and clue + target sound (18s); final glow replays the target sound with no spoken line. Wrong taps: 1st = "Listen again" + all three sounds, 2nd = clue, 3rd = glow. Removed the 1/2/3 source numbers. Fixed the choosing clock holding a stale time during "Now choose the sound." (the clue fired at once and skipped the 10s replay).
- Tusk nest (BeatPlayer drag-to-target): reminder line "Add the X to the nest." at ~12s with an item nudge, then a persistent nest glow (new, raw-zone targets); no L3 VO; no hand after a real drag; 2nd wrong drop brings the glow early.
- Harness: clear storage now keeps checklist results. Checklists rewritten for sm-eyes, sm-ears, sm-tusk-live-v2.
**Verified:** vite build passes; Ears trace in the harness shows replay at ~10s, clue ~18s. Eyes and Tusk nest checked by Madhurima; the Sacred Assembly timer fix was not run live.
**Open:** BeatPlayer 12s two-step timing applies to every structured drag-to-target beat (only Tusk uses it today); Ears rapid wrong taps during replay-all may overlap replays; unused .ears-source-number CSS left in place; Modak files (FlowerJourneyGame2, GarlandGame3, NewModakSceneV7) show edits not made this session — left uncommitted.

## [2026-10-05] — Symbol Mountain Modak/Pond hint model recorded; Modak checklists split by game
**Touched:** CHANGELOG.md, src/dev/testChecklists.js, src/zones/symbol-mountain/scenes/modak/FlowerJourneyGame2.jsx.
**Changed:** Recorded the Symbol Mountain Modak/Pond teach-once hint pass in the 13-scene hint status table below. Split Modak QA into three harness checklists: `modak-calm` for Game 1 / Calm Mooshika, `modak-game2-new` for Game 2 / Bush-Branch-Marsh, and `modak-garland` for Game 3 / Garland. Harness aliases now route `sm-modak-game1`, `sm-modak-game2`, and `sm-modak-game3` to those specific checklists; the full `sm-modak` scene starts on the Calm checklist. Also reduced the Marsh emotion emoji default size from 100 to 72.
**Verified:** Madhurima confirmed all three Modak game checklists are fine. `git diff --check` passed on the changed files. Full build was not rerun for this small follow-up; the earlier build attempt reached Vite transform and then hung during chunk rendering.
**Open:** Pond code changes were already in the working history before this small follow-up; this entry records the status/table/checklist side rather than changing Pond code.

## [2026-10-05] — Hint simplification: two-step / teach-once model (Samaprabha, Finale, Favorite Food, Dreams & Wishes, My Indian Story)
**Touched:** SamaprabhaGame.jsx/.css, ShlokaRiverFinale.jsx/.css, Favoritefoodgame.jsx/.css, ObstacleRemoverGame.jsx, components/Wish2PlateDropGame.jsx, DreamsWishesGame.css, MyIndianStoryGame.jsx, GameTestHarness.jsx, webSpeechScripts.js, SuryakotiBankSimplified.jsx, voiceGuidance.js, testChecklists.js.
**The model (replaces the 10s/18s/26s notice → understand → do ladder where a child already knows the mechanic):** teach HOW once, never again after the child has done it; after that the hint answers WHERE/WHICH. Recognition/recall games have no "wobble everything" step: one meaning-clue VO at ~12-13s, then ~10s after the clue ENDS the correct answer glows and stays lit, no second VO. A wrong answer never clears or restarts the hint clock and never cuts a playing clue (it shakes; the option name is spoken only BEFORE the clue starts). Personal/reflection questions keep one prompt repeat at ~10s and nothing else.
**Changed (by scene):**
- Samaprabha: 3 states — teach (clue 1 until ring >=22%: pulse -> "Press and hold on the shadow." -> one full hold hand), find (clues 2-4: 12s pulse + "Look for another part of the shadow.", 25s exact region held quietly, no hand), keep-holding (held >=10% then released: 9s "Keep holding." + soft glow). Hand only in teach. Added the missing `scene11_sama_find_another` / `_hint_find` / `_hint_keep` lines to both Web Speech maps (find_another was silent in the harness).
- Shloka River Finale: ~13s meaning clue -> ~25s correct boat glows + word spoken once, stays lit; no all-boats nudge, no hand. A 2nd wrong answer on a slot plays the clue early (the hook's own escalation would have jumped to the rescue, so it is bypassed). Wrong taps/drops no longer stop voice; voice stops only on a correct answer. Layout: boats follow the left of the river in a wider zig-zag (top boats spaced apart), and each word's symbol shows large in the open water during the "say it together" recap.
- Favorite Food (Ganesha questions): ~13s semantic clue -> glow ~10s after the clue ends; choice wobble removed. Wrong tap speaks the option name only before the clue. Rescue glow redone as a deep-gold edge + orange glow (white / pale yellow were invisible or muddy on the cream table). Child questions unchanged (one repeat at 10s).
- Dreams & Wishes: Wish 1 clue at 13s -> kind bubbles glow (no all-bubble pulse, the 4-answer read-out removed; unkind bubbles shake only). Wish 2: hand once before the first food; after it "There's still an empty plate." + one food nudge + plate ring, never a hand. Wish 3: dashed oval hit-boxes removed (tap zones large and invisible, small golden marker per spot), one spot pulses then glows. Dream clouds: "Tap me to clear the clouds." / "Keep tapping." then Ganesha glow. Drawing: no ladder.
- My Indian Story: Ganesha Home by what the child knows (never dragged: one hand, "Move the magnifying glass around the map." + 3-wobble nudge, hand replays once; has dragged: ONE undiscovered spot glows at 12s then a ring at ~25s, no voice). Sanskrit + festival guesses: clue at ~12s, glow ~10s after it ends, card wobble removed; the card onClicks no longer clear the hint timers (a wrong tap used to kill the help for good) and wrong taps are shake-only once the clue starts. Play button pulses twice then repeats the line once at ~11s. Language reminder now "use or hear". Personal phases unchanged.
- Test harness: Suryakoti/Samaprabha teaching hand is gated on the intro line's action word (the harness mounted the game directly, so the hand showed immediately); Web Speech helper now passes the speech cue through.
**Scene-by-scene status (13 live scenes):**

| Scene | Zone | Two-step / teach-once hints? | Where recorded |
|---|---|---|---|
| Symbol Mountain Scene 1 — Modak (Calm Mooshika, Flower Journey, Garland) | Symbol Mountain | YES (teach each new gesture once; later hints point where/which; garland final rescue is visual) | 10-05 Symbol Mountain follow-up entry |
| Symbol Mountain — Pond | Symbol Mountain | YES (teach hold once, teach drag once, lotus uses reminders only) | 10-05 Symbol Mountain follow-up entry |
| Symbol Mountain — Tusk (Eyes, Ears, nest) | Symbol Mountain | Not recorded here; Eyes/Ears checklists rewritten (clue -> one exact object; replay -> clue + sound -> glow), uncommitted | checklist only |
| Symbol Mountain — Sacred Assembly (final) | Symbol Mountain | Not recorded here; checklist rewritten, uncommitted | checklist only |
| Shloka River 1 — Vakratunda / Mahakaya | Shloka River | NO — still the 09-22 ladder (Mahakaya got a new ladder on 09-26) | not in this entry |
| Shloka River 2 — Suryakoti | Shloka River | YES (teach first, remind once) | 10-05 earlier entry |
| Shloka River 2 — Samaprabha | Shloka River | YES | this entry |
| Shloka River 3 — Nirvighnam / Kurumedeva | Shloka River | NO — still the 09-22 ladder | not in this entry |
| Shloka River 4 — Sarvakaryeshu | Shloka River | NO — 10-02 settled-L3 only | 10-02 entry |
| Shloka River 4 — Sarvada | Shloka River | YES (12s clue + broad glow, 25s exact ring) | commit b4cbe56a, no changelog entry yet |
| Shloka River 5 — Finale | Shloka River | YES | this entry |
| About Me Hut — Family Tree | About Me Hut | NO | not in this entry |
| About Me Hut — Favorite Food | About Me Hut | YES (Ganesha questions) | this entry |
| About Me Hut — Dreams & Wishes | About Me Hut | YES | this entry |
| About Me Hut — My Indian Story | About Me Hut | YES | this entry |

**Verified:** syntax-checked with esbuild after each change; Madhurima ran the harness checklists — Samaprabha 13/14 (item 7, "find another" silent, fixed), Favorite Food 9/11 (glow fixed; item 5 awaiting a fresh-question retest), Dreams & Wishes passed ("fine"). Finale layout, My Indian Story, and the harness cue wiring were NOT confirmed in a browser. Commits: 9131ce91, 26ada340, 9002c4ee (Samaprabha/harness), 886b77ea, 81516942, 0a15aecd (Finale + Favorite Food), 122b853a (glow), cba21a73 (Dreams & Wishes), f5382500 (My Indian Story).
**Open:** run the Finale, My Indian Story and Samaprabha-opening checklists; retest Favorite Food item 5; My Indian Story still silently replaces the oldest pick on a 4th language / 5th festival (disable-at-limit proposed, undecided); Dreams & Wishes still carries unused `wish*Level2/3` flags; "Not recorded here" Symbol Mountain rows need their own entries once those uncommitted edits are committed; Vakratunda/Mahakaya, Nirvighnam/Kurumedeva, Sarvakaryeshu, Family Tree not yet reviewed against this model.

## [2026-10-05] — iPad Safari / iPad Pro sizing: which scenes and shared components were changed (index of the 10-04 / 10-05 entries)
**What this is:** a lookup table built from the iPad entries already in this file; nothing new was changed for it. "Shorter iPads" = landscape, up to ~900px tall (1024x670 harness size, iPad mini). "Pro" = `min-height: 901px` (iPad Pro 13). Real-device iPad checks have NOT been done for any row — all checks were in the dev harness.

| Scene / component | Zone | Files | Shorter iPads (<=900px tall) | iPad Pro | Checked (harness) |
|---|---|---|---|---|---|
| Opening + closing/celebration cards (shared) | Shared | OpeningModal.css, SceneCompletionCelebration.css | card zoom 0.8, Ganesha max 180px | unchanged | Pond, Modak, Symbol, Sacred Assembly: fine |
| Tusk nest game (cow) | Symbol Mountain | BeatPlayerGame.css, tuskNestFlow.json | cow `scale: 1.2` (stopgap) | — | cow size/position still open |
| Ears sound-match | Symbol Mountain | EarsSoundMatchGame.jsx | DEFAULT_LAYOUT from the Visual Flow Editor JSON (centerRock, rightSource, hit zones, cow) | — | a saved browser layout overrides the new defaults |
| Symbol card (all Symbol Mountain scenes) | Symbol Mountain | SymbolCardModal.css | scaled 0.85 | scaled 1.15 | from screenshots; not re-checked |
| Symbol Mountain sidebar | Symbol Mountain | SymbolSidebar.css | tap 56->50px, icon 42->38px, gap 6->4px | unchanged | from screenshots; tap area is under the 60px rule by choice |
| Shloka River sidebar rail | Shloka River (all scenes) | AppSidebar.css | icons 60->44px, gap 4px, pill 62px | unchanged | fine |
| Chant card | Shloka River | ChantCardModal.css | scale 0.78 | unchanged | fine |
| Syllable strip (shared) | Shloka River (all scenes) | SyllableHighlight.css | text 15px, tighter padding, top 56px | unchanged | NOT re-checked after the edit |
| Sarvada (picture + boat) | Shloka River | SarvadaGame.css | picture frame 52vh->44vh, boat clamp(130px,20vw,210px), Ganesha clamp(32px,4.6vw,54px) | unchanged | from screenshots; tap accuracy on the smaller picture to confirm |
| Sarvakaryeshu (card + boat) | Shloka River | SarvakaryeshuGame.css | card `zoom: 0.8`, top 38%, boat clamp(220px,24vw,300px) | unchanged | clearance calculated, not measured; other screens not looked at |
| Family Tree | About Me Hut | Familytreegame.css | tree + circles scaled together; build rows/tree/circles resized; Remove/Done lowered; Ganesha on Kartikeya's row | tree/circles +10%, bigger Continue (fixed its jump on press), bigger fact card + tray, "Our Families" cards +25% | 1024x670, mini, Pro 13: fine, FROZEN |
| My Indian Story | About Me Hut | MyIndianStoryGame.jsx/.css, AboutMeComparisonCard.css | map ~14% bigger, guess/choice/final screens re-sized in the `--u` unit | same `--u` sizing (all iPads) | Home, guess screens, language choice, final compare card on all 3 iPads: good |
| Favorite Food | About Me Hut | Favoritefoodgame.css | choice rows 21% up; child food/activity Draw+Type lifted | Ganesha rows x1.25, child grids/hearts/ring enlarged, cards/titles 1.15-1.3 | several screens, not all on every iPad; NOT frozen; child colour screen on short iPads open |
| Dreams & Wishes | About Me Hut | DreamsWishesGame.css | Draw-your-dream pad 0.8; dream-clouded card 480x320 and Ganesha up/in | Wish 1 globe 378px, faces x1.5, bubbles +50%, pad 1.3 | all three iPads: fine |

**Still open on a real iPad (not just the harness):** the comparison screen for all 4 About Me Hut scenes (Family Tree, Favorite Food, Dreams & Wishes, My Indian Story).

**Not yet iPad-passed (T20 open):** Shloka River Grove, Bank (Suryakoti/Samaprabha), Chant and Finale (scenes 05-09 not individually passed); Zone 1 and Zone 2 real-device checks. The harness lays the game out ~44px below the visible area, so bottom-edge cut-offs seen there are partly an artifact.

## [2026-10-05] — Zone 1 iPad pass done in harness; opening/closing cards, nest cow, Ears layout, Dreams tweaks
**Touched (uncommitted at time of writing):** src/zones/shared/components/OpeningModal.css, src/lib/components/celebration/SceneCompletionCelebration.css, src/lib/beatPlayer/BeatPlayerGame.css, src/zones/about-me-hut/enjoy/DreamsWishesGame.css, src/zones/symbol-mountain/scenes/tusk/EarsSoundMatchGame.jsx.
**Changed:** shared opening + closing cards on shorter iPads — card zoom 0.8, Ganesha max 180px (Pro unchanged); nest-game cow `scale: 1.2` (stopgap, the breathing animation owns transform so `scale` is used); Ears DEFAULT_LAYOUT updated from Madhurima's Visual Flow Editor JSON (centerRock, rightSource, their hit zones, cow); Dreams dream-clouded card 480x320 and Ganesha moved up/in on shorter iPads.
**Verified:** Madhurima checked Pond, Modak, Symbol, Sacred Assembly in the harness: fine. Real-device check is next (the harness lays the game out ~44px below the visible area, so bottom-edge cut-offs there are partly an artifact).
**Open:** nest cow size/position (use the layout debug `?game=sm-tusk-nest-debug`, then paste into tuskNestFlow.json); a saved Ears layout in the browser overrides the new defaults; real-device iPad checks for all three zones; Zone 2 scenes 05-09 not individually passed.

## [2026-10-05] — Shloka River: Sarvada picture + boat sized for shorter iPads
**Touched:** src/zones/shloka-river/scenes/scene4/SarvadaGame.css.
**Changed:** landscape up to 900px tall — find-the-symbol picture frame width limit 52vh -> 44vh (width changed, not zoom, so tap coordinates still map 1:1 onto the picture); boat width clamp(130px, 20vw, 210px) (was 160-280px) and the seated Ganesha clamp(32px, 4.6vw, 54px). iPad Pro unchanged.
**Verified:** from Madhurima's screenshots; not re-checked after the edit. Tap accuracy on the smaller picture to be confirmed.
**Open:** rest of Zone 2 T20 (Grove, Bank, Chant, Finale).

## [2026-10-05] — Shloka River: Sarvakaryeshu card + syllable strip sized for shorter iPads
**Touched:** src/zones/shloka-river/scenes/scene4/SarvakaryeshuGame.css, src/zones/shloka-river/shared/SyllableHighlight.css.
**Changed:** landscape up to 900px tall — Sarvakaryeshu scenario card `zoom: 0.8` and `top: 38%`, boat width clamp(220px, 24vw, 300px) (the boat sat in front of the middle option); shared syllable strip (Sar va kar yeshu / Sur ya ko ti) text 15px, tighter padding, top 56px for every Shloka River scene. iPad Pro unchanged; phones keep their own rule.
**Verified:** from Madhurima's screenshots; the card/boat clearance was calculated, not measured, and the syllable strip was not re-checked after the edit.
**Open:** other Sarvakaryeshu screens (correct answer, rescue) not looked at; rest of Zone 2 T20 (scenes 05-09).


## [2026-10-05] — Suryakoti hints simplified: teach first, then remind once (25s "can't find it" cue still open)
**Touched:** src/zones/shloka-river/scenes/Scene2/components/SuryakotiGame.jsx + .css; src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx; src/lib/config/content/voiceGuidance.js; src/dev/testChecklists.js.
**Changed:**
- Model: DON'T KNOW HOW (nothing rubbed on the first patch) -> the first-time teaching ladder: ~10s a clearly visible small glow spot (no voice), ~18s short scratch hand + "Rub the glowing spot.", ~8s after that line the longer 2-pass hand with NO voice (the "Rub right here." line was tried and dropped). ALREADY KNOWS HOW (any rubbing on this patch, or a patch already finished) -> no more hands/glow spot: ~10s idle one short reminder — "Keep rubbing.", or "Almost there!" once the WHOLE game is ~75% done (3 of 4 patches finished, counting this patch's progress toward its 42% completion target); it is said once and re-armed only after the child rubs again; ~25s idle a quiet cue for the remaining dark area, no voice, then stop.
- Bug fix: the hint clock never restarted after a partial rub (enabled was read from a ref, so lifting the finger caused no re-render); now tracked in state (isRubbing).
- The glow/hand target now aims at the deepest uncleared point (farthest from any cleared cell), not the average of all dark cells (which landed inside the already-rubbed area once the rub bands became broad). L1 glow was ~7-13% alpha on a near-black layer (invisible); now clearly visible, ~half the patch width (max 16%), 3 pulses.
- Voice content: removed surya_hint_here / surya_hint_continue; added surya_hint_almost ("Almost there!"); "Keep rubbing." (surya_hint_keep) reused.
- Checklist: 10 steps for the above.
**Verified:** Madhurima ran the checklist in the harness (10/10 ticked). eslint clean; CSS compiles.
**Open:** the ~25s "can't find the rest" cue is NOT showing properly (checklist steps 5 and 6: "leave this — not showing", "same as before"). Tried in order: a small spot at the densest dark cluster (cut off in the top-left corner), a spot at the deepest dark point sized to fit (faint ring on the screen edge), and finally a screen-blended warm light wash over the whole active band (not visible enough). Madhurima parked it to do later. Ideas for later: fade the dark canvas (opacity pulse) while the patch is active instead of an overlay, or shimmer sparkles over the uncleared cells, or drop the visual and rely on the reminder voice. Also still undecided: whether the reminder should have a middle line (e.g. "You're doing great!") by overall progress.

## [2026-10-05] — Symbol Mountain: symbol card + sidebar sized for iPads
**Touched:** src/zones/symbol-mountain/shared/components/SymbolCardModal.css, SymbolSidebar.css.
**Changed:** symbol card ("Do you know why I ride Mooshika?") scaled 0.85 on shorter iPads (landscape, >=1000px wide, <=900px tall) and 1.15 on the Pro, via the `scale` property (its animation owns transform). Sidebar rail on shorter iPads: tap areas 56->50px, icon 42->38px, gap 6->4px, so it no longer reaches the replay button (~510px -> ~440px tall). Pro unchanged.
**Verified:** from Madhurima's screenshots; she asked for both changes. Not re-checked after the edit at the time of commit.
**Open:** sidebar tap area is 50px (under the 60px rule) by choice for fit; revisit if tapping is hard on a real iPad.

## [2026-10-05] — Shloka River: sidebar rail + chant card sized for shorter iPads
**Touched:** src/zones/shloka-river/shared/AppSidebar.css, src/zones/shloka-river/shared/components/ChantCardModal.css.
**Changed:** landscape under 900px tall — the 8-icon rail overflowed past the top (icons 60px -> 44px, gap 4px, pill 62px); the chant card ("My great form can hold a lot") was taller than the screen (scale 0.78 via the `scale` property, since its animation owns transform). iPad Pro unchanged.
**Verified:** Madhurima checked on the shorter iPads: fine.
**Open:** rest of Zone 2 T20 (scenes 05-09).

## [2026-10-05] — Dreams & Wishes: iPad sizing pass
**Touched:** src/zones/about-me-hut/enjoy/DreamsWishesGame.css (blocks appended at the end).
**Changed:** iPad Pro — Wish 1 globe 378px, faces ring x1.5, bubbles +50% (inline sizes overridden with !important); "Draw your dream" pad (shared Drawingpad, scoped to this scene) scaled 0.8 on shorter iPads and 1.3 on the Pro via transform (not zoom, so touch mapping stays right); "We Both Have Wishes" Continue pinned to the bottom of the overlay with 92px reserved.
**Verified:** Madhurima checked the screens on all three iPads in the harness: fine.
**Open:** Zone 2 (Shloka River) T20 passes. NOTE for testing: the harness lays the game out ~44px below the visible area (toolbar), so bottom-edge cut-offs there are partly a harness artifact (left unchanged by choice).

## [2026-10-05] — Favorite Food: iPad sizing pass (Pro enlargements, shorter-iPad lifts)
**Touched:** src/zones/about-me-hut/food/Favoritefoodgame.css (blocks appended at the end).
**Changed:** iPad Pro (`min-height: 901px`) — Ganesha choice rows (sweets 22->18% up, colours/activities/friends) scaled 1.25 with the centring translate kept in the transform; child food grid 1.25, colour hearts 1.2, activity ring 1.25 (17% up); "Your turn" card + Ganesha 1.15; celebration Ganesha/food bigger; Draw/Type 1.3x; friend-name box zoom 1.3; story header zoom 1.25; picked icon zoom 1.3; "We're Friends Now!" card/title/Continue zoom 1.3. Choice-name gap tightened (-14px, colours -24px, Pro -20/-30px). Shorter iPads (`max-height: 900px`) — choice rows 21% up; child food Draw/Type 13% up; child activity ring 29% and Draw/Type 13% up (clipped before).\n**Verified:** CSS written from Madhurima's screenshots; she checked several screens, not all on every iPad. Browser could not open localhost this session, so no direct run.\n**Open:** child colour screen on short iPads; Dreams \& Wishes and Zone 2 T20 passes; Favorite Food NOT frozen.\n

## [2026-10-04] — Symbol Mountain hint pass complete (Eyes prompt, Tusk nest hand/zone/voice) + checklist status panel
**Touched:** src/lib/beatPlayer/BeatPlayerGame.jsx; src/lib/components/feedback/GestureDemo.jsx; src/zones/symbol-mountain/scenes/tusk/tuskNestFlow.json + EyesPopUpGame.jsx; src/dev/TestChecklistPanel.jsx + testChecklists.js.
**Changed:**
- Tusk nest: the demo hand never travelled — BeatPlayer's gestureDemoFromTo looked the target up as an item, but the nest target is a raw {x,y,w} zone, so from === to and the hand sat on its start spot (teaching, L1, L2, L3). Now uses the zone position. Nest drop zone width 16 -> 12. From the 2nd wrong drop the current hint line is spoken again (unless it is still speaking), so a line cut by the next grab is not lost.
- GestureDemo: keyframe injection is keyed on the coordinate values, not object identity (a parent re-render with fresh {x,y} literals used to restart the hand).
- Eyes: tapping the second object while the first one's found-line was speaking cut that line and its end callback said "Now find the X" over the found line; the prompt (and the idle clock it arms) now skips an already-found object.
- Checklist panel: the picker shows each checklist's status (green dot + passed, red dot + failed, "Done" only with zero failures, red "Bugs" otherwise).
**Verified:** Madhurima ran all seven Symbol Mountain checklists in the harness — all Done, 0 failures (Branch 9, Bush+Marsh 8, Garland 7, Pond 5, Eyes 6, Ears 5, nest 9). eslint clean on changed files; not otherwise automated.
**Open:** Shloka River + About Me Hut checklists still to run (Mahakaya, Samaprabha, Kurumedeva, Nirvighnam, Sarvakaryeshu, Sarvada, Finale, Suryakoti, Vakratunda, Favorite Food, Dreams & Wishes, My Indian Story, sidebar check); Madhurima's tuned nest drop-zone position (50.95, 55.2) not saved; full build before pushing.

## [2026-10-05] — Family Tree: iPad sizing pass (frozen)
**Touched:** src/zones/about-me-hut/family-tree/Familytreegame.css (iPad blocks appended at the end of the file).
**Changed:** shorter iPads — tree + circles scaled together, build-your-tree rows/tree/circles resized, Remove/Done lowered; iPad Pro — tree/circles +10%, bigger Continue (also fixed the Continue jumping right on press: the shared pill hover/active transform dropped translateX(-50%)), bigger fact card and tray, "Our Families" cards +25%; Ganesha moved onto Kartikeya's row in "Our Families" on every iPad.
**Verified:** checked by Madhurima on 1024x670, iPad mini and iPad Pro 13 in the harness; frozen.
**Open:** Favorite Food, Dreams & Wishes and Zone 2 still need the T20 iPad pass. Not committed yet.

## [2026-10-04] — Indian Story: iPad sizing pass (--u unit) on map, guess, choice and final screens
**Touched:** src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx + .css; src/zones/about-me-hut/components/AboutMeComparisonCard.css.
**Changed:** Ganesha Home and Child Home now share identical wrapper spacing; map ~14% bigger (65% of app height) and its pins/labels/glow scale from the map width (`--mis-map-w`) so they match on every iPad. Language guess and Festival guess screens (cut off at 1024x670) re-sized from `--u` instead of vh/vw clamps; removed the `!important` fest-card size override. Language choice: cards ~12% shorter, counter text moved down, block lifted (paddingBottom 20u) so the text no longer overlaps the bottom row. Final "My Indian Story" compare card sized entirely in `--u` (scoped to `--story-connect`, rules last in AboutMeComparisonCard.css); child-column icons/gaps in the JSX moved to `--u`.
**Verified:** vite build passes; Madhurima checked Ganesha/Child Home, guess screens and language choice in the harness; final compare card re-checked by Madhurima on all 3 iPads: good.
**Open:** T20 for Family Tree / Favorite Food / Dreams and Zone 2. Other uncommitted work in the tree (Garland DECISIONS entry, Tusk, Pond, BeatPlayer, GestureDemo, testChecklists) is not part of this commit.


## [2026-10-04] — Garland carry hints finally start (clock bug), visible L1 lift, 4s Modak gap
**Touched:** src/zones/symbol-mountain/scenes/modak/GarlandGame3.jsx + .css.
**Changed:**
- BUG FIX: in the carry step (drag the garland to Ganesha) no hint ever appeared after the teaching hand. The carry 10/18/26 clock started after `await speakAsync(VO.ready)`, guarded by the effect-scoped `cancelled` flag; `setPhase(READY)` flips `isBuild`, re-running the effect and firing its cleanup (cancelled = true) while the line was still speaking, so the clock never started. Now guarded by `isActiveRef` (stops only if the game is deactivated). The guard dates from the original carry-hint commit e3e23144, so this probably never worked. The build-phase intro uses a similar guard; it passed testing and was left alone.
- Carry L1: the 4px garland lift was too subtle to notice; now 3 clear lifts (12px, slight grow, soft gold glow) then stops.
- After the garland lands on Ganesha, the golden Modak above Mooshika now stays ~4s before the symbol reveal (was ~2.1s: glow at 1.1s, reveal at 3.2s -> now 5.1s).
**Verified:** Madhurima re-tested Garland in the harness after the fix: working. eslint clean on GarlandGame3.jsx.
**Open:** Garland carry L3 Ganesha glow still pulses forever (not yet moved to the settled-L3 standard); Garland checklist step "Carry: miss 3 times quickly" still to run.

## [2026-10-04] — Garland (Modak Game 3) build hints: L2 wording, L3 tap hand
**Touched:** src/zones/symbol-mountain/scenes/modak/GarlandGame3.jsx + .css; src/dev/testChecklists.js.
**Changed:** Build phase (tap the six flowers). L2 line was "Tap another flower." — wrong for a child who has tapped nothing — now "Tap any flower." L3 (8s after the L2 line ends) now shows a tap GestureDemo on the first remaining flower (rendered inside the garland workspace so the flower's own % position lines up) plus ONE short line "Tap this flower." (L2 and L3 no longer say almost the same thing). The golden ripple ring on that flower now runs 3 ripples (in step with the 2-pass hand) then stays as a quiet static ring until the child taps (was an endless ripple). Carry phase unchanged: its L3 Ganesha glow still pulses forever (not yet moved to the settled-L3 standard).
**Verified:** eslint clean on GarlandGame3.jsx; GarlandGame3.css compiles (esbuild); NOT browser-tested — hand position over the flower not yet confirmed by eye.
**Open:** run the Garland checklist (build-phase L1/L2/L3, and L2 with no flower tapped); confirm the hand lands on the flower at iPad sizes; decide whether the carry-phase L3 glow should also settle (DECISIONS 2026-10-02 settled-L3).

## [2026-10-04] — Interaction boundary audit complete across active scenes
**Touched:** INPUT_AUDIT.md; docs/INTERACTION_BOUNDARY_AUDIT_PROCESS.md; docs/ACTIVE_GAME_MECHANICS.md.
**Changed:** Marked the input-boundary audit done across Symbol Mountain, Shloka River, and About Me Hut. Added the About Me Hut scene rows to the audit table, clarified that the Shloka River Finale boat choices now use polygon hit zones, and converted the handoff doc from a remaining-work list into a completed-audit process note. About Me Hut completion is recorded from the separate AI pass; current working-tree code changes for My Indian Story were left untouched.
**Verified:** Git history shows the interaction-boundary overlay commit (`ba1ecdfd`) and finale polygon commit (`ddd74412`). Current status still has only the separate About Me Indian Story code changes outside this documentation update.
**Open:** none for the interaction-boundary audit.

## [2026-10-02] — Voice + Replay controls: soft halo, smaller, equal size
**Touched:** src/App.css (size variables), src/lib/components/ui/AudioToggle/AudioToggle.css, src/lib/components/feedback/VOReplayButton.css.
**Changed:** Voice (mute) and Replay no longer sit in a hard white / lavender-bordered circle. They are now a small icon in a soft translucent cream halo (no border, no shadow), subtle (88% opacity) until tapped, hovered or playing. Gameplay variant (live scenes, iPad + phone): halo 36px for BOTH controls (was 42 / 40), Voice icon 20px, Replay icon 24px (its PNG has transparent padding, so it needs a bigger box to look the same weight). Tap area stays 60px (CLAUDE.md touch rule + Mobile Step 1 decision) — the critic's 44-48px suggestion was not followed. Legacy variant: icons 26-32px (were 36-48) inside the halo; replay wave rings changed from white to soft lavender so they show on the halo.
**Verified:** the three CSS files compile (esbuild). NOT checked visually in a browser; halo may be faint on cream/pink scenes.
**Open:** eyeball Family Tree + one Symbol Mountain scene on iPad/phone sizes; if the halo is too faint raise it from 60% to ~70%; tune the 24px replay icon if it still looks small/large next to the speaker.

## [2026-10-02] — Choice-game hint ladders: settled L3, wrong taps keep the ladder (My Indian Story, Favorite Food, Sarvakaryeshu)
**Touched:** src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx + .css; src/zones/about-me-hut/food/Favoritefoodgame.css; src/zones/shloka-river/scenes/scene4/SarvakaryeshuGame.css; src/dev/testChecklists.js.
**Changed:**
- Ganesha Home (magnifier): L3 now rings every spot not yet found (3 at the start) for ~8s, then the rings end and the ladder stays quiet until the child moves the magnifier (fresh 10/18/26). No pointing emoji existed in code (only a stale log line). Dragging the magnifier no longer clears a visible hint; finding a spot resets the ladder.
- Language Ganesha: L2 is ONE line, "Think of the language many shlokas are in." (chant no longer replayed); removed the standalone "Tap play." line (fallbacks use "Tap play and listen carefully."). L3: Sanskrit card pulses 3x (~8s) then a quiet static gold highlight; no VO.
- Festival Ganesha: L2 "Think of the festival that celebrates Ganesha." (was "...my favorite sweet"); L3 same settled treatment on Ganesh Chaturthi.
- A wrong tap no longer ends/restarts the Language/Festival ladders (shake state removed from the effect gate + deps); after L3 the answer stays highlighted. L3 also arms after a 7s limit if the L2 line is cut or its "ended" never arrives.
- Favorite Food L3 and Sarvakaryeshu L3: 3 pulses (~8s) then static highlight (were pulsing forever). Favorite Food L3 stays visual-only; Sarvakaryeshu keeps its single "Remember? ..." line (spoken once).
- Same day: the three My Indian Story idle ladders no longer list their own level as an effect dependency (it restarted 10/18/26 on every level change).
- Checklists: Ganesha Home, Language, Festival, Favorite Food, Sarvakaryeshu steps.
**Verified:** the game file compiles (esbuild) and the checklist file lints clean; NOT browser-tested.
**Open:** run the My Indian Story / Favorite Food / Sarvakaryeshu checklists; Ganesha Home L3 currently ends after ~8s — critic suggested a quiet static ring may remain (DECISIONS PENDING 2026-10-02); Family Tree / Dreams & Wishes ladders not reviewed against the settled-L3 standard; full build before pushing.

## [2026-10-02] — Mobile Step 3E: InnerMandala phone-landscape treatment (Step 3 complete)
**Touched:** src/lib/components/celebration/InnerMandala.css + .jsx (middle-ring hit disc + tap router).
**Changed:** Overlay mandala sized to 66dvh with message and hint below it (hint no longer overlaps the message), safe-area padding, no scroll; invisible middle-ring hit disc routes taps by angle to the nearest of the 8 symbol petals (active only on phone landscape).
**Verified:** headless Chrome with the REAL InnerMandala at 667x375 and 844x390: mandala/message/hint inside viewport, overflow hidden, 24/24 simulated middle-ring taps routed to the correct petal, 0 wrongly routed to the outer ring, outer tip tap still reaches the outer ring. The hint-under-message offset was applied after the last run (arithmetic check only). Not on a physical device.
**Open:** on-device pass of all Step 3 modals; delete untracked __*_test.html / src/dev/__*TestMain.jsx harness files; Step 3 then done -> next: per-scene object composition (one hard scene first).

## [2026-10-02] — Mobile Step 3D: SymbolCardModal + ChantCardModal phone layouts
**Touched:** src/zones/symbol-mountain/shared/components/SymbolCardModal.css + .jsx (hidden-by-default close X); src/zones/shloka-river/shared/components/ChantCardModal.css.
**Changed:** Wide two-column panel on phone landscape (icon left, text right), visible 60px close X on the symbol card, Practice Chanting on a full-width 60px row, chant close button pulled inside the card (60px hit / 42px visible), helper + footer lines hidden on phone. Tablet/desktop unchanged.
**Verified:** headless Chrome with the REAL components, all 8 symbol cards + all 8 chant cards at 667x375 and 844x390 (symbol) / 667x375 (chant re-check after the close-button fix): card inside viewport, all parts inside card, no internal scroll, close >= 60px, chant CTA 60px; screenshots reviewed. Madhurima is testing on device.
**Open:** Step 3E InnerMandala (CSS written, being measured); on-device pass of all Step 3 modals; delete the untracked __*_test.html / src/dev/__*TestMain.jsx harness files.

## [2026-10-02] — Mobile Step 3B + 3C: completion screen and SymbolAutoReveal phone layouts
**Touched:** src/lib/components/celebration/SceneCompletionCelebration.css; src/lib/components/reveal/SymbolAutoReveal.css + .jsx (markup: hidden back-icon + text wrapper).
**Changed:** Completion — phone-landscape shell like OpeningModal (small Ganesha, cream card, one 60px primary button, quiet Home/Play Again links with 60px hit areas, trophies/badge scaled, no scroll, no lotus). SymbolAutoReveal — horizontal flip card: symbol front; symbol + name + affirmation + 'Tap to collect' pill on the back. Tablet/desktop unchanged.
**Verified:** headless Chrome with the REAL components: completion in 6 live variants at 667x375 and 844x390 (card inside viewport, CTA 60px, quiet-action hit boxes 60px and not overlapping the CTA, trophies + bridge line fit, no clipped child, overflow hidden, no VO replay); SymbolAutoReveal with short/long names and affirmations at 667x375 and 844x390 (card + all parts inside, no overflow, 24/20/16px type). Screenshots reviewed. Not yet on a physical device.
**Open:** Step 3D SymbolCardModal/ChantCardModal phone layout; Step 3E InnerMandala; on-device check of the reveal fly animation.

## [2026-10-01] — Mobile Step 3A: OpeningModal phone-landscape layout
**Touched:** src/zones/shared/components/OpeningModal.css (CSS only).
**Changed:** New block under the canonical phone condition: wide/shallow card, small Ganesha left, one icon row, no lotus/connector, 60px CTA, no scroll, clamp()/dvh sizing (no new fixed-px !important). Card is a plain rounded cream card on phone instead of the aspect-locked organic SVG. The pre-existing 568-1023px landscape block is now limited to height > 500px so tablets keep their look.
**Verified:** headless Chrome with the real OpeningModal for all 13 live scenes at 667x375, 844x390, 932x430: card inside viewport, CTA fully visible and 60px, no scroll, no clipped child, one icon row, lotus hidden; screenshots reviewed at 667 and 844. Tablet/desktop CSS untouched. Not yet checked on a physical device.
**Open:** Step 3B completion screen, then SymbolAutoReveal, SymbolCardModal/ChantCardModal, InnerMandala.

## [2026-10-01] — Hint system: only meaningful progress clears hints + floating test checklist
**Touched:** src/lib/hooks/useRepeatedHintCycle.js; src/lib/components/feedback/GestureDemo.jsx; src/lib/beatPlayer/BeatPlayerGame.jsx; Modak (FlowerJourneyGame2, GarlandGame3); Symbol Mountain (EyesPopUpGame, EarsSoundMatchGame, PondSceneSimplifiedV4); Shloka River (SuryakotiGame, SamaprabhaGame, KurumedevaGame, MahakayaRescueGame, NirvighnamGame, SarvakaryeshuGame, ShlokaRiverFinale); About Me (ObstacleRemoverGame, MyIndianStoryGame); NEW src/dev/TestChecklistPanel.jsx, src/dev/testChecklists.js, src/dev/TEST_CHECKLISTS.md; GameTestHarness.jsx (mounts the panel).
**Changed:**
- Hook: `markProgress` / `markAttempt` / `markWrongAttempt` / `markContinuousProgress` (700ms throttle); `markInteraction` kept as a temporary alias of `markProgress`. A wrong attempt never clears a visible hint; 2nd wrong → L2, L3 only from L2 and never cuts a speaking L2 line. A cut/never-ended L2 line no longer gates L3 forever (12s limit; same idea in Flower Journey, Garland, Eyes, Ears).
- `GestureDemo` is display-only: no longer dismisses on any pointerdown (`dismissOnAnyPointer` opts back in).
- Partial attempts keep a visible hint (Flower Journey bush/branch/marsh, BeatPlayer nest, Garland, Pond, Mahakaya, Nirvighnam, Finale, Kurumedeva). Wrong attempts now escalate (Kurumedeva, Finale, Sarvakaryeshu). Samaprabha: only a touch ON the clue cuts VO / dismisses the teaching hand. Dreams & Wishes: a wrong bubble no longer resets hints. Pond: partial tries no longer wipe the failed-attempt streak.
- Flower Journey: hint VO replays each ladder cycle (was once per phase); new Marsh line "Good jump! Now the next safe spot." after the first jump.
- Sidebar: reopening within the 400ms replay window used to drop the interrupted line (intro never finished → hint clock never armed → frozen hints). Fixed in Garland, Flower Journey, Eyes, Ears. Ears tab-switch now uses the same tracked interrupt/replay (no early advance, no stale replay).
- My Indian Story: the three idle ladders listed their own level as an effect dependency, restarting the 10/18/26 chain on every level change; removed.
- Dev harness: floating step-by-step test checklist (Pass/Fail, notes, screenshots, pop-out window, HTML/markdown report), one list per game grouped by zone.
**Verified:** eslint on changed files (new code clean; remaining errors/warnings pre-existing); one full `vite build` passed mid-session. NOT browser-tested: Samaprabha/Kurumedeva/Mahakaya/Nirvighnam/Sarvakaryeshu/Finale/Pond/Indian Story/Garland/Eyes/Ears/nest changes. Flower Journey branch (9 steps) and generic gesture checks passed in the harness; Bush/Marsh 7 of 8 passed (step 7 failed before the L3 fix).
**Open:** run the per-game checklists; final full build → staging → Netlify preview → prod; Ears/other `markInteraction` callers still on the alias; TASKS T62. Several scene files carry earlier uncommitted sidebar-pause work that was committed along with these changes (noted in the commit messages).

## [2026-10-01] — Mobile Step 1: phone gameplay chrome foundation + Home removed from 13 live scenes
**Touched:** App.css, ZoneBadgeButton.jsx/.css, AudioToggle.css, VOReplayButton.css, SymbolSidebar.css, ZoneWelcome.css, and the 13 live scene files (NewModakSceneV7, PondSceneSimplifiedV4, SymbolMountainSceneV3, SacredAssemblySceneV8, VakratundaGroveSimplified, SuryakotiBankSimplified, NirvighnamChantSimplified, SarvakaryeshuChantSimplified, ShlokaRiverFinale, Familytreegame, Favoritefoodgame, ObstacleRemoverGame, MyIndianStoryGame).
**Changed:** Revised the external Step 1 pack before applying (see DECISIONS 2026-10-01): scoped `variant="gameplay"` Zone, 60px hit / 46px visible controls, canonical 500px phone breakpoint (480px rules migrated), fixed-position VOReplay on phone, no safe bands, OFF-state dimming preserved. HomeButton import + render removed from the 13 scenes; Zone kept with `variant="gameplay"`. Parked zones untouched. Not committed.
## [2026-10-01] — Mobile Step 2: phone collection drawer (rosette) for Symbol Mountain + Shloka River
**Touched:** NEW src/lib/components/collection/PhoneCollectionDrawer.jsx/.css, src/lib/utils/collectionTarget.js, public/images/icons/symbol-collection-rosette.png; EDITED SymbolSidebar.jsx, AppSidebar.jsx, SymbolAutoReveal.jsx, useSymbolCollection.js, SymbolCardModal.css, ChantCardModal.css, and the 7 scenes that computed a flight target (Modak, Pond, Tusk, Vakratunda, Suryakoti, Nirvighnam, Sarvakaryeshu); GestureDemo.jsx (exemption — already landed inside 712618be).
**Changed:** Phone landscape hides the rail and shows a rosette button + 4x2 symbols-only drawer; `getCollectionTarget` makes symbols fly to the rosette on phone and to the exact rail slot elsewhere; drawer owns the sidebar pause (cards inside it do not end it); locked taps are neutral (tap + pulse); cards raised to z 2100 above the drawer (2050).
**Verified:** headless Chrome with the REAL SymbolSidebar / AppSidebar + SymbolAutoReveal + useSidebarPause at 844x390 (both) and 667x375 (SymbolSidebar): rail hidden, flight delta = rosette centre, gold bloom on rosette, new symbol unlocked in the drawer, 4 columns / 8 items / no text, card above drawer, scene stays paused after closing a card, resumes after closing the drawer. NOT run through full Pond/Vakratunda gameplay or on a physical device.
**Open:** SymbolCardModal / ChantCardModal phone layout (Step 3); OpeningModal + completion phone layouts (Step 3); on-device check of flight + bloom in a real scene; do not merge/ship Step 1+2 together until QA'd.

**Verified:** eslint clean on changed JSX; no HomeButton refs left in the 13 files. NOT yet checked visually at 667x375 / 844x390 / 932x430.
**Open:** visual QA at the 3 phone sizes; Step 2 Wisdom button + drawer (reusing useSidebarPause, generic collectionTarget); do not merge/ship before Step 2. Other 480px rules (CleanProfileSelector, Enhanced.css) belong to the later non-gameplay phase. Tablet Voice/Replay still 36px (pre-existing, below the 60px rule) — decide separately.

## [2026-09-30] — Suryakoti: broad percentage rub bands replace small scratch targets
**Touched:** src/zones/shloka-river/scenes/Scene2/components/SuryakotiGame.jsx, SuryakotiGame.css.
**Changed:** Suryakoti now tracks progress with four overlapping normalized rectangle bands (`sur`, `ya`,
`ko`, `ti`) instead of small circular/ellipse targets. Rubbing anywhere still visibly clears the dark
canvas, while progress counts inside the current broad left-to-right band (`0–90%` height, bottom
10% excluded). Completion threshold lowered to `0.42`, grid is `10 x 16`, and the L1 hint is a soft
band-sized glow instead of a permanent circular ring.
**Verified:** focused `npx eslint src/zones/shloka-river/scenes/Scene2/components/SuryakotiGame.jsx`
passed.

## [2026-09-30] — Samaprabha: press-and-hold switched to the Pond hold behaviour
**Touched:** src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx, SamaprabhaGame.css (uncommitted).
**Changed:** Hold now works like the Pond lotus/rock hold. The progress ring is a gold ring drawn on the
current shadow target (`.sama-hold-ring`), not a tiny ring inside the moving light beam. Early release
shrinks the ring at 2x speed; re-pressing within 1s resumes from the current value; after 1s it resets
to 0 (`HOLD_DECAY_MULTIPLIER`, `HOLD_RESET_GRACE_MS`; `HOLD_MS` still 1150). Removed `HOLD_DRAIN_MS` and
the old `.sama-hold-progress/track/fill` CSS. Cause of the reported "ring only ~5%" was not reproduced;
best guess: every press reset the ring to 0 and release drained it in 260ms.
**Open:** Madhurima tested it and confirmed ("fine, done"). Not committed — waiting for go-ahead.

## [2026-09-30] — Tusk: parent idle ladder switched off during the nest game; L2 -> L3 audit of other zones
**Touched:** src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx (uncommitted).
**Changed:** The scene-level 10/18/26s idle ladder no longer runs while the tusk nest game
(`TuskBeatPlayerLive` / BeatPlayerGame) is showing (`!sceneState?.showTuskAssemblyGame` added to
`isHintPhase`, plus the effect dependency). Before, it kept counting from game start (the child's
drags never reach the parent) and spoke the old `idleTusk` line ("Look at the obstacle...") at ~18s
on top of the beat player's own per-beat L2/L3 lines. Removed the now-unused `idleTusk` line and
its branch. Eyes/Ears ladders unchanged.
**Audited, no change needed:** other zones' L2 -> L3 timing. Symbol Mountain (Modak, Pond, Tusk) and
About Me Hut (Family Tree, Favorite Food, Obstacle Remover, My Indian Story) build their own inline
ladders (not `useRepeatedHintCycle`) and already wait for the L2 VO to end; the end callback also
fires when muted / key missing (traced by reading). `DreamsWishesGame.jsx` (About Me Hut) was the
only other `useRepeatedHintCycle` caller — it is an old unused scene (not imported anywhere) and was
left alone. Sacred Assembly (final scene) has no L1-L3 ladder, only the shared idle timer (skimmed).
**Left to test (not verified in a browser):**
1. Full Symbol Mountain Tusk scene: play Eyes and Ears, reach the nest game, leave it idle ~30s ->
   only the beat player's lines ("Drag the twig to the nest." etc.) play, no "Look at the
   obstacle" line, no parent hint visuals over the nest game.
2. Eyes and Ears games still get their scene-level L1-L3 hints after the change.
3. Nest game -> tusk reveal -> completion: parent ladder resumes/stays off correctly afterwards.
4. Beat player alone (harness `game=sm-tusk-live-v2`, checked): loads, no console errors, L2 spoke
   once at idle. NOT checked: L3 arriving 8s after L2, hints during real drags, all 4 beats.
5. Whether the parent's `speak` and the beat player's `speechSynthesis` really interrupt each other
   (inferred from the Shloka River dual-speech fix, not observed).
**Open:** The full-scene harness (`game=sm-symbol`) sat on "loading" >20s so the scene itself was
not exercised; my own dev server on 5174 was unreachable, the check used the server already on
5173 (assumed to serve this folder). Change not committed — waiting for Madhurima's go-ahead.

## [2026-09-30] — Voice-mute: hook-level test result + what is left to test
**Touched:** none in the app (temporary test page and a temporary launch.json entry were
added and removed; nothing left behind).

**Tested (13/13 PASS, real `useGaneshaVoice` + `useVoiceGuidance` in the browser pane, fake
TTS/Audio, timings approximate because the pane runs timers slowly):**
voice on speaks + `onEnd` once; voice off = no speech/audio, `onStart` fires, `onEnd` NOT
instant and fires once after ~line length (spoken line, `playWord` ~1s, `playSyllable`
~0.7s, `playVoice` with text); mute mid-spoken-line cancels at once, callback fires once ~when
the line would have ended, no second callback; mute mid-MP3 pauses at once, callback fires
once at ~full length, no second callback; unmute starts nothing by itself; a new line
supersedes a pending silent line (old one ends right away, once); SFX still plays with voice
off.

**Left to test (needs a real browser/device — none of this is covered above):**
1. Every one of the 13 live scenes: mute mid-line -> game moves on at its normal pace (no
   skip), unmute -> nothing old resumes, Replay -> plays the current line, Replay disabled
   while muted.
2. Mute -> open sidebar -> close sidebar -> unmute while a line is active (Sarvakaryeshu/
   Sarvada, Vakratunda, Suryakoti, Nirvighnam). Traced by reading only.
3. Scene wrappers I rewrote: Shloka scenes' own Web Speech (`muteWebSpeech`), Family Tree
   (placement sequences, child-start line, tree-done transition), My Indian Story (13
   branches now wait the line's length when muted — check the pacing feels right; opening
   line plays once and never on unmute), Pond/Tusk/Modak/Favourite Food/Dreams.
4. Sarvada replay: intro during the intro, morning/afternoon/night prompt on images 1-3,
   "find the hidden symbol" in the search stage.
5. SFX stays on with voice off; `SanskritVoiceRecorder` reference/playback still works muted.
6. iOS Safari (speech priming + hidden-tab behaviour), and a slow/low-end device.
Not reachable in this sandbox: the real app stalled on its loading screen with a hand-made
test profile, and the game harness mocks the voice hook, so neither tested the scenes.

## [2026-09-30] — Sidebar = true pause across Shloka River + Symbol Mountain; teaching hand cued to the action word
**New shared files:** src/lib/hooks/useSidebarPause.js; src/lib/hooks/usePausableTimers.js; src/lib/utils/speechCue.js; src/lib/config/content/voiceCues.js.
**Touched (shared):** src/lib/hooks/usePauseAwareTimeout.js (freeze/thaw); src/lib/hooks/useRepeatedHintCycle.js (`paused` + resume pin); src/lib/hooks/useGaneshaVoice.js, useVoiceGuidance.js (`cue` option); src/lib/components/feedback/GestureDemo.jsx (`paused` prop, ignores sidebar taps); src/lib/components/reveal/SymbolAutoReveal.jsx/.css (only a card tap collects; sidebar dims while the card is up); src/lib/beatPlayer/BeatPlayerGame.jsx/.css (sidebar pause, hint/VO replay rules, teaching-gesture cue).
**Touched (Shloka River):** Scene1 VakratundaGroveSimplified, MahakayaRescueGame, VakratundaRescueGame; Scene2 SuryakotiBankSimplified, components/SuryakotiGame, SamaprabhaGame; Scene3 NirvighnamChantSimplified, NirvighnamGame, KurumedevaGame; scene4 SarvakaryeshuChantSimplified, SarvakaryeshuGame, SarvadaGame (+ .css for each game root).
**Touched (Symbol Mountain):** modak/NewModakSceneV7, FlowerJourneyGame2, GarlandGame3 (+ .css); pond/PondSceneSimplifiedV4, PondScene.css; tusk/SymbolMountainSceneV3, EyesPopUpGame, EarsSoundMatchGame, TuskBeatPlayerLive, tuskNestFlow.json (+ .css).
**Changed:** Opening the symbol sidebar is now a TRUE pause of the playable scene. Open: the in-flight VO is captured and stopped WITHOUT firing its onEnded (so nothing advances behind the panel), game timers freeze with their remaining time (usePausableTimers / usePauseAwareTimeout freeze()), animations freeze, hint state is held. Close: after ~400ms only the INTERRUPTED line is replayed once from its start (never mid-sentence), then a fresh 10/18/26 hint clock starts from L0 — if nothing was interrupted the child just gets a fresh 10s and no hint fires. A replayed hint keeps its gesture for ~3.5s (useRepeatedHintCycle `paused` pin). Also: the "finish anyway if audio drops" fallback timers were made pausable so a scene can't complete behind the sidebar; Garland's ready-step no longer cancels itself on pause; Pond/Tusk scene handlers replay only the interrupted line; Eyes/Ears/nest game gained isPaused support. The Pond/Tusk sidebar-card flicker was the pause CSS freezing the card's own animations — the freeze is now scoped to the pond stage. Family Tree unchanged (only verified modal/background-tap behaviour). Affirmation card (SymbolAutoReveal): only a tap on the card collects, backdrop/sidebar taps do nothing, sidebar icons dim while it is up (the fun-fact card keeps "tap anywhere to close").
**Also:** Teaching-hand timing is now cued to the ACTION WORD of the instruction instead of a guessed delay. speechCue.js uses Web Speech word-boundary events (estimate fallback, also used when muted); voiceCues.js registers word (+ `cueMs` for the future recorded MP3s) per line; `cue` option added to useGaneshaVoice / useVoiceGuidance; BeatPlayerGame reads `hints.teachingGestureCue` from the flow JSON. Dev helper `markCue('/audio/….mp3')` in the console prints the cueMs when you press Space at the word. Flower Journey belly emotions now land on their words.
**Commit state:** the first wave — useSidebarPause / usePausableTimers, the Shloka River games + wrappers, SymbolAutoReveal, GestureDemo, useRepeatedHintCycle — is in `09d7fd7c` ("Checkpoint Shloka River current flow"). UNCOMMITTED: the Symbol Mountain sidebar pause (Modak Flower Journey/Garland/scene, Pond, Tusk scene + Eyes/Ears/nest game), the word-cue work (speechCue.js, voiceCues.js, `cue` in useGaneshaVoice/useVoiceGuidance, BeatPlayerGame + tuskNestFlow.json), the `paused` resume-pin in useRepeatedHintCycle, and these docs.
**Mute interplay:** no special case needed — muted lines already run on a silent timer and fire their callbacks on schedule (2026-09-29 voice-mute entry), so the pause captures/replays them the same way; the hand cue falls back to the same character estimate when muted.
**Open:** Not all browser-tested — Madhurima has verified Sarvada, Mahakaya, Flower Journey, Garland, Pond, and the Tusk nest game; Suryakoti, Samaprabha, Nirvighnam, Kurumedeva, Sarvakaryeshu, Eyes, Ears, Modak Mooshika-hold and the word-cued hands still need a pass. `cueMs` values are empty until the MP3s exist. About Me Hut scenes have no sidebar and were not touched. BeatPlayerGame.test.jsx uses jest.mock and can't run under vitest (pre-existing). CHANGELOG/TASKS still carry earlier uncommitted edits.

## [2026-09-30] — Working-tree changes found while reconciling git history (documented from the diff, NOT built/verified by me)
**Touched:** src/lib/components/navigation/ParentDashboard.jsx; src/App.jsx; src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx; src/zones/symbol-mountain/scenes/modak/ModakScene.css, modak-flow-editor.html; src/dev/modakGame2Preview/ModakGame2Preview.jsx; TASKS.md (T61).
**Changed:** ParentDashboard: sound settings became ON/OFF toggles (Ambience / Voice & pronunciation / Effects) instead of volume sliders — the existing `gmb_parent_sound_*` keys keep storing a number, read as ON for any value > 0 and OFF only for an explicit 0 (no new storage key, old slider values migrate); added a PWA "install app" button with manual install steps (`PwaInstallManager`), Help and About screens, and the active child's age; App.jsx passes `onOpenChildProfile` → profile selector. MyIndianStoryGame: the opening VO is tracked as "played once per mount" so a muted child who unmutes later never gets the opening line resurrected (matches the 2026-09-29 voice-mute rule). Modak dev preview + flow editor: emotion art references switched from `.webp` to `.png`; ModakScene.css gained `aspect-ratio: 1` / `object-fit: contain` for the emotion images. TASKS.md: T61 (voice-mute standardization) added.
**Open:** All uncommitted. ParentDashboard's sound toggles and the install flow need a manual pass (especially that Voice OFF actually silences the game after a reload); the .webp→.png switch assumes the .png files exist next to the .webp ones.

## [2026-09-30] — Shloka River: rebuild finale as symbol-boat flow
**Touched:** src/lib/config/content/voiceGuidance.js;
src/zones/shloka-river/scenes/scene5/ShlokaRiverFinale.css;
src/zones/shloka-river/scenes/scene5/ShlokaRiverFinale.jsx;
src/zones/shloka-river/scenes/scene5/assets/images/choice-boat.png.

**Changed:** Reworked the finale into the new three-boat symbol choice flow.
The opening now plays the full Shloka while each symbol appears in sequence,
then asks the child to choose the first symbol boat. Correct choices sail into
the river, reveal the Sanskrit word only after placement, play the word audio,
and use only two early scaffold lines: "Now, choose the next one." after
Vakratunda and "Great! Keep choosing." after Mahakaay. Later turns rely on boat
movement, sparkle, word audio, and hints instead of extra instruction VO. Added
the new neutral boat asset, enlarged the boat presence, anchored symbols into
the right sail panel, and added a dev-only finale boat tuner for adjusting symbol
placement/scale and placed-boat positions.

**Verified:** `npm run build` passed. Existing build warnings remain for
duplicate object keys, unresolved runtime character image references, and stale
Browserslist data.

## [2026-09-30] — Shloka River: Sarvada refresh, hint timing, and success cleanup
**Touched:** src/lib/hooks/useRepeatedHintCycle.js;
src/lib/config/content/voiceGuidance.js;
src/zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx;
src/zones/shloka-river/scenes/Scene1/VakratundaRescueGame.jsx;
src/zones/shloka-river/scenes/Scene2/components/SuryakotiGame.jsx;
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx;
src/zones/shloka-river/scenes/Scene3/NirvighnamGame.jsx;
src/zones/shloka-river/scenes/Scene3/KurumedevaGame.jsx;
src/zones/shloka-river/scenes/scene4/SarvakaryeshuGame.jsx;
src/zones/shloka-river/scenes/scene4/SarvadaGame.jsx;
src/zones/shloka-river/scenes/scene4/SarvadaGame.css;
src/zones/shloka-river/scenes/scene4/assets/images/sarvada/morning-scene.webp;
src/zones/shloka-river/scenes/scene5/ShlokaRiverFinale.jsx.

**Changed:** Refreshed Sarvada with the new morning scene art, revised daily-round
VO/hints, removed the repeated morning/afternoon/night chooser flow after the
one-time intro, strengthened L1/L2 search-area glow and the L3 exact-zone ring,
and kept Scene 4 functional text while removing only decorative success captions.
Shared Shloka River hint timing now waits for L2 VO to actually finish before
starting the L2-to-L3 gap across active scenes. Mahakaya success no longer repeats
the word after the full-word MP3 because the success line now strips the matching
"Mahakaay" spelling.

**Verified:** `rg` checks confirmed active Shloka River hint-cycle callers are
wired for the L2-finished timing and that decorative success caption nodes were
removed from the active mini-games. `git diff --check` passed for the touched
files, with only normal CRLF warnings. Full Vite build was not completed in this
session; an earlier build attempt hung at chunk rendering after transforming
modules.

## [2026-09-30] — Shloka River: clarify Sarvada mute and replay behavior
**Touched:** src/zones/shloka-river/scenes/scene4/SarvadaGame.jsx;
src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx.

**Changed:** Clarified the audio rule for Sarvada replay: muting stops any
currently playing VO, unmuting only enables future audio and does not auto-resume
or resurrect an old line, and the replay button now plays the current contextual
line for the Sarvada mini-game. Sarvada publishes its live replay key from the
current intro/image/search state, so unmuting on the second or third image and
pressing replay no longer falls back to the first intro line.

**Verified:** `npm run build` passed. Focused ESLint still reports pre-existing
unused imports/vars and an empty catch in `SarvakaryeshuChantSimplified.jsx`.

## [2026-09-30] — Shloka River: simplify Samaprabha hold and teach Nirvighnam obstacles
**Touched:** src/lib/components/feedback/GestureDemo.css;
src/lib/components/feedback/GestureDemo.jsx;
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.css;
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx;
src/zones/shloka-river/scenes/Scene3/NirvighnamGame.jsx.

**Changed:** Simplified Samaprabha to one mechanic: press and hold directly on
the shadow to inspect it. The old drag-light/hold combination was removed, the
active inspection point is now shown as a smaller soft light with inactive lights
faded, and child action stops active VO immediately. Samaprabha hint demos now
use the same hold-progress teaching pattern as Nirvighnam's rock. Nirvighnam now
plays immediate task VO as each obstacle becomes active, starts each obstacle's
hint timer only after that intro VO finishes, and avoids treating a branch tap as
a drag until there is meaningful movement.

**Verified:** Targeted ESLint passed for SamaprabhaGame, NirvighnamGame,
voiceGuidance, and webSpeechScripts during the work session. Broader targeted
lint still reports pre-existing unused imports/vars and hook warnings in scene
wrapper files.

## [2026-09-30] — Hold demos: show full progress on first teaching cue
**Touched:** src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx;
src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx;
src/zones/shloka-river/scenes/Scene3/NirvighnamGame.jsx.

**Changed:** Removed the repeated Pond VO after the trunk reveal so the lotus
phase now says only "Hold the bud to help it bloom." The water-reaching-lotus
line remains before the trunk symbol reveal. Updated intro hold teaching demos
in Pond, Modak, and Nirvighnam to use the full `hold-progress-l3` ring so hold
teaching shows the complete action, matching drag/swipe demos. Samaprabha was
checked and already used `hold-progress-l3` for its first hold teaching cue.

**Verified:** Targeted `rg` checks confirmed no remaining `introGesture ?
'hold'` or `pondIntroGesture ? 'hold'` branches in the checked scenes, and
confirmed Samaprabha/Nirvighnam intro hold demo mappings.

## [2026-09-30] — Symbol Mountain: align final-scene completion VO after orbs
**Touched:** src/zones/symbol-mountain/scenes/final scene/SacredAssemblySceneV8.jsx.

**Changed:** Moved the final assembly closing VO chain out of the initial
fireworks/orbs trigger. The orbs finish first, then the two closing lines play,
then the completion modal opens. Pond and Tusk were checked and already hand off
fireworks to mandala/completion without an early `sceneComplete` VO call; Modak
remains unchanged as the reference flow.

**Verified:** `git diff --check` passed for the final scene file.

## [2026-09-30] — Shloka River: defer completion VO until after fireworks
**Touched:** src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx;
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx;
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx;
src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx.

**Changed:** Removed the early `sceneComplete` VO calls from the final
app-discovery/fireworks trigger. The completion line now waits for the existing
completion-display path instead of starting during the fireworks, matching the
Modak-style flow where the fireworks hand off into the mandala/completion reveal.

**Verified:** `git diff --check` passed for the touched Shloka River scene files.
Targeted ESLint still reports pre-existing unused imports/vars, empty blocks, and
hook dependency warnings in these scene wrappers.

## [2026-09-30] — Symbol Mountain: remove duplicate eyes/ears success VO and captions
**Touched:** src/zones/symbol-mountain/scenes/tusk/EyesPopUpGame.jsx;
src/zones/symbol-mountain/scenes/tusk/EarsSoundMatchGame.jsx;
src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx;
src/zones/symbol-mountain/scenes/tusk/tuskNestFlow.json.

**Changed:** Removed the parent reveal success VO for Eyes and Ears so the mini-game
completion line does not get followed by a second "found them all/every sound" line.
Eyes no longer shows found/completion feedback text. Ears keeps the spoken listening
guidance ("Listen for the water/grass", "Now choose the sound", hints, and success VO)
but removes the visible feedback captions for those moments. Tusk nest no longer plays
the affirmation as a flow VO, leaving the "say it with me" affirmation as the only
affirmation line.

**Verified:** `git diff --check` passed for the touched Symbol Mountain files. Targeted
ESLint was run and still reports the existing `setTuskTestRunKey` unused error plus
pre-existing hook warnings in `SymbolMountainSceneV3.jsx`; the edited ears game file
had no new lint errors.

## [2026-09-30] — Shloka River: child actions interrupt intro/hint VO
**Touched:** src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx;
src/zones/shloka-river/scenes/Scene2/components/SuryakotiGame.jsx;
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx;
src/zones/shloka-river/scenes/scene4/SarvakaryeshuGame.jsx;
src/zones/shloka-river/scenes/scene4/SarvadaGame.jsx;
src/zones/shloka-river/scenes/scene5/ShlokaRiverFinale.jsx.

**Changed:** Matched the Calm Mooshika/Flower Journey interaction rule in
Shloka River: a meaningful child action takes over immediately, even while an
intro line, scene VO, or hint VO is still speaking. The game should not force
the child to wait for VO to finish before acting, and active VO/hints should
stop as soon as the action begins.

- **Suryakoti, Samaprabha, Nirvighnam, Kurumedeva:** mini-game actions are now
  live from phase start instead of treating intro VO completion as the action
  gate. Existing `introVoStarted` timing remains in place for teaching-hand
  alignment.
- **Suryakoti:** scratch start now always stops active VO, so later scratches
  during L2/L3 hint VO interrupt the hint instead of letting it continue.
- **Sarvada:** any search tap, correct or miss, stops active scene/hint VO
  before showing the found result or neutral miss ripple.
- **Sarvakaryeshu:** any symbol pick stops active VO. If the pick interrupts
  an L2 clue, the L2 hint clock is marked ended; if it interrupts an L3 clue,
  the correct symbol is still revealed so stopping the VO cannot strand the
  rescue hint state.
- **Shloka River Finale:** boat drag/choice starts stop active VO before the
  boat interaction proceeds.

**Verified:** `git diff --check` passed for touched files. Targeted ESLint was
run and still reports existing cleanup issues in these files (unused imports/
vars, empty blocks, and current Finale redesign unused-handler warnings); no
new whitespace issues from this pass. Not yet live-tested in browser.

## [2026-09-29] — Voice-mute standardization (a VOICE mute, not an audio mute)
**Touched:** src/lib/hooks/useVoiceGuidance.js; src/lib/hooks/useGaneshaVoice.js;
src/zones/shloka-river/scenes/{Scene1/VakratundaGroveSimplified,Scene2/SuryakotiBankSimplified,
Scene3/NirvighnamChantSimplified,scene4/SarvakaryeshuChantSimplified,scene4/SarvadaGame}.jsx;
src/zones/symbol-mountain/scenes/{pond/PondSceneSimplifiedV4,tusk/SymbolMountainSceneV3,
modak/NewModakSceneV7,final scene/SacredAssemblySceneV8}.jsx;
src/zones/about-me-hut/{food/Favoritefoodgame,enjoy/ObstacleRemoverGame,
family-tree/Familytreegame,indian-story/MyIndianStoryGame}.jsx; DECISIONS.md.

**Changed:** Locked the rule (DECISIONS.md 2026-09-29, keeps TASKS T55): the toggle is a
**voice** mute. Voice OFF = scene VO, hint VO, Sanskrit words and syllables are silent; **SFX
stay ON**. Muted voice runs on a silent timer matching the line's length and fires `onEnded`
once, on schedule — never instantly, so mute never skips/compresses pacing. Mute mid-line
silences now but the callback still fires on schedule (`muteVoicePlayback` in
`useVoiceGuidance`, `mute()` in `useGaneshaVoice`). Unmuting never resumes or auto-plays an
old line. Shared hooks now hold the rule; Shloka River scenes' own Web Speech gets the same
treatment (`muteWebSpeech`). Removed the "muted = instantly done" shortcuts in Pond, Tusk,
Modak, Favourite Food, Dreams, Family Tree (placement sequences, child-start line, tree-done
transition) and My Indian Story (13 advance/prompt-ready branches — muted children now wait
the line's length, slower than before). Favourite Food's "pause + resume mid-sentence" mute
removed. Sarvada: replay key now returns the intro during the intro (was the morning prompt);
image 2/3 contextual replay was Madhurima's earlier fix, untouched. My Indian Story opening
line now plays once per mount, so unmuting can't resurrect it. Stale "never muted by toggle"
comments in `useVoiceGuidance` corrected. `npm run build` passes; lint shows no new errors.

**Open:** NOT live-tested — please test on each scene: mute mid-line (game moves on at normal
pace, no skip), unmute (nothing old resumes), Replay (current line), and mute → sidebar open →
close → unmute while a line is active (two systems control interrupted audio; traced by
reading only). Deliberately left: `SanskritVoiceRecorder` reference pronunciation/playback
still plays when muted (child-triggered); Sacred Assembly onboarding-hint bookkeeping
unchanged (muted = not consumed, so it can play if unmuted while that beat still applies);
Family Tree's remaining `isAudioOn` checks only gate optional hints. Not audited: coReg/twg
components and legacy files. Pre-existing lint errors in touched files untouched.

## [2026-09-29] — Kurumedeva: bridge flow tuned, beaver crossing trimmed to 4 steps
**Touched:** src/zones/shloka-river/scenes/Scene3/KurumedevaGame.jsx/.css, scene3LayoutConfig.js; src/lib/config/content/voiceGuidance.js; src/dev/webSpeechScripts.js. Commits `0315722d` (2026-09-28, "Tune Kurumedeva bridge flow") and `56da677e` (2026-09-29).
**Changed:** Reworked the Kurumedeva bridge flow (game logic + CSS + its VO lines and dev speech scripts), then trimmed the beaver's crossing path from 7 to 4 waypoints (debug-panel phases updated to match), rebalanced sizes (bigger Mother Beaver, smaller Baby Beaver) and applied the latest layout-debug export for the beaver path positions.
**Open:** Not re-verified in this reconciliation pass — spot-check the crossing on a real device.

## [2026-09-29] — VO cleanup: same dual-speech-source race, inside Symbol Mountain's mini-games
**Touched:** src/zones/symbol-mountain/scenes/modak/FlowerJourneyGame2.jsx;
src/zones/symbol-mountain/scenes/modak/GarlandGame3.jsx;
src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx;
src/zones/symbol-mountain/scenes/tusk/EyesPopUpGame.jsx;
src/zones/symbol-mountain/scenes/tusk/EarsSoundMatchGame.jsx;
src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx.

**Changed:** Madhurima asked to check Symbol Mountain for the same
mini-game-vs-main-scene VO overlap already fixed in Shloka River/About Me
Hut yesterday. Found it: 4 mini-games (`FlowerJourneyGame2`, `GarlandGame3`
in Modak; `EyesPopUpGame`, `EarsSoundMatchGame` in the Tusk/Symbol scene)
each run their own independent `window.speechSynthesis` engine for idle
hints/story beats, fully unwired from the parent scene's `useVoiceGuidance`
(the dev's own comment in `FlowerJourneyGame2.jsx` already flagged this as
a bypass). Unlike Shloka River's mini-games — which get a `voiceGuidance`
prop bundle from the parent, so there's effectively one owner shared via
props — these 4 got no VO props at all: two fully separate engines.

Risk was one-directional: the parent's own `playVoice()` already calls
`window.speechSynthesis.cancel()` unconditionally, so parent → mini-game was
already safe (shared browser API). But a mini-game's `speak()` only
cancelled its own utterance — it never touched the parent's MP3 `Audio`
element — so mini-game → parent was not safe: a still-playing parent MP3
line could keep going under a mini-game's new line. `TuskBeatPlayerLive`
doesn't touch speech at all — clean, no change needed.

Fixed by adding a `stopVoice` prop to each of the 4 mini-games, called at
the single funnel each one already uses for all its speech (`startUtterance`
in the Modak pair, `speak` in the Tusk pair), and wiring it from the parent:
`NewModakSceneV7.jsx` already had a combined `stopVoice()`, just passed it
through; `SymbolMountainSceneV3.jsx` didn't destructure the hook's `stopVoice`
at all, so added it (`stopHookVoice`) plus a new combined `stopVoice` that
also calls `stopSpokenVoice()`, then passed that down to both mini-games.

No content, layout, or game-logic changes — same stop-both-engines guard
pattern as the rest of this VO cleanup.

**Open:** Not yet live-tested. Discussed with Madhurima that this is a
reactive fix (stop the other engine right before speaking), not a
preventive one — if a parent's idle-hint timer fires while a mini-game is
still mid-line, the mini-game's own line can still get cut short (no
overlap, but a possible early cutoff). A deeper fix would make the parent
go fully silent for the whole time a mini-game is mounted (one owner per
phase, not mutual stopping) — not done in this pass, flagged as a possible
follow-up if premature-cutoff reports come up.

## [2026-09-28] — VO cleanup: dual-speech-source race across 6 scenes
**Touched:** src/zones/about-me-hut/family-tree/Familytreegame.jsx;
src/zones/about-me-hut/enjoy/ObstacleRemoverGame.jsx;
src/zones/about-me-hut/food/Favoritefoodgame.jsx;
src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx;
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx;
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx.

**Changed:** Root-caused Madhurima's report of old VO lines still playing/
overlapping in some scenes to a repeated pattern: 7 of the 13 live scenes run
**two independent speech engines** — `useVoiceGuidance` (MP3 + TTS-fallback,
touches `window.speechSynthesis`) and either a second `useGaneshaVoice()`
instance or a scene-local `speechSynthRef`/Web-Speech wrapper (also touches
`window.speechSynthesis`) — and one engine wasn't always stopping the other
before speaking. Audited all 13 live scenes for every VO mechanism
(`useVoiceGuidance`, raw `speechSynthesis`, `new Audio()`, `VOReplayButton`);
Symbol Mountain (all 4 scenes) + Finale + My Indian Story were already clean.
Fixed by adding `stopVoice()`+`stopSpokenVoice()` (or the scene's
`stopVoice()`+`stopWebSpeech()` equivalent) immediately before every
call site that was missing it:
- **Family Tree**: 8 sites — the entire `replayCurrentVoice`/VOReplayButton
  handler (all 5 branches), the intro-modal welcome VO, the flip-card
  "tap anywhere to close" hint, and the "And that's me, Ganesha!" auto-fill
  line. File already had the correct pattern in ~10 other places and even a
  comment documenting the two-speech-source risk — these were the gaps in it.
- **Vakratunda Grove, Suryakoti Bank, Nirvighnam Chant**: single fix each,
  at the shared `playGuidanceVoice` gatekeeper function — it already stopped
  both channels when routing to the MP3/hook path, but not when routing to
  the raw Web-Speech path. One addition per file covers every call site.
- **Dreams & Wishes, Favorite Food**: single fix each, at the shared
  `speakLine` gatekeeper — `useVoiceGuidance`'s own idle timer can fire a
  hook-driven `playVoice()` independently of `speakLine`'s Web-Speech calls;
  now `speakLine` stops both first.
- **Sarvakaryeshu Chant**: audited, already correct — its `playGuidanceVoice`
  uses a `guidanceVoiceActiveRef` gate that queues a new line to play after
  the current one finishes instead of overlapping, and every `stopVoice()`
  call already goes through one `stopAllVoice()` that resets that ref. No
  change needed. (The `new Audio(FULL_SHLOKA_WORD_AUDIO...)` bypass flagged
  in an earlier pass of this file is no longer present — already cleaned up
  before this session.)
- Also confirmed, separately: a stale hardcoded Kuru Me Deva intro line
  ("Beaver can't build the bridge alone...") that Madhurima reported hearing
  after a hard refresh was coming from `src/dev/webSpeechScripts.js`, the
  **dev test harness only** (`src/dev/` is non-production per CLAUDE.md,
  consumed only by `GameTestHarness.jsx`) — not the live Kurumedeva scene,
  and not this dual-engine bug. Madhurima fixed that file directly; no code
  change needed from this pass.

No content, layout, or game-logic changes — only the stop-both-engines guard,
matching the convention the codebase's own comments already prescribed.

**Open:** Not yet live-tested by Madhurima. Remaining scope not touched in
this pass: T07 (simplify audio hints), T10 (first-time vs returning VO),
T14–T16 (new audio files), T36 (VO vs Web Speech usage policy).

## [2026-09-28] — QA checklist pass: today's full change set (not just VO)
**Touched:** docs/GMB_HARNESS_QA_CHECKLIST.html; docs/GMB_MANUAL_QA_CHECKLIST.html.

**Changed:** Went through today's git history (commit `d0df04bb` and the
"Mahakaya QA defect fixes" session below) plus this session's own VO work,
and added `⚠️ FIXED/CHANGED/NEW` flow rows (harness doc) and matching
`known[]` entries (manual doc) for every behavior change found, not only
the voiceover sequencing items. Covers:
- **Vakratunda Grove**: intro no longer waits 700ms before the drag course
  starts; VO stops immediately on frog grab.
- **Mahakaya**: intro VO copy corrected (3 previously-out-of-sync copies
  now match); Log 1 teaching-demo timing now VO-onStart-gated instead of a
  blind fixed delay; L3 gesture-demo regression (missing `replayKey`)
  restored; drop-zone forgiveness widened (`DROP_DIST` 12→16); logs 2-4
  stuck/undraggable bug fixed (pointer-capture-before-unmount + pile
  pointer-events:none + VO-gate removed from log-1 draggability); join-scene
  animal drift on each log placed fixed.
- **Sarvada**: game now enters "playing" immediately instead of after an
  800ms wait.
- **Shloka River Finale**: a word-boat is now draggable/placeable on the
  very first touch instead of being gated on a `buildReady` flag.
- **Tusk (Symbol Mountain)**: child can now act during Beat 0's intro VO
  instead of waiting ~3.6s for it to finish; VO now stops on interaction.
- **My Indian Story**: VO now stops immediately on every interaction
  (magnifying-glass move, region/language/festival select, guesses) instead
  of potentially talking over the next action.
- Confirmed **`Namebirthdaygame.jsx` is dead code** (per Madhurima) — its
  VO-stop fixes in the same commit were NOT added to the Family Tree
  checklist section, which is backed by the live `Familytreegame.jsx`
  instead.
- Added `🔎 VERIFY` rows (not yet fixed, just flagged) to Vakratunda,
  Sarvakaryeshu/Sarvada, and the Finale for the VO-race/gesture-timing bug
  class found in Nirvighnam/Kuru — those scenes weren't specifically
  retested for it.

**Open:** None of today's fixes beyond Nirvighnam/Kuru Me Deva have been
live-tested by Madhurima yet in this pass (Mahakaya's 4 items were
separately verified per the QA-defect-fixes entry below). Kuru Me Deva's
bridge rebuild (asset swap, no-solo-fail redesign) bundled into `d0df04bb`
was already accurately described in both checklists before this pass — no
changes needed there.

## [2026-09-28] — Shloka River VO sequencing + gesture-timing standardization
**Touched:** src/lib/config/content/voiceGuidance.js;
src/zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx;
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx;
src/zones/shloka-river/scenes/Scene2/components/SuryakotiGame.jsx;
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx;
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx;
src/zones/shloka-river/scenes/Scene3/NirvighnamGame.jsx;
src/zones/shloka-river/scenes/Scene3/KurumedevaGame.jsx.

**Changed:** Standardized the VO pattern across all 5 Shloka River scenes per
Madhurima's spec (opening VO once; syllable after every success; transition
VO only when the mechanic changes; at most one continuation cue when the
same mechanic continues to a non-obvious next target; otherwise visual +
gesture carry it). Found and fixed real bugs uncovered along the way, not
just content gaps:

- **Missing VO fallback (Suryakoti, Nirvighnam):** both scenes' local
  `playGuidanceVoice` maps were missing the `getVoiceScript` + hook
  `playVoice` fallback that `VakratundaGroveSimplified.jsx` already had —
  any key not in the local hardcoded map (even if correctly defined in
  `voiceGuidance.js`) silently played nothing. Added the same fallback to
  both, unblocking Nirvighnam's branch/reed intro lines and all of Kuru Me
  Deva's ask/plank/hint/done lines (content for these already existed
  correctly in `voiceGuidance.js`, just unreachable).
- **VO race condition (Nirvighnam, Kuru Me Deva):** the next-obstacle intro
  VO and the just-cleared obstacle's syllable VO both fired off the same
  state change (`cleared.length`/`litCount`), sharing one audio channel —
  whichever started second cut the first off via `stopVoice()`. Fixed by
  chaining the next VO onto the syllable's `onEnded` in both
  `NirvighnamGame.jsx` (stone→branch→reed) and `KurumedevaGame.jsx`
  (`kuru_logs_after`/`kuru_rope_after` now play after "Kuru"/"me" instead of
  alongside them).
- **Gesture demo timing (Nirvighnam, Kuru Me Deva):** the teaching gesture
  for branch/reed/elephant-ask/plank was gated only on `nextObstacleId`
  changing, so it appeared immediately — before the obstacle's own intro VO
  even started, let alone reached its action clause. Now gated on that VO's
  `onStart`, plus a flat 500ms delay (approximates "story clause has ended,
  action clause has begun" without needing to split each line's audio into
  two separate playbacks).
- **Gesture demo playing twice:** per Madhurima's call — a single teaching
  pass, then immediate control, then the 10/18/26 hint ladder only if
  stuck (no automatic replay). Mahakaya's log-drag teaching and Suryakoti's
  initial scratch teaching were both `iterations={2}` (Suryakoti's own code
  comment already said "one pass", the value just didn't match); both now
  `iterations={1}` for the auto-teaching pass only — their L2/L3 hint-ladder
  escalations (shown only if the child is stuck) are untouched. Nirvighnam's
  hold gesture (the one case Madhurima flagged worth a longer single pass
  instead of two) was already a single 2.8s loop — no change needed.
- **New content in `voiceGuidance.js`:** `scene10_maha_keep_adding` ("Keep
  adding logs to the raft.") — one-time cue after the first log only;
  `scene11_surya_keep_rubbing` ("Keep rubbing to bring back more light.") —
  one-time cue after the first patch only; `scene11_sama_find_another`
  ("Look and hold another part of the shadow.") — one-time cue after the
  first shadow reveal only, wired into `SamaprabhaGame.jsx`. Vakratunda,
  Sarvakaryeshu, and Sarvada were left as-is per Madhurima's call (syllable +
  visual already carry them).

**Open:** Not yet retested end-to-end on Suryakoti/Mahakaya/Samaprabha's new
continuation cues or the `iterations={1}` change (only Nirvighnam and Kuru Me
Deva were live-tested this session, across two fix rounds). Also observed —
NOT authored by me this session — Madhurima's own manual fix in
`NirvighnamGame.jsx` for a branch-drag threshold/jitter issue
(`BRANCH_DRAG_START_THRESHOLD`, `branchDragActive`) and a debug-panel
default change, picked up while re-reading the file after her live testing.
Checklist items for all of the above added to `TEST.md` (Scenes 10, 11, 12).

## [2026-09-28] — Mahakaya QA defect fixes (GMB_QA_Defect_Report_Vakratunda_Grove_2026-09-28)
**Touched:** src/lib/config/content/voiceGuidance.js;
src/zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx;
src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx;
src/dev/webSpeechScripts.js.

**Changed:** Fixed all 4 actionable items from Madhurima's Mahakaya harness QA pass.

- **Intro VO copy:** `scene10_maha_intro` changed to "Everyone wants to cross
  the river. Drag the logs to build a raft." — updated in `voiceGuidance.js`,
  the live scene's inline `webSpeechMap` fallback, and the dev harness's
  `webSpeechScripts.js` (all three copies were out of sync; the harness copy
  still had older "raft is too small" wording).
- **Log-1 teaching-demo timing (FAIL: was showing at scene start):** the
  one-time drag gesture demo for log 1 was on a blind fixed delay counted
  from component mount, unrelated to when the intro VO actually started
  speaking (browser TTS has variable startup lag after cancel()+speak()).
  Wired a real `onStart` callback through the VO chain (`speakWebSpeech` in
  both `VakratundaGroveSimplified.jsx` and the dev harness's
  `webSpeechScripts.js` now call `utterance.onstart`), so the teaching demo
  now waits for the intro VO to actually begin, plus a 600ms buffer on top —
  with a 1200ms fallback timer in case speech never starts (muted/no
  `speechSynthesis` support).
- **L3 gesture demo not showing (FAIL/BUG):** root cause was the same
  `GestureDemo` replay bug fixed elsewhere on 2026-09-24 (`replayKey` needed
  whenever one `active` condition spans multiple escalating hint levels) —
  Mahakaya's 2026-09-26 rope-to-drag rebuild recreated the `GestureDemo` call
  site from scratch and dropped that fix. Restored by adding
  `replayKey={needsInitialTeaching && !teachingComplete ? 'teaching' : effectiveHintLevel}`,
  so the full-path L3 demo now replays instead of only ever showing once at L2.
- **Drop zone too strict ("even leaving half the log on the dropzone bounces
  it back"):** `DROP_DIST` raised from `12` to `16` (roughly the log's own
  half-width, ~15.9%), so a roughly-half-overlapping drop now registers as a
  successful placement.

**Not changed (confirmed out of scope this pass):** L1→L2 finish-gating
(waiting for L1's visual pulse to finish before arming L2, mirroring the
existing L2→L3 VO-end gating) — Madhurima confirmed to leave this alone for
now; only L3's gesture-demo regression needed fixing.

**Verified:** All 4 fixes re-tested in the game-test harness (`?game=mahakaya`)
by Madhurima — intro VO, teaching-demo timing, L3 gesture demo, and drop-zone
forgiveness all confirmed working. Mahakaya is ready for device testing.

## [2026-09-26] — Shloka River wrong-action polish: Sarvada tap ripple + Finale drag miss/soften
**Touched:** src/zones/shloka-river/scenes/scene4/SarvadaGame.jsx,
SarvadaGame.css; src/zones/shloka-river/scenes/scene5/ShlokaRiverFinale.jsx,
ShlokaRiverFinale.css.

**Changed:** Two small wrong-action reviews, no redesign of either scene's
hint ladders (left untouched in both).

Sarvada (tap-to-find symbol game): a missed tap used to do nothing, so the
child couldn't tell if the tap registered or was ignored. Added a tiny
neutral ripple exactly at the tap point on a miss — no shake, VO, red, or
penalty, just confirmation the tap landed.

Shloka River Finale (drag-the-boat-into-slot game): two changes.
1. Wrong boat into the active slot: sound softened from `playSfx('wrong')`
   to the existing `playSfx('softWrong')` sfx key — wobble-then-clear
   behavior unchanged, since this is a memory-order game, not a failure
   state.
2. Drop released outside the target slot (the actual gap): previously the
   drag ghost just vanished with no feedback. Now it briefly "lands" at the
   release point with a small bounce, then shrinks/fades back — no VO, no
   red, no penalty. The tray boat was never removed on pickup, so it's
   already available again; repeated misses are still handled by the
   existing hint ladder.

**Open:** Not yet visually tested in-browser by Madhurima.

## [2026-09-26] — Shloka River polish: Vakratunda, Samaprabha, Nirvighnam
**Touched:** src/dev/webSpeechScripts.js;
src/lib/config/content/voiceGuidance.js;
src/zones/shloka-river/scenes/Scene1/VakratundaRescueGame.jsx;
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx/.css;
src/zones/shloka-river/scenes/Scene2/assets/images/Samaprabha/fawn-walk-new.png;
src/zones/shloka-river/scenes/Scene2/assets/images/Samaprabha/reveal-branch-new.png;
src/zones/shloka-river/scenes/Scene2/assets/images/Samaprabha/reveal-rock-new.png;
src/zones/shloka-river/scenes/Scene3/NirvighnamGame.jsx/.css.

**Changed:** Kept the existing scene architectures and made only targeted
interaction/asset polish updates.

- **Vakratunda:** shortened the stuck L2 hint line to "Try going around it."
  in both canonical voice guidance and the Web Speech fallback; changed the
  passive no-interaction frog nudge from 18s to 10s while leaving the
  collision system, three-bump trigger, `softWrong`-only blocked response,
  and 6s/12s reactive stuck escalation intact.
- **Samaprabha hold feedback:** incomplete clue holds now drain the visible
  hold ring smoothly when the child leaves early, instead of vanishing
  instantly. No wrong counter, wrong VO, shake, or rejection state was added.
- **Samaprabha assets/layout:** replaced the branch reveal, rock reveal, and
  walking deer images with the new downloaded assets. Added editable layout
  controls for `Reveal: Branch`, `Reveal: Rock`, `Fawn Start`, and `Fawn Walk
  Target` so position, size, rotation/flip (where applicable), and walking
  deer scale can be tuned in the layout panel. Removed the hardcoded walking
  deer CSS position so the panel controls it.
- **Nirvighnam:** wrong branch drops now visibly land, pause briefly, then
  return smoothly; repeated wrong branch drops trigger the existing branch
  hint. Mostly vertical reeds swipes now get a gentle resistance nudge, and
  repeated vertical swipes trigger the existing reeds hint. Rock behavior and
  all generic wrong-SFX/VO behavior were left unchanged.

**Verified:** Focused ESLint checks passed for the edited Samaprabha and
Nirvighnam components; `git diff --check` passed for the edited files, with
only existing Windows CRLF warnings.

## [2026-09-26] — Mahakaya Rescue: rope-pull → direct drag-and-drop mechanic + new hint ladder
**Touched:** src/zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx,
MahakayaRescueGame.css; src/lib/config/content/voiceGuidance.js;
src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx.

**Changed:** Replaced the two-step rope rig (drag knob to attach → pull handle
down) with a single direct drag: the child now drags each waiting log
straight into a soft water dropzone at its raft position. Removed the
pulley/knob/pull-handle rig entirely (state, layout keys, debug entries,
`RopeGripSvg`/`RopeLine`, related CSS) and collapsed the two teaching
`GestureDemo`s (attach + pull) into one `drag` demo from log to dropzone.
Rebuilt the idle-hint ladder for the new mechanic per spec: 10s/18s/26s per
log, restarting fresh each round (already automatic — hint-cycle is keyed on
`activeLog`); immediate teaching cue on Log 1 only (one drag gesture, no VO);
L1 is visual-only (log nudge + a **broad, blurred, breathing** dropzone —
deliberately not the exact spot, and hidden entirely before L1 so there's
never a permanent strong dropzone from the start); L2 sharpens the dropzone
to its exact "clear" shape + VO "Drag the log into the water."; L3 shows the
full gesture + VO "Put the log here." Wrong drops bounce the log briefly in
place then slide it back to the bank — no sound, no VO, no red X; the first
1-2 misses are visual-only, and from the 2nd consecutive miss the
dropzone/gesture jump to L2-style clarity early (independent of the timer,
without pulling the spoken lines forward). Added the two new VO keys
(`scene10_maha_drag_water`, `scene10_maha_place_here`) to voiceGuidance.js
and removed the obsolete rope-era keys (`scene10_maha_blocking`,
`scene10_maha_drag_rope`, `scene10_maha_pull_down`); updated the parent
VakratundaGroveSimplified scene's Web-Speech fallback map and replay-button
reference to match, so its "replay voice" button doesn't call a dead key.

**Open:** Not yet visually tested in-browser by Madhurima (lint + full
production build both pass clean, but drop-distance threshold and the
broad→clear dropzone feel need her eyes on the live game-test harness at
`?game=mahakaya`). The new entry/hint VO lines are wired to text-only content
entries — no recorded MP3s yet, so they'll currently fall back to TTS/Web
Speech until real audio is recorded (folds into existing T14).

## [2026-09-26] — About Me Hut: My Indian Story Ganesha host placement
**Touched:** src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx;
src/zones/about-me-hut/indian-story/MyIndianStoryGame.css.

**Changed:** Fixed Ganesha visibility and placement consistency across the
My Indian Story Ganesha-led phases in the game-test harness.

- Added explicit phase wrapper classes for **Ganesha Home** and **Festival
  Ganesha** so the shared Ganesha host anchors to the active phase area.
- Kept **Language Ganesha** as the reference placement and aligned Ganesha
  Home + Festival to the same `about-me-ganesha-host--left-middle` position.
- Added a shared positioning context for Ganesha Home, Language, and Festival
  phases, and raised the host z-index so it renders above phase content.

## [2026-09-26] — About Me Hut QA pass: Favorite Things and My Indian Story fixes
**Touched:** src/lib/config/content/voiceGuidance.js;
src/zones/about-me-hut/food/Favoritefoodgame.jsx/.css;
src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx/.css;
src/zones/about-me-hut/components/AboutMeComparisonCard.css.

**Changed:** QA fixes from Madhurima's visual pass across Favorite Things and My Indian Story.

- **Color hint VO:** changed the color-round hint to "What color is an apple?"
- **Activity choice content:** kept the activity as Nature, reverted the "Draw another" label, and left the activity icon positions in their intended layout.
- **Favorite Things food round spacing:** spread the crowded tap targets in the Ganesha food round.
- **Drawing flow:** fixed the Draw button so it opens the drawing component.
- **White blank card/modal artifact:** adjusted the blank white card/box behavior so it does not remain visible through the scene.
- **Region selection VO:** the region name and confirmation line now play when the region card is tapped, not on Continue.
- **Region Continue visibility:** adjusted the region Continue button so it remains visible after selection.
- **Child language layout:** adjusted language cards and the Continue area so the Continue button remains visible.
- **Child language replay:** removed the play button from the child language selection phase.
- **Ganesha language replay:** kept the large play button visible throughout the Ganesha language phase, including while and after the audio plays.
- **Language card stability:** prevented the language cards from shifting after the third selection.
- **Language/festival flicker:** reduced the selected-card/header flicker behavior in the child language and festival selection screens.
- **Festival tap VO:** festival cards now speak their own name when tapped.
- **Festival correct feedback:** the correct festival tap speaks "Ganesh Chaturthi" first, then the correct feedback.
- **Festival labels:** added visible festival labels under icons, styled like the Ganesha language cards with the same Baloo/Nunito typography.
- **Festival selection layout:** matched the language selection layout with "Most Common Festivals" and "More Festivals" sections.
- **Festival card sizing:** enlarged festival cards to match the language card feel.
- **Festival selection count:** supports up to 4 selected festivals and shows the selected count above the button.
- **Story button copy/style:** removed the emoji from "See Our Story" and changed the buttons in this scene to the brown Family Tree/opening-modal style.
- **Festival count placement:** moved the festival count text so it does not get covered by the button.
- **Language count placement:** moved the language count text down so it sits just above the Continue button.
- **Final My Indian Story comparison:** moved the comparison cards up so the Continue button is visible, using Dreams/Wishes as the layout reference.

**Verified:** Ran `git diff --check` on the touched CSS during the pass; only existing Windows line-ending warnings were reported.

## [2026-09-24] — Symbol Mountain QA pass: hint timing, gesture accuracy, wrong-action feedback
**Touched:** src/lib/components/feedback/GestureDemo.jsx/.css; src/lib/hooks/useRepeatedHintCycle.js;
src/lib/beatPlayer/BeatPlayerGame.jsx/.css; src/dev/GameTestHarness.jsx;
src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx, FlowerJourneyGame2.jsx, GarlandGame3.jsx/.css;
src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx;
src/zones/symbol-mountain/scenes/tusk/EyesPopUpGame.jsx/.css, EarsSoundMatchGame.jsx/.css, SymbolMountainSceneV3.jsx;
src/zones/symbol-mountain/scenes/final scene/SacredAssemblyScene.css;
src/zones/symbol-mountain/shared/components/SymbolSidebar.jsx;
src/zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx, Scene1/VakratundaRescueGame.jsx,
Scene2/components/SuryakotiGame.jsx, Scene2/components/SamaprabhaGame.jsx, Scene3/NirvighnamGame.jsx,
Scene3/KurumedevaGame.jsx, scene4/SarvakaryeshuGame.jsx, scene4/SarvadaGame.jsx, scene5/ShlokaRiverFinale.jsx;
src/zones/about-me-hut/food/Favoritefoodgame.jsx, enjoy/ObstacleRemoverGame.jsx, indian-story/MyIndianStoryGame.jsx,
enjoy/components/Wish2PlateDropGame.jsx;
src/zones/symbol-mountain/scenes/tusk/assets/images/ears-game-v2/cow_happy_chewing_new.png (new asset).

**Changed:** A full pass driven by a harness QA report, working scene by scene.

- **L3-fixed-offset bug (root cause, fixed in the shared `useRepeatedHintCycle`
  hook + every scene with its own inline ladder):** L3 was always a flat 26s
  from when the idle clock armed, regardless of whether the L2 line had
  actually finished speaking — a slow L2 line could cut into or overlap L3.
  Now L3 counts an 8s gap from when L2's own voice line ends (`markLevel2VoiceEnded`
  in the shared hook; equivalent inline fix in Modak/Pond/Eyes/Ears/Sacred
  Assembly/About Me Hut/all 8 `useRepeatedHintCycle` consumers in Shloka River).
- **GestureDemo L3 replay bug (shared component):** the demo's idle-timer
  effect only re-armed on an `active` `false→true` transition; since the
  trigger condition (`effectiveHintLevel >= 2`) is already `true` at L2, it
  never replayed at L3. Added a `replayKey` prop, wired into every hold/drag
  teaching-gesture call site across Modak, Pond, and Tusk's BeatPlayer.
- **New GestureDemo types `hold-progress-l2`/`hold-progress-l3`:** an actual
  filling progress ring (partial at L2, full at L3) for hold mechanics,
  replacing the plain teaching-demo ring at every escalation level. Wired
  into Calm Mooshika, Pond Rock/Lotus, Samaprabha's hold track, Nirvighnam's
  stone obstacle, Kurumedeva's log-try obstacle.
- **Modak Bush/Branch teaching timing + emotion sync:** the "action word"
  delay estimates assumed a one-clause VO; the real lines are full sentences,
  so the teaching hand and angry/sad emoji were firing before the VO even
  reached the relevant word. Recomputed against actual VO text.
- **Modak Branch gesture location:** `.fjg2-branch` has no centering
  transform (unlike bush/marsh), so the hand was anchored at the box's
  top-left corner, not the branch artwork. Re-anchored via live DOM
  measurement.
- **Modak affirmation spoken twice:** `FlowerJourneyGame2`'s own closing line
  and the parent's SymbolAutoReveal "say it with me" card spoke the identical
  sentence back to back. Removed the duplicate from FlowerJourneyGame2.
- **Modak emotion-trace persistence:** the small "memory" emoji left near a
  solved challenge was unconditionally rendered ("stays visible for the rest
  of the game"), so Branch's emoji stayed up through Marsh. Now gated to its
  own phase.
- **Pond Rock/Lotus double-ring:** the scene's own static L1 hint-ring
  rendered continuously through L2/L3 *alongside* GestureDemo's own internal
  ring — two overlapping rings pulsing at different rates. Ring now only
  shows at L1; GestureDemo owns L2/L3.
- **Pond teaching timing:** same one-clause-vs-full-sentence miscalibration
  as Modak, recomputed for Rock/Reeds/Lotus.
- **Pond Lotus gesture location:** hardcoded `LOTUS_HOLD_POINT` was off by
  6-7% from the actual rendered lotus center; fixed via live measurement.
- **Pond reveal-card-cuts-VO (trunk reveal + lotus bloom):** both used fixed
  timers shorter than their own success VO lines; now wait for the VO to
  finish + a buffer before opening the reveal card.
- **Pond symbol order:** `SymbolSidebar.jsx`'s fixed order listed lotus
  before trunk, but trunk (reeds) is solved before lotus (bloom) in actual
  play. Swapped in the sidebar; the analogous mandala `earnedSymbols` array
  in Pond's own completion sequence was corrected too.
- **Eyes (Tusk scene) generic hint:** only the first unfound target (feather)
  pulsed/spoke by name at L2/L3; now both remaining bushes pulse together
  with a generic "Tap the glowing bushes." line. Pulse intensity increased.
  Fixed the mango-tap completion sequence racing ahead of its own fly-to-target
  animation and cutting off the completion VO; added a self-managed fade-out
  before the parent unmounts the scene (was a sudden cut to background).
- **Ears (Tusk scene):** guarded the intro effect against firing twice
  (was audibly playing the round-1 sounds twice on start); "Listen again."
  on a wrong tap now actually replays the target sound; completion VO no
  longer cut by a fixed auto-advance timer; added a success-pulse on a
  correct tap (previously nothing acknowledged it before jumping to the
  reveal); L3's hint glow was applying correctly per computed style but was
  visually imperceptible against the busy art — strengthened to a double
  drop-shadow + animated ring. Swapped in a better-cropped cow reveal image.
- **Tusk completion cue:** removed an actual Ganesha character image that
  faded in and stayed visible over the tusk symbol reveal (per Madhurima:
  show just the tusk fading in, then the symbol). Added a small hop
  animation to the baby bird once happy, and a shared idle "breathe" loop
  to every animal sprite across Eyes/Ears/Tusk and Modak's BeatPlayer items.
- **L1 pulse-repetition (design pass):** per a design review, most L1 hint
  cues (a physical object visibly moving) were looping for the full 8s
  10s→18s window, reading as a mini-demo of the action rather than an
  attention cue. Capped to 2-3 repetitions then settle, everywhere except
  hold-type "ring" affordances (Calm Mooshika, Pond Rock/Lotus — explicitly
  exempt, meant to breathe continuously) and Ears' sound replay (already
  correctly single-shot).
- **Tiered wrong-action feedback (design pass, Symbol Mountain only —
  Sacred Assembly excluded, in-progress elsewhere):** a genuine wrong
  attempt used to be either silently ignored (Bush's vertical swipe, Branch's
  upward pull) or get one generic "try again" line forever. New rule, per
  distinct error type: 1st occurrence → physical feedback + a short
  corrective VO specific to what went wrong; 2nd → physical feedback only;
  3rd → physical feedback + re-shown gesture demo + the VO again. Applied to
  Bush (wrong-direction vs. too-short, tracked separately), Branch
  (wrong-direction vs. released-early), Calm Mooshika and Pond Rock/Lotus
  (released-early). Drag mechanics (Marsh/Reeds/Garland) and tap mechanics
  (Eyes/Ears) were left as-is per the same review — snap-back/wobble is
  already sufficient feedback there.

**Open:**
- Sacred Assembly: hearts-progress-bar → 8-slot symbol-progress-row swap,
  sparkle-burst removal, and Ganesha-character removal were implemented and
  build-verified earlier in this session, but the file is being edited
  concurrently elsewhere — by the time of this entry `SacredAssemblySceneV8.jsx`
  matches HEAD exactly (git status: unmodified), meaning those three JSX
  changes did not survive and need to be redone once the concurrent edit
  settles. The `SacredAssemblyScene.css` L1-pulse-cap fix (unrelated, from
  the design-pass item above) did survive and is included in this commit.
- Two flagged items still need Madhurima's input, not code: About Me Hut
  Dreams-and-Wishes "no answer stuck-safe-spot" hint clarity, and a Tusk flow
  content edit (an old "obstacle overview" VO line playing before the
  twig-specific line — content call, not touched here).
- Device-tested only via the in-app harness (`game-test.html`) and live
  browser checks this session; no real iOS/Android/laptop pass yet.

## [2026-09-22] — App-level VO cleanup documented and applied
**Touched:** src/lib/components/navigation/CleanProfileSelector.jsx,
src/lib/components/navigation/MooshikaRideTransition.jsx,
src/components/GaneshaIntroStory.jsx,
src/pages/CleanMapZone.jsx,
src/lib/components/zone/ZoneWelcome.jsx,
VO_FLOW.md,
CHANGELOG.md

**Changed:** Applied Madhurima's non-scene VO pass: removed the spoken "Nice choice!" from
profile avatar selection, shortened the Mooshika ride transition to "Hold on tight, {name}!
Let's go!", tightened the intro-story Web Speech lines, changed map unlock VO from
"ready to explore" to "is waiting for you", and removed redundant zone-welcome instruction
copy plus repeated generic "I'm so proud of you" zone-completion praise. Added an app-level /
non-scene VO rule section to `VO_FLOW.md` so future app shell copy stays warm, short, specific,
and non-redundant.

**Verified:** Searched the touched files for the old target phrases (`Nice choice`,
`ready to explore`, `Tap a card to begin`, `I'm so proud of you`, and the older intro/ride
lines); no matches remain in those files. Ran `git diff --check` on the touched implementation
files cleanly.

## [2026-09-21] — Intro story flow simplified and bridge image added
**Touched:** src/components/GaneshaIntroStory.jsx, src/components/GaneshaIntroStory.css, src/App.jsx, public/intro-story/story1-img2-transition.png
**Changed:** Reworked the Ganesha intro story after the welcome video into a shorter five-beat
story flow. Removed the separate `story1-open-pg` / "Meet Ganesha" slide, moved the required
Web Speech unlock onto the first real story image, added the new `story1-img2-transition.png`
bridge artwork, and updated the VO lines to: Parvati made Ganesha with love; Ganesha guarded
the door; something went wrong; Shiva made things right; the family was together again; then
"Now come explore my world." Simplified the presentation by removing permanent captions,
whole-image tap navigation, decorative sparkles, tap puff animation, continuous image floating,
and the old pulsing end screen. The story now uses the image, progress dots, replay VO, back/
next arrows, and a single final "Let's go" button.
**Verified:** Added the new transition image to the intro-story preload list and ran
`npx eslint src/components/GaneshaIntroStory.jsx` cleanly. `npm run build` was attempted; the
sandboxed run hit the known Windows parent-folder `EPERM`, and the escalated Vite build reached
chunk rendering but hung with no new error, so it was stopped.

## [2026-09-21] — Dev test harness: fixed stale Sarvakaryeshu VO script, added Scene 4 full-scene entry
**Touched:** src/dev/webSpeechScripts.js, src/dev/GameTestHarness.jsx
**Changed:** While live-testing Scene 4 (Sarvakaryeshu) in the game-test harness, the spoken
"real audio" lines didn't match what's on screen or what the live scene actually says — traced
to `src/dev/webSpeechScripts.js` (the harness's standalone TTS script, kept separately from each
scene's own `playGuidanceVoice` map for "real audio" test mode) having a stale, out-of-date copy
of the `sarvakaryeshu-chant` lines (old "painting splat / Trunk" situations instead of the
current "So much to do... / Mooshika" ones). Re-synced that whole section to match
`SarvakaryeshuChantSimplified.jsx`'s current local map exactly, and dropped the dead
`scene13_meaning`/`scene14_meaning` keys that no longer exist in production. Verified live —
harness audio now matches the on-screen situation text.
Also added a proper `isScene` entry (`sr-sarvakaryeshu`) to `GameTestHarness.jsx` so Scene 4 can
be tested end-to-end (opening modal → both mini-games → completion) the same way Scenes 1, 2,
and 5 already can — previously only the two standalone mini-games were wired in, with no way to
exercise the full scene wrapper. Verified live: opening modal renders correctly.
Added Scene 3 (`sr-nirvighnam` → `nirvighnam-chant`) the same way, per Madhurima's follow-up ask
— verified live, opening modal renders correctly. All 5 Shloka River scenes now have full-scene
harness entries.
**Open:** None — full-scene coverage now matches all 5 live Shloka River scenes.

## [2026-09-21] — Global VO format locked and Shloka/Symbol VO pass marked complete
**Touched:** VO_FLOW.md, CHANGELOG.md

**Changed:** Locked the global future-scene VO format in `VO_FLOW.md` so the source of truth is:

1. Opening modal VO.
2. Scene-start instruction VO using **what + why + action**.
3. Hint / idle VO only when needed, keeping useful element-specific hints.
4. One success VO per mini-scene beat.
5. One reveal-card affirmation / “Say it with me” VO.
6. One final fireworks VO for the full scene.

Also documented the negative rules from the current pass: no generic second gameplay intro between
the opening modal and the first task prompt, no dictionary-style spoken “X means…” line after
success unless explicitly approved, and no VO in completion modals.

**Status:** The current VO tightening pass is now marked complete across Symbol Mountain, Shloka
River Scenes 1–5, and the About Me Hut opening-modal pass. Scene-specific changes from this pass
remain documented below in the 2026-09-20/2026-09-21 entries.

## [2026-09-21] — Shloka River Finale (Scene 5) final-fireworks line updated
**Touched:** src/lib/config/content/voiceGuidance.js
**Changed:** Madhurima reviewed Scene 5 (Shloka River Finale) end to end — opening, arrange-start,
hints, success, and recap-start lines were all approved as-is, no changes. Only the final
fireworks/celebration line was updated per her note that "all eight words travel with you" reads
poetic but abstract for a child: `finalCelebration` now reads "You remembered the whole Ganesha
Shloka. Now you can carry it with you." Confirmed this is the only copy of that line in the
codebase (no local scene override), and that `ShlokaRiverFinale.jsx` reads it via the shared
`finalCelebration` key.
**Open:** Not yet live-tested; text-only change to an already-wired VO key.

## [2026-09-21] — Modak Game 2 entry VO trimmed to one line, GameStateManager crash fix
**Touched:** src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx,
src/zones/symbol-mountain/scenes/modak/FlowerJourneyGame2.jsx,
src/lib/services/GameStateManager.js
**Changed:**
- **Modak Game 2 VO:** Madhurima flagged (via live playtest) that 2-3 VO lines were playing
  back to back when Game 2 (Flower Journey: bush → branch → marsh) started, one of which
  ("Guide Mooshika from safe spot to safe spot") got misheard as unrelated. Traced it to 3
  separate lines firing in sequence: the parent scene's `mudStart` line (played right after the
  Mooshika reveal card, itself wrongly describing "mud" when the first challenge is the bush),
  then `FlowerJourneyGame2`'s own generic `VO.open` ("Mooshika has more challenges ahead..."),
  then the actual `bushStart` instruction. Per Madhurima's fix: each challenge should open
  directly on what's-happening → why it matters → action, with no separate transition line.
  Removed `mudStart` (call site + dead VO/moment entries) from `NewModakSceneV7.jsx` and removed
  `VO.open` from `FlowerJourneyGame2.jsx` — Game 2 now starts straight on `bushStart`, matching
  the already-correct `branchStart`/marsh lines. Verified live in the game-test harness
  (`sm-modak-game2`) by patching `speechSynthesis.speak` to log every utterance — confirmed
  exactly one VO fires on entry.
- **Branch VO bug found + fixed during that same live test:** the branch challenge's instruction
  line ("Two flowers are too high for Mooshika. Pull the branch down.") was never playing —
  only the generic idle hint fired, ~15-20s later. Root cause: the intro effect in
  `FlowerJourneyGame2.jsx` used `branchIntroFailed` (a state var) both as its own dependency and
  as something it set mid-flight; `setBranchIntroFailed(true)` triggered a re-render that
  re-ran/cancelled the effect before its `speakAsync(VO.branchStart)` call, self-cancelling every
  time. Fixed by guarding with a `branchIntroStartedRef` instead, dropping `branchIntroFailed`
  from the dependency array. Reverified live — the branch line now plays correctly.
- **GameStateManager crash fix:** live-tested Pond completion in the game-test harness and hit
  an uncaught `TypeError: Cannot read properties of undefined (reading 'symbol-mountain')` in
  `unlockNextScene()` — a saved `_gameProgress` object in localStorage was missing its `zones`
  key (stale/partial progress data), and the function read `progress.zones[zoneId]` without a
  guard. Made it self-heal: fills in any missing `zones`/zone/scene entries instead of crashing,
  both for the next-scene-in-zone path and the next-zone-unlock path.
**Open:** Modak Game 2 entry VO and the branch-line fix both confirmed live in-browser this
session. GameStateManager fix verified by code read + lint only — not yet re-triggered live.
Madhurima to spot-check the full Game 2 flow (bush → branch → marsh) and the completion/
auto-unlock path in her own browser when convenient.

## [2026-09-20] — Shortened opening-modal VO and locked future-scene VO format
**Touched:** src/lib/config/content/openingModals.js,
src/lib/config/content/voiceGuidance.js,
src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx,
src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx,
src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx,
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx,
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx,
src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx,
src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx,
src/zones/about-me-hut/food/Favoritefoodgame.jsx,
src/zones/about-me-hut/enjoy/ObstacleRemoverGame.jsx,
VO_FLOW.md

**Changed:** Applied Madhurima's shortened opening-modal VO pass across the active Symbol
Mountain, Shloka River, and About Me Hut scenes. Kept the story function intact, but made the
modal VO shorter and cleaner:

- Symbol Mountain
  - Modak: "Mooshika has a journey ahead. Let’s help him."
  - Pond: "The lotus needs water to bloom. Let’s help the water reach it."
  - Eyes / Ears / Tusk: "Let’s look, listen, and find what can help."
  - Final Symbol Challenge: "You found all eight symbols. Let’s see what you remember."
- Shloka River
  - Vakratunda Grove: "Our river friends need a way across. Let’s help."
  - Suryakoti Bank: "The river is dark. Let’s bring back some light."
  - Nirvighnam Chant: "The way ahead is tricky. Let’s help our friends through."
  - Sarvakaryeshu Chant: "Let’s see where Ganesha is with you today."
  - Shloka River Finale: "You found all eight words. Now let’s put them together."
- About Me Hut
  - My Indian Story: "Let’s explore my India story, then yours."
  - Family Tree: "Let’s meet my family, then make your family tree."
  - Favorite Food: "Let’s find my favorites, then yours."
  - Dreams & Wishes: "I have a few wishes for the world. Will you help?"

Also removed the duplicate config-level `voiceover` from Symbol Mountain `final-scene`, leaving
that scene with one opening VO source (`openingModalPrompt`) instead of both shared modal config
and scene-level VO. This avoids the final challenge being double-wired.

**Future scene VO format:** The first voiceover belongs in the opening modal. When the scene
begins, it starts with instructions. There is one success voiceover and one affirmation, and
then there is the final scene voiceover. There is no voiceover in the completion modal.

**Follow-up Pond VO lock:** Updated the live Pond scene to the final shorter "why + action"
set: rock start/idle, flowers start/idle, trunk success ("The water reached the lotus."),
lotus start/idle, lotus success ("The lotus bloomed, even in the muddy pond."), and the same
final fireworks VO ("You used strength, then gentleness, and helped the lotus bloom.").

**Follow-up Modak VO lock:** Applied the 3-game Modak tightening pass. Game 1 now says
"Mooshika’s thoughts keep jumping around. Press and hold to help him focus." Game 2 now
combines the tree setup/action into "Two flowers are too high for Mooshika. Pull the branch
down." with idle "Keep holding the branch," and the separate Big Belly meaning VO was removed
so "You made it! All six flowers." goes directly into "I can have lots of feelings and keep
going." Game 3 now starts garland-making with "You found all six flowers. Tap them to make a
garland for Ganesha," and combines the garland offering + Modak reveal into "You brought the
garland to Ganesha — and look, a sweet Modak!"

**Follow-up Shloka River Scene 1 lock:** Updated Vakratunda Grove to the final Scene 1 VO.
Vakratunda start is now "Frog’s way to his family is blocked. Drag Frog to find another way."
The local and shared Vakratunda success line both stay on "Vakratunda! You found another way,
and Frog reached his family" instead of the shared-config curved-trunk alternative. Removed the
reveal-card `meaningKey` wiring for Vakratunda/Mahakaay so the flow is success VO → affirmation
VO, with no separate literal meaning VO between them.

**Follow-up Shloka River success/meaning VO lock:** Locked all 8 Shloka River word success lines to the tighter success VO → affirmation VO structure. Updated success text for Vakratunda, Suryakoti, Samaprabha, Nirvighnam, Kuru Me Deva, Sarvakaryeshu, and Sarvada to the story-beat lines Madhurima approved; Mahakaay already matched. Removed remaining live reveal `meaningKey` wiring and unused local/shared spoken meaning entries (`... means ...`) from Scenes 2–4, so literal Sanskrit meanings stay in card/sidebar/text instead of playing as separate VO. Dropped the extra Sarvada reflection-line path by leaving only success → affirmation, with the scene fireworks VO handling final wrap.

**Follow-up Shloka River Scene 2 lock:** Updated Suryakoti Bank to the final shorter VO + hint set.
Suryakoti now starts with "Bunny can’t find home. Rub the glow to bring back the light," uses
"Rub the glowing spot" / "Keep rubbing" as hints, and closes with "Suryakoti! You brought
back the light and helped Bunny home" → "I can find hope inside me." Samaprabha now starts
with "A little deer sees a strange shadow. Move the light and look closely," uses "Move the
light and look closely" / "Look again — what is really there?" as hints, and closes with
"Samaprabha! You looked closely and helped Deer feel safe" → "I can see what is really
there." The Scene 2 fireworks VO remains "You brought back the light and saw what was really
there."

**Follow-up Shloka River Scene 3 lock:** Updated Nirvighnam Chant to the final tighter
what/why/action structure while keeping the existing element-specific hints. Nirvighnam now
starts with "Turtle’s way home is blocked. Press and hold the rock to move it," keeps
"Something’s still blocking Turtle’s way" plus the rock/branch/reed-specific hint lines, and
closes with "Nirvighnam! You cleared the way and helped Turtle through" → "I can solve one
thing at a time." Kuru Me Deva now starts with "Baby Beaver is across the broken bridge.
Press and hold to lift the logs and help rebuild it," keeps the logs/rope helper hints, and
closes with "Kuru Me Deva! You asked for help and finished the bridge" → "I can ask for help
when I need it." Scene 3 fireworks VO is now "You cleared the path and asked for help when
things got hard."

**Follow-up Shloka River Scene 4 lock:** Updated Sarvakaryeshu + Sarvada to the final VO and
symbol-choice set. Sarvakaryeshu now uses the new four task cards from Downloads:
Mooshika/start-small, Eyes/focus, Trunk/strength+gentleness, and Tusk/broken-but-useful. The
decoys are the approved plausible sets: Mooshika vs Modak/Eyes, Eyes vs Mooshika/Ears, Trunk
vs Tusk/Mooshika, and Tusk vs Modak/Trunk. Updated all task prompts, after-success lines,
wrong-choice VO, Sarvakaryeshu success/affirmation, Sarvada day prompts, Sarvada success/
affirmation, and the final fireworks VO ("From morning to night, Ganesha was with you.").

**Open:** Build was attempted. The sandboxed build failed with the known Windows `EPERM`
parent-folder issue; the escalated build passed transform and reached chunk rendering, then
hung for several minutes with no new error, so it was stopped. Targeted text scans confirmed
the old long opening-modal lines are gone from the active opening spots.

## [2026-09-20] — Pond water-flow visual redesign + Shloka River success/meaning/affirmation VO cleanup
**Touched:** src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx,
src/zones/symbol-mountain/scenes/pond/PondScene.css,
src/lib/config/content/voiceGuidance.js,
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx,
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx,
src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx,
src/zones/shloka-river/scenes/scene4/SarvadaGame.jsx
**Changed:**
- **Pond water flow:** the water-reaching-the-lotus visual looked wrong in two ways — it
  reached the lotus instantly even when only the rock (not the flowers) was cleared, and the
  glint effect looked scattered rather than like water. Iterated through a few CSS approaches
  (percentage-travel glints, then a tiled-SVG wave-band background) before landing on a single
  non-repeating `linear-gradient` sweep anchored to the previously-unused `pondLayout.water`
  coordinate, gated by a `--blocked`/`--flowing` width modifier so it stops short until the
  flowers are cleared. The tiled-SVG version had rendered as 3 disconnected blobs because
  `background-repeat: repeat-x` stamped a 160px tile multiple times across the wider box —
  fixed by dropping tiling entirely.
- Also fixed two Pond gameplay bugs found while relaying out the scene: flowers/pebbles were
  unmounting (vanishing) instead of settling in place after being swept aside, and the
  invisible flower-swipe hit-zone had gone out of alignment with the visible flower art after
  a coordinate update — both now correct. Removed two now-dead "meaning" VO lines
  (`waterPathPower`/`lotusBloomPower`) that were playing between the success moment and the
  reveal card's affirmation — see below, same fix applied scene-wide.
- **Shloka River VO flow:** Madhurima flagged that symbol success felt "stitched together"
  rather than like one natural line — investigation found each of the 8 words playing up to 3
  VO beats back to back (Sanskrit word pronunciation → a generic success sentence → in one
  live case, `SarvadaGame.jsx`, a *third* separate dictionary-style "meaning" line — e.g.
  "Sarvada means always" — before handing off to the card's affirmation VO). Fixed per
  Madhurima's new pattern: one success line with the literal meaning folded naturally into the
  sentence (e.g. "Vakratunda! You found another way — just like Ganesha's curved trunk."),
  followed directly by the affirmation — no separate glossary-style meaning line. Updated the
  live success-line text for all 8 words (Vakratunda, Mahakaya, Suryakoti, Samaprabha,
  Nirvighnam, Kuru Me Deva, Sarvakaryeshu — already matched, Sarvada) and removed the extra
  `scene14_meaning` VO chain in `SarvadaGame.jsx`, which was the only scene actually playing a
  3rd VO live (the other 7 scenes pass an unused `meaningKey` prop into `SymbolAutoReveal`,
  which doesn't read it — dead code, left as-is, not a live 3rd VO).
**Open:** Water-flow fix confirmed via my own browser screenshot; Madhurima to confirm it reads
correctly on her end. Shloka River VO text updated in code but not yet live-tested per scene.

## [2026-09-19] — Sarvakaryeshu distinct in-game opening VO
**Touched:** src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx,
src/lib/config/content/voiceGuidance.js, GMB_AUDIT_PUNCHLIST.md
**Changed:** Fixed the minor mismatch flagged in the earlier content pass: the opening-modal
VO ("Let's see where Ganesha is with you today.") and the in-game opening VO ("Let's see
which Ganesha symbol can help.") were both scripted as separate lines, but the scene only had
one `welcome` slot, so gameplay start silently repeated the modal line instead of playing the
second one. Added a new `gameplayIntro` VO key (local map + `voiceGuidance.js`), and gated
`SarvakaryeshuGame`'s `isActive` prop on a new `sarvaIntroReady` state so the child game's own
first-card VO (which fires 500ms after activation) can't cut `gameplayIntro` off mid-sentence.
Falls back to ready-immediately if audio is off, resuming mid-game, or after a 3s timeout so a
VO failure can't soft-lock the scene.
**Open:** Not yet live-tested in-browser.

## [2026-09-19] — Modak Big Belly emotion redesign (3 new success-beat emojis)
**Touched:** src/zones/symbol-mountain/scenes/modak/FlowerJourneyGame2.jsx,
src/zones/symbol-mountain/scenes/modak/assets/images/emotion-pleased-game3.{png,webp},
src/zones/symbol-mountain/scenes/modak/assets/images/emotion-excited-game3.{png,webp},
src/zones/symbol-mountain/scenes/modak/assets/images/emotion-relieved-game3.{png,webp},
TASKS.md
**Changed:** Madhurima's redesign note: Mooshika's Big Belly challenges (leaves/branch/marsh)
should read as "hard feeling → success feeling → next challenge," not "get rid of the bad
feeling" — the game previously cleared the emotion to neutral the instant a challenge was
solved, with no beat to feel the positive outcome. Sourced 3 new emoji assets from Madhurima
(iterated live on style — compared a plain "excited" vs. one with hands-together "pleased" vs.
a brand-new "relieved" exhale pose — kept the more distinct-from-existing-"happy" option for
each), downscaled from ~1MB/1254px PNGs to the existing 500px/~15-20KB webp convention via
ffmpeg. Wired `setEmotion('pleased'|'excited'|'relieved')` for ~700-900ms after each challenge
succeeds, before clearing and advancing — leaves→pleased, branch→excited, marsh→relieved
(replaces the plan to reuse `happy`, which is reserved for the modak-reveal ending). The
"during" struggle emotions (angry/sad/worried) and the existing belly-reflection VO/meaning/
affirmation text were already correct — not touched. See TASKS.md T58.
**Open:** Branch and marsh full-success beats need a sustained ~900ms press-hold to trigger —
couldn't be automated in the browser-testing tooling used this session (no mousedown-wait-
mouseup primitive), so only verified by code review + confirming the assets load cleanly.
Recommend a manual playthrough to confirm timing feels right, not just functionally correct.

## [2026-09-19] — Symbol Mountain Pond (Trunk + Lotus) final VO/content pass + dead-code cleanup
**Touched:** src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx,
src/zones/symbol-mountain/shared/components/symbolCardContent.js,
src/lib/config/content/openingModals.js,
src/lib/config/content/completionModals.js,
src/lib/config/content/discoveryContent.js,
TASKS.md
**Changed:** Applied Madhurima's finalized Trunk + Lotus script — opening modal, gameplay hint
VO (rock/flowers), meaning VO, affirmations, sidebar Ganesha lines/invitation/gift, and
completion modal. Renamed all child-facing "reeds" wording to "flowers" (the live hint bubble
text, the drag-zone `aria-label`, and the VO lines) while leaving internal names (`reedsRound`,
`REEDS_ACTIVE`, `pond-trunk-reeds`, etc.) untouched per instruction, to avoid unnecessary code
churn. Removed `powerConfig` and `discoveryConfig` — two unused config objects still holding
the retired "Divine Blessing"/"Sacred Purity" labels; confirmed zero references anywhere else
in the file before deleting. Found and fixed 2 real content-wiring gaps in the same pass: the
Lotus "success" VO line and both Trunk/Lotus "meaning" VO lines existed as content but had no
live trigger on a normal playthrough (meaning was only reachable via a narrow audio-toggle
edge case) — added a new `lotusBloomed` key and wired `speakPondPrompt` calls at the actual
reveal-card moments so all of it plays automatically now. See TASKS.md T59.
**Open:** Not yet re-verified in-browser after this pass (Kuru Me Deva/Modak testing took
priority this session) — recommend a playthrough before considering this fully closed.

## [2026-09-19] — Kuru Me Deva & Nirvighnam granular hint VO (T53/T57 fix)
**Touched:** src/zones/shloka-river/scenes/Scene3/NirvighnamGame.jsx,
src/zones/shloka-river/scenes/Scene3/KurumedevaGame.jsx,
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx,
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx,
TASKS.md
**Changed:** Closed the game-logic gap flagged (but deliberately not fixed) in the same day's
earlier Shloka River content pass. `NirvighnamGame.jsx` gained a level-3 "keep going"
idle-progress hint per obstacle (`nirv_hint_keep_stone/branch/reed` — "Keep holding," "Drag
the branch aside," "Swipe the reeds apart"), mirroring the rub/keep pattern already used in
Suryakoti Bank. `KurumedevaGame.jsx` gained 5 new `playSceneLine` calls per helper round (logs
and rope): a round-start prompt, a fail line after the timed hold, an idle "who can help"
hint, an escalated "drag the help bubble to X" hint, and an after-help confirmation line —
previously only `kuru_done` (the final success line) was wired to any voice line at all, so
all of this copy existed in content only. Added the matching keys to
`NirvighnamChantSimplified.jsx`'s local `webSpeechMap`. Also gave `SamaprabhaGame.jsx` its
missing level-3 "Move the light and look closely" escalation (previously capped at level 2,
"Look closely").
**Open:** Verified in-browser that the Kuru Me Deva phase renders cleanly with the new hooks
active (no console errors, round-intro VO fires on phase entry) but could not click-test the
specific timed press-and-hold beats (logs fail, rope fail) — the automation tooling has no
way to hold a pointer down for a set duration. Recommend a manual playthrough of both helper
rounds.

## [2026-09-19] — Shloka River final VO/content pass (all 5 scenes)
**Touched:** src/lib/config/content/openingModals.js,
src/lib/config/content/completionModals.js,
src/lib/config/content/voiceGuidance.js,
src/lib/config/content/discoveryContent.js,
src/zones/shloka-river/shared/components/chantCardContent.js,
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx,
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx,
src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx,
src/zones/shloka-river/scenes/scene4/SarvadaGame.jsx,
TASKS.md
**Changed:** Applied Madhurima's finalized script pass across all 5 live Shloka
River scenes — Suryakoti Bank, Nirvighnam Chant, Sarvakaryeshu/Sarvada, and the
Shloka River Finale (Vakratunda Grove content had already landed in an earlier
session). Every layer of content is now final and wired into the live path:
1. Opening modal — title, subtitle, and opening VO for each scene.
2. Closing/completion modal — title and subtitle for each scene's win screen.
3. Sidebar content (chantCardContent.js) — Ganesha Line 1 & 2, invitation, and
   gift text for all 8 shloka words.
4. Affirmations — the auto-reveal "I ..." affirmation for all 8 words
   (discoveryContent.js).
5. Voiceover — welcome/opening lines, in-game intros, gameplay hints, success
   lines, and meaning lines for every word, rewired through voiceGuidance.js
   and each scene's local VO fallback map where one exists.
6. Fireworks/finale VO — the finale's `finalCelebration` orbs/fireworks line
   ("You remembered the whole Ganesha Shloka...").
**Open:**
- T53 (new, in TASKS.md): Nirvighnam Chant's per-obstacle hint VO now plays
  (fixed a real gap — `nirv_hint_stone/branch/reed` had no content before this
  pass), but the finer idle-progress tier ("Keep holding," "Keep rubbing") and
  all of Kuru Me Deva's per-step hints (logs vs. rope, before/after
  Elephant/Monkey) are copy-only — the game components don't yet fire
  `playSceneLine` at those points. Needs new calls added inside
  `NirvighnamGame.jsx` / `KurumedevaGame.jsx`, not just content. Deferred,
  scoped for later.
- Sarvakaryeshu's "In-Game Opening VO" line ("Let's see which Ganesha symbol
  can help.") has no dedicated slot in the current wiring — the scene reuses
  the single `welcome` key for both the opening-modal VO and phase entry, so
  the opening-modal line was kept there instead. Minor, not blocking.

## [2026-09-19] — About Me Hut final VO/content pass + Ganesha host presentation
**Touched:** src/lib/config/content/openingModals.js,
src/lib/config/content/completionModals.js,
src/lib/config/content/voiceGuidance.js,
src/zones/about-me-hut/family-tree/Familytreegame.jsx,
src/zones/about-me-hut/food/Favoritefoodgame.jsx,
src/zones/about-me-hut/enjoy/ObstacleRemoverGame.jsx,
src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx,
src/zones/about-me-hut/components/AboutMeGaneshaHost.jsx,
src/zones/about-me-hut/components/AboutMeGaneshaHost.css
**Changed:** Applied the final Lambodara Lodge / About Me Hut script pass across
the four current scenes.
1. Opening modal content now carries the opening VO line alongside title,
   subtitle, button, icons, and character metadata for Our Families, Our
   Favorite Things, Our Wishes & Dreams, and My Indian Story.
2. Closing modal subtitles were aligned to the final sheet: family-story copy
   for Our Families, "learned a little more" for Favorite Things, existing
   dream-special copy for Wishes & Dreams, and "Families can connect to India
   in many different ways" for My Indian Story.
3. Scene VO constants were updated to the final wording: softer Favorite
   Things prompts, revised Wishes & Dreams food/dream-cloud lines, My Indian
   Story festival/comparison wording, and Family Tree relationship reveals
   ("This is my father, Shiva", etc.).
4. Final completion-modal VO is now intentionally silent where the script says
   "Closing VO: None" by guarding empty completion VO strings.
5. Added reusable `AboutMeGaneshaHost` presentation component and placed baby
   Ganesha as an in-scene host on Favorite Things choice screens, Wishes &
   Dreams wish screens, and My Indian Story map/language/festival phases.
   This keeps the existing GestureDemo/GaneshaGestureCue/idle-hint/sparkle
   systems intact while making Ganesha visually present during the active
   tasks.
**Open:** Not build-verified or visually verified in-browser yet. Current
working tree also includes pre-existing unrelated dirty docs/CSS from earlier
passes; commit staging should be path-scoped.

## [2026-09-18] — Shared-layer audio fixes from checklist review
**Touched:** src/lib/hooks/useVoiceGuidance.js, src/lib/audio/SoundManager.js,
src/lib/components/celebration/SceneCompletionCelebration.jsx
**Changed:** Review of GMB_SCENE_LAUNCH_CHECKLIST.md against the shared layers
(not the 13 scene files) found bugs the per-scene sweeps could not see. Fixed 4:
0. `SceneCompletionCelebration` — no double-tap guard on any action button; a
   fast second tap on the next-scene pill during the 700ms exit animation
   queued a second `onComplete` + navigation. Added `actionLockRef` (mirrors
   HomeButton's `isNavigating`): first action wins, lock resets when `show`
   flips back on. Covers next-scene pill, Home, Play Again, and primaryAction.
1. `useVoiceGuidance` — the 2s tab-return replay timer was a bare setTimeout,
   never cleared on stop/unmount, so a quick Home tap after returning to the
   tab let the old scene's VO start over Zone Welcome. Now tracked in
   `replayTimeoutRef`, cleared by `stopVoice()` and on unmount (pending/
   interrupted refs also nulled on unmount).
2. `useVoiceGuidance` — TTS fallback path left `voiceRef` null, so `handleHide`
   never cancelled speech nor stored it for replay; TTS kept talking in a hidden
   tab and its onend advanced the phase while hidden. Added `ttsUtteranceRef`;
   hide/stop now detach onend/onerror before `speechSynthesis.cancel()` and the
   interrupted line is stored for the normal replay-on-return.
3. `SoundManager.getCtx()` — only resumed a `suspended` AudioContext; iOS Safari
   reports `interrupted` after Siri/phone-call/Control Center, with no
   visibilitychange, so all Web Audio SFX stayed silent until reload. Now
   resumes on either state.
Build-verified (`vite build` clean). Lint: 1 pre-existing error (`sfxRef`
unused) and 1 pre-existing hook-deps warning in useVoiceGuidance.js, not
introduced here. Committed on `staging`.
**Open:** Step 4 resolved by Madhurima — replay always starts fresh, map/ZoneWelcome
keep showing done; verified that is already the behaviour, so the Continue-clears-
next-scene `_state` item is downgraded to internal inconsistency, no child-visible
effect, no change. Step 5 done — see next entry. Full findings + checklist gaps
list in the session transcript, not yet folded into GMB_AUDIT_PUNCHLIST.md.

## [2026-09-18] — DEV-gate console output in the 3 shared files the scene sweeps missed
**Touched:** src/App.jsx, src/lib/services/GameStateManager.js,
src/lib/services/ProgressManager.jsx
**Changed:** The "no ungated console.log" checklist rule was applied to the 13
scene files but never to the shared app/state layer. Prefixed every line-start
`console.log/warn/debug(` with `if (import.meta.env.DEV)` via a one-off script
(App.jsx 61, GameStateManager.js 52, ProgressManager.jsx 12) and hand-gated the
2 mid-line calls in App.jsx's next-scene preloader (:595-596). The 10 remaining
matches in App.jsx are inside commented-out code blocks (:732, :951, :1031,
:1837) and were correctly left alone. `console.error` untouched by design.
Side benefit: `GameStateManager.saveGameState`'s `new Error().stack` caller
trace (:395-410) now only runs in dev instead of on every progress write.
No behaviour change. Build-verified. Pushed to `origin/staging` (merge `6bcd5b1`).
**Open:** Live-browser pass (checklist §17) still to run.

## [2026-09-18] — Celebration re-save dedupe + tab-hide TTS safety in 3 direct-speech mini-games
**Touched:** src/lib/components/celebration/SceneCompletionCelebration.jsx,
src/zones/symbol-mountain/scenes/modak/GarlandGame3.jsx,
src/zones/symbol-mountain/scenes/modak/FlowerJourneyGame2.jsx,
src/zones/symbol-mountain/scenes/tusk/EarsSoundMatchGame.jsx
**Changed:**
1. `SceneCompletionCelebration` — the temp-session stamp + permanent
   `GameStateManager.saveGameState` effect keyed on `completionData` identity;
   11 of 13 scenes pass it as an inline object literal, so it re-ran on every
   parent re-render while the modal was open. Now dedupes on
   `JSON.stringify(completionData)` per show cycle (reset when `show` flips
   off). Same semantics, one write per distinct payload.
2. Garland / Flower Journey / Ears — these three live mini-games call
   `window.speechSynthesis` directly, bypassing `useVoiceGuidance`, so the
   earlier tab-hide fix in the hook didn't cover them. Each now uses
   `useAppVisibility`: on hide, cancel speech and remember the interrupted
   line; on return, re-speak it from the start after 2s (matches the hook);
   pending replay cleared on unmount. Flower Journey's `speakAsync` (awaited by
   its story-beat sequences) detaches onend/onerror BEFORE cancel so the beat
   doesn't advance while hidden, and resolves the same promise after the
   replay so the sequence continues naturally. Unmount deliberately does NOT
   call `cancel()` — the parent scene may have just started its next VO line in
   the same commit; scene navigation teardown already cancels globally.
   `TuskPathGame.jsx` also speaks directly but is not imported by the live
   Tusk scene (`TuskBeatPlayerLive` is) — left alone.
Build-verified. Lint: only pre-existing errors/warnings remain in these files.
**Open:** Not committed yet. Modal-open (`isPaused`) pause still doesn't stop
these games' TTS — only tab-hide is covered; scope for a later pass.

## [2026-09-18] — Tusk zone: Ganesha gesture cue was dead code, fixed
**Touched:** src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx
**Changed:** Follow-up to "does sparkle + Ganesha gesture show on completion"
check across all 13 live scenes. 10 of 13 already correctly fire both
together via the shared `useMiniGesture`/`GaneshaGestureCue`. The two
"finale" scenes (SacredAssemblySceneV8, ShlokaRiverFinale) intentionally skip
the small per-round gesture in favor of their bigger end-of-zone
`SceneCompletionCelebration` + fireworks (which has its own Ganesha pose) —
confirmed as by-design, not a gap.
Found a real bug in the Tusk zone (Eyes/Ears/Tusk mini-games):
`triggerMiniGesture(...)` was called 5 times (on eyes-complete, ears-complete,
tusk-reveal) into a local hand-rolled `miniGesture` state — but that state was
never rendered anywhere in the file. The shared `GaneshaGestureCue` import
was even commented out ("inline gesture used") but no inline render existed
either — confirmed dead via ESLint flagging `miniGesture` as unused. Sparkles
fired correctly on these moments; Ganesha's gesture never did.
Fix: replaced the local state/callback with the real shared `useMiniGesture`
hook + `GaneshaGestureCue` component (same pattern as every other live
scene), converted all 5 call sites to the shared `(type, position,
durationMs)` signature — `victory` for tusk/ears-complete, `ok` for the
eyes→ears and ears→tusk transitions (the icons already chosen, hand-victory/
hand-ok, map 1:1 to the shared component's icon set) — and removed the
now-orphaned icon-path constants and manual timer cleanup.
**Open:** Not yet visually verified in-browser — Madhurima should spot-check
the Eyes/Ears/Tusk completions next playthrough.

## [2026-09-18] — Voice-mute clarity + ShlokaRiverFinale replay button
**Touched:** src/lib/components/ui/AudioToggle/AudioToggle.jsx,
src/zones/shloka-river/scenes/scene5/ShlokaRiverFinale.jsx
**Changed:** Follow-up to "check mute/replay across all 13 scenes." Findings:
`AudioToggle` (mute) present and correctly wired in all 13; `VOReplayButton`
present in 12 of 13, missing entirely from `ShlokaRiverFinale`. Also found
mute only ever silences narration/music, never SFX (`useVoiceGuidance.js`'s
`playSfx` and `AudioService.js` have no mute-awareness at all, by an existing
deliberate comment — "always full volume — game audio, never muted by
toggle"). Discussed with Madhurima: since this app-wide mute button lives
in-game specifically for repeat players skipping narration they've already
heard (not a general "silence everything" control, and there's no separate
parent-settings mute), decided to keep it **voice-only** — muting SFX too
would flatten the fun feedback loop (taps/chimes/sparkles) that makes replay
still enjoyable. No SFX-gating code changed as a result.
What WAS changed:
1. `AudioToggle.jsx` — the icon is a generic speaker/soundwave glyph and the
   old labels ("Mute" / "Turn off sound") implied a whole-app mute, which
   doesn't match the actual voice-only behavior. Relabeled aria-label/title
   to "Turn off voice narration" / "Turn off voice", and added a doc comment
   explaining the voice-only decision so a future pass doesn't "fix" this
   into muting SFX by mistake.
2. `ShlokaRiverFinale.jsx` — added the missing `VOReplayButton`, wired to a
   new `replayCurrentVoice` callback that maps each of the scene's 6 phases
   (INITIAL/ARRANGE/SUCCESS/RECAP/FINALE/COMPLETE) to its correct VO line,
   matching the "one replay button per scene" pattern used everywhere else.
   RECAP replays just its intro line rather than restarting the full
   word-by-word shloka sequence (which has its own completion timers already
   running — re-firing it risked overlapping audio and duplicate finale
   transitions).
**Open:** Not yet visually verified in-browser. A future ask could be a
"voice on by default" preference in Parent Dashboard for first launch,
without removing the in-scene toggle — discussed but not built.

## [2026-09-18] — Idle-hint timing fix + orphan file cleanup
**Touched:** src/zones/shloka-river/scenes/scene5/ShlokaRiverFinale.jsx
**Deleted:** src/zones/about-me-hut/enjoy/Wish2PlateDropGame.jsx (orphan duplicate)
**Changed:** Follow-up to the idle-hint audit two entries below — fixed the
two remaining flagged inconsistencies (the third, VakratundaRescueGame's
failed-attempt-triggered model, is confirmed intentional by Madhurima and
left as-is):
1. `ShlokaRiverFinale`'s hint ladder escalated at 20s/35s instead of the
   ~16-18s/24-26s norm used everywhere else in the app — changed to 18000ms/
   26000ms to match.
2. Confirmed via `ObstacleRemoverGame.jsx`'s actual import
   (`./components/Wish2PlateDropGame`) that only the copy under
   `enjoy/components/Wish2PlateDropGame.jsx` is live; the other copy at
   `enjoy/Wish2PlateDropGame.jsx` (last touched 2026-04-20, only referenced
   by dead backup/copy scene files, not by anything in sceneRegistry.js) was
   an orphan duplicate. Verified it was already committed/clean in git
   before deleting, per the "commit before deletion" rule.
**Open:** Not visually verified in-browser.

## [2026-09-18] — 3-level idle-hint audit + fixes: closed every "no hint at all" gap
**Touched:** src/zones/symbol-mountain/scenes/tusk/EyesPopUpGame.jsx,
src/zones/symbol-mountain/scenes/tusk/EyesPopUpGame.css,
src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx,
src/lib/beatPlayer/BeatPlayerGame.jsx (shared engine),
src/lib/beatPlayer/BeatPlayerGame.css,
src/zones/symbol-mountain/scenes/modak/GarlandGame3.jsx,
src/zones/symbol-mountain/scenes/modak/GarlandGame3.css
**Changed:** Audited the "3-level idle hint" ladder (the app-wide pattern of
L1 gentle pulse ~9s → L2 stronger pulse/VO ~16s → L3 most explicit hint
~24s, canonicalized in `useRepeatedHintCycle.js`) across all 13 live scenes
and their mini-games. Most already implement this correctly (either via the
shared hook or a hand-rolled equivalent with the same 9-10s/16-18s/24-26s
timing) — confirmed clean: SuryakotiGame, SamaprabhaGame, NirvighnamGame,
KurumedevaGame, SarvakaryeshuGame, SarvadaGame, Familytreegame,
Favoritefoodgame, ObstacleRemoverGame (4 parallel ladders), MyIndianStoryGame
(3 parallel ladders), Pond, Modak's main phase, Sacred Assembly,
EarsSoundMatchGame (already had a complete replay→text-hint→highlight-target
ladder the first audit pass had missed).
Fixed the genuine "zero guidance if stuck" gaps found in Tusk + Modak:
1. **EyesPopUpGame** (tap, find-the-hidden-object) — had only a single-level
   hint (pulse at 9s, no escalation). Added L2 (~17s: pulse continues + one-
   time VO "Look near the bushes — something is hiding there.") and L3
   (~25s: stronger/faster glow-pulse via new `.hinting-strong` class). Tap
   mechanic, so no gesture demo needed.
2. **BeatPlayerGame** (shared engine behind Tusk's `TuskBeatPlayerLive`,
   drag/hold) — previously only showed its gesture demo for the first 2
   interactive beats, then went completely silent for the rest of the flow.
   Added a real per-beat idle ladder: L1/L2 pulse the interactive item
   (9s/16s, new `.beat-player-hint-pulse`/`.beat-player-hint-strong`
   classes, glow-only so they don't clobber an item's own rotation/flip
   transform), L3 (24s) re-shows the same GestureDemo regardless of beat
   count.
3. **GarlandGame3** (drag the finished garland to Ganesha) — previously a
   single one-shot 6s intro demo with nothing after. Replaced with a real
   ladder: L1 pulse (9s, new `.g3g-hint-pulse`), L2 stronger pulse + one-time
   VO "Carry the garland to Ganesha!" (16s, new `.g3g-hint-strong`), L3
   re-shows the drag demo (24s). Resets on drag start or a failed drop (not
   dropped on Ganesha) so it doesn't immediately nag right after a try.
4. **SymbolMountainSceneV3** — removed the dead `showIdleGestureHint` state:
   it computed a level-3 flag that was never rendered anywhere (no
   `GestureDemo` in that file) — pure cleanup, no behavior change.
**Open — NOT all 13 scenes are fully consistent, only the "zero hint" gaps
are closed:**
- `ShlokaRiverFinale` — its own hint ladder escalates at 20s/35s instead of
  the ~16s/24s norm everywhere else in the app. Not touched this pass.
- `VakratundaRescueGame` — uses a different model entirely (3 failed drag
  attempts trigger the ladder, not idle time). Possibly intentional
  ("frustration"-triggered vs. idle-triggered), left as-is pending a call.
- Two files named `Wish2PlateDropGame.jsx` exist
  (`enjoy/Wish2PlateDropGame.jsx` and the live one at
  `enjoy/components/Wish2PlateDropGame.jsx`) — the orphan hasn't been
  deleted yet.
None of this was visually confirmed in-browser — Madhurima should spot-check
Tusk's Eyes game and Modak's garland-carry step, plus Tusk's beat-player
sub-games generally, on next playthrough.

## [2026-09-18] — GestureDemo coverage pass: every non-tap mini-game now shows its demo at the start
**Touched:** src/lib/beatPlayer/BeatPlayerGame.jsx (shared engine),
src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx,
src/zones/symbol-mountain/scenes/modak/GarlandGame3.jsx,
src/zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx,
src/zones/shloka-river/scenes/Scene2/components/SuryakotiGame.jsx,
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx,
src/zones/shloka-river/scenes/Scene3/KurumedevaGame.jsx,
src/zones/shloka-river/scenes/Scene3/NirvighnamGame.jsx,
src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx,
src/zones/about-me-hut/enjoy/components/Wish2PlateDropGame.jsx,
src/zones/about-me-hut/components/Drawingpad.jsx (shared, used by Favoritefoodgame + ObstacleRemoverGame)
**Changed:** Audited every mini-game across the 13 live scenes for `GestureDemo`
(the "animated hand" tutorial overlay) coverage on non-tap mechanics
(drag/hold/scratch/swipe/pull-down). Madhurima's rule: tap is self-explanatory
so it stays on the idle-hint ladder only; drag/hold/scratch etc. should show
the demo immediately at the start of the mini-game, then back off so it
doesn't repeat forever.
1. **Missing entirely → added:**
   - Tusk's `TuskBeatPlayerLive` (drag, via the shared `BeatPlayerGame` engine)
     had no gesture teaching at all — added a demo derived from each beat's
     `interaction` (drag-drop/rope-drag/press-hold/drag-path/try-fail all map
     to drag or hold), shown only for the **first 2 beats that need input**
     per Madhurima's "let kids get it" note, never again after that.
   - `GarlandGame3` (Modak) — carrying the finished garland to Ganesha is a
     drag; the flower-threading step stays tap-only (matches its own "Tap a
     flower to thread it" VO). Added a drag demo for the carry step only.
   - `Drawingpad.jsx` (shared "draw your dream" component) had zero drawing
     guidance — added a one-time "move your finger to draw" demo that
     dismisses on the first stroke; fixing it once here covers both
     Favoritefoodgame and ObstacleRemoverGame.
   - Confirmed tap-only, nothing to add: Familytreegame (no drag mechanic at
     all), SacredAssemblySceneV8, SarvakaryeshuGame, SarvadaGame,
     ShlokaRiverFinale, EyesPopUpGame, EarsSoundMatchGame.
2. **Idle-only → now also shown at start:**
   - Pond scene (hold-rock / drag-reeds / hold-lotus) was gated on
     `idleHintLevel >= 3` (real idle escalation only) — added an
     `introGesture` flag (same pattern as FlowerJourneyGame2) so each phase's
     demo fires immediately on entry, auto-clears after 6s or on first touch.
   - `KurumedevaGame` was gated on `hintLevel >= 1` — added a per-step
     `kuruIntroGesture` flag for its non-tap hints; its `tap`-type hint stays
     idle-only as intended.
   - `MyIndianStoryGame`'s magnifying-glass drag demo already fired near the
     start (no idle-escalation gate) but waited a flat 1800ms — tightened to
     300ms.
3. **Shown at start but with a multi-second fixed delay → tightened to ~150ms:**
   `MahakayaRescueGame` (drag + pull-down, was 3000ms), `SuryakotiGame`
   (scratch, was 3000ms), `SamaprabhaGame` (drag, was 1000ms),
   `NirvighnamGame` (drag/hold/swipe, was 1000ms), `Wish2PlateDropGame`
   (drag, was 1800ms). Each of these keeps its existing "first encounter
   only" gate and its separate idle-escalation "rescue" demo (`idleDelay=0`)
   for real later idling — only the first-encounter delay changed.
**Open:** None of this was visually confirmed in-browser yet (dev-server
navigation requires playing through onboarding to reach each mini-game) —
Madhurima should spot-check Tusk, Pond, Garland, and the Shloka River
rescue/bank/chant scenes on next playthrough. `npx eslint` run on every
touched file — zero new errors introduced (pre-existing unused-var warnings
in Pond/MyIndianStoryGame are unrelated to this change).

## [2026-09-18] — PNG → WebP conversion pass (13 live scenes + onboarding)
**Touched:** src/App.jsx, src/lib/components/navigation/CleanGameWelcomeScreen.jsx,
src/lib/components/navigation/ParentDashboard.jsx, src/lib/components/navigation/ParentDashboardV1.jsx,
src/lib/components/navigation/ZoneBadgeButton.jsx,
src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx,
src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx,
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx,
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx,
src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx,
src/zones/shloka-river/scenes/scene5/ShlokaRiverFinale.jsx
**Changed:** Audited all `.png` references actually loaded by the 13 live scenes
plus onboarding/navigation chrome (App.jsx, ParentDashboard, ZoneBadgeButton,
CleanGameWelcomeScreen) — excluded the hundreds of PNGs sitting in unused
backup/copy/`VN` scene files and the obsolete Cave of Secrets / parked Festival
Square zones. Converted the 32 still-PNG files actually in use to `.webp` via
`sharp` (quality 90) and updated every import/path to point at the new `.webp`:
- Pond scene assets (pond-bg-fixed, pond-big-rock, pond-pebble, pond-flower)
- 8 shloka symbol icons the live Shloka River scenes pull from
  `src/zones/meaning cave/assets/images/symbols/` — flagged as a dependency on
  the obsolete Cave of Secrets folder, not fixed (out of scope for this pass)
- Onboarding/dashboard icons: zone map icons (modak, vakratunda-grove,
  family-tree), CleanGameWelcomeScreen's 7 "meanings" symbol images,
  ParentDashboard's 8 symbol icons, and 3 ZoneBadgeButton icons
Original `.png` files were left in place (not deleted) as a safety fallback.
**Open:** Cave-of-secrets and Festival Square PNGs left untouched (parked/obsolete,
per CLAUDE.md scope). Old backup/copy scene files still reference `.png` but
aren't in sceneRegistry.js so weren't touched. Consider a follow-up to delete
the now-unused source PNGs once Madhurima confirms the webp swap looks correct
in-browser, and to move the shloka-river symbol icons out of the obsolete
`meaning cave` folder into a proper shared location.

## [2026-09-18] — Pre-reveal sparkle: fixed wrong-glow-color bug, standardized to gold star
**Touched:** src/lib/components/animation/SparkleAnimation.jsx (shared),
src/zones/symbol-mountain/scenes/tusk/SymbolMountainSceneV3.jsx,
src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx,
src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx
**Changed:** Madhurima reported "red round sparkles" appearing right before
the SymbolAutoReveal card in the Eyes mini-game (Tusk scene), vs. the correct
yellow star sparkle in Vakratunda.
Root cause found in the SHARED `SparkleAnimation.jsx`/.css component: the
`color` prop is only ever applied to `backgroundColor` - it's never written
to the `--sparkle-color` CSS custom property that `.sparkle-star` and
`.sparkle-magic`'s glow (`box-shadow`) actually read. So the glow silently
falls back to the CSS defaults (gold for star, PURPLE for magic) no matter
what color prop the caller passes. Tusk's eyes/ears-complete-final burst used
`type="magic"` with color="#ffd54f" (gold) - so it rendered as a gold-filled
circle with a purple glow, which read as a muddy reddish blob to the eye.
Fix:
1. SparkleAnimation.jsx now sets `--sparkle-color: color` inline (one-line
   fix), so every sparkle type correctly picks up whatever color prop is
   passed, for every scene that uses it - prevents this class of
   wrong-glow-color bug recurring anywhere else.
2. Standardized the 3 "before SymbolAutoReveal" celebration bursts that were
   using the buggy `type="magic"` to `type="star"` (matching Vakratunda's
   canonical gold star), keeping their existing count/size/duration/color:
   Tusk (eyes-complete-final/ears-complete-final), Modak (mooshika-calm),
   Pond (lotus-wake).
Confirmed already correct, no change needed: Vakratunda Grove (canonical
reference), Suryakoti Bank, Nirvighnam Chant, Sarvakaryeshu Chant - all
already used `type="star"` + gold for their pre-reveal burst.
Out of scope: Sacred Assembly (final scene) doesn't use SymbolAutoReveal at
all (different "place symbols on Ganesha" mechanic) - its sparkle usage
(including one deliberate combined star+magic layered "celebration" effect)
was left untouched. About Me Hut's decorative sparkles (wish-granted, food
selection, etc.) also left untouched - different mechanic, not part of the
reported bug.
**Open:** Not visually verified in-browser (dev server nav requires playing
through onboarding + the actual eyes mini-game to trigger the moment) -
Madhurima should confirm the Tusk eyes-game sparkle looks right next time she
tests. Next up in the plan: still on the VO/visual-consistency work before
moving to the content pass.

## [2026-09-18] — VO audit across all 13 live scenes + guard comments
**Touched:** src/zones/about-me-hut/family-tree/Familytreegame.jsx,
src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx (comments only, no
logic changes)
**Changed:** Kicked off the "rightsizing all 13 scenes" plan (theme-wise, not
scene-wise: VO pass first, then content, then checklist compliance, then
CSS/clamp audit, then T21 tests). This session = the VO pass.
Audited all 13 live scenes for the same class of bug as the Modak/Pond VO fix
(two `speak()`-family calls landing close enough together that
`speechSynthesis.cancel()` chops the first one mid-line). Result: no other
scene has a confirmed live instance of this bug. Two files flagged LOW
confidence as maintainability risk only (not currently broken) and given
guard comments so a future edit doesn't reintroduce the bug class:
1. Familytreegame.jsx - mixes two independent TTS hook instances
   (useVoiceGuidance's playVoice/stopVoice + a separate useGaneshaVoice()'s
   speakHint/stopSpokenVoice). Every current call site correctly stops both
   before speaking, so nothing is broken today - comment flags the pairing
   that must be preserved.
2. MyIndianStoryGame.jsx - LANGUAGE_GANESHA phase has two VO effects
   (language_play_first on phase entry, language_guess on cards-revealed)
   that are currently safe only because showLanguageCards is gated behind
   explicit user action - comment flags the race if that timing ever changes.
**Open:** Next up in the plan is the content pass (opening/completion modal +
affirmation suggestions for all 13 scenes, per the CLAUDE.md Content
Generation protocol) - not started yet.

## [2026-09-18] — Symbol reveal VO cutoff/repeat fix (Modak, Pond)
**Touched:** src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx,
src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx
**Changed:** Madhurima reported the symbol-reveal VO cutting off and repeating
("I can guide" then "Say with me, I can guide my busy thoughts."). Root cause:
both scenes fired their own `playVoice`/`speakPondPrompt` call ~400ms after
the reveal card appeared, speaking the raw affirmation text, while the
SHARED `SymbolAutoReveal` component (used by all 13 live scenes) independently
speaks "Say with me, <affirmation>" ~450ms after its own card-ready state.
Both use the same `useGaneshaVoice` hook, which calls `speechSynthesis.cancel()`
on every new `speak()` — so the second call always chopped the first mid-line.
Fix (option 2, chosen by Madhurima): removed the duplicate scene-level VO
effect in both Modak and Pond; `SymbolAutoReveal`'s own line is now the single
source of truth for every symbol reveal. `SymbolAutoReveal.jsx` itself needed
no change - it was already doing the right thing.
Checked all other live scenes for the same pattern:
- Tusk (SymbolMountainSceneV3.jsx) - already safe: distinct wording for its
  eyes/ears setup lines + `sayWithMeDelayMs: 3200` gives enough separation
  from SymbolAutoReveal's own line. No change needed.
- All 5 live Shloka River scenes - none had a duplicate reveal-VO effect;
  already relied solely on SymbolAutoReveal. No change needed.
- Eyes/Ears subgames (EyesPopUpGame.jsx, EarsSoundMatchGame.jsx) - don't
  render SymbolAutoReveal themselves, hand off to the parent scene. No
  duplication.
**Open:** none - fix is scoped and verified complete for all 13 live scenes.

## [2026-09-09] — Modak game 2: prop visibility, follow-tray, ghost-drag fix, Belly/Modak sequencing
**Touched:** src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx,
src/zones/symbol-mountain/scenes/modak/ModakScene.css,
src/lib/components/interactive/KidsDraggable.jsx (shared component)
**Changed:** Four fixes to the Flower Journey game (game 2 of Modak scene),
driven by Madhurima's design-review feedback:
1. Mud/leaf/branch backdrop props + their flower pairs now render from the
   start of the challenge sequence (`showChallengeProps` flag) instead of
   phase-by-phase, so the child sees the whole layout upfront. Actual
   interactions still gate to their own phase.
2. Flower counter ("tray") now tracks Mooshika's live position
   (`modak-fj-flower-tray--follow`) instead of a fixed top-of-screen bar.
3. Ghost/duplicate Mooshika during the mud-crossing drag: root cause was in
   the SHARED `KidsDraggable.jsx` component — its floating drag-clone was
   never accompanied by dimming the source element (a stale comment
   ("// Restore original") implied it used to). Fixed at the shared-component
   level in `onPointerDown` (`el.style.opacity = '0.35'`), so this also fixes
   ghosting in every other scene that uses KidsDraggable, not just here.
4. Belly/Modak sequencing locked per design: worried/angry/sad emotion icons
   now fade over ~900ms instead of vanishing instantly (so all three are
   visible together at the pause before Belly reveals), confirmed Belly only
   triggers on explicit garland-drop-on-Ganesha (never proximity), and
   confirmed MODAK_PAUSE already holds ~1.65s+ between the Belly reveal and
   the Modak reveal after the garland is offered.
Verified live via a temporary local-only preview route in main.jsx
(`?preview=modakv7`, reverted before commit — never pushed) driven with
Playwright: screenshotted all-props-visible state, the follow-tray, the
drag with no ghost, all three emotion icons together at the Belly pause, and
the Belly→pause→Modak reveal sequence. Commits: b2480ec (scene fixes),
5d8e579 (KidsDraggable ghost fix). Pushed to origin/staging.
**Open:** Leaves-swipe and branch-pull challenges were only exercised via
debug-jump states, not driven end-to-end by simulated swipe/pull gestures —
worth a manual pass to confirm angry/sad icons fire correctly from those
specific interactions (not just that they're renderable).

## [2026-09-06] — Modak scene: Flower Journey + Garland rework
**Touched:** src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx (full body
rewrite), ModakScene.css (new `modak-fj-` / `modak-garland-` section appended),
assets/images/fj-*.png (10 new assets from modak_scene_new_assets.zip)
**Changed:** Replaced the old 3-game Modak scene (mound search → offering drag-collect
→ belly journey) with the 7-beat Flower Journey. Interaction vocabulary:
HOLD (calm Mooshika) → GUIDE across mud → SWIPE leaves apart (2 swipes) →
PULL+HOLD branch → DRAG+SNAP 6 flowers into a garland (full-screen overlay) →
GUIDE garland to Ganesha → REVEAL Modak (no mechanic). Symbols now unlock in
order mooshika → belly → modak (modak is the final sweet reveal). Preserved the
whole shell: useVoiceGuidance, pause/idle-ladder/reload plumbing, SymbolAutoReveal,
FireworksCompletion + CalmGoldenFireworks + InnerMandala + SceneCompletionCelebration,
SymbolSidebar, HomeButton/ZoneBadge/AudioToggle/VOReplay, GestureDemo hints per beat.
New web-speech VO map (MODAK_VO) as TTS scaffolding — MP3s later. Debug jump
buttons rescoped to Beat 1 / Beat 5 / Beat 6. Git: checkpoint commit 83ecbcf +
backup branch backup/modak-pre-rework-20260906 + dated .backup files.
**Open:**
- NOT playtested in-app yet — needs a full run of all 7 beats + reload mid-beat +
  tab-switch/resume + audio toggle. Build compiles clean (esbuild resolve check).
- Beat-position %s (mud/leaves/branch/Ganesha anchors) are first-pass guesses vs
  the new background art — will need visual tuning against newmodakbg.webp.
- New fj-*.png assets are large (mud 1.1MB, leafy-closed 919KB, flower-cream 604KB)
  — compress / convert to webp before prod.
- OpeningModal + completion copy still pull old text from content configs
  (discoveryContent.js / voiceGuidance.js) — needs Madhurima's approval to update.
- Old `modak-game-*` CSS for the retired games left in place (unused, harmless).

## [2026-09-04] — Meet Ganesha welcome video + onboarding icons
**Touched:** src/components/GaneshaIntroStory.jsx + .css,
src/lib/components/onboarding/SignInScreen.jsx + .css + OnboardingCard.css,
src/lib/components/navigation/DeviceChoiceModal.jsx + CleanProfileSelector.jsx + .css,
public/images/onboarding/ (google.svg, apple.svg, icon-name/-continue-here/-email/-install.webp — new)
**Changed:**
- `/videos/ganeshawelcome-new.webm` (mp4 fallback) now plays full-screen and
  autoplays as the first beat of the Meet Ganesha screen, before slide 0.
  Advances on `ended` / `error` / a 15s hard cap / the existing Skip button.
  Slide-0 VO is already gesture-gated so it can't talk over the video.
  `showVideoIntro` state + one effect; early return after all existing hooks.
- Real icons wired into the onboarding screens (PNGs from Downloads, resized
  to 160px WebP via sharp): Google + Apple logos on the sign-in buttons;
  devices icon on device-choice "Continue here", envelope on "Send to iPad";
  person icon on the child's-name screen; phone+lotus+sparkles on the
  "Almost there!" install screen. Replaced the inline-SVG / emoji stand-ins.
- Fixed `.onb-row__title/sub` to stack (were running together).
**Verified:** build green; lint clean. Device-choice icons checked in the
preview.


## [2026-09-04] — Onboarding: unified card skin across all setup screens
**Touched:** src/lib/components/onboarding/OnboardingCard.jsx + .css (new),
ParentGate.jsx + .css, SignInScreen.jsx + .css,
src/lib/components/navigation/DeviceChoiceModal.jsx (DeviceChoiceModal.css deleted)
**Changed:** Extracted the child-profile "scroll-card" look into a shared
`<OnboardingCard heading subheading>` (scenic lavender bg + scalloped cream
card + lotus, self-contained CSS, `.onb-*` namespace, purple-only) and put
every setup screen on it:
- **DeviceChoiceModal** → card. "Where would you like to begin?" with two
  tap rows (Continue here / Send to iPad → reveals the email field) +
  "Maybe later". Same send-continuation logic, just restyled.
- **ParentGate** → card. "Grown-ups only! / A quick check before we
  continue." + purple keypad + digit slots. Challenge logic unchanged.
  ParentGate.css trimmed from 477 lines to ~55 (keypad only).
- **SignInScreen** → card. "Stay in the loop / Save your child's progress,
  get updates and new adventures." Dropped the password field to match the
  mockup (email-only). OAuth buttons still stubs.
The card hugs its content (SVG frame stretches) instead of a fixed aspect
ratio, and drops to a plain rounded card under `max-height:560px` /
`max-width:380px` so the keypad / sign-in form always fit.
CleanProfileSelector already had this look natively — left as-is; it could
migrate onto OnboardingCard later for a single source.
**Verified:** production build green; lint clean. Walked device-choice →
parent-gate → sign-in in the dev preview — all three render on the card.
**Open:** at exactly ~640px height the sign-in card scrolls ~20px; fine on
real phone-landscape (plain-card path) and tablet+. `DeviceChoiceModal.css`
was fully orphaned so it was deleted.


## [2026-09-04] — Onboarding: install nudge + child hand-off restructured
**Touched:** src/lib/components/navigation/CleanProfileSelector.jsx + .css,
src/lib/services/PwaInstallManager.js, src/App.jsx, src/pages/LandingPage.jsx
**Changed:** Reworked the post–parent-gate onboarding into:
`Name → Age → All Set (install) → Hand-off → Pick Your Friend → Mooshika ride
→ Meet Ganesha → map`.
- **Name** and **Age** are now two separate parent screens (avatar dropped from
  the age step). After Age, name+age are stashed to localStorage
  (`gmb_onboarding_name` / `_age`) so an installed-PWA relaunch can resume.
- **One "All set" scene, two states** (content swap, no page load): *install*
  ("Add GMB to your Home Screen", `[Show me how]` → browser-specific in-card
  steps, `Maybe later`) and *hand-off* ("Ready for an adventure? … Hand them
  the device", `[Start Adventure]`). Skips straight to hand-off when there's
  nothing to install. Ganesha figure beside the card: `sit-hi` pose in install,
  `celebrate` pose in hand-off.
- **Pick Your Friend** is now its own child-facing screen after the hand-off
  (was bundled into the parent's create step). Picking creates the profile
  (name+age+avatar), clears the onboarding crumbs, sets `gmb_handoff_done`,
  then → Mooshika ride → Meet Ganesha → map (that tail unchanged).
- **PwaInstallManager**: new `detectPlatform()`, `isAndroid()`, and
  `getInstallGuide()` returning `{os, browser, canNativePrompt, title, steps[]}`
  for iOS Safari / iOS Chrome / Android Chromium / Android other / desktop.
- **App.jsx**: installed-PWA relaunch mid-setup (name+age saved, no profile
  yet, `display-mode: standalone`) → boots straight to the Pick Your Friend
  screen via `CleanProfileSelector bootStage="pick-character"`. New `handoff`
  currentView. Also: the top-level `<Suspense>` fallback now shows the Ganesha
  loader instead of a blank scene; LandingPage "Continue here" strips
  `?view=landing` from the URL before entering the app.
**Verified:** production build green; lint clean (no new errors). Walked the
full flow in the dev preview screen-by-screen through "Meet Ganesha". Not
live-verified: final map paint after the intro story (unchanged code) and the
standalone-relaunch boot (can't emulate `display-mode: standalone` in-preview).
**Open:** on real iOS/Android the *install* state of the All-set scene shows;
give it a device pass. Ganesha figure sits a touch low on the card — nudge if
it bugs you.


## [2026-09-03] — Delayed beta feedback-email automation (backend only)
**Touched:** netlify/functions/send-feedback-emails.js (new),
netlify/functions/send-continuation.js, netlify.toml (new),
netlify/functions/_sql/beta_signups.sql (new)
**Changed:** Nothing was persisted for signups before — send-continuation.js only
fired the Resend continuation email. Added a minimal `beta_signups` table
(id, parent_email unique, signed_up_at, feedback_email_sent_at nullable);
send-continuation.js now best-effort inserts a row after a successful send
(ignore-duplicates, never blocks the user). New Netlify scheduled function
send-feedback-emails.js runs daily (netlify.toml `schedule = "0 8 * * *"`),
selects rows 3+ days old with feedback_email_sent_at null, sends the verbatim
feedback email via Resend, stamps feedback_email_sent_at, and continues the
batch on per-email failure. No UI change.
**Open:** (1) Run beta_signups.sql in Supabase SQL Editor — could not run it here
(Supabase MCP not authorized). (2) Add Netlify env vars SUPABASE_URL +
SUPABASE_SERVICE_ROLE_KEY (RESEND_API_KEY already set). (3) Paste real Google
Form URL into FEEDBACK_FORM_URL in send-feedback-emails.js (function no-ops
while it's still PLACEHOLDER_GOOGLE_FORM_URL).


## [2026-09-03] — Marketing landing page: merged 11 mockups into one React page
**Touched:** src/pages/LandingPage.jsx (new), src/pages/LandingPage.css (new),
src/App.jsx, index.html, public/images/landing/* (19 extracted assets),
LANDING_PAGE_MERGE_NOTES.md (new)
**Changed:** Merged the 11 standalone GMB landing mockups (gmb_landing_screens.zip)
into one React page. Base64 images extracted to public/images/landing/ as real
files. ONE consolidated design-token block, ONE shared sticky header (per-section
headers from screens 1/2/3/3b removed), ONE shared sticky bottom "Start Free" bar
(appears past the hero, hides when Screen 10's CTA is on screen via
IntersectionObserver). All three "Start Free" buttons reuse the existing
DeviceChoiceModal. Per-section CSS scoped under .lp-<name> prefixes to kill the
.cta / .icon-circle / h2 / .curve-top / .dot collisions. Routed in App.jsx as
currentView 'landing', opt-in via ?view=landing. index.html font load extended to
include Nunito italic (founder note). LandingPage.jsx lints clean; App.jsx's
pre-existing lint errors untouched.
**Follow-up (same day, per Madhurima):** zone names CONFIRMED as the new marketing
names (map alt text aligned); Start Free flow CONFIRMED (device-choice modal);
landing stays OPT-IN (?view=landing) — not the default first-run view; all 17 PNGs
converted to WebP via sharp (public/images/landing ~13 MB → ~0.9 MB, map 2.7 MB →
83 KB), refs updated, email assets untouched; header hamburger REMOVED (no menu
behind it — re-add with a real menu later). Also fixed live in preview: screen5
symbol icons were rotated in the mockup (ear label → lotus art etc.) — icon files
renamed to match; and `.landing-page` made its own `position:fixed` scroll
container since the app locks body/#root to `overflow:hidden`.
Also per Madhurima: all eyebrow labels unified to the pill style (added to
"See how GMB works" / "Explore GMB"); section-7 "For parents" strip removed
(Family bridge section already says it); all placeholder emoji removed (📱 strip,
🐘 founder mark, 🌱 first-families note); landing page now paints immediately
instead of showing the kids-app loading scene (App init still runs in the
background so Start Free works).
**Open:** add a real nav menu + trigger before wider launch — TASKS.md T50.

## [2026-09-02] — Zone 1 phone-landscape CSS pilot (Scene 1 + shared chrome)
**Touched:** DECISIONS.md,
src/zones/symbol-mountain/shared/components/SymbolSidebar.css,
src/lib/components/zone/ZoneWelcome.css,
src/zones/shared/components/OpeningModal.css
**Changed:** Pilot pass of a Zone 1 (Symbol Mountain) mobile-CSS audit, fix-in-place
(no SceneStage — deliberately dropped earlier for layout issues; recorded under
DECISIONS.md #7 so the stale 1280x800 decision stops resurfacing). Tested Scene 1
(Modak) in the in-app browser at phone-landscape 915x412 and 640x360; portrait out
of scope (rotate-device overlay). Three shared-component fixes, so this also
previews the change for Pond / Symbol / Sacred Assembly. Complements the same-day
pre-Zone-1 onboarding sweep below (no file overlap).
- **SymbolSidebar** — new `@media (max-height: 480px)` block. The vertically-centred
  8-slot strip was taller than the viewport: top+bottom slots clipped off both
  edges and it overlapped the bottom-right mute button. Now anchored `top:6px /
  bottom:72px` (not centred), slots 38px hitarea / 30px icon, `gap:4px`,
  `overflow-y:auto` + hidden scrollbar as safety net. Verified: no edge clip, mute
  clear.
- **ZoneWelcome** — new `@media (max-height: 480px)` block. 4-card pyramid + "N/4
  Scenes" pill together taller than the viewport (top badge clipped, bottom card
  overlapped the pill). Compressed rows (`.zone-4` 29% / mid 50% / `.zone-1` 73%),
  lower card min-height floor, `stats-bottom-bar` bottom 8px, tighter journey-panel
  padding, `zone-title-top` top 4px, `floatSoftShort` keyframe (±5px bob). Same
  compression for the 5-card Shloka/Cave rows. Verified: pill/bottom-card overlap
  gone.
- **OpeningModal** — MOBILE LANDSCAPE block (568-1023 landscape) now cancels the base
  `translateY(-42px)` lift (was pushing card top + lotus icon off-screen), shrinks
  the lotus, tightens card padding / title+subtitle margins / icon circle so
  "Let's Begin" stays on-screen at 360px height. Verified at 915x412 and 640x360.
**Open:**
- Fix 2 (`.modak-game-background` `100% 100%` -> `cover`) NOT applied — stretch keeps
  the `%`-positioned game elements mapped to the art at every aspect ratio; `cover`
  would crop and drift them. Recommend leaving as-is.
- Fix 3 (fixed-`px !important` overrides in ModakScene.css media queries ~L760-886)
  NOT applied — already dead code (the `--modak-size` "Final lock" at L883-886
  overrides them). Per-scene, not shared; sweep during the per-scene rollout.
- Residual: at <=360px height the ZoneWelcome top card's number badge still rides
  close under the zone title.
**Rollout (same session):** verified the 3 shared fixes on Pond / Symbol / Sacred
Assembly via `/game-test.html` at 915x412. All 3 import the identical shared
SymbolSidebar + OpeningModal, and grep confirmed no per-scene CSS touches
`.ganesha-sidebar` / `.ganesha-icon` / `.game-modal-*` — so no new edits needed.
OpeningModal (lotus + button) checked clean on all 4 SM scenes; SymbolSidebar (no
edge clip, mute clear) checked on Modak/Pond/Symbol (Sacred Assembly's sidebar
phase wouldn't drive in the harness, but same component + zero override).
TASKS.md T20 marked [x] for scenes 01-04; new **T49** logged for the
CleanGameWelcomeScreen short-landscape overflow (deferred by two sweeps now).

## [2026-09-02] — Pre-Zone-1 onboarding chrome: mobile landscape CSS audit + fixes
**Touched:** src/Enhanced.css, src/lib/components/navigation/MainWelcomeScreen.css,
src/lib/components/onboarding/ParentGate.css,
src/lib/components/navigation/CleanProfileSelector.css,
src/lib/components/onboarding/InstallPromptBanner.jsx
**Changed:** Extended the Scene 1 mobile-landscape CSS approach (clamp/%, `@media
(max-height: 480px)` compression, no new fixed-px `!important`) to the six
pre-Zone-1 onboarding screens. Audited at 915×412 and 640×360.
- **ParentGate (HIGH):** `.parent-gate-card` `min-height` floor of 520px exceeded
  short-landscape viewports and centered content (incl. Continue button) off
  screen with no in-card scroll. The one relaxing query was width-bound at 900px
  so 915-wide phones missed it. Fix: added `(min-height: 481px)` to that query;
  new `max-height: 480px` block unlocks the floor, top-aligns, compresses type +
  checkbox, makes `.parent-gate-actions` a sticky footer, card scrolls internally.
- **CleanProfileSelector create flow (HIGH):** `.scroll-card` `aspect-ratio: 0.72`
  computed ~833px tall at 915w; `.clean-modal-overlay.scroll-overlay` had no
  `overflow-y`. New `max-height: 480px` block drops the aspect lock (card hugs
  content), scrolls the overlay, kills the fixed 146px `padding-top`, hides the
  decorative lotus, compresses name input / age stepper / friend grid / buttons.
  Button height overrides keep `!important` only to match the pre-existing
  PrimaryBtn override specificity.
- **Splash loader (LOW):** added `max-height: 480px` shrink for
  `.loading-ganesha-container` + loader track.
- **MainWelcomeScreen (LOW):** trimmed `.welcome-content-overlay` padding in the
  existing short-landscape block.
- **InstallPromptBanner (LOW):** ellipsis guards on banner title/subtitle;
  `maxHeight: 46vh` + scroll on the iOS steps sheet; **z-index 2000 → 10000** so
  the PWA nudge actually renders above the MooshikaRideTransition (z 9999) during
  the profile-create → handoff moment, as the code comments intend.
**Open:** CleanGameWelcomeScreen (returning-user welcome/continue screen)
deliberately not swept — outside first-run scope; revisit before wider beta since
returning families hit it every session. Fixes are code-verified only, not yet
tested on a physical landscape phone.

## [2026-08-29] — Shloka River reward ladder
**Touched:** src/lib/components/animation/SparkleAnimation.jsx + .css,
src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx + .css,
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx + .css,
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx + .css,
src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx
**Changed:** Locked a three-tier reward ladder so interactions stop competing at
the same volume.
- Root cause of the "red dots": `SparkleAnimation type="magic"` forces a
  transparent fill and a `var(--sparkle-color, purple)` glow — the passed gold
  colour was ignored. Added a new `dust` type (small gold motes that rise + fade)
  and switched the micro-win bursts to it; `star` (real gold clip-path star) is
  now the discovery burst.
- Micro-action (syllable lit / correct tap): local **Rising Dust** only, in the
  centred 46%×42% play-area box, 1600ms window. Removed the per-action
  `triggerMiniGesture('thumbsup')` from `handleMicroWin` in all four wrappers.
- Word/symbol discovery (`handlePhaseComplete`): one **Golden Star** (new
  `showWordStar` state + `.<scene>-word-star` centred 72%×60% overlay, z-index
  140) + the existing single `blessing` Ganesha gesture. Kept `blessing` rather
  than swapping to `thumbsup` — it's the purpose-built Sanskrit-moment cue per
  useMiniGesture's tier map; flag if you want it literally thumbs-up.
- Power/symbol overlay: no extra major FX added (word-complete already celebrated).
- Scene complete: existing `final-fireworks` / SceneCompletionCelebration
  untouched.
- Exception — Sarvakaryeshu & Sarvada (scene4 wrapper): each correct answer *is*
  the discovery, so `handleMicroWin` there fires **Golden Star** per correct
  answer (not dust), gesture still once at `handlePhaseComplete`.
- Wrong actions: no celebratory FX (unchanged).
**Point-of-finger localisation (done):** each wrapper now records the last
pointer-down position as a % of the `*-scene-background` / `river-background`
div (`onPointerDownCapture` + `fxBgRef` + `recordPoint`), and `handleMicroWin`
stashes it into `sparklePos`. The `*-tap-sparkles` div then gets an inline
`left/top` at that point (32% box, 42% for the scene4 star) instead of the
centred fallback; `sparklePos` null (keyboard / autoplay) keeps the centred box.
No changes needed in the game components — the pointer-down that drove the
micro-win is the same gesture, milliseconds earlier.
**Open:** Sarvada's small `sarvada-found-burst` local ring left in place
alongside the new Golden Star. Pre-existing `no-empty` lint in
NirvighnamChantSimplified is not from this work.

## [2026-08-29]
**Touched:** src/dev/webSpeechScripts.js, src/dev/GameTestHarness.jsx,
src/zones/shloka-river/scenes/Scene1/VakratundaGroveSimplified.jsx,
src/zones/shloka-river/scenes/Scene1/MahakayaRescueGame.jsx,
src/zones/shloka-river/scenes/Scene2/SuryakotiBankSimplified.jsx,
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx,
src/zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx,
src/zones/shloka-river/scenes/scene4/SarvakaryeshuChantSimplified.jsx,
src/zones/shloka-river/scenes/scene4/SarvadaGame.jsx
**Changed:** Shloka River VO cleanup, two phases. Locked system rule: opening VO =
problem + goal; on-screen hint / GestureDemo = how; idle VO = reminder of what's
still unsolved; never narrate an animation the child can already see.
- Phase 1 — one spoken setup line per game. Rewrote all 8 opening VOs (Vakratunda,
  Mahakaya, Suryakoti, Samaprabha, Nirvighnam, Kurumedeva, Sarvakaryeshu, Sarvada)
  in both the scene-wrapper `playGuidanceVoice` maps and the harness copy. Added a
  real `scene11_sama_intro` key (Samaprabha slot previously misfired
  `samaprabhaSetup`, the ending line) and repointed harness INTRO_VO to it.
  Removed the auto-chained second instruction VO after every intro: Mahakaya
  (`scene10_maha_drag_rope`), Suryakoti (`scene11_surya_rub`), Nirvighnam
  (`scene12_nir_drag`), Kurumedeva (`scene12_kuru_tap`), Sarvada
  (`scene14_morning`). Vakratunda's duplicate setup lines
  (`scene10_vak_frog_cross`, `scene10_vak_make_path`) collapsed to the single
  intro text. Added the missing on-screen `.sama-hint` element to SamaprabhaGame
  (CSS already existed) so softening its VO doesn't leave a stuck child with only
  a glow. Also deleted a stray `))}` at MahakayaRescueGame ~L951 (leftover from an
  earlier uncommitted rewrite) that was a hard parse error.
- Phase 2 — stripped gesture narration from idle-hint VO across the 5 scenes,
  replaced with goal reminders (e.g. "Drag it to the glowing circle" →
  "See the glow? That's the way around"; "Rub the darkness away" → "The bunny's
  still lost — light the next spot"; "Drag the obstacle away" → "Something's still
  blocking the turtle's way"; "Drag the help bubble to the glowing friend" →
  "Who can Beaver ask for help next?"). Mahakaya `scene10_maha_pull_down` VO cut
  entirely (call removed + key emptied); `scene10_maha_log_moving` emptied.
  Sarvakaryeshu VO left as-is (already goal-framed). `scene14_find_symbol` kept.
**Open:** Docs NAVIGATION.md / CONTENT_AUDIT.md not refreshed for these VO edits.
GestureDemo is wired in 6/8 Shloka games — missing from SarvakaryeshuGame and
SarvadaGame (both rely on useRepeatedHintCycle + a rescue glow-ring instead);
ShlokaRiverFinale has no mechanic so needs none. All 8 touched files parse clean;
remaining eslint errors are pre-existing unused-var noise.

## [2026-08-28]
**Touched:** src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.jsx,
src/zones/shloka-river/scenes/Scene2/components/SamaprabhaGame.css
**Changed:** Reworked the Samaprabha game per annotate pin
(samaprabha-2026-08-28T09-49-39-963Z.json). Mechanic is now tap, not drag: the
child taps the next glowing circle in sequence, which slides the sun onto it and
plays that syllable. Circles now map 1:1 to the four syllable sounds
(Sa / ma / pra / bha) — added the 4th, removed the separate start dot; sun starts
off to the side at START_BALANCE. Snap dots are real `<button>`s (styled reset,
64px hit area kept). Dropped all pointer drag handlers / drag state / sama-handle-hit;
GestureDemo switched from "drag" to "tap" on the first circle.
**Open:** INTRO_VO for samaprabha in GameTestHarness still points at
`samaprabhaSetup` (off the sceneNN_<word>_intro naming pattern) — verify it's a
real registered VO line.

## [2026-08-26]
**Touched:** src/zones/shloka-river/scenes/scene4/SarvadaGame.jsx, src/zones/shloka-river/scenes/scene4/SarvadaGame.css
**Changed:** Rebuilt the Sarvada find-symbol phase. Memory image now renders in a
true 4:3 frame (no letterbox, tap coords map 1:1 to the picture). Removed the
pre-placed "mouse marker" — the child taps anywhere on the image; a tap inside the
per-phase circular zone flies the symbol up to the syllable tile and plays the
syllable. Off-zone taps do a gentle shake, no punish; rescue glow-ring still fires
after the 3rd hint. Added a "Tap Zone Debug" panel (bottom-left) with X/Y/Size
sliders per phase, live dashed-circle overlay, and Copy symbolSpot config.
Addressed all annotate pins (sarvada latest.json):
- Fly slowed to 1.5s; syllable sound now fires on tile-touch (fly onAnimationEnd),
  matching Sarvakaryeshu.
- Boat-Ganesha moved to the bow (front) of the boat, z-index above the hull.
- Preload all 3 phase bgs + warmer base colour (#241a33) so crossfades don't
  flash blue between morning/afternoon/night.
- Harness bg for the Sarvada entry was importing sarvada/night.webp — pointed it
  at morning.webp, which is why the stage flashed night before the scene painted.
- End reveal adds the house story line "Morning, afternoon, night — always."
  under SARVADA / Always (copy from powerConfig.sarvada in the parent scene).
**Open:** Zone coords still at old guessed values — tune each phase via the
debug panel, paste copied config into PHASES_CONFIG.

---

Marked Meaning Cave / Cave of Secrets scenes obsolete in `src/App.jsx`.
- Current mantra gameplay, including Nirvighnam, lives under Shloka River.
- Meaning Cave scene files are retained only as history and should not be edited for current gameplay.

## [2026-08-29]
**Touched:** NewModakSceneV7.jsx, PondSceneSimplifiedV4.jsx, SymbolMountainSceneV3.jsx, SacredAssemblySceneV8.jsx, voiceGuidance.js
**Changed:** Rewrote all Symbol Mountain VO to the "problem -> mechanic (2nd sentence) -> child acts -> symbol meaning" rule. Idle hints now restate the goal only, no mechanic repeat. Retargeted affirmations to match each mechanic: Modak "I can feel peaceful inside", Belly "I have room for all my feelings", Trunk "I can find another way", Eyes "I notice what's around me". Scene 04 opening/onboarding/correct/wrong lines simplified; final fireworks chain cut from 3 lines to 2 (recap + meaning, 700ms gap) in triggerFinalCelebration(). Scene 04 changed keys had their `file:` .wav refs stripped to force TTS until re-cut.
**Open:** Scene 03 has no `correct` VO key — per-obstacle correct feedback in the Tusk sub-game is sound-only (playChime); adding "Yes — that was the right choice." needs an onCorrect callback prop on the Tusk game component. Scene 04 `finalNowComplete` key now unused (kept in config, out of the chain). Recorded .wav files for Scene 04 are stale and need re-recording to the new script.

## [2026-08-29]
**Touched:** VO_FLOW.md (new), src/lib/config/content/voiceGuidance.js,
src/zones/about-me-hut/family-tree/Familytreegame.jsx,
src/zones/about-me-hut/food/Favoritefoodgame.jsx,
src/zones/about-me-hut/enjoy/ObstacleRemoverGame.jsx,
src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx
**Changed:** Added VO_FLOW.md — the locked four-beat VO rule (setup = what's
happening + why it matters / mechanic = one short action sentence / idle = goal
reminder, not repeated instructions / completion = what the child discovered or
made happen) plus the full About Me Hut rewrite tables and locked completion VOs.
Applied the rewrite to all 4 About Me Hut scenes:
- Family Tree: `voiceGuidance.js` about-me-hut/family-tree (welcome, tapCircle,
  correct*, fact*, hintTap, allPlaced, transition, childStart, childHint,
  childProgress* all collapsed to "Your family tree is growing.",
  childProgressComplete, sceneComplete) + inline `FINAL_VO`. Facts trimmed to one
  clause each; removed "gives the best hugs". Per-spot `IDLE_HINT_VO` clues
  (trident / golden sari / peacock / elephant head) kept — they name the person,
  not the mechanic.
- Favorite Things: inline `VOICE_LINES`. "best friend" -> "a friend you care
  about"; "We like so many fun things!" -> connection-through-sharing line.
- Dreams & Wishes: inline `VOICE_LINES`. Wishes reframed as "things we hope to
  make better"; killed "Let's make the world smile!" and "Keep dreaming!";
  garden used consistently for wish 3; ending now ties both halves together.
- My Indian Story: inline `VOICE`. Removed "feels right" (implied correct
  emotion); "languages you speak" -> "languages you use or hear"; finale states
  what the child did instead of generic "special".
- Stripped `file:` refs on every changed voiceGuidance.js key (family-tree +
  the 3 opening lines) to force TTS to the new script until re-cut.
**Open:** All recorded .wav/.mp3 for About Me Hut VO are now stale vs the new
script and need re-recording. Family Tree `childProgressStart/Small/Mid/NearFull`
are intentionally identical now — if variety is wanted later, write 4 distinct
goal-framed lines. Docs NAVIGATION.md / CONTENT_AUDIT.md not refreshed.

## [2026-08-25]
Checked and frozen:
- Replay button
- Audio toggle
- Home and zone badge
- Sparkles gesture
- Demo cue
- Hint SFX
- The game welcome screen
- Inner mandala

## [2026-08-31]
**Touched:** src/lib/services/sceneAnalytics.js (new), src/lib/services/CloudSync.js, src/App.jsx, src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx
**Changed:** Added internal-only scene/mini-game replay-frequency analytics, fully
decoupled from ProgressManager (no shared state, no imports). New module
`sceneAnalytics.js` dedupes (4s) + debounces (2s) entries and calls a Supabase
`increment_scene_play` RPC (atomic upsert-increment) on a NEW `scene_plays` table
keyed (user_id, child_id, scene_id, game_id). Reuses CloudSync's anonymous auth
identity via two new read-only accessors on CloudSync (`whenReady()`,
`getUserId()`); `init()` is now memoised. Fails silently (console.warn only),
never blocks gameplay. Data is NOT surfaced in any app UI — query via Supabase
dashboard. App.jsx fires one whole-scene `_scene` ping per scene load; per-mini-game
wiring done as a reference on NewModakSceneV7 (findMooshika / collectModaks /
shareWithGanesha).
**Open:**
- SQL not yet run — table + RLS policy + `increment_scene_play()` function are in a
  comment block at the top of `sceneAnalytics.js`; must be pasted into the Supabase
  SQL Editor before any rows are written.
- Column naming: spec asked camelCase; implemented snake_case to match existing
  `profiles`/`progress` tables. Logical mapping documented in the module header.
- Per-mini-game wiring is done only for Modak (scene 1). Remaining 21 scenes still
  fire only the whole-scene `_scene` ping from App.jsx — extend per scene using
  each scene's own phase model (Modak useEffect is the template).

<!-- Example entry — delete once real entries start
## [2026-08-22]
**Touched:** DailyDarePopup.jsx, dareTracker.js
**Changed:** Fixed hint cycle gating bug on Tier 2 list; added maxLocked guard
**Open:** pause-mid-pull sink still pending on Mahakaya scene
-->

## [2026-09-04]
**Touched:** CleanProfileSelector.jsx, CleanProfileSelector.css, MooshikaRideTransition.jsx, public/images/new-explorer-*.{webp,png} (20 animals)
**Changed:** Pick-your-friend screen now offers 20 explorer characters instead of 4.
New paged carousel (2×4 grid, ‹ › arrows + page dots, 8 per page → 3 pages, last
page padded with invisible filler cards to keep height stable). New ids: squirrel,
crane, fish, camel, buffalo, owl, rabbit, swan, cobra, horse, lion, monkey,
elephant, peacock, mouse, turtle, fox, crow, deer, tiger (tiger art refreshed,
old peacock/squirrel/monkey/owl/mouse overwritten). Source PNGs from ChatGPT,
downscaled to 256² + alpha-floor pass (≥60) to strip speckle noise, emitted as
webp + png at the app's existing `new-explorer-<id>` naming so the profile grid,
ProfileChip, CleanMapZone and the 4 About Me Hut games pick them up unchanged.
MooshikaRideTransition rider img switched to .webp with .png onError fallback.
**Open:**
- Not device-tested on real iOS/Android; verified in-browser at 1440×900 only
  (portrait-lock overlay blocks the automated flow, hidden via injected CSS for
  the check). Confirm carousel arrow spacing on short-landscape phones.
- `charPage` state resets to 0 on re-entry; selectedAvatar still defaults to
  'monkey' if a child taps "Let's go" without picking (pre-existing behaviour).

## [2026-09-22]
**Touched:** src/lib/components/feedback/GestureDemo.jsx; src/zones/symbol-mountain/scenes/modak/NewModakSceneV7.jsx, FlowerJourneyGame2.jsx; src/zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV4.jsx; src/zones/symbol-mountain/scenes/final scene/SacredAssemblySceneV8.jsx, GaneshaIllustration.jsx, SacredAssemblyScene.css; src/zones/about-me-hut/indian-story/MyIndianStoryGame.jsx; src/zones/about-me-hut/enjoy/ObstacleRemoverGame.jsx, DreamsWishesGame.css, enjoy/components/Wish2PlateDropGame.jsx; src/zones/about-me-hut/family-tree/Familytreegame.jsx/.css; src/zones/about-me-hut/food/Favoritefoodgame.jsx/.css
**Changed:** Completed the full 13-scene idle-hint standardization pass (10s/18s/26s notice→understand→do ladder, VO-completion-gated, replacing generic pulse escalation) — Shloka River's 5 scenes and Symbol Mountain/About Me Hut's remaining scenes were finished across this and prior sessions, with Sacred Assembly (finale) as the last of the 13. Also did a GestureDemo shared-component audit across Symbol Mountain's teaching-gesture call sites: added a new `pull-down-hold` compound gesture type (collapses Flower Branch's separate pull-down + hold demos, which could render two overlapping hands, into one); fixed Flower Bush's `swipe-left` misuse (that config ignores `to` and always sweeps ±15% of scene width) by switching to explicit `drag` with real anchored coordinates; froze Calm Mooshika's teaching-gesture target position at trigger time instead of passing the live-tracked (moving) position, which could regenerate GestureDemo's keyframes mid-animation; set `idleDelay={0}` + explicit `iterations={1}` at every Symbol Mountain GestureDemo call site now that gestures are VO-onStart-synced instead of mount-delayed (the animation already has its own ~250-300ms fade-in, and the shared default of 2 iterations is wrong for an immediate one-shot teaching demo); removed a dead `onPointerDown={dismiss}` handler on `.gesture-demo-overlay` (that element has `pointer-events: none`, so it could never fire — real dismissal is the window-level pointerdown listener); added immediate teaching-gesture dismissal in Calm Mooshika's press-down handler, separate from the later "meaningful hold" idle-clock reset.
**Open:** Large batch of work across About Me Hut (4 scenes), Sacred Assembly, and this GestureDemo audit is implemented and build-verified but NOT YET COMMITTED — awaiting explicit go-ahead to commit (one commit per scene/feature, per standing convention). All 13 scenes' hint passes are now functionally complete; no scenes remain in the original scope.

**Addendum [2026-09-23]:** Committed the next morning after go-ahead — Symbol Mountain (incl. all 6 GestureDemo audit items above) in `406a3215`, the shared `pull-down-hold` type + dead-handler removal in `898531c3`, and About Me Hut in `58df7df5`. Verified line-by-line against this entry; nothing was lost.

## [2026-09-30]
**Touched:** src/zones/symbol-mountain/scenes/modak/FlowerJourneyGame2.jsx/.css, GarlandGame3.jsx; src/lib/beatPlayer/BeatPlayerGame.jsx
**Changed:** "Action starts the moment the stage starts" extended to Flower Journey (bush/branch/marsh no longer locked until intro VO ends; the wordless reaction runs alongside the VO) and Garland/Tusk-nest beat player (a grab/tap now cuts the narration and lets the timeline/hint clock move on). Pond and Eyes already conformed; Ears is intentionally listen-first. Added a dev-only "Emoji tuner" panel to Flower Journey (x/y/size for all 9 emojis, phase jump, Copy JSON). Commits d71492bd (beat player), adb94027 (Modak).
**Also:** Tusk nest flow — removed standalone non-interactive story beat 0, merged its line into the twig beat (beats renumbered 0-4; saved layout-editor overrides keyed by old beat index will be off).
**Open:** Not browser-tested. Paste tuned emoji JSON back to lock in `DEFAULT_EMOJI_LAYOUT`. BeatPlayerGame is shared (Kurumedeva etc.) — spot-check one. CHANGELOG/TASKS still carry earlier uncommitted edits, so this entry is uncommitted.

## [2026-10-05]
**Touched:** SamaprabhaGame.jsx/.css, voiceGuidance.js, SuryakotiBankSimplified.jsx, webSpeechScripts.js
**Changed:** Samaprabha hints split into 3 states instead of one 10/18/26 ladder per clue. Teach (clue 1 until ring ≥22%): pulse → "Press and hold on the shadow." → one full hold hand. Find (clues 2–4): 12s pulse + "Look for another part of the shadow.", 25s exact region held quietly, no hand. Keep (started holding this clue, released): 9s "Keep holding." + soft glow. GestureDemo only in teach; old L2 partial hand and per-clue "scene11_sama_hint_hold" VO removed.
**Open:** Not browser-tested. New VO keys scene11_sama_hint_find / _keep are Web Speech only until recorded (T14).

## [2026-10-06]
**Touched:** src/pages/CleanMapZone.jsx, src/pages/CleanMapZone.css
**Changed:** Home/Map phone-landscape reflow (≤500px tall, <1024px wide). Same map layers recomposed via `PHONE_MAP_ZONE_ART` / `PHONE_MAP_OVERLAYS` / `PHONE_ZONE_MUSHIKA_POS`, applied only when `isPhoneLandscape` (matchMedia) — tablet/desktop positions unchanged. Ganesha and Mushika follow the phone positions. New phone CSS block: compact zone labels (locked/coming-soon at 30% opacity), Lodge pill ~10% lighter, profile chip keeps a 60px hit area with a smaller visible ::before pill, smaller Ganesha/Mushika, dust hidden. Parent icon kept (it opens Parent Corner).
**Also:** `getAnimalId` now accepts any avatar id from the expanded library (fish, elephant, lion…) — fixes the literal "fish" showing in the profile chip on ALL devices. All avatar ids have images in public/images.
**Open:** Browser-checked at 844×390 only (screenshots/map-phone-landscape-844x390.jpg); try 667×375 and 932×430. Not committed. Phone coordinates are first-pass; Shloka River label slightly overlaps the waterfall (left as-is by decision).

## [2026-10-07]
**Touched:** modak/FlowerJourneyGame2.jsx, modak/GarlandGame3.jsx, modak/NewModakSceneV7.jsx, tusk/EyesPopUpGame.jsx, tusk/EarsSoundMatchGame.jsx, tusk/SymbolMountainSceneV3.jsx, final scene/SacredAssemblySceneV8.jsx
**Changed:** Replay/mute audit across the 13 live scenes' mini-games. (1) Modak Flower Journey + Garland speak via their own speechSynthesis, so Replay repeated a stale scene line — games now report each line through `onLineSpoken` and the scene stores it in `lastVoRef`. (2) Symbol Mountain Eyes/Ears: Replay was disabled for the whole game (prompt key is null while `showEyesTelescopeGame`/`showEarsRhythmGame`) — same `onLineSpoken` pattern, scene `gameLineRef` replays the active game's current line. (3) Sacred Assembly: Replay was tappable but silent while a card appears/flips/moves aside (no VO exists yet) — button now disabled in those phases. Audit result: Pond, Shloka River 10–14, About Me Hut ×4 replay/mute OK. Vite build passes.
**Also:** Garland, Eyes and Sacred Assembly files carried earlier uncommitted edits (idle/hint/pause work); those hunks are included in this commit's whole-file diff.
**Open:** Not browser-tested — play Modak games 2/3 and Eyes/Ears, tap Replay mid-game, and mute mid-line. Minor, left as-is: Mahakaya Replay always repeats "drag the water" (never the intro); Suryakoti Replay always repeats one hint line.


## [2026-10-15] - Scene 3 image candidates (visual approval pending)
**Touched:** 22 NEW files under src/zones/symbol-mountain/scenes/tusk/assets/images-opt/; append-only IMAGE_AUDIT.md and CHANGELOG.md.
**Changed:** Prepared q85 lossy WebP candidates with unchanged background dimensions and DPR2/pulse margin for oversized sprites. Converted subset 14.092 MB → 0.622 MB; potential direct scene asset budget 18.107 MB → 4.637 MB if approved and switched. Current runtime unchanged: imports/preload lists not edited. Shared images and already-small lossy Tusk art untouched.
**Verified:** 22 original SHA-256 hashes unchanged; alpha presence preserved; SSIM/PSNR at CSS and DPR2 sizes on black/white, 15 candidates flagged at SSIM 0.98 / PSNR 38 dB gate; display-size light/dark contact sheets checked, peacock/feather soften at 3×. Comparison page tested in headless Chrome: all 22 cards/images load, flags first, filter/zoom/background controls work, no page errors. Deleted this session's old private sibling build; moved its log outside repo. No commit or push.
**Open:** Madhurima approves Scene-3-Comparison.html before import/preload edits. Then production before/after measurement and her scene test; Phase 1 for Shloka Scene2 and Scene3 only after that gate. Existing opening baseline 20.844–21.532 s / 3.627–4.059 MB; reliable fully drawn Eyes baseline and all after timings still pending. Other sessions' changes preserved.


## [2026-10-15] - Scene 3 sprite margin revision (approval pending)
**Touched:** 22 new candidates in tusk/assets/images-opt/margin35/; append-only IMAGE_AUDIT.md and CHANGELOG.md.
**Changed:** Resized sprites now retain 35% over the DPR2 target at the 1024 stage; background kept byte-identical at 1448×1086. Previous candidates and comparison page retained. Candidate subset 14.092 MB → 0.712 MB (previous set 0.622 MB).
**Verified:** SSIM/PSNR at CSS and DPR2 for both 1024 and 1366 stage widths, 15/22 flagged; originals and old candidates verified unchanged. Comparison groups ordered Background, Ears, Eyes, flags first within each group; stage toggle and 3× previews available.
**Open:** Madhurima approves each group before import/preload switching; no new runtime measurement or scene progression yet. No commit/push; game logic/shared artwork untouched.


## [2026-10-16] - Switch approved Scene 3 margin35 images
**Touched:** SymbolMountainSceneV3.jsx, EyesPopUpGame.jsx, EarsSoundMatchGame.jsx; append-only IMAGE_AUDIT.md and CHANGELOG.md.
**Changed:** After Madhurima approved background/Ears/Eyes, switched 24 image import lines to assets/images-opt/margin35 (22 unique images; cow PNG to WebP), removed unused ganeshaCharacter from parent preload only. Approved subset 14.092 → 0.712 MB; unique direct references 18.107 → 4.728 MB. Originals/older candidates preserved. Tusk/shared images and all other logic unchanged.
**Verified:** hashes and import/preload-only scope; one private production build exit 0; same Phase 1 Slow 4G/cache-disabled 1024×768 DPR2 scripted checkpoint: before 20.844–21.532 s / 3.627–4.059 MB, after 6.771–7.300 s / 0.825–0.825 MB. Screenshot review invalidates the new checkpoint as fully drawn; do NOT claim a full-draw speedup. Stricter visual pass (4 loaded DOM images + real background stable 2 s, CDP screenshot confirmed) after: 15.078 s / 2.805 MB; no corresponding strict baseline exists. No reliable fully drawn Eyes comparison. Production Eyes (9 images) and Ears (6 images) render smoke checks pass, no page errors; spoken intros need Madhurima's test. No ganesha-character fetch in opening runs. Logs/screenshots outside repo; private build removed after measurement.
**Open:** Madhurima tests Eyes/Ears intros and scene flow on dev, approves and commits; no commit/push here. Shloka Scene2/Scene3 Phase 1 audits wait for her scene test approval.


## [2026-10-16] - Tusk Phase 2b image candidates (approval pending)
**Touched:** 16 new files under tusk/assets/images-opt/tusk-margin35/; append-only IMAGE_AUDIT.md and CHANGELOG.md. No scene/engine source edits.
**Changed:** Prepared q85 lossy, alpha-preserving candidates for the live TuskBeatPlayerLive ASSET_MAP, using DPR2 +35% margin for oversized sprites. Sprite source budget 2.190 → 0.313 MB; including unchanged 60.1 KB Tusk background 2.251 → 0.373 MB if approved. Runtime imports/preloading unchanged. Prior Eyes/Ears rollout committed at f2f55be5; Madhurima reports Eyes passes, visuals unchanged and loading faster.
**Verified:** original/candidate/background hashes, WebP encoding, all-layout display widths, SSIM/PSNR + alpha-edge gate at CSS/DPR2 for 1024/1366 stages (14/16 flagged); every sprite visually checked on white/black, zoomed fine-detail examples. Comparison page: all 16 images, flagged first, controls work, no page errors. Tusk/engine/layout/parent source hashes unchanged. Concurrent Ears audio warm-up edits belong to another session and were left alone.
**Open:** STOP for Madhurima's Tusk page approval before imports or Ears-triggered scene-local Tusk warm-up. Tusk-entry production baseline/after measurements still pending; no speedup claimed. Next Shloka Phase 1 order is Scene2 → Scene1 → Scene3 after Tusk rollout; no commit/push.


## [2026-10-16] - Approved Tusk image rollout and Ears-triggered warm-up
**Changed:** Madhurima approved all 16 Tusk candidates. Switched only their imports in TuskBeatPlayerLive; added preload-only code in SymbolMountainSceneV3, gated until Ears is active/unpaused and visible art loaded after 2.5 s, with cleanup/retry and existing preparePose. Sprite+unchanged-background budget 2.250530 → 0.372818 MB. No originals, shared engine/voice/PoseImage, child preload hooks or gameplay logic changed.
**Verified:** one private production build exit 0 (382.193 s); matched reconstructed original-image vs optimized direct-Tusk entry on that same build, Slow 4G/cache-disabled 1024×768 DPR2, screenshots confirm fully drawn endpoints. before-1: 5.416 MB / 31.241 s; before-2: 5.275 MB / 30.604 s; after-1: 3.891 MB / 23.549 s; after-2: 4.046 MB / 24.322 s. Baseline is image-payload reconstruction, not an old-source build; no measured warm-up speedup claimed. Warm-up request gating/no hidden games, original/candidate/protected hashes, StrictMode cleanup/restart, focused esbuild and diff check pass. Default ESLint no-undef filter: no output; existing 2 unused-variable errors/5 hook warnings unchanged. See IMAGE_AUDIT.md and external tusk-approved report for endpoint/byte accounting details.
**Pending:** Madhurima tests dev Scene 3 with Disable cache UNTICKED (nest first, Eyes/Ears intros, Continue into Tusk, Play Again), approves, then says commit. Shloka Scene2 → Scene1 → Scene3 read-only audits wait for her approval. No commit/push. Private build removed after measurements; logs outside repo.


## [2026-10-16] - Image session B: Group 1 shared-image Phase 1 report
**Touched:** docs/IMAGE_AUDIT_B.md (new); append-only IMAGE_AUDIT.md and CHANGELOG.md. No code, image or build touched.
**Changed:** Read-only audit of shared public/ images (map, welcome, opening modal, symbol icons). Estimated first-load saving about 5 MB from new art plus about 1 MB from reference-only preload fixes.
**Open:** Madhurima to approve the reference-only fixes (A-C) and the Phase 2 candidate plan; no commit/push.


## [2026-10-16] - Image session B: Group 1 candidates + reference fixes (approval pending)
**Touched:** App.jsx, preloadImages.js (preload/loader lines only); 15 new WebP files; docs/Group1-Comparison.html; docs/IMAGE_AUDIT_B.md.
**Open:** Madhurima approves comparison page before any import switch; no commit/push.


## [2026-10-16] - Image session B: Group 1 import switch
**Touched:** CleanMapZone.jsx, CleanGameWelcomeScreen.css, OpeningModal.jsx, SymbolSidebar.jsx, symbolCardContent.js, SarvadaGame, SarvakaryeshuGame, ShlokaRiverFinale, NewModakSceneV7, PondSceneSimplifiedV4, SacredAssemblySceneV8 (reference/import lines only), App.jsx, preloadImages.js. Tables in docs/IMAGE_AUDIT_B.md.
**Verified:** private build exit 0 (deleted); map requests about 4.3 -> 0.56 MB images (cache off). Scene1 and Tusk V3 still use the old icons (session A files).
**Open:** Madhurima tests map, Zone Welcome, sidebar, welcome-back overlay, one scene per zone; no commit/push.

**Also (Group 1):** SymbolMountainSceneV3.jsx lines 79, 83-85 switched to the -opt icons at Madhurima's request (import lines only).


## [2026-10-16] - Image session B: Group 2 Modak Phase 1 report
**Touched:** docs/IMAGE_AUDIT_B.md only (read-only audit). Scene-own art 2.42 MB; 7 emotion PNGs (0.99 MB) have unused lossy WebP twins; estimated saving 0.58-1.8 MB.
**Open:** Madhurima chooses twins-only vs new candidates; no commit/push.


## [2026-10-16] - Image session B: Modak emotion candidates (approval pending)
**Touched:** 7 new emotion-*-game3-opt.webp in modak/assets/images; docs/Modak-Emotions-Comparison.html; IMAGE_AUDIT_B.md.
**Open:** Madhurima approves before any import switch; no commit/push.

**Update:** Modak emotion imports switched to -opt.webp (NewModakSceneV7.jsx, FlowerJourneyGame2.jsx; imports only). Madhurima to test Modak games 2/3.


## [2026-10-16] - Image session B: Modak scene-art candidates (approval pending)
**Touched:** 5 new *-opt.webp in modak/assets/images; docs/Modak-Art-Comparison.html. Saving only ~0.16 MB (sources already lossy). Open: approval; no import changes; no commit/push.


## [2026-10-16] - Image session B: Group 3 About Me Hut Phase 1 report
**Touched:** docs/IMAGE_AUDIT_B.md only. food-bg.png is not live; the shared ganesha-final-new.svg (1.57 MB) loads in all 4 hut scenes; WebP render would be 17-27 KB.
**Open:** Madhurima decides; no commit/push.


## [2026-10-16] - Image session B: About Me Hut Ganesha WebP candidates (approval pending)
**Touched:** 2 new public/images/ganesha-final-new-{512,800}.webp; docs/AboutMeHut-Ganesha-Comparison.html. Open: approval before any import switch; no commit/push.

**Decisions:** Modak closed (other art skipped). Hut Ganesha stays SVG; no switch, App.jsx pre-warm untouched.


## [2026-10-16] - Image session B: Dreams cloud candidate (approval pending)
**Touched:** new cloud-opt.webp (enjoy/assets/images); docs/AboutMeHut-Cloud-Comparison.html. Open: approval; wish-image sizes need another measured play; no commit/push.


## Image session A — Shloka Phase 1 reports (approval pending)
**Touched:** docs/IMAGE_AUDIT_A.md; append-only root audit/changelog pointers. Read-only live-source trace and production measurements for Scene2 → Scene1 → Scene3 → scene4. By image first-load MB: Scene3 3.981, scene4 3.943, Scene2 3.120, Scene1 2.868; source-folder totals are not download totals. Existing inactive child preloads include later-game art. Shared/B files left alone; no candidates, import/preload or game-logic edits, no commit/push. One exclusive-lock private build exit 0; output cleaned after audit, logs outside repo.
**Pending:** Madhurima approves Phase 1 per scene before candidates/comparison pages.


## [2026-10-17] - Image session B: Dreams reveal candidates (approval pending)
**Touched:** 3 new wish-images/*-opt.webp; docs/AboutMeHut-Cloud-Comparison.html (cloud + reveals). Open: approval; no import changes; no commit/push.

**Update:** Dreams flower/bush/tree/cloud imports switched to -opt.webp (ObstacleRemoverGame.jsx, imports only); not pushed.


## [2026-10-19] - Image session B: Family Tree, My Indian Story, Favourite Food closed
**Changed:** docs/IMAGE_AUDIT_B.md only. Images already right-sized lossy WebP against CSS display sizes; no candidates.
**Open:** Pond, Sacred Assembly, Finale Phase 1; Dreams pass-check; no commit/push.


## [2026-10-19] - Image session B: Group 4 Pond Phase 1 report
**Touched:** docs/IMAGE_AUDIT_B.md only. Pond preloads about 1.17 MB it never shows (mission before/after, character, coach) and a 2.39 MB ganesha-sit.svg for a 190 px reflection.
**Open:** Madhurima approves rank 1/2; no commit/push.

**Update (Pond):** SCENE_IMAGES preload list trimmed (mission before/after, character, coach, ganesha-sit.svg); preload array only. Not committed.


## [2026-10-19] - Image session B: Group 5 Sacred Assembly closed
**Changed:** docs/IMAGE_AUDIT_B.md only. Preload list is lean; unused divine/faded/stone images are imported but never fetched; nothing worth switching.
**Open:** Finale (scene 5) Phase 1; no commit/push.


## [2026-10-19] - Image session B: Group 6 Finale Phase 1 report
**Changed:** docs/IMAGE_AUDIT_B.md only. One large item: choice-boat.png 706 KB shown at most 180 px, preloaded and reused 8+ times; estimated saving about 0.67 MB.
**Open:** Madhurima decides whether to prepare the candidate; no commit/push.


## [2026-10-19] - Image session B: Finale boat candidate (approval pending)
**Touched:** new choice-boat-opt.webp (scene5/assets/images); docs/Finale-Boat-Comparison.html. 706 KB -> 24 KB; passes gate. Open: approval before ShlokaRiverFinale.jsx:34 switch; no commit/push.

**Update:** Finale boat import switched to choice-boat-opt.webp (ShlokaRiverFinale.jsx:34); not pushed.


## [2026-10-19] - Image session B: final lone build + pass-check list
**Touched:** docs/IMAGE_PASSCHECK_B.md (new). One production build at HEAD 38932dc6 + working tree: exit 0, build folder deleted, lock removed.
**Open:** Madhurima runs docs/IMAGE_PASSCHECK_B.md; uncommitted image edits: ObstacleRemoverGame.jsx (Dreams), ShlokaRiverFinale.jsx (boat), PondSceneSimplifiedV4.jsx (preload trim); before/after measurement deferred.

**Update (Pond):** lotus-bloom Ganesha reflection block removed at Madhurima's request (JSX only; not committed).


## [2026-10-19] - Image session A: Shloka Scene2 candidates (image approval pending)
**Touched:** 14 new uniquely named Scene2/assets/images-opt/**/*-opt.webp; docs/Shloka-Scene2-Comparison.html; append-only docs/IMAGE_AUDIT_A.md and CHANGELOG.md. No imports/preloads or runtime code changed.
**Result:** q85, alpha retained; same-size 2048×1536 background, DPR2+35% oversized sprites. Propose 10 replacements: production scene-owned budget 1.793 → 0.971 MB if approved. Keep Sun and three shadow originals because production PNGs are smaller. Rock and happy bunny quality flags first on the page; display/zoom visual checks and relative-file page controls verified, original/candidate/source hashes pass. No new production timing/build or speedup claim at candidate stage.
**Scope:** Phase 1 approved; Scene2 → Scene3 → Scene4, one fully finished at a time; skip Scene1. STOP for Scene2 image approval before import-only switch. Samaprabha/Kurumedeva preload warm-up proposal deferred until all Phase 2 scenes finish. Shared/B files, voice/timer/game logic untouched; no commit/push.


## [2026-10-19] - Image session A: approved Scene2 import-only rollout
**Changed:** exactly 10 image-import lines in SuryakotiGame.jsx/SamaprabhaGame.jsx. Existing preload bindings resolve to -opt.webp; Sun and three shadows retained. docs/IMAGE_PASSCHECK_A.md added; audit/changelog appended.
**Verified:** zero no-undef lines in default ESLint; existing 1 unused-var error/1 warning unchanged; focused esbuild, diff check, hashes and preload URL checks pass. One locked private production build exit 0 (430.7 s). Matched same-build reconstructed original-production-PNG vs optimized opening: images 3.062 → 2.299 MB, all transfer 4.050 → 3.415 MB; fully drawn 15.3 → 16.9 s, image settle 18.0 → 21.5 s. Cache-disabled Slow 4G 1024×768 DPR2; screenshots confirm endpoints. Baseline is payload reconstruction, not old source. Build output cleaned; logs outside repo.
**Pending:** Madhurima tests Scene2 rock/happy bunny first with Disable cache unticked, then says commit. No commit/push here. Proceeding to Scene3 comparison only under her explicit instruction; no preload warm-up work.


## [2026-10-19] - Image session A: Scene3 comparison (approval pending)
**Touched:** 8 new unique Scene3/assets/images-opt/**/*-opt.webp; docs/Shloka-Scene3-Comparison.html; append-only audit/changelog. No Scene3 runtime edits.
**Result:** propose 4 replacements (same-size background, two turtles, nest), production file budget 2.721 → 2.369 MB if approved. Keep branch and both reed alpha sprites original after edge-gate failures; stone/branch production PNGs are smaller too. Existing 23 small lossy WebPs untouched. All original/candidate/source hashes and relative-file page controls pass; flags first, display/zoom visual review done. No new build/timing or speedup claim.
**Open:** STOP for Scene3 image approval. Scene2 import-only rollout/pass-check ready, not committed; no Scene4 work yet. Preload warm-up work deferred; no voice/timer/shared/game logic edits or commit/push.


## [2026-10-19] - Image session A: approved Scene3 import-only rollout
**Changed:** four image-import lines in NirvighnamGame.jsx; existing preload bindings automatically use approved URLs. Kept stone/branch/both reed originals. Scene3 pass-check and audit/changelog appended. Scene2 tested fine by Madhurima.
**Verified:** default ESLint exit 0, no no-undef; focused esbuild/diff check/hash/scope and all four runtime preload URL checks pass. One locked private production build exit 0 (384.3 s); output cleaned, lock released, logs external. Matched same-build original-production-PNG payload vs optimized: images 4.436 → 3.687 MB; all 6.071 → 4.607 MB; opening 21.7 → 14.8 s; image settle 24.2 → 17.2 s. Cache-disabled Slow 4G 1024×768 DPR2; verified visual endpoints; payload reconstruction, not old-source build.
**Open:** Madhurima tests Scene3 with cache enabled; no commit/push. Scene4 comparison requested next; imports require separate approval. No voice/timer/shared/gameplay or warm-up edits.


## [2026-10-19] - Image session A: Scene4 boat comparison (approval pending)
**Touched:** new scene4/assets/images-opt/boat-opt.webp and docs/Shloka-Scene4-Comparison.html; append-only audit/changelog. Original boat 396.3 →120.8 KB, 2048×1536 →1134×850 with alpha and DPR2+35% margin. Scene-owned static budget 2.413 →2.137 MB if approved.
**Verified:** SSIM .9825, PSNR 39.15 dB, alpha-edge 2.91; display-size light/dark and 3× visual checks, 18 original hashes, source hashes and relative-file page controls pass. No flags. Other small lossy art/backgrounds retained. No import/preload switch, runtime change, production timing claim or commit/push. STOP for Scene4 image approval.


## [2026-10-19] - Image session A: approved Scene4 boat rollout
**Changed:** one boat image-import line in SarvakaryeshuGame.jsx; existing preload binding uses the new URL. Originals and other art untouched; no voice/timer/shared/game logic edits. Boat 396.3 →120.8 KB; static scene-owned files 2.413 →2.137 MB.
**Checks:** ESLint default exit 0, no no-undef output; focused esbuild, import-only/preload checks and diff check pass. One locked private build exit 0 (485.7 s), output removed and lock released. Matched reconstructed original-WebP vs optimized opening images 3.943 →3.667 MB; opening 14.3 →14.3 s, settle 16.8 →17.3 s; cache-disabled Slow 4G 1024×768 DPR2, visually checked endpoints. Shared traffic included; no statistical speedup claim.
**Pending:** Madhurima tests Scene4 with Disable cache unticked and says commit. No commit/push.


## [2026-10-19] - Image session B: before/after measurement + partial cleanup
**Touched:** docs/IMAGE_AUDIT_B.md; deleted 7 of my own rejected candidate .webp files (tracked). Builds and copy removed.
**Result:** images requested (cache off): loader 2.121 -> 1.203 MB, map 0.988 -> 0.564, Zone Welcome 1.035 -> 0.607. Earlier map PNG figures were overstated: the production build already compresses public PNGs.
**Open:** old originals/unused files need Madhurima's OK; no commit/push.


## Image session A — approved Shloka later-game image warm-up
**Changed:** preload-only edits in live Scene2/Scene3/Scene4 parents and Samaprabha/Kurumedeva/Sarvada children. Later images leave the opening preload batch and warm 2.5 s into the first game after visible first art loads. Direct Continue keeps active preload; cleanup is StrictMode-safe. Scene1 unchanged by request. No shared helper, voice, gameplay timer, resume or Play Again changes.
**Verified:** default no-undef output empty, existing full lint findings unchanged; focused esbuild/lifecycle/diff checks pass. One locked production build exit 0; paired opening/warm-up/direct-Continue traces and screenshots recorded in docs/IMAGE_AUDIT_A.md. Private build deleted, lock released, logs external. No commit/push; user test pending.
