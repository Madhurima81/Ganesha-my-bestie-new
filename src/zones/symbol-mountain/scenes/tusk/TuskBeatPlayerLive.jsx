import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './TuskNestSettle.css';
import BeatPlayerGame from '../../../../lib/beatPlayer/BeatPlayerGame';
import useAppVisibility from '../../../../lib/hooks/useAppVisibility';
import { getTuskNestFlow } from './tuskNestFlowSelect';
import { sfx } from '../../../../lib/audio/sfx';
import './TuskPathGame.css'; // reuse the existing stage/background sizing rules

// Shared animal idle art (same source used by Eyes/Ears games)
// Idle animals blink (2.5 s rest between blinks); same size/position as the old still pictures. The elephant has no blink yet.
import monkeyIdle from './assets/images-opt/tusk-margin35/monkey-blink.webp';
import cowIdle from './assets/images-opt/tusk-margin35/cow-blink.webp';
import elephantIdle from './assets/images-opt/tusk-margin35/elephant-blink.webp';
import peacockIdle from './assets/images-opt/tusk-margin35/peacock-blink.webp';
import bunnyHelping from './assets/images-opt/margin35/success-gifs/bunny_helping-anim.webp'; // happy: only once the nest is complete
import bunnyBlink from './assets/images-opt/tusk-margin35/bunny-blink.webp'; // calm blink (2.5 s rest) while the nest is being built
import bgImg from './assets/images/tusk-giving/symbol_mountain_3_bg.webp';

// Nest-rebuild items — the four imperfect-but-useful things each animal
// keeps beside it, dragged into the nest one at a time.
import brokenTwig from './assets/images-opt/tusk-margin35/tusk-nest/broken-twig.webp';
import grassBundle from './assets/images-opt/tusk-margin35/tusk-nest/grass-bundle.webp';
import tornLeaf from './assets/images-opt/tusk-margin35/tusk-nest/leaf.webp';
import bentFeather from './assets/images-opt/tusk-margin35/tusk-nest/feather.webp';
import nest0 from './assets/images-opt/tusk-margin35/tusk-nest/nest-0.webp';
import nest1 from './assets/images-opt/tusk-margin35/tusk-nest/nest-1.webp';
import nest2 from './assets/images-opt/tusk-margin35/tusk-nest/nest-2.webp';
import nest3 from './assets/images-opt/tusk-margin35/tusk-nest/nest-3.webp';
import nest4 from './assets/images-opt/tusk-margin35/tusk-nest/nest-4.webp';
import babyBirdSad from './assets/images-opt/tusk-margin35/tusk-nest/baby-bird-sad.webp';
import babyBirdHappy from './assets/images-opt/tusk-margin35/tusk-nest/baby-bird-happy.webp';

const ASSET_MAP = {
  'monkey-idle': monkeyIdle,
  'cow-idle': cowIdle,
  'elephant-idle': elephantIdle,
  'peacock-idle': peacockIdle,
  'bunny-helping': bunnyHelping,
  'bunny-blink': bunnyBlink,
  'broken-twig': brokenTwig,
  'grass-bundle': grassBundle,
  'leaf': tornLeaf,
  'feather': bentFeather,
  'nest-0': nest0,
  'nest-1': nest1,
  'nest-2': nest2,
  'nest-3': nest3,
  'nest-4': nest4,
  'baby-bird-sad': babyBirdSad,
  'baby-bird-happy': babyBirdHappy,
};

const NEST_SOUNDS = ['nestTwig', 'nestGrass', 'nestLeaf', 'nestFeather']; // beat order
const NEST_MOVE_MS = 400;

