# Launch Test Sheet — iPad + Phone (2026-11-30)

Test on the **staging Netlify preview**, with the browser cache ON (normal browsing).
Mark each line: ✅ pass · ❌ fail (write what you saw) · ⏭ skip

Devices: iPad (Safari) ☐ · iPhone (Safari) ☐ · Android phone (Chrome) ☐

---

## 1. Install + QR (never tested)
| # | Step | Expect | iPad | Phone | Notes |
|---|------|--------|------|-------|-------|
| 1.1 | Phone: tap "Send to iPad" | Email, share link, QR, copy link all shown | | | |
| 1.2 | Scan QR with iPad camera | Opens the app in Safari | | | |
| 1.3 | Copy link → paste on iPad | Opens the app | | | |
| 1.4 | Send by email → open on iPad | Link works | | | |
| 1.5 | iPad Safari install steps | Share button at TOP, "More" hint, Add to Home Screen matches screen | | | |
| 1.6 | Open link from WhatsApp | "Open in Safari first" step | | | |
| 1.7 | Open link from Google app | "Open in Safari first" step | | | |
| 1.8 | Android Chrome | Native install prompt | — | | |
| 1.9 | Android other browser | Add to Home Screen walkthrough | — | | |
| 1.10 | Launch from home-screen icon | Full screen, "Getting Ganesha ready" shows, Skip works | | | |

## 2. First launch + sign-in (Supabase)
| # | Step | Expect | iPad | Phone | Notes |
|---|------|--------|------|-------|-------|
| 2.1 | New profile | Welcome → device choice → Mooshika ride → intro story | | | |
| 2.2 | Intro story | Starts by itself, greeting VO, "How My Story Began" | | | |
| 2.3 | Sign in with Google | Returns to the name page | | | |
| 2.4 | Sign in with email | Email arrives, link returns to the name page | | | |
| 2.5 | Apple sign-in | "Coming soon" | | | |
| 2.6 | Close app, reopen | Progress and name kept | | | |

## 3. Voice (riskiest on iPad)
First run `docs/VOICE_MP3_CHECKLIST.html` (open it on the iPad itself; ticks save in that browser). It checks *whether* recorded voice plays on each device, tested in the Modak scene. It was written 2026-11-15, before Shloka, About Me, map/zone lines and Daily Dare were recorded, so those are covered by sections 3, 5 and 6 here instead.
| # | Step | Expect | iPad | Phone | Notes |
|---|------|--------|------|-------|-------|
| 3.1 | First line after opening | Plays, no silence | | | |
| 3.2 | Any scene | Recorded voice, not robot voice | | | |
| 3.3 | Sanskrit words | Chant-style recordings, pronounced right | | | |
| 3.4 | Phone on silent switch | Note what happens | | | |
| 3.5 | If voice fails | Open `/voice-test.html`, note results | | | |

## 4. Animations (GIF → WebP)
| # | Step | Expect | iPad | Phone | Notes |
|---|------|--------|------|-------|-------|
| 4.1 | Blinks / idle animals | Animate, rest ~2.5 s between loops | | | |
| 4.2 | "Play once" GIFs (Tusk animals, raft, fawn, turtle) | Stop after one play | | | |
| 4.3 | Any broken or blank image | None | | | |

## 5. Every scene — run all 13
For each: **P** play to the end · **A** Play Again restarts cleanly · **S** sidebar mid-line, line replays on close · **T** switch app and back · **H** idle → hints appear

| Zone | Scene | P | A | S | T | H | Notes |
|------|-------|---|---|---|---|---|-------|
| Symbol Mountain | 1 Modak | | | | | | |
| Symbol Mountain | 2 Pond (rock game, NEW) | | | | | | |
| Symbol Mountain | 3 Eyes / Ears / Tusk / Mandala | | | | | | |
| Symbol Mountain | 4 Sacred Assembly | | | | | | |
| Shloka River | Vakratunda | | | | | | |
| Shloka River | Mahakaya | | | | | | |
| Shloka River | Grove / Bank (Suryakoti, Samaprabha) | | | | | | |
| Shloka River | Nirvighnam / Kurumedeva | | | | | | |
| Shloka River | Finale | | | | | | |
| About Me Hut | Family Tree | | | | | | |
| About Me Hut | Favourite Food | | | | | | |
| About Me Hut | Dreams | | | | | | |
| About Me Hut | My Indian Story | | | | | | |

(Adjust scene names to what you see on the map.)

## 6. Newest work — extra care
| # | Step | Expect | iPad | Phone | Notes |
|---|------|--------|------|-------|-------|
| 6.1 | Pond: hold rock + swipe flowers on a small phone | Easy with a finger | | | |
| 6.2 | Kurumedeva: Elephant, Beaver plank, Monkey knot, reunion | Sizes look right, no stuck beat | | | |
| 6.3 | Daily Dare | New dares show; only dare-01 has recorded voice (rest robot voice, expected) | | | |
| 6.4 | Map popup word card + chant screen | Animated word GIFs | | | |
| 6.5 | Affirmation card | Tap anywhere closes, speaker top-right | | | |

## 7. Phone layout
| # | Step | Expect | Phone | Notes |
|---|------|--------|-------|-------|
| 7.1 | Portrait | Nothing cut off | | |
| 7.2 | Landscape | Nothing cut off | | |
| 7.3 | Buttons | Big enough for a child's finger | | |

