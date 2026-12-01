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

## Before launch (not testing)
- [ ] Decide on the uncommitted `openingModals.js` edit
- [ ] Merge staging → prod (819 commits) only after this sheet passes
- [ ] Supabase full check
- [ ] Payments (not started)
- [ ] Tablet listen: soft-wrong sound level, Vakratunda reunion chime
