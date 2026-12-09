# Hint pilot: two reminders (Symbol Mountain: Modak and Pond)

Status: BUILT behind `?hints=two` (`?hints=off` switches it off in the same tab). Default behaviour is unchanged.

Checked in a desktop browser: Mooshika, bush, garland tapping and Pond rock each gave two reminders then silence; garland with the switch off kept the old timing. Not yet checked: branch, marsh, garland carry, Pond flowers and lotus, wrong tries, sidebar, tab away, Continue, Play Again, real iPad.

Scope: the whole Modak scene (Mooshika, Flower Journey, Garland) and the Pond scene (rock, flowers, lotus).
Pond's leaf-and-water game is switched off (`POND_ROCK_GAME = true`), so it is not part of this.

**Freeze:** Symbol Mountain hint behaviour was frozen on 2026-10-04. Building this unfreezes these two scenes, behind a switch.

## Current idle help, as read in the code
| Game | First | Spoken | Last |
|---|---|---|---|
| Mooshika | 10s visual | 18s line + hand | 8s after the line: second line (until hold is learned) |
| Flower Journey | 10s visual | 18s line + looping hand | 8s after the line: stronger visual |
| Garland | 10s visual | 18s line + hand | 8s after the line: stronger visual / hand |
| Pond | 12s visual | **none when idle** | 25s stronger visual (+ hand until learned) |

## Pilot flow, same everywhere
| When | What happens |
|---|---|
| Instruction | As now |
| **Reminder 1:** 7s after it ends | Line + glow on the target + hand |
| **Reminder 2:** 7s after reminder 1 finishes | Same line + full hand, 2 passes |
| After that | Silence. A quiet static glow stays |

## Lines (all existing, no new recording expected)
| Step | Both reminders say |
|---|---|
| Mooshika | "Press and hold Mooshika." |
| Bush | "Swipe the branches apart." |
| Branch | "Pull the branch down and hold it." |
| Marsh | "Guide Mooshika to the next safe spot." |
| Garland, build | "Tap any flower." |
| Garland, carry | "Drag the garland to Ganesha." |
| Pond, rock | "The rock is blocking the stream. Press and hold to move it." |
| Pond, flowers | "The flowers are in the water’s way. Gently move them aside." |
| Pond, lotus | "Hold the bud to help it bloom." |

Pond gains spoken reminders it does not have today. Check each Pond line has a recording or the intended web voice.

## Unchanged
- Help after wrong tries (short tap or hold, short swipe, wrong direction or spot, missed drop).
- Where a hand is no longer shown once the child has learned the action, that stays.
- Intro, success lines, sounds, sidebar and Continue behaviour.

## Code changes
Files: `NewModakSceneV7.jsx`, `FlowerJourneyGame2.jsx`, `GarlandGame3.jsx`, `PondSceneSimplifiedV4.jsx` and their CSS. No shared component or hook.

1. Switch: `?hints=two`. Without it everything behaves as now.
2. With the switch: reminder 1 at 7000 ms, reminder 2 at 7000 ms after the first line ends. No silent first stage.
3. Pond: add the two spoken reminders to its idle timer, which is visual only today.
4. After reminder 2, hands from waiting stop after 2 passes. Hands from wrong tries keep their current behaviour.
5. Run `npm run check:css`.

## Check first
- `FlowerJourneyGame2` and `GarlandGame3` (and their CSS) have uncommitted changes. Commit them before building, so the pilot can be undone cleanly.
- DECISIONS (2026-10-04) records a Garland final line, "Tap this flower." It is not in the code. Confirm which is intended.
- Mooshika: confirm reminders speak again after a touch and a stop, and what the third short tap does today.

## Checks before children see it
- [ ] Every step: reminder 1, reminder 2, then 60s of silence.
- [ ] Touch during a reminder: no overlap, no late reminder.
- [ ] Wrong tries behave as before.
- [ ] Sidebar, tab away, Continue and Play Again.
- [ ] Without the switch, nothing has changed.
- [ ] Real iPad.

## Test with children
6 to 8 children who have not played these scenes: half current, half pilot. The adult does not explain.

Record for each step: seconds to first real try, reminders heard before it (0, 1, 2), still stuck afterwards, asked an adult, annoyed by a reminder, finished.

Adopt if no more pilot children need an adult than current children and none is visibly annoyed. With this few children the result is a direction, not proof.

Nothing goes in DECISIONS.md until the result is in.

## Added: Tusk nest game (scene 3)
Same switch, in `BeatPlayerGame.jsx`. For each item: "Add the ... to the nest." at 7s with a hand, again 7s after that line with the full hand and the nest glow, then quiet. The glow stops pulsing after 3. Missed-drop help is unchanged. Checked in a desktop browser on the twig only (timing and glow); the other three items and the hand were not checked.

## Update after first iPad check (this replaces the 7s timing and Pond lines above)
- Reminder 1 at 10s after the instruction ends; reminder 2 8s after reminder 1 ends.
- An old reminder line can no longer shorten the next wait.
- Pond reminders: "Press and hold to move it." / "Gently move them aside." (mountain-pond-33 / -34, cut from -02 / -04; no TTS).
- Marsh: dotted path from the start through every spot (always on); hint clock stops at the last spot.
- Marsh reminders: "Drag to the next safe spot." (mountain-modak-49).

## Added: Shloka River, Mahakaya Rescue
Same switch and timing, clock starts when the instruction (or "Keep adding logs") ends. Log 1: "Drag the log into the water.", then "Put the log here." Logs 2-4: "Drag the next log.", then "Put the log here." A drag no longer clears the hint. Hand rules unchanged.

## Added: Shloka River, Suryakoti and Samaprabha
Same switch and timing; the clock starts when the intro ends. Each situation says its line twice: "Rub the glowing spot.", "Keep rubbing." / "Almost there!", "Press and hold on the shadow.", "Keep holding.", "Look for another part of the shadow." A brief touch no longer restarts the clock. Samaprabha "next part": pulse at reminder 1, exact area at reminder 2.

## Added: Shloka River, Nirvighnam and Kurumedeva
Same switch and timing; the clock waits for the intro, question or plank instruction to end. Rock: "Press and hold the rock to move it." (river-nirvighnam-28). Ask Elephant and Ask Monkey: the same line twice, no helper named or glowed (a wrong drop still glows). First plank: "toward the bridge", then "onto the glowing place"; planks 2-3: "toward the bridge" twice.

## Added: Shloka River, Sarvakaryeshu and Sarvada
- Sarvakaryeshu: wait = reminder 1 the short question, reminder 2 the "Think of" clue, then quiet. Waiting never shows the answer. 2+ wrong picks keep today's help (clue, then "Remember?" and the glow).
- Sarvada: reminder 1 = clue + broad glow, reminder 2 = clue + exact ring (the only help for a stuck child).
- New recordings: river-sarvakaryeshu-11/12/14/15/17/18/20/21. Questions cut from the card intros: -10, -16, -47.