## 8. Updates
| # | Step | Expect | iPad | Phone | Notes |
|---|------|--------|------|-------|-------|
| 8.1 | After a new deploy, reopen | Update banner, new version loads, no old images | | | |

---

## 9. iPad: orientation, tap/drag effects, read-along (added 2026-12-03)
To tick a box, change `[ ]` to `[x]`. For a failure write `FAIL:` and what you saw after the line.

Setup:
- [ ] Parent Dashboard → Settings shows version `a31a1ca6` or newer
- [ ] iPad Rotation Lock is OFF
- [ ] Tested in Safari
- [ ] Tested in Chrome
- [ ] Tested in the Home Screen app

### 9.1 Rotation
- [ ] Opening upright shows "Turn me sideways to play!" straight away, no flash of the app
- [ ] Rotate to landscape: screen goes, page fills the width, no white strip on the right
- [ ] Both landscape directions work
- [ ] Rotating back and forth quickly never leaves it stuck
- [ ] Taps don't reach the app under the rotate screen

### 9.2 Rotate screen on every part of the app
- [ ] Setup screens (splash, parent gate, name, avatar, install prompt)
- [ ] Map, Zone Welcome, Parent Dashboard
- [ ] A Symbol Mountain scene
- [ ] A Shloka River scene
- [ ] An About Me Hut scene
- [ ] Opening modal, completion modal, symbol card

### 9.3 Leave in landscape, return holding upright (then rotate: correct layout)
- [ ] Switch browser tab
- [ ] Switch to another app
- [ ] Home button / swipe home
- [ ] Lock screen, wait a minute, unlock
- [ ] Reverse: leave upright, return in landscape; rotate screen does not stay up

### 9.4 3-2-1 countdown on return (shows on top; voice, hints, timers wait)
- [ ] Opening modal
- [ ] Discovery card
- [ ] Completion modal
- [ ] Tusk rhythm game
- [ ] Pond
- [ ] A Shloka River game
- [ ] Return upright, then rotate: game not frozen (note whether the countdown was seen)

### 9.5 Rotating mid-action
- [ ] Rotate while dragging: nothing stays stuck or lifted
- [ ] Rotate while voice plays (note whether voice carries on behind the rotate screen)
- [ ] After rotating back, drop targets and tap spots line up with pictures

Split View / Slide Over (known limit, just note what happens):

### 9.6 Livelier taps (squish, bounce, gold ring)
- [ ] Map zone pictures (ring starts at the finger)
- [ ] Avatars, including Add Friend
- [ ] Zone Welcome buttons, scene cards, replay card
- [ ] Opening and completion modal buttons
- [ ] Locked zones show NO effect

### 9.7 Ordinary tap press
- [ ] Symbol Mountain tap objects
- [ ] Shloka River tap objects
- [ ] About Me Hut tap objects
- [ ] Big background areas don't squish

### 9.8 Drag (lift, grow, tilt, shadow)
- [ ] Modak: Mooshika
- [ ] Modak: garland flowers
- [ ] Tusk rhythm game
- [ ] Vakratunda
- [ ] Mahakaya
- [ ] Nirvighnam
- [ ] Kurumedeva
- [ ] Family Tree
- [ ] Other About Me Hut drag items (not fully checked; note any with no lift)

### 9.9 Press and hold (sink, throb, gold glow)
- [ ] Samaprabha: effect is on the thing you're meant to press
- [ ] Pond lotus
- [ ] Pond rock
- [ ] Modak: Mooshika
- [ ] Nirvighnam hold step
- [ ] Sliding the finger off ends the glow

### 9.10 Swipe (lean, slight grow)
- [ ] Modak flower journey bushes
- [ ] Pond reeds
- [ ] Nirvighnam swipe

### 9.11 Nothing breaks
- [ ] Nothing stays lifted, shrunk or glowing after letting go
- [ ] Mirrored pictures don't flip when touched (especially Nirvighnam)
- [ ] Objects don't jump; drops still land
- [ ] Second finger / resting palm leaves nothing stuck
- [ ] Leave the app mid-drag and return: nothing stuck
- [ ] Dragging is smooth, no lag

No tap effect expected yet: mandala petals, Suryakoti rubbing area.

### 9.12 Read-along (Mooshika card from a Mandala petal, tap the speaker)
- [ ] Gold word changes as you hear it (not before or after)
- [ ] "at a" lights up together
- [ ] Highlight clears when the line ends
- [ ] Tapping speaker again restarts cleanly, no overlapping voices
- [ ] Closing the card mid-line stops voice and highlight
- [ ] Switching apps mid-line and returning leaves no word stuck lit
- [ ] First play after opening the app is as well timed as the second

Read-along lead value from `/read-along-tuner.html` (now 0.12):

### Notes (browser, scene, what you did, what happened)
-

---

## Before launch (not testing)
- [ ] Decide on the uncommitted `openingModals.js` edit
- [ ] Merge staging → prod (819 commits) only after this sheet passes
- [ ] Supabase full check
- [ ] Payments (not started)
- [ ] Tablet listen: soft-wrong sound level, Vakratunda reunion chime
