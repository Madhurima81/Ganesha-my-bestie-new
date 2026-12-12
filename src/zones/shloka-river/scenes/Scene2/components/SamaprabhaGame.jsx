import PoseImage, { preparePose, usePreloadPoses } from '../../../../../lib/components/animation/PoseImage';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import SyllableHighlight from '../../../shared/SyllableHighlight';
import GestureDemo from '../../../../../lib/components/feedback/GestureDemo';
import { holdWhile } from '../../../../../lib/utils/pressFeel';
import useRepeatedHintCycle from '../../../../../lib/hooks/useRepeatedHintCycle';
import { HINT_PILOT, PILOT_FIRST_MS, PILOT_GAP_MS } from '../../../../../lib/utils/hintPilot';
import useWarmSanskritAudio from '../../../../../lib/hooks/useWarmSanskritAudio';
import usePausableTimers from '../../../../../lib/hooks/usePausableTimers';
import './SamaprabhaGame.css';
import { sfx } from '../../../../../lib/audio/sfx';
import '../../../shared/SyllableBubble.css';

import bgImg from '../assets/images/Samaprabha/samaprabha-bg.webp';
import fawnWorriedImg from '../assets/images-opt/Samaprabha/fawn-worried-blink.webp'; // worried fawn, blinks (2.5 s rest)
import fawnHappyImg from '../assets/images/Samaprabha/fawn-happy.webp';
import fawnWalkImg from '../assets/images-opt/Samaprabha/fawn-walk-anim.webp';
import branchImg from '../assets/images-opt/Samaprabha/reveal-branch-new-opt.webp';
import reedsLeavesImg from '../assets/images-opt/Samaprabha/reveal-reeds-leaves-opt.webp';
import stumpImg from '../assets/images-opt/Samaprabha/reveal-stump-opt.webp';
import rocksGrassImg from '../assets/images-opt/Samaprabha/reveal-rock-new-opt.webp';
import shadowBranchImg from '../assets/images/Samaprabha/shadow-branch-opt.webp';
import shadowReedImg from '../assets/images/Samaprabha/shadow-reed-opt.webp';
import shadowStumpImg from '../assets/images-opt/Samaprabha/shadow-stump-opt.webp';
import shadowLeavesImg from '../assets/images/Samaprabha/shadow-leaves-opt.webp';
import useNoLongPressMenu from '../../../../../lib/hooks/useNoLongPressMenu';

const SYLLABLES = ['Sa', 'ma', 'pra', 'bha'];
const AUDIO = { syllables: ['sa', 'ma', 'pra', 'bha'] };
const FAWN_WALK_DELAY_AFTER_SUCCESS_MS = 1500; // happy fawn stays this long after the success line starts, then walks off
const HOLD_MS = 1150;
// Same forgiving-release feel as the Pond lotus/rock hold: releasing early shrinks the ring at 2x
// speed, re-pressing within the grace window resumes from where it was, after that it resets.
const HOLD_DECAY_MULTIPLIER = 2;
const HOLD_RESET_GRACE_MS = 1000;
// Ring progress at which the child counts as "found this clue's area" / "has learned to hold".
const HELD_CLUE_PROGRESS = 0.1;
const LEARNED_HOLD_PROGRESS = 0.22;
const NEVER_MS = 3600000; // hint level that must not fire
const HINT_VO = {
  teach: 'scene11_sama_hint',
  find: 'scene11_sama_hint_find',
  keep: 'scene11_sama_hint_keep',
};

// Static metadata for each clue (id/label/art) -- positions live in
// SAMA_DEFAULT_LAYOUT below so they can be tuned via the Layout Debug panel.
const CLUE_META = [
  { id: 'branch', label: 'branch', img: branchImg, shadowImg: shadowBranchImg, shadowPieceKey: 'branch', hintW: 18, hintH: 20, revealVo: 'scene11_sama_reveal_branch' },
  { id: 'reeds-leaves', label: 'reeds and leaves', img: reedsLeavesImg, shadowImg: shadowReedImg, shadowPieceKey: 'reeds', hintW: 18, hintH: 24, revealVo: 'scene11_sama_reveal_reeds' },
  { id: 'stump', label: 'stump', img: stumpImg, shadowImg: shadowStumpImg, shadowPieceKey: 'stump', hintW: 19, hintH: 21, revealVo: 'scene11_sama_reveal_stump' },
  { id: 'rocks', label: 'rocks and grass', img: rocksGrassImg, shadowImg: shadowLeavesImg, shadowPieceKey: 'rocks', hintW: 21, hintH: 17, revealVo: 'scene11_sama_reveal_rocks' },
];

const SAMA_DEFAULT_LAYOUT = {
  fawnStart: { l: 20, t: 69, w: 11, flip: 1 },
  fawnWalk: { l: 12.952856684840002, t: 45.947287246765875, w: 8.7, flip: 1 },
  shadowPieces: {
    // rx/ry is the hold-target hit-zone the child actually shines the
    // light on — the shadow IS the interaction target now. hitOffsetX/Y
    // nudges the hit-zone center away from the shadow's own l/t, in case
    // the shadow art isn't visually centered in its bounding box.
    branch: { l: 56.162004692609926, t: 56.550715519831726, w: 31.5, rotate: -45, scaleX: 0.88, scaleY: 0.7, skewX: 30, rx: 5, ry: 6, hitOffsetX: 0, hitOffsetY: 0 },
    reeds: { l: 50.32827244248501, t: 56.82613975123355, w: 28, rotate: 0, scaleX: 0.96, scaleY: 1.02, skewX: 25, rx: 5, ry: 6, hitOffsetX: 0, hitOffsetY: 0 },
    stump: { l: 53.591204798498815, t: 66.87873500561425, w: 28, rotate: 0, scaleX: 1.22, scaleY: 1.48, skewX: 0, rx: 5, ry: 6, hitOffsetX: 0, hitOffsetY: 0 },
    rocks: { l: 54.975478593693225, t: 74.45261101973685, w: 28, rotate: 0, scaleX: 1.48, scaleY: 1, skewX: 0, rx: 5, ry: 6, hitOffsetX: 0, hitOffsetY: 0 },
  },
  // Bank display objects — purely visual placement, no interaction target.
  clues: [
    { cx: 70.49913628156796, cy: 34.79302595501487, w: 27.5, rotate: 18.5, scaleX: 1, scaleY: 1, skewX: 0 },
    { cx: 79.39804432003997, cy: 49.38996349751708, w: 28, rotate: 0, scaleX: 0.96, scaleY: 1.02, skewX: 0 },
    { cx: 76.92612049191497, cy: 52.28181290723052, w: 28, rotate: 0, scaleX: 1.22, scaleY: 1.48, skewX: 0 },
    { cx: 90.96662831860918, cy: 52.28181290723052, w: 28, rotate: 0, scaleX: 0.92, scaleY: 0.7, skewX: 0 },
  ],
};

const SHADOW_PIECE_KEYS = ['branch', 'reeds', 'stump', 'rocks'];

const SAMA_DEBUG_STORAGE_KEY = 'shloka_samaprabha_layout_debug_v1';

const DEBUG_PHASE_OPTIONS = [
  { value: 0, label: 'Start (worried)' },
  { value: 1, label: 'After Clue 1' },
  { value: 2, label: 'After Clue 2' },
  { value: 3, label: 'After Clue 3' },
  { value: 4, label: 'All Revealed (relieved)' },
  { value: 5, label: 'Walking' },
  { value: 6, label: 'Done' },
];

const SAMA_DEBUG_FIELD_RANGE = {
  rx: { min: 1, max: 30, step: 0.1 },
  ry: { min: 1, max: 30, step: 0.1 },
  w: { min: 10, max: 60, step: 0.5 },
  rotate: { min: -45, max: 45, step: 0.5 },
  flip: { min: -1, max: 1, step: 2 },
  scaleX: { min: 0.3, max: 2, step: 0.02 },
  scaleY: { min: 0.3, max: 2, step: 0.02 },
  skewX: { min: -30, max: 30, step: 0.5 },
  hitOffsetX: { min: -20, max: 20, step: 0.1 },
  hitOffsetY: { min: -20, max: 20, step: 0.1 },
};

