# Polish backlog — needs JSX / data hooks (not CSS-only)

Raised 2026-12-02 during the "Map and onboarding" life pass. Not built yet; ask Madhurima before starting.

## 1. Opening modal (all scenes, `OpeningModal.jsx`)
- Show a small preview of the thing the child is about to do or learn (symbol / Sanskrit word / mini-demo) so the goal is visible before Play.

## 2. Closing modal (`SceneCompletionCelebration.jsx`)
- Show what was earned: the symbol / word learned as a card.
- Hut scenes: "show your family / your answer" recap (e.g. Family Tree, Food, Dreams).

## 3. Stamp / progress trail on the main map
- A stamp or footprint trail on the path for each finished scene/zone, so progress is visible on the map itself.
- Needs ProgressManager data wired into `CleanMapZone.jsx`.

## 4. End state: ALL zones finished, child returns to the main map
- Design the "everything done" moment: Ganesha cheer, confetti, a golden path / all labels glowing, a "Mastered" banner, plus a replay prompt.
- Today the map just looks like it always does once every zone is complete.
- Needs a check for all-zones-complete in `CleanMapZone.jsx` (see `PRIMARY_MAP_JOURNEY`, `isZoneDone`).

## Also open (not CSS)
- Locked-zone wobble is `:active` only; a persistent tap-reaction would need a state class in JSX.
- River ripple is baked into the background image; real water motion needs a separate overlay layer.
