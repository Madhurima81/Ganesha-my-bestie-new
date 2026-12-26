# GMB current-state audit summary (2026-12-26)

**Version:** `staging` at `02b487b2` (production not checked). Desktop browser only.
**Not covered:** real iPad or phone, and no sound was ever listened to. Many touches were simulated.

Codes: **I** works, **P** partial, **B** broken, **D** only documented, **U** not verified.

## Definitely working (I)
- Parent check, child handoff, profile and intro story (first-time flow, staging).
- Map, the three live zones (Modak Mountain, Shloka River, Lambodara Lodge) and "Coming soon" labels for Lotus Square and Tusk Treehouse.
- All 13 scenes have reached their completion screen at least once (see Modak scene 1 below).
- Continue: all 13 scenes keep their place (mini-games that restart by design: Shloka River 1 and 2). Modak 1-4 and all Shloka River and Lodge scenes used the app's own Continue button.
- Play Again: all 13 scenes start fresh when completion was forced. Played all the way through: Shloka River 4 and 5, Lodge 3.
- Parent Dashboard: discoveries list, sound switches, Reset progress (fixed, checked on staging), Delete all data (fixed, checked locally), add, rename and delete a child, Install steps, About, Copyright.
- Mandala: 8 symbol and 8 shloka petals light up and open their cards (local, test progress).
- Wrong taps in the Shloka River finale: no penalty, the right boat glows.
- Portrait phone shows a "Turn me sideways" screen.
- Landscape phone welcome screen: fixed locally, fits at 812x375 and 667x340 (emulated; not yet on staging).
- Privacy: no child data seen leaving the device. Cloud sync, sign-in and analytics are off.

## Partial (P)
- **Help and Terms show the text `[SUPPORT EMAIL]`.**
- **Privacy policy contact says "coming soon"** (`PRIVACY_EMAIL` is blank).
- Parent consent wording is still a draft. It only appears after sign-in, which is off.
- Send to iPad offers a QR code or link, not an email.
- Modak scene 1: the branch, marsh and garland steps have not been confirmed with a real finger.
- Website says ages 5-10; project notes say 5-12.
- Website says other experiences are "currently open"; in the app they unlock zone by zone.
- Website asks for feedback from first families; no way to give it was seen.
- Desktop website is a narrow phone-width column.
- Long blank pause before some completion cards (seen in Modak).

## Broken (B)
- Nothing known. The Shloka River 4 "Tap to keep going" button is fixed; on staging (`eec76b04`) a reward card left up for 40s raised no button.

## Only documented (D)
- Parent sign-in and saving to a parent account ("coming soon").
- Emailed link to iPad.
- Third idle hint (dropped on purpose; two levels only).
- Time With Ganesha (switched off).

## Unclear (U)
- All sound: voices, music, effects, and what the switches silence.
- Real touch: press-and-hold, drag, swipe.
- Microphone permission and playback.
- iPad layout, Home Screen install, offline use.
- Full run then Play Again for the other 10 scenes.
- Production site.

## To check on the iPad
1. Modak scene 1 to the end (branch, marsh, garland).
2. Shloka River 4: finish it, tap Play Again, look for "Tap to keep going".
3. Sound in each zone, including after closing the side bar.
4. Press-and-hold the rock in Shloka River 3.
5. Record, play back and refuse the microphone.
6. Portrait and landscape, installed and offline.
