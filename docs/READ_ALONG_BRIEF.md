# Read-along word highlight on cards — brief for a new session

**Goal:** when a card is open and the voice reads its text, highlight each word on screen as it is spoken
(karaoke style). **Start with cards only:** the card that opens when a child taps a Mandala petal, and the
cards opened from the sidebar. Scenes, shlokas and other screens come later.
Logged as PENDING in DECISIONS.md (2026-12-02): "READ-ALONG TEXT HIGHLIGHT, START WITH CARDS ONLY".
Do not build anything else; do not touch scene logic or shared voice/timer code without logs
(see memory note: no speculative shared voice fixes).

## What to find out first (read, do not change)
1. Which components show the card text and play its voice: look at `AffirmationCard`, `InnerMandala`
   (petal tap), `SymbolSidebar` / `SymbolCardModal`, and `ParentDiscoveries`. The Mandala card plays three
   lines in order: intro, "Say with me" affirmation, Daily Dare (seqRef-guarded).
2. How each line's voice is played: recorded MP3 (`src/lib/audio/voClip.js`, clips listed in
   `public/audio/vo-manifest.json`) or the browser voice fallback (Web Speech). Report which lines are
   recorded and which are not.
3. Whether the pause rule applies (sidebar = true pause: `useSidebarPause`, `usePausableTimers`). The
   highlight must freeze and resume with the voice.
4. Read `docs/KNOWN_PITFALLS.md` (voice/timer items: 1, 11b, 11c, 68) before touching anything.

## Design (proposed, confirm with Madhurima)
- Split each visible line into one `<span>` per word. Current word gets a soft gold highlight; spoken words
  stay slightly tinted or return to normal (Madhurima's lean: fade back to normal after the line).
- Highlight the "Say with me" affirmation word by word first; it is where the child speaks along.
- Fonts: Baloo 2 for headings, Nunito for body. Touch targets unchanged. Sanskrit spelled exactly as in the
  existing card text (do not retype it; reuse the same strings).
- Respect reduced motion (no sliding highlight; a simple colour change is enough).

## Word timings (the hard part)
- **Recorded MP3 lines:** need a start time for every word. Generate once, offline, with a forced-alignment
  tool (for example WhisperX or `aeneas`), save as a JSON file next to `src/lib/config/content/voiceCues.js`
  (per line: `[{ w: "Vakratunda", t: 0.0 }, ...]` in seconds). Then CHECK the timings by ear on a few lines,
  especially Sanskrit words. If a tool is not available, hand-tap timings for a few lines to prove the idea.
- **Browser-voice lines:** the `boundary` event gives word positions on Android and desktop only; it is
  unreliable on iPad. Do not rely on it for iPad.
- Follow the audio element's current time (`timeupdate` or `requestAnimationFrame`) to pick the current word;
  never use a separate timer that can drift or keep running when paused.

## Rules from CLAUDE.md that apply
- Plain JS, functional components, no GameCoach, no hover-only behaviour.
- Prefix new CSS class and keyframe names (for example `readAlongWord`) and run `npm run check:css`.
- Do not advance a sequence or save a "done" marker from a voice `onEnd` without ignoring cancelled lines
  and unmounted components.
- Update CHANGELOG.md, DECISIONS.md (mark the entry BUILT when done) and add a KNOWN_PITFALLS entry if a
  bug could recur in another scene.
- No commit or push until Madhurima says so (staging branch only).

## Suggested first slice (about half a day)
1. One card, one line: the Mandala "Say with me" affirmation for one symbol.
2. Add its word timings, build the highlighter, test pause/resume and closing the card mid-line.
3. Show Madhurima on an iPad before doing any other card.

## Done means
- The highlight follows the voice word by word on the iPad, freezes on pause, restarts cleanly on replay,
  and leaves nothing highlighted after the card closes.