const samaDebugOptions = [
  { type: 'object', key: 'fawnStart', label: 'Fawn Start', fields: ['l', 't', 'w', 'flip'] },
  { type: 'object', key: 'fawnWalk', label: 'Fawn Walk Target', fields: ['l', 't', 'w', 'flip'] },
  { type: 'shadowPiece', pieceKey: 'branch', key: 'shadowPiece-branch', label: 'Shadow: Branch', preview: 'shadow', fields: ['l', 't', 'w', 'rotate', 'scaleX', 'scaleY', 'skewX', 'rx', 'ry', 'hitOffsetX', 'hitOffsetY'] },
  { type: 'shadowPiece', pieceKey: 'reeds', key: 'shadowPiece-reeds', label: 'Shadow: Reeds', preview: 'shadow', fields: ['l', 't', 'w', 'rotate', 'scaleX', 'scaleY', 'skewX', 'rx', 'ry', 'hitOffsetX', 'hitOffsetY'] },
  { type: 'shadowPiece', pieceKey: 'stump', key: 'shadowPiece-stump', label: 'Shadow: Stump', preview: 'shadow', fields: ['l', 't', 'w', 'rotate', 'scaleX', 'scaleY', 'skewX', 'rx', 'ry', 'hitOffsetX', 'hitOffsetY'] },
  { type: 'shadowPiece', pieceKey: 'rocks', key: 'shadowPiece-rocks', label: 'Shadow: Rock', preview: 'shadow', fields: ['l', 't', 'w', 'rotate', 'scaleX', 'scaleY', 'skewX', 'rx', 'ry', 'hitOffsetX', 'hitOffsetY'] },
  { type: 'clue', index: 0, key: 'clue-0', label: 'Object: Branch', fields: ['cx', 'cy', 'w', 'rotate', 'scaleX', 'scaleY', 'skewX'] },
  { type: 'clue', index: 1, key: 'clue-1', label: 'Object: Reeds/Leaves', fields: ['cx', 'cy', 'w', 'rotate', 'scaleX', 'scaleY', 'skewX'] },
  { type: 'clue', index: 2, key: 'clue-2', label: 'Object: Stump', fields: ['cx', 'cy', 'w', 'rotate', 'scaleX', 'scaleY', 'skewX'] },
  { type: 'clue', index: 3, key: 'clue-3', label: 'Object: Rocks', fields: ['cx', 'cy', 'w', 'rotate', 'scaleX', 'scaleY', 'skewX'] },
];

const getDebugEnabled = () => {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.has('debug')
    || window.location.pathname.includes('/dev/game-test')
    || window.location.pathname.includes('game-test');
};

const cloneLayout = (layout) => JSON.parse(JSON.stringify(layout));
const createDefaultLayout = () => cloneLayout(SAMA_DEFAULT_LAYOUT);

const loadDebugLayout = () => {
  const fallback = createDefaultLayout();
  if (!getDebugEnabled()) return fallback;

  try {
    const saved = window.localStorage.getItem(SAMA_DEBUG_STORAGE_KEY);
    if (!saved) return fallback;

    const parsed = JSON.parse(saved);
    return {
      ...fallback,
      ...parsed,
      fawnStart: { ...fallback.fawnStart, ...parsed.fawnStart },
      fawnWalk: { ...fallback.fawnWalk, ...parsed.fawnWalk },
      shadowPieces: {
        branch: { ...fallback.shadowPieces.branch, ...parsed.shadowPieces?.branch },
        reeds: { ...fallback.shadowPieces.reeds, ...parsed.shadowPieces?.reeds },
        stump: { ...fallback.shadowPieces.stump, ...parsed.shadowPieces?.stump },
        rocks: { ...fallback.shadowPieces.rocks, ...parsed.shadowPieces?.rocks },
      },
      clues: fallback.clues.map((clue, index) => ({
        ...clue,
        ...(parsed.clues?.[index] || {}),
      })),
    };
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn('Unable to load Samaprabha layout debug values:', error);
    }
    return fallback;
  }
};

const START_BEAM = { x: 31, y: 57 };

const SHOW_HIT_ZONES = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('hitzones');

// Phone landscape only (same query the rest of the app uses): the hold zone is a % of the stage,
// so on a short screen its height fell to ~47px at 852x393. Grow it to a >=62px touch target.
const PHONE_MQ = '(orientation: landscape) and (max-height: 500px) and (max-width: 1023px)';
const PHONE_MIN_HIT_HALF_PX = 31;
function withPhoneMinHit(rx, ry) {
  if (typeof window === 'undefined' || !window.matchMedia?.(PHONE_MQ).matches) return { rx, ry };
  return {
    rx: Math.max(rx, (PHONE_MIN_HIT_HALF_PX / window.innerWidth) * 100),
    ry: Math.max(ry, (PHONE_MIN_HIT_HALF_PX / window.innerHeight) * 100),
  };
}

function pointInsideClue(point, clue) {
  if (!clue) return false;
  const dx = (point.x - clue.cx) / clue.rx;
  const dy = (point.y - clue.cy) / clue.ry;
  return dx * dx + dy * dy <= 1;
}

function Animal({ animalState, style }) {
  // Worried (blinking) until the game is done; then the happy GIF plays once (relieved -> walking keeps the same
  // file, so it is not restarted) and rests on its last frame.
  const src =
    animalState === 'walking' || animalState === 'relieved'
      ? fawnWalkImg
      : animalState === 'worried' || animalState === 'curious'
        ? fawnWorriedImg
        : fawnHappyImg;

  return (
    <div className={`sama-animal is-${animalState}`} style={style} aria-hidden="true">
      <PoseImage src={src} alt="" draggable={false} />
    </div>
  );
}

function TruthLayer({ clue, isRevealed, isBeingSeen, isNew }) {
  return (
    <img
      className={[
        'sama-truth-layer',
        `sama-truth-${clue.id}`,
        isRevealed ? 'is-revealed' : '',
        isBeingSeen ? 'is-being-seen' : '',
        isNew ? 'is-new' : '',
      ].filter(Boolean).join(' ')}
      src={clue.img}
      alt=""
      draggable={false}
    />
  );
}

const POSE_ASSETS = [
  bgImg,
  fawnWorriedImg,
  fawnHappyImg,
  fawnWalkImg,
  branchImg,
  reedsLeavesImg,
  stumpImg,
  rocksGrassImg,
  shadowBranchImg,
  shadowReedImg,
  shadowStumpImg,
  shadowLeavesImg,
];

const NO_PRELOAD_IMAGES = [];

