# Modak Mountain: sound production sheet (draft for review, 2026-12-03)

Interactions and timings were read from `NewModakSceneV7.jsx`, `FlowerJourneyGame2.jsx` and `GarlandGame3.jsx`. Nothing here is built yet.

## The GMB sound identity (proposed)
- **Materials:** brass bell, wood, leaf, water, earth. No synth beeps, cartoon boings or arcade coins.
- **Silence is part of it.** No new background ambience. Every sound answers something the child did.
- **Bells are rare and mean "something good happened".** Never use a bell for a pickup, a step or a miss.
- **A miss is never punished.** Soft natural movement sounds only.

## Shared rules
**Intensity** (relative to Ganesha's voice, to be set by ear on the iPad):
- **Whisper:** felt more than heard (pickups, drags, returns).
- **Soft:** clear but small (actions that work).
- **Moment:** the loudest effect, still below the voice (completions).

**While Ganesha is speaking**
- Whisper sounds are skipped. Soft sounds play lower. Moment sounds wait until the line ends, unless the picture moment cannot wait, then they play lower.
- Nothing plays over a Sanskrit syllable or word (existing locked rule).
- **Build gap:** the shared engine lowers effects during speech only for lines played through `useVoiceGuidance`. Flower Journey and Garland play their own voice clips, so they must be wired to tell the engine when a line starts and ends.

**Always**
- The parent "Sound effects" switch turns everything off.
- Sidebar open, app hidden or leaving the scene: loops stop at once and nothing is replayed later.
- Continue or replaying a finished state plays no action sounds.
- Idle hints stay silent (existing locked rule).

## Beat 1: Calm Mooshika (press and hold, 1.6 s)

### M1. Holding Mooshika
1. **Child:** presses Mooshika; he settles as the ring fills.
2. **Feel:** a breath slowing down. Warm, round, calming.
3. **Type:** designed from a recording (singing bowl, softly swelling).
4. **Length / intensity:** up to 1.6 s / whisper rising to soft.
5. **Start / stop:** starts after about 0.3 s of holding (so a tap makes no hum). Stops with a 0.15 s fade on lift or when the finger slides off.
6. **Repeat:** starts from the beginning each time. Repeated quick taps stay silent apart from the existing voice line.
7. **Speaking:** the child's touch already stops the current line. If a line starts during the hold, the hum drops to whisper.

### M2. Mooshika settles
1. **Child:** completes the hold; thumbs-up and sparkle.
2. **Feel:** a gentle "yes". One soft exhale of light.
3. **Type:** **already in the app** (`revealBloom` when the reveal card appears). DECIDED 2026-12-09: the `discovery` sparkle is removed, bloom only.
4. **Length / intensity:** as now / moment.
5. **Start / stop:** on completion. The hum resolves into it.
6. **Repeat:** once.
7. **Speaking:** existing behaviour.

## Beat 2: Bush (swipe left to right)

### B1. Swipe that opens the bush
1. **Child:** swipes; the bush parts and shows 2 flowers.
2. **Feel:** a hand through fresh leaves. Light, green, quick. Not footsteps on dry leaves.
3. **Type:** recording.
4. **Length / intensity:** 0.6-0.8 s / soft.
5. **Start / stop:** on release, as the bush opens. Plays out.
6. **Repeat:** once.
7. **Speaking:** the success line follows; the rustle plays lower and is finished before the line's key words.

### B2. Swipe that does not work (too short or wrong way)
1. **Child:** the bush springs back.
2. **Feel:** the same leaves, smaller. "Not yet", never "wrong".
3. **Type:** recording (shorter, quieter cut of B1).
4. **Length / intensity:** 0.3 s / whisper.
5. **Start / stop:** with the spring-back (0.65 s animation).
6. **Repeat:** every genuine swipe, with slight pitch change; no more than one per 0.5 s. A tap under 15 px is silent.
7. **Speaking:** skipped.

## Beat 3: Branch (pull down, hold 0.9 s)

### R1. Pulling the branch
1. **Child:** drags the flowering branch down.
2. **Feel:** a living twig bending. Never a crack or a break.
3. **Type:** recording, layered with a few leaf ticks.
4. **Length / intensity:** short ticks as the pull deepens (about 35% and 70%) / whisper. No continuous creak.
5. **Start / stop:** only while moving down.
6. **Repeat:** each tick once per pull; reset on release.
7. **Speaking:** skipped.

### R2. Holding it down
1. **Child:** keeps it pulled while it fills.
2. **Feel:** the same warm hum as M1, so "holding" always sounds alike.
3. **Type:** same sound as M1.
4. **Length / intensity:** 0.9 s / whisper to soft.
5. **Start / stop:** starts at the full pull (72%). Stops if the pull drops below 55% or the finger lifts.
6. **Repeat:** from the start.
7. **Speaking:** whisper.

### R3. Flowers come free, or released too early
1. **Child:** success releases 2 flowers; an early release springs the branch back.
2. **Feel:** success: a leafy spring and flutter. Early: a small soft swish.
3. **Type:** recording.
4. **Length / intensity:** 0.5 s soft / 0.25 s whisper.
5. **Start / stop:** with the branch movement.
6. **Repeat:** success once; early release each time, varied.
7. **Speaking:** success plays lower; early release is skipped.

## Collecting flowers (all three beats)

### F1. Flower flies to the basket
1. **Child:** watches each flower fly (0.9 s) and the count go up.
2. **Feel:** the same tiny pooja bell every time. Familiar and calm; progress is shown by the count on screen.
3. **Type:** one recording.
4. **Length / intensity:** 0.5 s / soft.
5. **Start / stop:** when the flower **lands**, as the count changes.
6. **Repeat:** the same sound for each of the 6 flowers (no pitch steps). Two flowers must land at least 0.25 s apart.
7. **Speaking:** plays lower. This is the one small sound that is kept during speech, because it is the reward.

## Beat 4: Marsh (drag Mooshika across 4 safe spots)

### S1. Pick up Mooshika / carry
1. **Child:** drags him towards the next spot.
2. **Feel:** a very small lift. The journey itself is silent.
3. **Type:** recording (soft pluck or cloth).
4. **Length / intensity:** 0.15 s / whisper.
5. **Start / stop:** once at pickup. No drag loop.
6. **Repeat:** each pickup, varied.
7. **Speaking:** skipped.

### S2. Lands on a safe spot
1. **Child:** releases on the spot; he hops there.
2. **Feel:** a light landing on a smooth stone. Round, not sharp.
3. **Type:** recording (two pebbles), layered with a faint earth thud.
4. **Length / intensity:** 0.25 s / soft.
5. **Start / stop:** on a correct drop.
6. **Repeat:** 4 times, each slightly different. Spots 3 and 4 also free a flower: the F1 bell follows after the landing.
7. **Speaking:** plays lower.

### S3. Misses and slips
1. **Child:** he slips and returns to the last spot.
2. **Feel:** a gentle squish, a little funny, never scary.
3. **Type:** recording (wet soil).
4. **Length / intensity:** 0.35 s / whisper.
5. **Start / stop:** with the slip.
6. **Repeat:** each time; if three in a row, drop to barely audible so it does not become the game.
7. **Speaking:** skipped.

The wobble after the second jump stays voice and picture only.

## Beat 5: Garland (tap 6 flowers)

### G1. Tap a flower
1. **Child:** taps; the flower flies to the thread (0.65 s).
2. **Feel:** a soft lift off the table.
3. **Type:** recording (flower or stem pluck).
4. **Length / intensity:** 0.15 s / whisper.
5. **Start / stop:** on the tap.
6. **Repeat:** each of 6, varied. Taps while one is flying are ignored and silent.
7. **Speaking:** skipped.

### G2. Flower joins the garland
1. **Child:** the flower settles in its place.
2. **Feel:** a small bead-like "tick", like threading.
3. **Type:** recording (wooden beads or glass bangles).
4. **Length / intensity:** 0.2 s / soft. **No bell here**, so G3 stays special.
5. **Start / stop:** on arrival.
6. **Repeat:** 6 times, rising very slightly.
7. **Speaking:** plays lower.

### G3. Garland complete
1. **Child:** the six flowers become one garland.
2. **Feel:** two or three small bells, a shimmer of pride.
3. **Type:** layered (small bells plus a soft leaf swish).
4. **Length / intensity:** 1.5-2 s / moment.
5. **Start / stop:** as the finished garland appears; let it ring out.
6. **Repeat:** once. Not on Continue into a ready garland.
7. **Speaking:** the "ready" line starts right after, so begin it before the line and let the tail fade under it.

## Beat 6: Carry the garland to Ganesha

### C1. Pick up and carry
1. **Child:** drags the garland.
2. **Feel:** flowers moving together, one soft rustle.
3. **Type:** recording.
4. **Length / intensity:** 0.3 s / whisper.
5. **Start / stop:** once at pickup. No drag loop.
6. **Repeat:** each pickup.
7. **Speaking:** skipped.

### C2. Drop that misses
1. **Child:** the garland glides back.
2. **Feel:** a soft swish home. No error sound.
3. **Type:** recording (cloth).
4. **Length / intensity:** 0.3 s / whisper.
5. **Start / stop:** with the return.
6. **Repeat:** each real drag; a tap is silent.
7. **Speaking:** skipped.

### C3. Garland reaches Ganesha
1. **Child:** Ganesha receives it. The most important sound in the scene.
2. **Feel:** one deep, warm temple bell with a long calm ring. Reverent, not a game win.
3. **Type:** recording, optionally with a very soft garland rustle under the strike.
4. **Length / intensity:** 2.5-3 s / moment.
5. **Start / stop:** on the drop. Rings out fully.
6. **Repeat:** once.
7. **Speaking:** the "offered" line starts at the same moment today. Proposal: strike first, voice about 0.6 s later.

### C4. Golden modak glows
1. **Child:** sees the modak above Mooshika (1.1 s after the drop).
2. **Feel:** nothing new. C3 is still ringing, and quiet makes it special.
3. **Type:** silent. 4-7: not needed.

## Already in the app (keep, review by ear)
- Symbol reveal cards: `revealBloom`.
- Scene completion: `transition`, plus the scene's celebration sound.

## Recording list

| Name | Used by | Current draft |
|---|---|---|
| hold-hum | M1, R2 | bowl clip (to judge) |
| bush | B1, B2 | footsteps in dry leaves: likely replace |
| twig-bend, leaf-flutter | R1, R3 | broken twigs: likely replace |
| flower-bell | F1 | small bell clip |
| pickup | S1, G1 | missing |
| stone-land | S2 | gavel: likely replace |
| mud | S3 | footsteps in mud (to judge) |
| bead-tick | G2 | missing |
| garland-bells | G3 | small bell clip |
| garland-rustle | C1, C2, C3 | missing |
| temple-bell | C3 | bell clip (to judge) |

## Decisions needed
1. DECIDED (Madhurima, 2026-12-03): the same flower bell every time, not rising.
2. PRINCIPLE (Madhurima, 2026-12-09): sounds belong to the moment of the ACTION (flower landing in the basket, garland dropped), not to voice lines. Where a voice line plays, no sound is added for it. Anything that would land on top of a voice line is skipped or moved to the action moment.
3. ONE SOUND PER ACTION (Madhurima, 2026-12-09). A hold is one action and its result is the next; a recording layered into one finished sound counts as one. Never two sounds stacked on the same moment.
4. C3 and M2 to be re-checked against that principle (voice timing is not changed to fit a sound).

## Build order after approval
1. Shared engine: new sound roles, a start/stop hold sound, and the speech signal from Flower Journey and Garland.
2. Collection and completion sounds (F1, G3, C3), then listen on the iPad.
3. The action sounds, then the whisper sounds. Cut any that feel like noise.
