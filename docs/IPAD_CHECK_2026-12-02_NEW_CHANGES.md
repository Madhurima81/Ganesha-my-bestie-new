# iPad check - changes made after the 2026-12-01 Symbol Mountain checklist (2026-12-02)

Only changes made SINCE `docs/SYMBOL_MTN_IPAD_CHECK_2026-12-01.md`. Test on the `staging` Netlify preview on a real iPad.
Close the app fully and reopen (or reload twice) first, so an old service worker doesn't show the previous build.
Mark each line PASS / FAIL / SKIP and note what you saw. Nothing here has been tested on a real iPad yet.
Commits: be88a699, ccdf63f6, 8caa95f4, 7db18a53, 1580ec45/1477938d (Samaprabha), 0ae13c1b (see CHANGELOG).

## Symbol Mountain

### 1. Modak (Mooshika, Big Belly, Modak)
- [ ] Bush swipe (beat 2): only a LEFT-TO-RIGHT swipe opens the bush; right-to-left springs back. The hint hand moves left to right.
- [ ] Finish Modak, tap Play Again, play through to the garland: the garland starts UNBUILT; no "Drag it to Ganesha" before it is built.
- [ ] NOT FIXED: the Mooshika "Press and hold" hand shows twice on the very first play (see DECISIONS.md PENDING). Waiting for Madhurima's recording.

### 2. Pond
- [ ] Flowers: only a left-to-right drag parts them; right-to-left does nothing.
- [ ] Lotus bloom after the hold: quicker (about 1 s), ends with no fade/flicker, no shrink-then-grow pop on the bud.
- [ ] Water reaches the lotus: the bud rises and settles with no flicker at the end.

### 3. Forest Friends
- [ ] Ears: after finding BOTH the spring and the grass, the three bushes stay visible while the success line plays (they no longer fade out). Ears only; Eyes did not change.
- [x] PASS (Madhurima, iPad 2026-12-02): Tusk bunny: blinks calmly while the nest is built; happy only from the "You did it!" moment on.
- [x] PASS (Madhurima, iPad 2026-12-02): Tusk baby bird: stays visible (sad) beside the nest through the last item; happy bird appears in the same spot when the nest is done.
- [x] PASS (Madhurima, iPad 2026-12-02): Tusk nest: each placed item makes the nest dip and spring back with a few gold sparkles.

### 4. Final scene
- [x] PASS (Madhurima, iPad 2026-12-02): Placing a symbol on Ganesha: a subtle, smaller sparkle burst; no glow.

### 5. All symbol reveal cards (all 8 symbols, every scene)
- [ ] The lone icon shows the animation's FIRST frame; the card appears; the animation plays ON the card; then the card flips (Tusk was the one noticed).

## Zone progress and map
- [ ] Finish Modak, tap Play Again, leave mid-replay, finish the other 3 scenes: Modak Mountain shows MASTERED with all four ticks.
- [ ] Tap Home after the 4th scene: the map shows Shloka River OPEN.
- [ ] A profile that had already lost Modak's finished flag needs ONE more finish of Modak to restore it (expected).
- [ ] If Home on the 4th scene should open Shloka River directly (not just unlock it), tell Claude - the Home button itself was not changed.

## Shloka River
- [ ] Samaprabha: after the 4th clue the fawn stays (happy), then walks off about 1.5 s into the Samaprabha success line, not before it.
- [ ] Nirvighnam reeds: only a left-to-right swipe opens them; right-to-left gives a small pulse (and a spoken hint after 3 tries).

## Notes
(write what you saw here)
