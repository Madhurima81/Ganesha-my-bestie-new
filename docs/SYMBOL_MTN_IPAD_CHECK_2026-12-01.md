# Symbol Mountain - iPad check, 2026-12-01 changes

Test on the `staging` Netlify preview on a real iPad. Nothing below has been tested on a real iPad yet.
Mark each line PASS / FAIL / SKIP and note what you saw. Commits: 1d10efae, 81ff7437, 325d8411, de67bef7, a8a54ee8, ce8da2cf (see CHANGELOG 2026-12-01 e).

Tip: reload once before testing, and also test "Continue" (leave a scene mid-way, come back) and "Play Again" where noted.

## 1. Modak scene (Mooshika, Big Belly, Modak)
- [ ] Mooshika calm: when the voice says "Press and hold", the teaching hand appears on the word "Press" (not seconds later) and stays about 6 s.
- [ ] Big Belly: each of the 6 feelings emojis pops in with a small bounce on its own word (upset, sad, nervous, pleased, happy, excited), not early.
- [ ] Beats 2 and 3: open the side panel, Mooshika keeps blinking.
- [ ] A Belly / Modak reveal card open: Mooshika holds still behind it (intended).

## 2. Pond scene (Trunk, Lotus)
- [ ] Water reaches the lotus: the drooping brown bud lifts and turns gold (about 1.3 s), ends on the upright gold bud, no flash of the upright picture first.
- [ ] Press-and-hold on the bud: it opens into the full golden lotus (about 1.5 s) with the sparkle.
- [ ] The lotus sits on the mud where the old one did (slightly to the right is expected).
- [ ] Continue partway: shows the right still lotus, no animation.
- [ ] Play Again: both animations play again.

## 3. Forest Friends scene
### Eyes
- [ ] Wait 20-30 s without tapping: the intro ("Monkey is hungry...") plays ONCE, then only normal hints. No repeat every few seconds.
- [ ] Find the mango: Monkey's happy animation starts from its first frame.
- [ ] Find the feather: Peacock's happy animation starts from its first frame.
- [ ] Continue / Play Again: the happy animations play again.
### Ears
- [ ] Find the spring: the bush wiggles as it opens (about 0.5 s) and the spring glows softly.
- [ ] Find the grass: same for the grass bush.
- [ ] Elephant and Cow happy animations play from the start, also after Continue.
- [ ] Open the game already solved (Continue): bushes show open without wiggling.
### Tusk (check carefully - the nest bounce could not be triggered with a scripted drag)
- [ ] Drag each item into the nest: the nest dips and springs back with a small burst of gold sparkles.
- [ ] During the last item (the feather) the sad baby bird stays visible beside the nest.
- [ ] When the nest is done the happy bird shows in the same spot (face change only).
- [ ] Known: the bunny looks happy from the start until the bunny blink file arrives.

## 4. Final scene (Remember Ganesha's Symbols)
- [ ] Each symbol card: its animation plays from the start, including after Continue (the Belly card was the bug).
- [ ] Placing a symbol on Ganesha: a subtle sparkle burst (fewer, smaller than before), no glow.
- [ ] Ending: fireworks and orbiting symbols as before.

## 5. Shared parts
- [ ] Scene reveal cards ("Tap to collect"): animation plays each time, also for a symbol seen earlier.
- [ ] Mandala petal tap: card with picture, intro, lotus affirmation and one Daily Dare that changes each visit (TRY, then NOTICE, then REFLECT). Speaker reads intro, then "Say with me", then the dare.
- [ ] Mandala card is one line wide (640 px) and lined up.
- [ ] Sidebars and mandala: the symbol animation plays when each card opens.
- [ ] Opening-card icons show correctly (no blank icons).
- [ ] Parent Dashboard "For Parents": symbol cards on the left, purple heading bars, lavender affirmation with lotus, Daily Dare box with TRY / NOTICE / REFLECT, "Ask your child" with a speech bubble.
- [ ] Map: no Daily Dare pop-up appears.

## Known / not done
- Bunny blink: waiting for the file from Madhurima.
- Baby bird sad -> happy is still an instant face swap.
- Old pond lotus pictures (trunk-lotus-*-aligned, trunk-lotus-bloomed-new) are unused but still in the folder.
- A locked mandala petal also advances the Daily Dare rotation.
- Tagline / "About the Symbol" / "Parent Tip": waiting for Madhurima's text.

## Results / notes
(write what you saw here)