// Tusk game — Bunny's baby bird lost its nest. Monkey, cow, elephant, and
// peacock each keep one imperfect-but-useful thing beside them (a broken
// twig, short grass, a torn leaf, a bent feather); the child drags each one
// into the nest, which rebuilds visibly (nest-0 through nest-4) until the
// baby bird settles in and Bunny is happy. Replaces the earlier "give Bunny
// something it likes" flow (mango/water/grass/feather), which read as
// generosity rather than the tusk's "broken things can still help" meaning.
// See tuskNestFlow.json for the beat-by-beat story and VO.
function TuskBeatPlayerLive({ isActive = true, isAudioOn = true, onGameComplete, className = '', isPaused: isSidebarPaused = false, initialBeat = 0, onBeatComplete, initialSuccessDone = 0, onBeatSuccessDone }) {
  // Continue: beats already finished (0-4) in an earlier visit. Read once at mount.
  const [startBeat] = useState(initialBeat);
  // Beats whose reaction line had finished: if the last solved beat's line had finished, resume at the
  // NEXT beat's start; otherwise replay that beat's reaction (its 'after' state) first.
  const [startSuccess] = useState(initialSuccessDone);
  const resumeAtNextBeat = startBeat > 0 && startSuccess >= startBeat;
  // Paused by the tab being hidden OR by the sidebar being open (a true pause either way).
  const [tabPaused, setTabPaused] = useState(false);
  useAppVisibility(
    () => setTabPaused(true),
    () => setTabPaused(false)
  );
  const isPaused = tabPaused || isSidebarPaused;
  // iPad/desktop and phone have separate item layouts (see tuskNestFlowSelect.js).
  const [flowJson] = useState(getTuskNestFlow);

  // Nest "settle": each time an item is placed (a beat completes) the nest dips and springs
  // back with a few sparkles, so the nest visibly gets fuller (PoseImage already crossfades
  // nest-N -> nest-N+1). `settle` alternates a/b so the CSS animation restarts every time.
  const [settle, setSettle] = useState(null);
  const nestPos = useMemo(() => {
    const nest = flowJson?.beats?.['0']?.before?.items?.find((it) => it.gameKey === 'nestSprite');
    return nest ? { left: `${nest.x}%`, top: `${nest.y}%` } : null;
  }, [flowJson]);
  const settleTimer = useRef(null);
  const soundTimer = useRef(null);
  useEffect(() => { sfx.preload(NEST_SOUNDS); }, []); // each plays once: an unloaded sound is silent
  useEffect(() => () => { clearTimeout(settleTimer.current); clearTimeout(soundTimer.current); }, []);
  const handleBeatComplete = useCallback((...args) => {
    // args[0] = items placed so far. The sound waits for the item's glide into the nest (movementMs).
    soundTimer.current = setTimeout(() => sfx.play(NEST_SOUNDS[args[0] - 1]), NEST_MOVE_MS);
    setSettle((s) => (s === 'a' ? 'b' : 'a'));
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => setSettle(null), 1100);
    onBeatComplete?.(...args);
  }, [onBeatComplete]);

  return (
    <div className={`tusk-giving-game ${className}${settle ? ` tusk-nest-settle-${settle}` : ''}`}>
      <img className="tusk-bg" src={bgImg} alt="" />
      {settle && nestPos && (
        <div key={settle} className="tusk-nest-sparkles" style={nestPos} aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((n) => <span key={n} className={`tusk-nest-sparkle tusk-nest-sparkle--${n}`}>✦</span>)}
        </div>
      )}
      <BeatPlayerGame
        flowJson={flowJson}
        assetMap={ASSET_MAP}
        isActive={isActive}
        isAudioOn={isAudioOn}
        isPaused={isPaused}
        autoAdvanceMs={650}
        movementMs={NEST_MOVE_MS}
        reactionPauseMs={550}
        onComplete={onGameComplete}
        initialBeatPos={startBeat > 0 ? (resumeAtNextBeat ? startBeat : startBeat - 1) : 0}
        initialStateName={startBeat > 0 && !resumeAtNextBeat ? 'after' : 'before'}
        onBeatComplete={handleBeatComplete}
        onBeatSuccessDone={onBeatSuccessDone}
      />
    </div>
  );
}

export default TuskBeatPlayerLive;