export default function SamaprabhaGame({
  isActive = false,
  warmImages = false,
  introComplete = true,
  introVoStarted = true,
  hideElements = false,
  onMicroWin = () => {},
  onPhaseComplete = () => {},
  onGameComplete = () => {},
  onFirstInteraction = () => {},
  // Resume (Continue): clues already revealed (0-4) and whether that clue's line (+ the follow-up on clue 1) finished.
  // Applied only when the game mounts active. A half-filled hold is never saved: it restarts empty.
  initialClues = 0,
  initialClueVoDone = true,
  // Fired with the revealed-clue count at each hold, and with that count again once the clue's line has finished.
  onBeatComplete = () => {},
  onClueVoDone = () => {},
  voiceGuidance = {},
  isPaused = false,
  // Sidebar actually open (isPaused also covers the short replay hold after it closes): drives the
  // hand demo, the animation freeze and the hint pin, so the hand can play WITH the replayed line.
  isSidebarOpen,
}) {
  const handPaused = isSidebarOpen ?? isPaused;
  usePreloadPoses(isActive ? POSE_ASSETS : NO_PRELOAD_IMAGES);
  useEffect(() => {
    if (!warmImages || isActive) return undefined;
    let timer;
    const warm = () => {
      const images = [...document.querySelectorAll('.surya-game:not(.is-hidden) img')];
      if (!images.length || images.some((image) => !image.complete || !image.naturalWidth)) {
        timer = setTimeout(warm, 250);
        return;
      }
      POSE_ASSETS.forEach((src) => { preparePose(src).catch(() => {}); });
    };
    timer = setTimeout(warm, 2500);
    return () => clearTimeout(timer);
  }, [warmImages, isActive]);
  const { playVoice: playSceneLine, playSyllable, playWord, stopVoice } = voiceGuidance;
  useWarmSanskritAudio('samaprabha', AUDIO.syllables); // first tap plays instantly

  const debugEnabled = getDebugEnabled();
  const defaultLayout = useMemo(createDefaultLayout, []);
  const [debugLayout, setDebugLayout] = useState(loadDebugLayout);
  const [showDebugPanel, setShowDebugPanel] = useState(false);
  const [selectedDebugKey, setSelectedDebugKey] = useState(samaDebugOptions[0].key);
  const [debugPhase, setDebugPhase] = useState(0);
  const [debugPanelPosition, setDebugPanelPosition] = useState({ x: 16, y: 16 });

  const [seedClues] = useState(() => (
    isActive ? Math.max(0, Math.min(CLUE_META.length, Number(initialClues) || 0)) : 0
  ));
  const [lit, setLit] = useState(seedClues);
  const [phase, setPhase] = useState(seedClues >= CLUE_META.length ? 'resolved' : 'play');
  const [animalState, setAnimalState] = useState(seedClues >= CLUE_META.length ? 'relieved' : seedClues > 0 ? 'curious' : 'worried');
  const [beamPos, setBeamPos] = useState(START_BEAM);
  const [isHoldingClue, setIsHoldingClue] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  // Index of the clue the child has started holding (-1 = none); drives the "keep holding" state.
  const [heldClue, setHeldClue] = useState(-1);
  // Set once the child has meaningfully held a shadow (clue 1) — from then on, never show the hand.
  const hasLearnedHoldRef = useRef(seedClues > 0);
  const [revealPulse, setRevealPulse] = useState(null);
  // The syllable or word being spoken, shown as an orb of soft light.
  const [orb, setOrb] = useState(null);
  const [clueVoComplete, setClueVoComplete] = useState(true);
  const stageRef = useRef(null);
  const syllableSeqRef = useRef({ queue: [], busy: false });
  const debugItemDragRef = useRef(null); // { mode: 'move' | 'resize' }
  const pointerIdRef = useRef(null);
  const holdRafRef = useRef(null);
  const holdDrainRafRef = useRef(null);
  const holdGraceTimerRef = useRef(null);
  const holdStartedAtRef = useRef(null);
  const holdProgressRef = useRef(0);
  const holdingClueIndexRef = useRef(null);
  const litRef = useRef(seedClues);
  const timersRef = useRef([]);
  const isPausedRef = useRef(isPaused);
  // Freezes with the sidebar and resumes with the remaining time (see hook).
  const { after: pausableAfter, cancel: cancelPausable, clear: clearPausable } = usePausableTimers(isPaused);
  const firstInteractionSentRef = useRef(false);
  const doneCalledRef = useRef(seedClues >= CLUE_META.length);
  const doneAnnouncedRef = useRef(false);
  const lastSyllableDoneRef = useRef(false);
  const completionVoStartedRef = useRef(false);
  const completionFinishedRef = useRef(false);
  // The completion VO (word + success line) must never start once the game is inactive: finishing flips isActive off,
  // the reset effect clears the flags, and a still-'done' render would announce completion a second time (KNOWN_PITFALLS 63).
  const isActiveRef = useRef(isActive);
  isActiveRef.current = isActive;
  const sylEndFallbackRef = useRef(null);
  const voFallbackRef = useRef(null);
  const pendingRevealIndexRef = useRef(null);
  const lastHintVoKeyRef = useRef(null);
  const debugPanelDragRef = useRef(null);
  const onGameCompleteRef = useRef(onGameComplete);
  const onPhaseCompleteRef = useRef(onPhaseComplete);

  isPausedRef.current = isPaused;

  const activeLayout = debugEnabled ? debugLayout : defaultLayout;
  // The reveal / tap-target position for each clue is driven directly by its
  // own shadow piece's position (l/t), so the real object always fades in
  // exactly where its shadow was, and the light/hold interaction happens
  // right over the shadow itself. Only the hit-zone radius (rx/ry) is a
  // separate, independently tunable value.
  // Interaction target — the child shines the light ON THE SHADOW, so the
  // hold hit-zone is centered on the shadow's own position/size, not the
  // bank object's. The bank object (BANK_OBJECTS below) is purely visual.
  const CLUES = useMemo(
    () => CLUE_META.map((meta) => {
      const piece = activeLayout.shadowPieces[meta.shadowPieceKey];

      return {
        ...meta,
        cx: piece.l + (piece.hitOffsetX || 0),
        cy: piece.t + (piece.hitOffsetY || 0),
        ...withPhoneMinHit(piece.rx, piece.ry),
      };
    }),
    [activeLayout.shadowPieces]
  );

  // Bank display objects — fully independent position/size/transform, no
  // bearing on the interaction hit-test.
  const BANK_OBJECTS = useMemo(
    () => CLUE_META.map((meta, index) => {
      const obj = activeLayout.clues[index];

      return {
        ...meta,
        cx: obj.cx,
        cy: obj.cy,
        w: obj.w,
        rotate: obj.rotate,
        scaleX: obj.scaleX,
        scaleY: obj.scaleY,
        skewX: obj.skewX,
      };
    }),
    [activeLayout.clues]
  );

  const activeClue = phase === 'play' && lit < CLUE_META.length ? CLUES[lit] : null;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    clearPausable();
  }, [clearPausable]);

  const safeAfter = pausableAfter;

  // Three different hint states, not one ladder for everything:
  //   teach — clue 1, child hasn't yet held a shadow: HOW (pulse → "Press and hold" → full hand demo)
  //   keep  — child started holding THIS clue and let go: they know where + how → "Keep holding." once
  //   find  — knows the mechanic, hasn't found this clue's area: WHERE (pulse + VO → exact region, quiet)
  // The hand (GestureDemo) is only ever shown in the teach state.
  const isTeachingRound = lit === 0 && !hasLearnedHoldRef.current;
  const hintMode = isTeachingRound ? 'teach' : heldClue === lit ? 'keep' : 'find';
  const hintTiming = hintMode === 'teach'
    ? { initialDelay: 10000, pulseCountBeforeEscalation: 3, level2Delay: 18000, level3Delay: 26000 }
    : hintMode === 'keep'
      ? { initialDelay: 9000, pulseCountBeforeEscalation: 1, level2Delay: NEVER_MS, level3Delay: NEVER_MS }
      : { initialDelay: 12000, pulseCountBeforeEscalation: 1, level2Delay: 25000, level3Delay: NEVER_MS };

  const hintStageKey = phase === 'play' ? `clue-${lit}` : phase;
  // Pilot: only a hold that has really started switches the clock off; a brief touch leaves it running.
  const holdStopsClock = HINT_PILOT ? isHoldingClue && holdProgress >= HELD_CLUE_PROGRESS : isHoldingClue;

  // clueVoComplete gates the ladder on each clue's own reveal VO ("That's a branch!" etc.)
  // finishing, not just the game's intro VO. A child holding a shadow must never get an idle
  // hint while the progress ring is filling.
  const { hintLevel, markInteraction, markLevel2VoiceStarted, markLevel2VoiceEnded } = useRepeatedHintCycle({
    enabled: isActive && !isPaused && phase === 'play' && introComplete && clueVoComplete && !holdStopsClock,
    stageKey: hintStageKey,
    pulseInterval: 1800,
    paused: handPaused,
    ...hintTiming,
    // Pilot: same for all three states - level 2 = reminder 1, level 3 = reminder 2.
    ...(HINT_PILOT ? { initialDelay: PILOT_FIRST_MS, pulseCountBeforeEscalation: 0, level2Delay: PILOT_FIRST_MS, level3Delay: PILOT_FIRST_MS + PILOT_GAP_MS } : {}),
  });

  // Visual cue on the current shadow area: pulse (teach L1 / find L1), exact region held quietly
  // (find L2), soft glow while "keep holding" (keep L1).
  let targetHintClass = '';
  if (hintMode === 'find' && hintLevel >= 2) targetHintClass = 'is-region';
  else if (hintMode === 'keep' && hintLevel >= 1) targetHintClass = 'is-keep';
  else if (hintLevel >= 1) targetHintClass = 'is-hint';
  if (HINT_PILOT && hintMode === 'find') targetHintClass = hintLevel >= 3 ? 'is-region' : hintLevel >= 1 ? 'is-hint' : '';

  // Hint VO per state: teach speaks at L2, find/keep speak once at their single pulse (L1).
  useEffect(() => {
    if (!isActive || isPaused || phase !== 'play') return;
    const speakLevel = hintMode === 'teach' ? 2 : 1;
    if (HINT_PILOT ? hintLevel < 2 || isHoldingClue : hintLevel !== speakLevel) return; // never talk over a touch

    const voiceKey = HINT_VO[hintMode];
    const onceKey = HINT_PILOT ? `${lit}-${voiceKey}-${hintLevel}` : `${lit}-${voiceKey}`;
    if (lastHintVoKeyRef.current === onceKey) return;

    lastHintVoKeyRef.current = onceKey;
    stopVoice?.();
    if (HINT_PILOT ? hintLevel === 2 : hintMode === 'teach') {
      if (playSceneLine) markLevel2VoiceStarted();
      playSceneLine?.(voiceKey, markLevel2VoiceEnded, { replayOnReturn: false });
    } else {
      playSceneLine?.(voiceKey, undefined, { replayOnReturn: false });
    }
  }, [hintLevel, hintMode, isActive, isHoldingClue, isPaused, lit, phase, playSceneLine, stopVoice, markLevel2VoiceStarted, markLevel2VoiceEnded]);

  useEffect(() => {
    lastHintVoKeyRef.current = null;
  }, [lit]);

  const setHoldProgressValue = useCallback((value) => {
    holdProgressRef.current = value;
    setHoldProgress(value);
  }, []);

  const stopHoldDrain = useCallback(() => {
    if (holdGraceTimerRef.current) {
      window.clearTimeout(holdGraceTimerRef.current);
      holdGraceTimerRef.current = null;
    }
    if (holdDrainRafRef.current) {
      window.cancelAnimationFrame(holdDrainRafRef.current);
      holdDrainRafRef.current = null;
    }
  }, []);

  const drainHoldProgress = useCallback(() => {
    stopHoldDrain();

    const startProgress = holdProgressRef.current;
    if (startProgress <= 0) {
      setHoldProgressValue(0);
      return;
    }

    const startedAt = performance.now();
    const tick = (now) => {
      const elapsed = now - startedAt;
      const progress = Math.max(startProgress - (elapsed / HOLD_MS) * HOLD_DECAY_MULTIPLIER, 0);
      setHoldProgressValue(progress);

      if (progress > 0) {
        holdDrainRafRef.current = window.requestAnimationFrame(tick);
        return;
      }

      holdDrainRafRef.current = null;
    };

    holdDrainRafRef.current = window.requestAnimationFrame(tick);

    // After the grace window the hold fully resets.
    holdGraceTimerRef.current = window.setTimeout(() => {
      holdGraceTimerRef.current = null;
      if (holdDrainRafRef.current) {
        window.cancelAnimationFrame(holdDrainRafRef.current);
        holdDrainRafRef.current = null;
      }
      setHoldProgressValue(0);
    }, HOLD_RESET_GRACE_MS);
  }, [setHoldProgressValue, stopHoldDrain]);

  const cancelHold = useCallback((drain = false) => {
    const wasHolding = holdRafRef.current || holdingClueIndexRef.current !== null;

    if (holdRafRef.current) {
      window.cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }

    holdStartedAtRef.current = null;
    holdingClueIndexRef.current = null;
    setIsHoldingClue(false);
    if (drain && wasHolding) drainHoldProgress();
    else {
      stopHoldDrain();
      setHoldProgressValue(0);
    }
  }, [drainHoldProgress, setHoldProgressValue, stopHoldDrain]);

  const revealCurrentClue = useCallback(() => {
    if (phase !== 'play' || isPausedRef.current) return;

    const currentIndex = litRef.current;
    if (currentIndex >= CLUE_META.length) return;

    const next = currentIndex + 1;
    litRef.current = next;
    setLit(next);
    setRevealPulse(currentIndex);

    safeAfter(480, () => setRevealPulse(null));
    window.setTimeout(() => onMicroWin?.(), 0);
    markInteraction();

    if (currentIndex === 0) setAnimalState('curious');

    pendingRevealIndexRef.current = currentIndex;
    setClueVoComplete(false);
    // Checkpoint at the hold (not after the syllable + line): leaving now resumes at the next clue and replays this clue's line.
    onBeatComplete?.(next, false);

    if (next === CLUE_META.length && !doneCalledRef.current) {
      doneCalledRef.current = true;
      safeAfter(450, () => {
        setPhase('resolved');
        setAnimalState('relieved');
      });
      // The fawn stays (happy) here; it walks off ~1.5s into the Samaprabha success line (startCompletionVo),
      // not on a fixed timer that fires before the word and the line are even spoken.
      safeAfter(3000, () => setPhase('done'));
    }
  }, [markInteraction, onBeatComplete, onMicroWin, phase, safeAfter]);

  const startHoldAtPoint = useCallback((point, pointerId = null) => {
    if (phase !== 'play' || isPausedRef.current) {
      cancelHold();
      return;
    }

    const clueIndex = litRef.current;
    const clue = CLUES[clueIndex];

    if (!clue || !pointInsideClue(point, clue)) {
      cancelHold(true);
      return;
    }

    if (holdingClueIndexRef.current === clueIndex && holdRafRef.current) return;

    // A hold starting (pressed on the clue, or slid onto it) stops any spoken line; never a syllable.
    if (!syllableSeqRef.current.busy && !syllableSeqRef.current.queue.length) stopVoice?.();

    // Resume from the current (possibly still-decaying) ring value.
    const resumeFrom = holdProgressRef.current;
    cancelHold();
    if (pointerId !== null) pointerIdRef.current = pointerId;
    holdingClueIndexRef.current = clueIndex;
    holdStartedAtRef.current = performance.now();
    setIsHoldingClue(true);
    setBeamPos(point);
    stopHoldDrain();
    setHoldProgressValue(resumeFrom);
    if (!HINT_PILOT) markInteraction();

    const tick = (now) => {
      if (isPausedRef.current || holdingClueIndexRef.current !== litRef.current) {
        cancelHold();
        return;
      }

      const progress = Math.min(resumeFrom + (now - holdStartedAtRef.current) / HOLD_MS, 1);
      setHoldProgressValue(progress);
      if (progress >= HELD_CLUE_PROGRESS) {
        setHeldClue(clueIndex);
        if (HINT_PILOT) lastHintVoKeyRef.current = null; // a real hold: reminders may be spoken again
      }
      if (progress >= LEARNED_HOLD_PROGRESS) hasLearnedHoldRef.current = true;

      if (progress >= 1) {
        holdRafRef.current = null;
        holdStartedAtRef.current = null;
        holdingClueIndexRef.current = null;
        setIsHoldingClue(false);
        setHoldProgressValue(0);
        revealCurrentClue();
        return;
      }

      holdRafRef.current = window.requestAnimationFrame(tick);
    };

    holdRafRef.current = window.requestAnimationFrame(tick);
  }, [CLUES, cancelHold, markInteraction, phase, revealCurrentClue, setHoldProgressValue, stopHoldDrain, stopVoice]);

  const getStagePoint = useCallback((event) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return START_BEAM;

    return {
      x: Math.max(3, Math.min(97, ((event.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(5, Math.min(95, ((event.clientY - rect.top) / rect.height) * 100)),
    };
  }, []);

  // Pressing feel: while the child holds a clue, the shadow they are pressing sinks in, throbs softly and
  // glows (the stage gets the touch, so the shared data-gmb-hold marker can't be used). pressFeel.js.
  useEffect(() => {
    if (!isHoldingClue) return undefined;
    const target = stageRef.current?.querySelector('.sama-hold-target.is-current');
    return holdWhile(target);
  }, [isHoldingClue, lit]);

  // One soft sound under the press-and-hold, the same for all four clues. Ends on release or reveal.
  useEffect(() => { sfx.preload(['holdLight']); }, []);
  useEffect(() => (
    isHoldingClue ? sfx.hold('holdLight', { delayMs: 120, swellMs: 500 }) : undefined
  ), [isHoldingClue]);

  const handlePointerDown = useCallback((event) => {
    if (isPaused || phase !== 'play') return;
    // The Layout Debug panel adds its own move/resize handles directly on
    // the stage (not inside .sama-debug-panel), so relying on propagation
    // order between the two pointer systems is fragile — while the panel
    // is open, gameplay dragging (the light beam) is fully disabled instead.
    if (debugEnabled && showDebugPanel) return;
    if (event.target.closest?.('.sama-debug-panel')) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const point = getStagePoint(event);
    setBeamPos(point);
    // Only a touch ON the current clue is an attempt. A random tap on the stage must not cut the
    // playing VO (a hint line) or dismiss the first-time teaching hand.
    const clue = CLUES[litRef.current];
    const onClue = !!clue && pointInsideClue(point, clue);
    if (onClue && !syllableSeqRef.current.busy && !syllableSeqRef.current.queue.length) stopVoice?.(); // never cut a syllable
    startHoldAtPoint(point, event.pointerId);

    if (onClue && !firstInteractionSentRef.current) {
      firstInteractionSentRef.current = true;
      onFirstInteraction?.();
    }
  }, [CLUES, debugEnabled, showDebugPanel, getStagePoint, isPaused, onFirstInteraction, phase, startHoldAtPoint, stopVoice]);

  const handlePointerMove = useCallback((event) => {
    if (pointerIdRef.current !== event.pointerId || holdingClueIndexRef.current === null) return;

    event.preventDefault();
    const point = getStagePoint(event);
    setBeamPos(point);
    const clue = CLUES[litRef.current];
    if (!clue || !pointInsideClue(point, clue)) cancelHold(true);
  }, [CLUES, cancelHold, getStagePoint]);

  // The OS image menu (or a lost touch) can end the press without a pointerup: release the hold
  // so the child can simply press again instead of the game freezing. KNOWN_PITFALLS 66.
  const releaseStuckHold = useCallback(() => {
    pointerIdRef.current = null;
    cancelHold(true);
  }, [cancelHold]);

  useNoLongPressMenu(stageRef, phase === 'play');

  useEffect(() => {
    window.addEventListener('blur', releaseStuckHold);
    window.addEventListener('pagehide', releaseStuckHold);
    window.addEventListener('touchcancel', releaseStuckHold);
    document.addEventListener('visibilitychange', releaseStuckHold);
    return () => {
      window.removeEventListener('blur', releaseStuckHold);
      window.removeEventListener('pagehide', releaseStuckHold);
      window.removeEventListener('touchcancel', releaseStuckHold);
      document.removeEventListener('visibilitychange', releaseStuckHold);
    };
  }, [releaseStuckHold]);

  const endPointer = useCallback((event) => {
    if (event && pointerIdRef.current !== event.pointerId) return;

    if (event?.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }

    pointerIdRef.current = null;
    cancelHold(true);
  }, [cancelHold]);

  useEffect(() => {
    if (!debugEnabled) return;
    window.localStorage.setItem(SAMA_DEBUG_STORAGE_KEY, JSON.stringify(debugLayout));
  }, [debugEnabled, debugLayout]);

  useEffect(() => {
    if (!debugEnabled || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const panelWidth = Math.min(360, Math.max(260, rect.width - 24));
    const nextX = Math.max(12, rect.width - panelWidth - 16);
    setDebugPanelPosition((current) => (
      current.x === 16 && current.y === 16
        ? { x: nextX, y: 14 }
        : current
    ));
  }, [debugEnabled, isActive]);

  useEffect(() => {
    litRef.current = lit;
  }, [lit]);

  useEffect(() => {
    onGameCompleteRef.current = onGameComplete;
    onPhaseCompleteRef.current = onPhaseComplete;
  }, [onGameComplete, onPhaseComplete]);

  useEffect(() => {
    if (!isPaused) return;

    pointerIdRef.current = null;
    cancelHold();
  }, [cancelHold, isPaused]);

  useEffect(() => {
    if (isActive) return;

    clearTimers();
    cancelHold();
    setLit(0);
    litRef.current = 0;
    setPhase('play');
    setAnimalState('worried');
    setBeamPos(START_BEAM);
    setRevealPulse(null);
    setOrb(null);
    pointerIdRef.current = null;
    firstInteractionSentRef.current = false;
    hasLearnedHoldRef.current = false;
    setHeldClue(-1);
    doneCalledRef.current = false;
    doneAnnouncedRef.current = false;
    lastSyllableDoneRef.current = false;
    syllableSeqRef.current = { queue: [], busy: false };
    completionVoStartedRef.current = false;
    completionFinishedRef.current = false;
    pendingRevealIndexRef.current = null;
    lastHintVoKeyRef.current = null;
  }, [cancelHold, clearTimers, isActive]);

  const playRevealForIndex = useCallback((index, afterReveal) => {
    if (pendingRevealIndexRef.current !== index) {
      afterReveal?.();
      return;
    }
    pendingRevealIndexRef.current = null;

    const revealVo = CLUE_META[index]?.revealVo;
    if (!revealVo || !playSceneLine) {
      setClueVoComplete(true);
      afterReveal?.();
      return;
    }

    let finished = false;
    const finishRevealVo = () => {
      if (finished) return;
      finished = true;
      setClueVoComplete(true);
      if (index === 0) {
        // Clue 1's "line" includes the follow-up: it counts as finished only once that has played.
        // Skipped (but counted) if the child is already pressing the next clue: touching stops the voice.
        safeAfter(300, () => {
          if (holdingClueIndexRef.current !== null) { onClueVoDone?.(1); return; }
          playSceneLine('scene11_sama_find_another', () => onClueVoDone?.(1), { replayOnReturn: false });
        });
      } else {
        onClueVoDone?.(index + 1);
      }
      afterReveal?.();
    };

    // The child pressed the next clue while the syllable was still playing: the reveal line is not spoken over
    // their hold (the touch is the action; the line is only guidance).
    if (holdingClueIndexRef.current !== null) {
      finishRevealVo();
      return;
    }
    playSceneLine(revealVo, finishRevealVo, { replayOnReturn: false });
    safeAfter(4000, finishRevealVo);
  }, [onClueVoDone, playSceneLine, safeAfter]);

  const startCompletionVo = useCallback(() => {
    if (
      !isActiveRef.current ||
      completionVoStartedRef.current ||
      !lastSyllableDoneRef.current ||
      !doneAnnouncedRef.current
    ) {
      return;
    }

    completionVoStartedRef.current = true;

    if (sylEndFallbackRef.current) {
      cancelPausable(sylEndFallbackRef.current);
      sylEndFallbackRef.current = null;
    }

    const finish = () => {
      if (completionFinishedRef.current) return;

      completionFinishedRef.current = true;

      // Muted / very short line: make sure the fawn still walks off (visual only).
      setAnimalState('walking');

      if (voFallbackRef.current) {
        cancelPausable(voFallbackRef.current);
        voFallbackRef.current = null;
      }

      onGameCompleteRef.current?.();
      onPhaseCompleteRef.current?.();
    };

    if (!playSceneLine) {
      pausableAfter(800, finish);
      return;
    }

    const afterWord = () => {
      // The success line starts now: let the happy fawn stay a moment, then walk off while it plays.
      pausableAfter(FAWN_WALK_DELAY_AFTER_SUCCESS_MS, () => setAnimalState('walking'));
      playSceneLine('scene11_sama_done', finish, { stripLeadingText: 'Samaprabha' });
    };

    if (playWord) {
      const fawn = activeLayout.fawnStart; // floats up from the happy fawn
      setOrb({ text: 'Samaprabha', id: 'word', x: fawn.l + 4, y: fawn.t - 12 });
      playWord('samaprabha', afterWord);
    }
    else afterWord();

    // Pausable, so the sidebar can't let it complete the game behind the panel.
    voFallbackRef.current = pausableAfter(10000, finish);
  }, [activeLayout.fawnStart, cancelPausable, pausableAfter, playSceneLine, playWord]);

  useEffect(() => {
    if (!isActiveRef.current || phase !== 'done' || doneAnnouncedRef.current) return;

    doneAnnouncedRef.current = true;
    sylEndFallbackRef.current = pausableAfter(1700, () => {
      lastSyllableDoneRef.current = true;
      startCompletionVo();
    });

    startCompletionVo();
  }, [pausableAfter, phase, startCompletionVo]);

  // Continue after N clues: clues/syllables are already lit; replay the last clue's line ONLY if it was cut off
  // (clue 1's line includes "find another"); after the last clue, run the normal resolution + word + success line.
  useEffect(() => {
    if (!isActive || seedClues === 0) return undefined;
    // ~500ms wait: speech at the very first instant after mount is silent on Continue. Plain timer + cleanup so
    // StrictMode's second run still schedules it.
    const t = window.setTimeout(() => {
      const last = seedClues - 1;
      if (!initialClueVoDone) pendingRevealIndexRef.current = last;
      // One generic resume line (not clue-specific); the hint ladder is held until it ends, then starts fresh.
      const playResume = () => {
        setClueVoComplete(false);
        const done = () => setClueVoComplete(true);
        playSceneLine?.('scene11_sama_resume', done, { replayOnReturn: false });
        safeAfter(6000, done); // safety net: muted / no speech engine
      };
      if (seedClues >= CLUE_META.length) {
        lastSyllableDoneRef.current = true;
        // (Walk-off now starts ~1.5s into the success line, see startCompletionVo.)
        safeAfter(2500, () => setPhase('done'));
        playRevealForIndex(last, startCompletionVo);
      } else if (!initialClueVoDone) {
        // Cut off: replay the clue's line first (clue 1's includes "find another", which is the prompt itself),
        // then the resume line for clue 2-3.
        playRevealForIndex(last, seedClues >= 2 ? playResume : undefined);
      } else {
        playResume();
      }
    }, 500);
    return () => window.clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => {
    clearTimers();
    cancelHold();

    if (sylEndFallbackRef.current) cancelPausable(sylEndFallbackRef.current);
    if (voFallbackRef.current) cancelPausable(voFallbackRef.current);
  }, [cancelHold, cancelPausable, clearTimers]);

  if (!isActive) return null;

  // Debug Phase selector previews the scene at a given phase without running
  // gameplay: clues revealed, fawn moved/re-posed, shadow/mystery understood.
  const debugPreview = debugEnabled && showDebugPanel;
  const effLit = debugPreview ? Math.min(debugPhase, CLUE_META.length) : lit;
  const effAnimalState = debugPreview
    ? (debugPhase === 0 ? 'worried' : debugPhase <= 3 ? 'curious' : debugPhase === 4 ? 'relieved' : 'walking')
    : animalState;
  const effUnderstood = debugPreview ? debugPhase >= 4 : phase !== 'play';
  const effShowDoneline = debugPreview ? debugPhase === 6 : phase === 'done';
  const fawnPos = effAnimalState === 'walking' ? activeLayout.fawnWalk : activeLayout.fawnStart;

  const getDebugValue = (field) => {
    const option = samaDebugOptions.find((opt) => opt.key === selectedDebugKey) || samaDebugOptions[0];
    if (option.type === 'object') return activeLayout[option.key][field];
    if (option.type === 'clue') return activeLayout.clues[option.index][field];
    if (option.type === 'shadowPiece') return activeLayout.shadowPieces[option.pieceKey][field];
    return '';
  };

  const updateDebugValue = (field, rawValue) => {
    const value = Number(rawValue);
    if (Number.isNaN(value)) return;
    const option = samaDebugOptions.find((opt) => opt.key === selectedDebugKey) || samaDebugOptions[0];

    setDebugLayout((current) => {
      const next = cloneLayout(current);
      if (option.type === 'object') next[option.key][field] = value;
      if (option.type === 'clue') next.clues[option.index][field] = value;
      if (option.type === 'shadowPiece') next.shadowPieces[option.pieceKey][field] = value;
      return next;
    });
  };

  const nudgeDebugField = (field, delta) => {
    const current = Number(getDebugValue(field)) || 0;
    updateDebugValue(field, current + delta);
  };

  // On-canvas drag for the selected debug element — dragging the sliders
  // one field at a time made repositioning slow, so this lets you grab the
  // element directly. One small handle moves it (l/t or cx/cy), a second
  // offset handle resizes it (w, or rx+ry together) by drag distance from
  // the position handle. Position-only fields (fawn start/walk, mystery
  // object) just get the move handle.
  const posFieldsFor = (option) => (
    option.fields.includes('cx') ? { x: 'cx', y: 'cy' } : { x: 'l', y: 't' }
  );
  const sizeFieldsFor = (option) => (
    option.fields.includes('rx') ? ['rx', 'ry'] : (option.fields.includes('w') ? ['w'] : [])
  );

  const startDebugItemDrag = (event, mode) => {
    event.preventDefault();
    event.stopPropagation();
    debugItemDragRef.current = { mode };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const continueDebugItemDrag = (event) => {
    const drag = debugItemDragRef.current;
    if (!drag) return;
    event.preventDefault();
    event.stopPropagation();

    const option = samaDebugOptions.find((opt) => opt.key === selectedDebugKey) || samaDebugOptions[0];
    const point = getStagePoint(event);
    const pos = posFieldsFor(option);

    if (drag.mode === 'move') {
      updateDebugValue(pos.x, point.x);
      updateDebugValue(pos.y, point.y);
      return;
    }

    // resize: size follows how far the pointer is from the element's own
    // position, in stage percent — drag outward to grow, inward to shrink.
    const cx = Number(getDebugValue(pos.x)) || 0;
    const cy = Number(getDebugValue(pos.y)) || 0;
    const dist = Math.max(1, Math.hypot(point.x - cx, point.y - cy));
    sizeFieldsFor(option).forEach((field) => updateDebugValue(field, dist));
  };

  const endDebugItemDrag = (event) => {
    if (!debugItemDragRef.current) return;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }
    debugItemDragRef.current = null;
  };

  const copyDebugLayout = () => {
    const payload = 'const SAMA_DEFAULT_LAYOUT = ' + JSON.stringify(activeLayout, null, 2) + ';';
    if (import.meta.env.DEV) {
      console.log('Samaprabha layout JSON:', payload);
    }
    window.prompt('Copy Samaprabha layout', payload);
  };

  const startDebugPanelDrag = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    debugPanelDragRef.current = {
      offsetX: event.clientX - rect.left - debugPanelPosition.x,
      offsetY: event.clientY - rect.top - debugPanelPosition.y,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const continueDebugPanelDrag = (event) => {
    const drag = debugPanelDragRef.current;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!drag || !rect) return;

    event.preventDefault();
    event.stopPropagation();

    const panelWidth = Math.min(360, Math.max(260, rect.width - 24));
    const panelHeight = showDebugPanel ? Math.min(rect.height - 96, 560) : 44;
    const rawX = event.clientX - rect.left - drag.offsetX;
    const rawY = event.clientY - rect.top - drag.offsetY;
    const nextX = Math.max(8, Math.min(rect.width - panelWidth - 8, rawX));
    const nextY = Math.max(8, Math.min(rect.height - panelHeight - 8, rawY));

    setDebugPanelPosition({ x: nextX, y: nextY });
  };

  const endDebugPanelDrag = (event) => {
    if (!debugPanelDragRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }
    debugPanelDragRef.current = null;
  };

  const selectedDebugOption = samaDebugOptions.find((opt) => opt.key === selectedDebugKey) || samaDebugOptions[0];

  return (
    <div className={`sama-game${hideElements ? ' is-hidden' : ''}${handPaused ? ' is-paused' : ''}`}>
      <div
        ref={stageRef}
        className={`sama-stage is-${phase}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onLostPointerCapture={endPointer}
        onContextMenu={(event) => event.preventDefault()}
      >
        {/* The scene picture lives on its own untouchable layer, NOT on the stage the finger presses:
            a browser's "Save to Photos / Search inside image" menu offers itself for whatever picture is
            under the finger. KNOWN_PITFALLS 66. */}
        <div className="sama-bg-layer" style={{ backgroundImage: `url(${bgImg})` }} aria-hidden="true" />
        <div className="sama-dusk-wash" />

        {/* Dev aid: add ?hitzones to the URL to see every clue's hold zone (active one solid). */}
        {SHOW_HIT_ZONES && CLUES.map((clue, index) => (
          <div
            key={`hitzone-${clue.shadowPieceKey}`}
            style={{
              position: 'absolute',
              left: `${clue.cx - clue.rx}%`,
              top: `${clue.cy - clue.ry}%`,
              width: `${clue.rx * 2}%`,
              height: `${clue.ry * 2}%`,
              borderRadius: '50%',
              border: `2px ${index === lit ? 'solid' : 'dashed'} rgba(255, 0, 90, ${index === lit ? 0.95 : 0.4})`,
              background: index === lit ? 'rgba(255, 0, 90, 0.12)' : 'none',
              pointerEvents: 'none',
              zIndex: 60,
            }}
          />
        ))}

        <SyllableHighlight
          syllables={SYLLABLES}
          litCount={effLit}
          audioSyllables={AUDIO.syllables}
          onSyllableLit={(syllable, index) => {
            // Bounded in-order sequence: a syllable always finishes before the next starts, and a
            // touch on the next clue never cuts it (see handlePointerDown).
            const seq = syllableSeqRef.current;
            if (seq.queue.some((q) => q.index === index)) return;
            seq.queue.push({ syllable, index });
            const pump = () => {
              if (seq.busy) return;
              const next = seq.queue.shift();
              if (!next) return;
              seq.busy = true;
              const isLast = next.index === SYLLABLES.length - 1;
              let done = false;
              let watchdog = null;
              const finish = () => {
                if (done) return;
                done = true;
                if (watchdog) cancelPausable(watchdog);
                seq.busy = false;
                if (isLast) {
                  lastSyllableDoneRef.current = true;
                  playRevealForIndex(next.index, startCompletionVo);
                  return;
                }
                playRevealForIndex(next.index);
                pump();
              };
              stopVoice?.(); // clears only English/TTS; nothing Sanskrit is playing here
              watchdog = pausableAfter(3500, finish);
              // Rises from the shadow just revealed, clear of the syllable row.
              const clue = CLUES[next.index];
              setOrb({ text: next.syllable, id: next.index, x: clue.cx, y: Math.max(30, clue.cy - 10) });
              if (playSyllable) playSyllable(next.syllable, finish);
              else finish();
            };
            pump();
          }}
        />

        {orb && (
          <div
            key={`orb-${orb.id}`}
            className={`gmb-syllable-bubble is-glow${orb.id === 'word' ? ' is-word' : ''}`}
            style={{ left: `${orb.x}%`, top: `${orb.y}%` }}
            aria-hidden="true"
          >
            {orb.text}
          </div>
        )}

        <Animal
          animalState={effAnimalState}
          style={{
            left: `${fawnPos.l}%`,
            top: `${fawnPos.t}%`,
            width: `${fawnPos.w}vw`,
            scale: `${fawnPos.flip || 1} 1`,
          }}
        />

        <div className={`sama-shadow-group${effUnderstood ? ' is-understood' : ''}`} aria-hidden="true">
          {CLUE_META.map((clue, index) => {
            const piece = activeLayout.shadowPieces[clue.shadowPieceKey];
            return (
              <div
                key={clue.id}
                className={`sama-shadow-piece${index < effLit ? ' is-faded' : ''}`}
                style={{
                  left: `${piece.l}%`,
                  top: `${piece.t}%`,
                  width: `${piece.w}vw`,
                  transform: `translate(-50%, -50%) rotate(${piece.rotate}deg) scaleX(${piece.scaleX}) scaleY(${piece.scaleY}) skewX(${piece.skewX}deg)`,
                }}
              >
                <img src={clue.shadowImg} alt="" draggable={false} />
              </div>
            );
          })}
        </div>

        {phase === 'play' && CLUES.map((clue, index) => {
          if (index < lit) return null;
          return (
            <div
              key={`hold-target-${clue.id}`}
              className={[
                'sama-hold-target',
                index === lit ? 'is-current' : 'is-future',
                index === lit ? targetHintClass : '',
              ].join(' ')}
              style={{
                left: `${clue.cx}%`,
                top: `${clue.cy}%`,
              }}
              aria-hidden="true"
            />
          );
        })}

        <div className="sama-mystery-group" aria-hidden="true">
          {BANK_OBJECTS.map((clue, index) => (
            <div
              key={clue.id}
              className="sama-mystery-piece"
              style={{
                // BANK position — fully independent of the shadow
                left: `${clue.cx}%`,
                top: `${clue.cy}%`,
                width: `${clue.w}vw`,
                transform: `translate(-50%, -50%) rotate(${clue.rotate}deg) scaleX(${clue.scaleX}) scaleY(${clue.scaleY}) skewX(${clue.skewX}deg)`,
              }}
            >
              <TruthLayer
                clue={clue}
                isRevealed={index < effLit}
                isBeingSeen={index === lit && isHoldingClue}
                isNew={revealPulse === index}
              />
            </div>
          ))}
        </div>

        {isHoldingClue && (
          <div
            className="sama-inspection-light is-holding"
            style={{ left: `${beamPos.x}%`, top: `${beamPos.y}%` }}
            aria-hidden="true"
          >
            <div className="sama-light-core" />
          </div>
        )}

        {activeClue && phase === 'play' && holdProgress > 0 && (
          <svg
            className="sama-hold-ring"
            viewBox="0 0 100 100"
            style={{ left: `${activeClue.cx}%`, top: `${activeClue.cy}%` }}
            aria-hidden="true"
          >
            <circle
              cx="50" cy="50" r="46" fill="none" stroke="#FFD86B" strokeWidth="4" strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 46}
              strokeDashoffset={2 * Math.PI * 46 * (1 - holdProgress)}
              transform="rotate(-90 50 50)"
              style={{
                filter: `drop-shadow(0 0 ${4 + holdProgress * 8}px rgba(255, 216, 107, ${0.5 + holdProgress * 0.4}))`,
              }}
            />
          </svg>
        )}

        {activeClue && phase === 'play' && lit === 0 && !firstInteractionSentRef.current && introVoStarted && !showDebugPanel && !isHoldingClue && (
          <GestureDemo
            key="sama-start-hold-demo"
            type="hold-progress-l3"
            from={{ x: activeClue.cx, y: activeClue.cy }}
            to={{ x: activeClue.cx, y: activeClue.cy }}
            active
            idleDelay={150}
            iterations={1}
            paused={handPaused}
            zIndex={46}
          />
        )}

        {/* Teach state only (clue 1, never held yet): one full hold demo. No hand after that. */}
        {activeClue && phase === 'play' && isTeachingRound && !showDebugPanel && !isHoldingClue && hintLevel >= 3 && (
          <GestureDemo
            key={`sama-hold-full-${lit}`}
            type="hold-progress-l3"
            from={{ x: activeClue.cx, y: activeClue.cy }}
            to={{ x: activeClue.cx, y: activeClue.cy }}
            active
            idleDelay={0}
            iterations={1}
            paused={handPaused}
            zIndex={46}
          />
        )}

        {debugEnabled && showDebugPanel && activeLayout.clues.map((clue, index) => {
          // Reference layer: every bank object placed so far, dimmed, so
          // positioning the next one doesn't lose sight of the ones
          // already done — only the selected one (rendered separately
          // below, full strength + handles) needs to stand out.
          if (selectedDebugKey === `clue-${index}`) return null;
          return (
            <img
              key={`clue-ref-${index}`}
              src={CLUE_META[index]?.img}
              alt=""
              className="sama-debug-clue-preview sama-debug-clue-preview--dim"
              style={{
                left: `${clue.cx}%`,
                top: `${clue.cy}%`,
                width: `${clue.w}vw`,
                transform: `translate(-50%, -50%) rotate(${clue.rotate}deg) scaleX(${clue.scaleX}) scaleY(${clue.scaleY}) skewX(${clue.skewX}deg)`,
              }}
              draggable={false}
            />
          );
        })}

        {debugEnabled && showDebugPanel && (() => {
          const option = samaDebugOptions.find((opt) => opt.key === selectedDebugKey) || samaDebugOptions[0];
          const pos = posFieldsFor(option);
          const sizeFields = sizeFieldsFor(option);
          const cx = Number(getDebugValue(pos.x)) || 0;
          const cy = Number(getDebugValue(pos.y)) || 0;
          const handleDist = sizeFields.length ? (Number(getDebugValue(sizeFields[0])) || 8) : 0;

          // Bank object (type 'clue'): purely visual, own size/rotation.
          // Shadow (type 'shadowPiece'): also carries the rx/ry hit-zone —
          // the actual area the child shines the light on — shown as a
          // dashed ellipse alongside the shadow's own footprint.
          let outline = null;
          let clueImg = null;
          let hitZone = null;
          if (option.type === 'clue') {
            const w = Number(getDebugValue('w')) || 20;
            outline = {
              left: `${cx - w / 2}%`, top: `${cy - w / 2}%`,
              width: `${w}%`, height: `${w}%`,
              borderRadius: '10%',
            };
            clueImg = {
              src: CLUE_META[option.index]?.img,
              style: {
                left: `${cx}%`,
                top: `${cy}%`,
                width: `${w}vw`,
                transform: `translate(-50%, -50%) rotate(${Number(getDebugValue('rotate')) || 0}deg) scaleX(${Number(getDebugValue('scaleX')) || 1}) scaleY(${Number(getDebugValue('scaleY')) || 1}) skewX(${Number(getDebugValue('skewX')) || 0}deg)`,
              },
            };
          } else if (option.type === 'shadowPiece') {
            const w = Number(getDebugValue('w')) || 20;
            const meta = CLUE_META.find((clue) => clue.shadowPieceKey === option.pieceKey);
            const src = option.preview === 'shadow' ? meta?.shadowImg : meta?.img;
            outline = {
              left: `${cx - w / 2}%`, top: `${cy - w / 2}%`,
              width: `${w}%`, height: `${w}%`,
              borderRadius: '10%',
            };
            clueImg = {
              src,
              style: {
                left: `${cx}%`,
                top: `${cy}%`,
                width: `${w}vw`,
                transform: `translate(-50%, -50%) rotate(${Number(getDebugValue('rotate')) || 0}deg) scaleX(${Number(getDebugValue('scaleX')) || 1}) scaleY(${Number(getDebugValue('scaleY')) || 1}) skewX(${Number(getDebugValue('skewX')) || 0}deg)`,
              },
            };
            if (option.fields.includes('rx')) {
              const rx = Number(getDebugValue('rx')) || 8;
              const ry = Number(getDebugValue('ry')) || 8;
              const hx = cx + (Number(getDebugValue('hitOffsetX')) || 0);
              const hy = cy + (Number(getDebugValue('hitOffsetY')) || 0);
              hitZone = {
                left: `${hx - rx}%`, top: `${hy - ry}%`,
                width: `${rx * 2}%`, height: `${ry * 2}%`,
                borderRadius: '50%',
              };
            }
          } else if (option.fields.includes('w')) {
            const w = Number(getDebugValue('w')) || 20;
            outline = {
              left: `${cx - w / 2}%`, top: `${cy - w / 2}%`,
              width: `${w}%`, height: `${w}%`,
              borderRadius: '10%',
            };
          }

          return (
            <>
              {clueImg?.src && (
                <img
                  src={clueImg.src}
                  alt=""
                  className="sama-debug-clue-preview"
                  style={clueImg.style}
                  draggable={false}
                />
              )}
              {outline && <div className="sama-debug-outline" style={outline} />}
              {hitZone && <div className="sama-debug-outline sama-debug-hitzone" style={hitZone} />}
              <div
                className="sama-debug-move-handle"
                style={{ left: `${cx}%`, top: `${cy}%` }}
                onPointerDown={(e) => startDebugItemDrag(e, 'move')}
                onPointerMove={continueDebugItemDrag}
                onPointerUp={endDebugItemDrag}
                onPointerCancel={endDebugItemDrag}
                title="Drag to move"
              />
              {sizeFields.length > 0 && (
                <div
                  className="sama-debug-resize-handle"
                  style={{ left: `${cx + handleDist}%`, top: `${cy}%` }}
                  onPointerDown={(e) => startDebugItemDrag(e, 'resize')}
                  onPointerMove={continueDebugItemDrag}
                  onPointerUp={endDebugItemDrag}
                  onPointerCancel={endDebugItemDrag}
                  title="Drag to resize"
                />
              )}
            </>
          );
        })()}

        {debugEnabled && (
          <div
            className="sama-debug-panel"
            style={{
              position: 'absolute',
              left: `${debugPanelPosition.x}px`,
              top: `${debugPanelPosition.y}px`,
              right: 'auto',
              bottom: 'auto',
              maxHeight: showDebugPanel ? 'min(78vh, 620px)' : 'none',
              overflow: showDebugPanel ? 'auto' : 'visible',
            }}
          >
            <button
              type="button"
              className="sama-debug-toggle"
              style={{ position: 'static', right: 'auto', bottom: 'auto', width: '100%' }}
              onClick={() => setShowDebugPanel((prev) => !prev)}
            >
              {showDebugPanel ? 'Hide Layout Debug' : 'Layout Debug'}
            </button>

            {showDebugPanel && (
              <div className="sama-debug-body">
                <div
                  className="sama-debug-drag-handle"
                  onPointerDown={startDebugPanelDrag}
                  onPointerMove={continueDebugPanelDrag}
                  onPointerUp={endDebugPanelDrag}
                  onPointerCancel={endDebugPanelDrag}
                >
                  Drag layout panel
                </div>

                <div className="sama-debug-title">Samaprabha Placement</div>

                <label className="sama-debug-row">
                  <span>Phase</span>
                  <select value={debugPhase} onChange={(event) => setDebugPhase(Number(event.target.value))}>
                    {DEBUG_PHASE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                  <span />
                </label>

                <label className="sama-debug-row">
                  <span>Element</span>
                  <select value={selectedDebugKey} onChange={(event) => setSelectedDebugKey(event.target.value)}>
                    {samaDebugOptions.map((option) => (
                      <option key={option.key} value={option.key}>{option.label}</option>
                    ))}
                  </select>
                  <span />
                </label>

                {selectedDebugOption.fields.map((field) => (
                  <label className="sama-debug-row" key={field}>
                    <span>{field}</span>
                    <input
                      type="range"
                      min={SAMA_DEBUG_FIELD_RANGE[field]?.min ?? 0}
                      max={SAMA_DEBUG_FIELD_RANGE[field]?.max ?? 100}
                      step={SAMA_DEBUG_FIELD_RANGE[field]?.step ?? 0.1}
                      value={getDebugValue(field)}
                      onChange={(event) => updateDebugValue(field, event.target.value)}
                    />
                    <input
                      type="number"
                      step="0.1"
                      value={getDebugValue(field)}
                      onChange={(event) => updateDebugValue(field, event.target.value)}
                    />
                  </label>
                ))}

                {(selectedDebugOption.fields.includes('l') || selectedDebugOption.fields.includes('cx')) && (
                  <div className="sama-debug-grid">
                    <button type="button" onClick={() => nudgeDebugField(selectedDebugOption.fields.includes('cy') ? 'cy' : 't', -0.5)}>up</button>
                    <button type="button" onClick={() => nudgeDebugField(selectedDebugOption.fields.includes('cx') ? 'cx' : 'l', -0.5)}>left</button>
                    <button type="button" onClick={() => nudgeDebugField(selectedDebugOption.fields.includes('cx') ? 'cx' : 'l', 0.5)}>right</button>
                    <button type="button" onClick={() => nudgeDebugField(selectedDebugOption.fields.includes('cy') ? 'cy' : 't', 0.5)}>down</button>
                  </div>
                )}

                <div className="sama-debug-actions">
                  <button type="button" onClick={copyDebugLayout}>Copy Layout</button>
                  <button
                    type="button"
                    onClick={() => {
                      window.localStorage.removeItem(SAMA_DEBUG_STORAGE_KEY);
                      setDebugLayout(createDefaultLayout());
                    }}
                  >
                    Reset
                  </button>
                </div>
                <pre>{JSON.stringify(activeLayout, null, 2)}</pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
