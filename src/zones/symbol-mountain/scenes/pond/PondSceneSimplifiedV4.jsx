import PoseImage, { usePreloadPoses } from '../../../../lib/components/animation/PoseImage';
// zones/symbol-mountain/scenes/pond/PondSceneSimplifiedV6.jsx
// Pond gameplay: hold the rock, drag the flowers aside, then hold the lotus.
// Rock teaches the hold mechanic once. Flowers teach the drag mechanic once.
// Lotus gets its own intro hold demo, then uses visual reminders only.

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo } from 'react';
import './PondScene.css';
import VakratundaLeafWater, { layoutToLeafGeometry, layoutToLeafStarts } from './VakratundaLeafWater';
import muddyPondAsset from './assets/cartoon_muddy_puddle_asset.png';
import '../../../../lib/styles/zone-themes.css'; // Ensure theme vars are loaded
import { getZoneTheme } from '../../../../lib/config/ZoneThemes';
import { getOpeningModal } from '../../../../lib/config/content/openingModals';
import { getCompletionModal } from '../../../../lib/config/content';

// Shared Components
import OpeningModal from '../../../shared/components/OpeningModal';

// --- NEW MASTER LAYOUT & CONFIG ---
import GameLayout from '../../../../lib/components/layout/GameLayout';
// ----------------------------------

// Import scene management components
import SceneManager from "../../../../lib/components/scenes/SceneManager";
import MessageManager from "../../../../lib/components/scenes/MessageManager";
import InteractionManager from "../../../../lib/components/scenes/InteractionManager";
import GameStateManager from "../../../../lib/services/GameStateManager";
import ProgressManager from '../../../../lib/services/ProgressManager';
import SimpleSceneManager from '../../../../lib/services/SimpleSceneManager';

import useSceneReset from '../../../../lib/hooks/useSceneReset';
import { getSceneResetConfig } from '../../../../lib/config/SceneResetConfigs';
import { useGameSounds } from '../../../../lib/hooks/useGameSounds';
import { sfx } from '../../../../lib/audio/sfx';
import useVoiceGuidance from '../../../../lib/hooks/useVoiceGuidance';
import { useGaneshaVoice } from '../../../../lib/hooks/useGaneshaVoice';
import useAudioPreference from '../../../../lib/hooks/useAudioPreference';
import AudioToggle from '../../../../lib/components/ui/AudioToggle';
import usePauseAwareTimeout from '../../../../lib/hooks/usePauseAwareTimeout';
import useSidebarPause from '../../../../lib/hooks/useSidebarPause';
import { getLineCue } from '../../../../lib/config/content/voiceCues';
import useResumeCountdown from '../../../../lib/hooks/useResumeCountdown';
import ResumeCountdown from '../../../../lib/components/feedback/ResumeCountdown';
import VOReplayButton from '../../../../lib/components/feedback/VOReplayButton';

// UI Components
import CulturalCelebrationModal from '../../../../lib/components/progress/CulturalCelebrationModal';
import CulturalProgressExtractor from '../../../../lib/services/CulturalProgressExtractor';
import SparkleAnimation from '../../../../lib/components/animation/SparkleAnimation';
import GaneshaGestureCue from '../../../../lib/components/gesture/GaneshaGestureCue';
import { useMiniGesture } from '../../../../lib/hooks/useMiniGesture';
import FireworksCompletion from '../../../../lib/components/feedback/FireworksCompletion';
import CalmGoldenFireworks from '../../../../lib/components/feedback/CalmGoldenFireworks';
import GestureDemo from '../../../../lib/components/feedback/GestureDemo';
import SymbolSidebar from '../../shared/components/SymbolSidebar';
import SceneCompletionCelebration from '../../../../lib/components/celebration/SceneCompletionCelebration';
import InnerMandala from '../../../../lib/components/celebration/InnerMandala';
import { speakWithRetry } from '../../../../lib/utils/speakWithRetry';
import ZoneBadgeButton from '../../../../lib/components/navigation/ZoneBadgeButton';
import { getCollectionTarget } from '../../../../lib/utils/collectionTarget';
import SimpleDiscoveryOverlay from '../../../shared/components/SimpleDiscoveryOverlay';
import SymbolAutoReveal from '../../../../lib/components/reveal/SymbolAutoReveal';
import useGuardedReveal from '../../../../lib/hooks/useGuardedReveal';
import useFirstLineWatch from '../../../../lib/hooks/useFirstLineWatch';
import SceneStallPrompt from '../../../../lib/components/feedback/SceneStallPrompt';

// Images
import pondBgFixed from './assets/images/pond-bg-fixed.webp';
import pondStreamOverlay from './assets/images/pond-stream-overlay.webp';
import pondTurtleSad from './assets/images/pond-turtle-blink.webp'; // the same turtle as Nirvighnam, blinking (2.5 s rest); fitted to the old picture's box
// Lotus: stills + two play-once animations, all cut from "Animated Golden Lotus Bloom" and aligned on
// the stem base (2026-12-01). Rise = drooping bud lifts and turns gold (water arrives);
// bloom = bud opens (hold done). Each still is the matching end frame, so swaps don't pop.
import lotusDormant from './assets/images/lotus-droop-still.webp';
import lotusUpright from './assets/images/lotus-upright-still.webp';
import lotusBloomedImg from './assets/images/lotus-bloomed-still.webp';
import lotusRiseAnim from './assets/images/lotus-rise-once-anim.webp';   // 5 clean poses x 250ms (no blended in-betweens: they showed as a ghost)
import lotusBloomAnim from './assets/images/lotus-bloom-once-anim.webp'; // 4 clean poses x 220ms
const LOTUS_ANIM_MS = { rise: 1250, bloom: 880 };
import pondBigRock from './assets/images/pond-big-rock.webp';
import pondPebble from './assets/images/pond-pebble.webp';
import pondFlower from './assets/images/pond-flower.webp';
import mooshikaCoach from "./assets/images/mooshika-coach.webp";
import { symbolMooshikaColored, symbolBellyColored, symbolLotusColored, symbolTrunkColored, symbolModakColored } from '../../shared/symbolGifs'; // animated pictures

// Mission images
import lotusBefore from './assets/images/lotus-before.webp';
import lotusAfter from './assets/images/lotus-after.webp';
import trunkBefore from './assets/images/trunk-before.webp';
import trunkAfter from './assets/images/trunk-after.webp';
import ganeshaCharacter from './assets/images/ganesha-character.webp';
import useNoLongPressMenu from '../../../../lib/hooks/useNoLongPressMenu';


import { HINT_PILOT, PILOT_FIRST_MS, PILOT_GAP_MS } from '../../../../lib/utils/hintPilot';

const RESUME_DELAY_MS = 3000;

const PHASES = {
  INITIAL: 'initial',           // heavy rock blocks water
  ROCK_MOVING: 'rock_moving',   // child holding rock
  REEDS_ACTIVE: 'reeds_active', // rock moved, soft reeds still block water
  TRUNK_SOLVED: 'trunk_solved', // reeds parted, water reaches lotus
  TRUNK_REVEAL: 'trunk_reveal', // SymbolAutoReveal card for trunk showing
  LOTUS_ACTIVE: 'lotus_active', // lotus upright, press-and-hold enabled
  BLOOMED: 'bloomed',           // lotus bloomed, about to reveal lotus card
  COMPLETE: 'complete'
};

// Which first game Pond plays. true = the rock press-and-hold, then move the flowers aside (recorded VO),
// drawn on the new muddy-pond + stream art. false = the Vakratunda leaf-and-water game (VakratundaLeafWater).
const POND_ROCK_GAME = true;

const VOICE_LINES = {
  // Entry
  opening: 'The lotus needs water to bloom. Let’s help the water reach it.',

  // Hint pilot reminders: second sentence only. Recordings are cut from mountain-pond-02 / -04, so keep the text identical.
  rockRemind: 'Press and hold to move it.',
  reedsRemind: 'Gently move them aside.',

  // Trunk phase (strength, then gentleness) — first
  rockRound: 'The rock is blocking the stream. Press and hold to move it.',
  // 1st-occurrence corrective line for releasing a hold too early — its own
  // error-type ladder, separate from the idle-hint L2/L3 lines below.
  earlyRock: 'Keep holding.',
  reedsRound: 'The flowers are in the water’s way. Gently move them aside.',
  earlyReeds: 'A little farther.',
  // Leaf-and-water game (replaces the rock / reeds beats). Opening line names the action; the hand cues on "Drag".
  leafOpening: 'The rock is blocking the water! Drag a leaf into the water to find another way.',
  leafPlaced: 'Now drag the little circle to turn this leaf.',
  leafTurning: 'Look! The water is changing direction!',
  leafSecond: 'Look! The water has a new path. Now drag the other leaf into the stream.',
  trunkSuccess: POND_ROCK_GAME ? 'The water reached the lotus.' : 'You found another way! The lotus is standing tall.',
  // Adaptive hint ladder: L1 is visual only, so only L2 / L3 have a line.
  leafHintPlaceL2: 'Try putting a leaf in the water.',
  leafHintPlaceL3: 'Move a leaf into the water’s path.',
  leafHintRotateL2: 'Try turning the little circle.',
  leafHintRotateL3: 'Drag the little circle to turn the leaf.',
  leafHintGuideL2: 'Can you guide the water towards the lotus?',
  leafHintGuideL3: 'Try moving or turning a leaf.',
  leafHintSecondPlaceL2: 'Could the other leaf help?',
  leafHintSecondPlaceL3: 'Drag the other leaf into the water’s path.',
  leafHintSecondRotateL2: 'Try turning the little circle.',
  leafHintSecondRotateL3: 'Drag the circle to guide the water towards the lotus.',

  // Lotus phase (press-and-hold to bloom) — second
  lotusRound: 'Hold the bud to help it bloom.',
  earlyLotus: 'Keep holding.',
  lotusBloomed: POND_ROCK_GAME ? 'The lotus bloomed, even in the muddy pond.' : 'The lotus bloomed, even in the mud!',

  // Completion
  complete: 'You used strength, then gentleness, and helped the lotus bloom.'
};

// Leaf-game lines that carry a teaching hand, and which hand. The hand appears on the line's
// action word (see VOICE_CUES 'pond:<key>') and only then: place = short drag, turn = swing the
// round button (turnBig = wider swing), guide = drag the other leaf.
const LEAF_HAND_BY_LINE = {
  leafOpening: 'place',
  leafPlaced: 'turn',
  leafHintPlaceL2: 'place',
  leafHintPlaceL3: 'placeFar',
  leafHintRotateL2: 'turn',
  leafHintRotateL3: 'turnBig',
  leafSecond: 'guide',
  leafHintSecondPlaceL2: 'guide',
  leafHintSecondPlaceL3: 'guide',
  leafHintSecondRotateL2: 'turn',
  leafHintSecondRotateL3: 'turnBig',
  leafHintGuideL2: 'turn',
  leafHintGuideL3: 'guide',
};

const missionImages = {
  lotus: { before: lotusBefore, after: lotusAfter },
  trunk: { before: trunkBefore, after: trunkAfter }
};

// ==================== V6 GAMEPLAY CONFIG ====================
// Coordinates are % of the background container.
const ROCK_HOLD_MS = 1600;
const REEDS_DRAG_DISTANCE = 90;

// Lotus phase: press-and-hold to bloom. Same forgiving-release feel as before.
const LOTUS_HOLD_MS = 1800;
const HOLD_DECAY_MULTIPLIER = 2;
const HOLD_RESET_GRACE_MS = 1000;

const LOTUS_GLOW_MS = 900;           // glow burst duration as the lotus wakes up
const TRUNK_REVEAL_DELAY_MS = 1200;  // pause before the trunk SymbolAutoReveal card
const WATER_TO_REEDS_MS = 900;
const WATER_TO_POND_MS = 1100;
const POND_OVERLAY_MID = null;
const POND_OVERLAY_FRONT = '';
// Layout editor panel (the "Layout" button) is a dev tool: hidden for children unless the URL has ?debug=1.
const POND_LAYOUT_UI_ENABLED = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('debug') === '1';
const SHOW_HIT_ZONES = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('hitzones');
// =============================================================

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught in ErrorBoundary:", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong.</h2>
          <details>
            <summary>Error Details</summary>
            <p>{this.state.error && this.state.error.toString()}</p>
            <pre>{this.state.errorInfo && this.state.errorInfo.componentStack}</pre>
          </details>
          <button onClick={() => window.location.reload()}>Reload Scene</button>
        </div>
      );
    }

    return this.props.children;
  }
}

const PondSceneSimplifiedV5 = ({
  onComplete,
  onNavigate,
  zoneId = 'symbol-mountain',
  sceneId = 'pond'
}) => {
  return (
    <ErrorBoundary>
      <SceneManager
        zoneId={zoneId}
        sceneId={sceneId}
        initialState={{
          rockMoved: false,
          reedsParted: false,
          streamSolved: false,
          lotusUpright: false,
          lotusBloomed: false,
          lotusSuccessDone: false,
          phase: 'initial',
          currentFocus: 'trunk',
          discoveredSymbols: {
            mooshika: true,
            modak: true,
            belly: true,
          },
          welcomeShown: false,
          currentPopup: null,
          showingCompletionScreen: false,
          stars: 0,
          completed: false,
          progress: {
            percentage: 0,
            starsEarned: 0,
            completed: false
          }
        }}
      >
        {({ sceneState, sceneActions, isReload }) => (
          <PondSceneContent
            sceneState={sceneState}
            sceneActions={sceneActions}
            isReload={isReload}
            onComplete={onComplete}
            onNavigate={onNavigate}
            zoneId={zoneId}
            sceneId={sceneId}
          />
        )}
      </SceneManager>
    </ErrorBoundary>
  );
};

const SCENE_IMAGES = [
  pondBgFixed,
  pondStreamOverlay,
  pondTurtleSad,
  lotusDormant,
  lotusUpright,
  lotusBloomedImg,
  pondBigRock,
  pondPebble,
  pondFlower,
  symbolMooshikaColored,
  symbolModakColored,
  symbolBellyColored,
  symbolLotusColored,
  symbolTrunkColored,
];

const PondSceneContent = ({
  sceneState,
  sceneActions,
  isReload,
  onComplete,
  onNavigate,
  zoneId,
  sceneId
}) => {
  usePreloadPoses(SCENE_IMAGES);
  const { resetScene } = useSceneReset(sceneActions, 'symbol-mountain', 'pond', getSceneResetConfig('pond'));
  const completionModalContent = getCompletionModal(zoneId, sceneId);
  const activeProfile = GameStateManager.getActiveProfile();
  const profileName = activeProfile?.name || 'Friend';

  const [showSparkle, setShowSparkle] = useState(null);
  const [showSceneCompletion, setShowSceneCompletion] = useState(false);
  const [showMandala, setShowMandala] = useState(false);
  const [showCulturalCelebration, setShowCulturalCelebration] = useState(false);
  const [isSymbolPopupOpen, setIsSymbolPopupOpen] = useState(false);
  const [fireworksFinished, setFireworksFinished] = useState(false);
  const [layoutOpen, setLayoutOpen] = useState(false);
  const [layoutKey, setLayoutKey] = useState('rock');
  // Layout debug: the orange hand/water dots clutter the flowers, so only the selected one shows unless this is on.
  const [showLayoutPoints, setShowLayoutPoints] = useState(false);
  const [layoutCopyMsg, setLayoutCopyMsg] = useState('');
  const [layoutPanelPos, setLayoutPanelPos] = useState(null); // {x, y} px, null = default top-right
  const layoutDragRef = useRef(null); // { pointerId, offsetX, offsetY }

  const handleLayoutDragStart = useCallback((e) => {
    const panelEl = e.currentTarget.closest('.pond-layout-panel');
    if (!panelEl) return;
    const rect = panelEl.getBoundingClientRect();
    layoutDragRef.current = {
      pointerId: e.pointerId,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }, []);

  const handleLayoutDragMove = useCallback((e) => {
    const drag = layoutDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    setLayoutPanelPos({ x: e.clientX - drag.offsetX, y: e.clientY - drag.offsetY });
  }, []);

  const handleLayoutDragEnd = useCallback((e) => {
    if (layoutDragRef.current?.pointerId === e.pointerId) {
      layoutDragRef.current = null;
    }
  }, []);
  const DEFAULT_POND_LAYOUT = {
    rock: { x: 23.8, y: 49.4, size: 28 },
    rockHit: { x: 31.9, y: 54.7, size: 13.6 },
    flowers: { x: 50.8, y: 53, size: 12 },
    lotus: { x: 71, y: 54, size: 8.5 },
    lotusHit: { x: 70.85, y: 52.5, size: 7 }, // centred on the closed BUD, not the open flower
    reflection: { x: 76, y: 66, size: 20 },
    water: { x: 0, y: 67.8, size: 78 },
    streamOverlay: { x: 0.2, y: 44.1, size: 81 },
    // Each flower and pebble is now a fully independent stage-positioned
    // element (own x/y/size) — NOT nested inside the reeds-swipe group, so
    // dragging one never drags the others as a group.
    flower1: { x: 53.1, y: 58.4, size: 9 },
    flower2: { x: 52.1, y: 56.2, size: 10, rot: 14 },
    flower3: { x: 52, y: 54.8, size: 11, rot: -26 },
    flower4: { x: 50.9, y: 53.7, size: 12 },
    pebble1: { x: 51.8, y: 64.4, size: 10 },
    pebble2: { x: 55.7, y: 67.5, size: 7 },
    pebble3: { x: 57.9, y: 69.3, size: 6 },
    pebble4: { x: 55.7, y: 67.9, size: 5.5 },
    turtle: { x: 67.5, y: 37, size: 6.5 },
    // Hand cues are absolute CENTRE points (% of stage), unlike the element x/y above which are
    // box corners. Measured from the checklist screenshots at 1024x670: the flower/pebble cluster
    // is centred near (53, 59) and the lotus bud near (69.5, 52.5).
    reedsCueFrom: { x: 49.4, y: 60.2, size: 0 },
    reedsCueToIntro: { x: 64.5, y: 59.6, size: 0 },
    reedsCueToL3: { x: 64.5, y: 59.6, size: 0 },
    reedsCueToL2: { x: 60.8, y: 59.8, size: 0 },
    lotusCue: { x: 74.4, y: 57.9, size: 0 }, // bud centre
    rockCue: { x: 37.9, y: 61.7, size: 0 },
    // Leaf-water game (stage % — same stage as everything else). Source/rock/pond are the
    // CENTRES the water physics uses; size on rock/pond = horizontal radius as % of stage width.
    leafSource: { x: 18.2, y: 65.5, size: 0 },
    leafRock: { x: 41.9, y: 66.7, size: 9.8 },
    leafPond: { x: 70.8, y: 63.7, size: 8.5 },
    leaf1: { x: 37.1, y: 39.2, size: 0 },
    leaf2: { x: 58.6, y: 56.7, size: 0 },
    leaf3: { x: 71.8, y: 46.3, size: 0 },
    mud: { x: 57, y: 55, size: 39 },
  };
  const [pondLayout, setPondLayout] = useState(DEFAULT_POND_LAYOUT);
  const leafGeometry = useMemo(() => layoutToLeafGeometry(pondLayout), [pondLayout]);
  const leafStarts = useMemo(() => layoutToLeafStarts(pondLayout), [pondLayout]);
  const pondStageRef = useRef(null);
  const elementDragRef = useRef(null); // { key, offsetX, offsetY }

  const stagePctFromEvent = useCallback((e, el) => {
    const rect = el?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return null;
    return {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
  }, []);

  const startMainDrag = useCallback((key, e) => {
    if (!layoutOpen) return;
    e.preventDefault();
    e.stopPropagation();
    const pt = stagePctFromEvent(e, pondStageRef.current);
    if (!pt) return;
    // With "Flowers + pebbles (group)" selected, dragging any flower or pebble moves the whole group.
    if (layoutKey === 'cluster' && CLUSTER_KEYS.includes(key)) {
      elementDragRef.current = { group: true, lastX: pt.x, lastY: pt.y };
      try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* ignore */ }
      return;
    }
    const current = pondLayout[key];
    elementDragRef.current = { key, offsetX: pt.x - current.x, offsetY: pt.y - current.y };
    setLayoutKey(key);
    try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* synthetic/inactive pointer — safe to ignore */ }
  }, [layoutOpen, layoutKey, pondLayout, stagePctFromEvent]);

  const onElementDragMove = useCallback((e) => {
    const d = elementDragRef.current;
    if (!d) return;
    const pt = stagePctFromEvent(e, pondStageRef.current);
    if (!pt) return;
    if (d.group) {
      const dx = pt.x - d.lastX;
      const dy = pt.y - d.lastY;
      d.lastX = pt.x;
      d.lastY = pt.y;
      setPondLayout((cur) => shiftGroup(cur, dx, dy));
      return;
    }
    const x = Number(Math.max(0, Math.min(100, pt.x - d.offsetX)).toFixed(1));
    const y = Number(Math.max(0, Math.min(100, pt.y - d.offsetY)).toFixed(1));
    setPondLayout((cur) => ({ ...cur, [d.key]: { ...cur[d.key], x, y } }));
  }, [stagePctFromEvent]);

  const endElementDrag = useCallback(() => { elementDragRef.current = null; }, []);

  // "cluster" = flower1-4 + pebble1-4 edited as one group. It shows flower1's
  // x/y/size; x/y edits shift every member by the same delta and size edits
  // scale every member's size by the same factor, so the arrangement is kept.
  // Two pebbles only (2026-11-30): pebble3/4 stay in the layout data but are not drawn.
  const CLUSTER_KEYS = ['flower1', 'flower2', 'flower3', 'flower4', 'pebble1', 'pebble2'];
  // Moving the group also carries what belongs to the flowers: their swipe zone (which also sets
  // where the water waits) and the flower hand points, so nothing is left behind.
  const CLUSTER_FOLLOWERS = ['flowers', 'reedsCueFrom', 'reedsCueToIntro', 'reedsCueToL3', 'reedsCueToL2'];
  function shiftGroup(cur, dx, dy) {
    const next = { ...cur };
    [...CLUSTER_KEYS, ...CLUSTER_FOLLOWERS].forEach((key) => {
      next[key] = {
        ...cur[key],
        x: Number(Math.max(0, Math.min(100, cur[key].x + dx)).toFixed(1)),
        y: Number(Math.max(0, Math.min(100, cur[key].y + dy)).toFixed(1)),
      };
    });
    return next;
  }
  // Layout debug: flowers/pebbles sit under the invisible hit zones, so while the panel is open
  // they are lifted above them (easy to grab), and the selected one gets an outline.
  const layoutPieceStyle = (key) => {
    if (!layoutOpen) return {};
    const selected = layoutKey === key || (layoutKey === 'cluster' && CLUSTER_KEYS.includes(key));
    return {
      zIndex: selected ? 46 : 31,
      filter: selected ? 'drop-shadow(0 0 2px #e53935) drop-shadow(0 0 4px #e53935)' : undefined,
    };
  };
  const activeLayout = layoutKey === 'cluster' ? pondLayout.flower1 : pondLayout[layoutKey];
  const round1 = (n) => Number(n.toFixed(1));

  const updatePondLayout = (field, value) => {
    const next = Number(value);
    setPondLayout((current) => {
      if (layoutKey !== 'cluster') {
        return { ...current, [layoutKey]: { ...current[layoutKey], [field]: next } };
      }
      const anchor = current.flower1[field];
      if (field === 'x') return shiftGroup(current, next - anchor, 0);
      if (field === 'y') return shiftGroup(current, 0, next - anchor);
      const updated = { ...current };
      CLUSTER_KEYS.forEach((key) => {
        const old = current[key][field];
        const val = field === 'size'
          ? (anchor ? old * (next / anchor) : old)
          : old + (next - anchor);
        updated[key] = { ...current[key], [field]: round1(Math.max(0, val)) };
      });
      return updated;
    });
  };

  // Discovery overlay states

  // Resume popup states
  const [showResumePopup, setShowResumePopup] = useState(false);
  const [resumeMessage, setResumeMessage] = useState('');
  const [showDiscoveryFlip1, setShowDiscoveryFlip1] = useState(false); // eslint-disable-line no-unused-vars
  const [showDiscoveryFlip2, setShowDiscoveryFlip2] = useState(false); // eslint-disable-line no-unused-vars
  const [revealConfig, setRevealConfig] = useState(null);

  // ==================== V6 HOLD-TO-BLOOM STATE (single lotus) ====================
  // holdProgress: 0–1. Drives the glow ring + bud "stirring" animation.
  const [holdProgress, setHoldProgress] = useState(0);
  const holdTimerRef = useRef(null);       // active hold rAF id
  const holdReleaseRef = useRef(null);     // release decay rAF id
  const holdResetTimerRef = useRef(null);  // 1s grace timer

  // ==================== TRUNK GAME ====================
  const [rockHoldProgress, setRockHoldProgress] = useState(0);
  const rockHoldRafRef = useRef(null);
  const rockHoldStartRef = useRef(null);
  const rockHoldSoundRef = useRef(null); // stop() of the sound under the press and hold
  const stopRockHoldSound = useCallback(() => { rockHoldSoundRef.current?.(); rockHoldSoundRef.current = null; }, []);
  useEffect(() => { sfx.preload(['holdRock', 'rockMoves', 'flowerBrush', 'lotusBloom']); return stopRockHoldSound; }, [stopRockHoldSound]);

  const [reedsDragActive, setReedsDragActive] = useState(false);
  const [reedsProgress, setReedsProgress] = useState(0);
  const reedsStartXRef = useRef(null);

  const [waterStage, setWaterStage] = useState(0);
  const [leafWaterDone, setLeafWaterDone] = useState(false);
  const [leafGameKey, setLeafGameKey] = useState(0);
  // The opening line has finished (the hint clock starts then) / is at its "Drag" word (short drag hand).
  const [leafIntroDone, setLeafIntroDone] = useState(false);
  const [leafHand, setLeafHand] = useState(null); // which hand demo the leaf game shows right now (null = none)
  // ================================================================


  // Mini gesture cue
  const { miniGesture, triggerMiniGesture } = useMiniGesture();

  // Audio
  const { isAudioOn, toggleAudio } = useAudioPreference();
  const { speak, stop: stopSpokenVoice, mute: muteSpokenVoice } = useGaneshaVoice();
  // Sidebar = true pause: tracks the in-flight line so it can be replayed after the sidebar closes.
  const sidebarPause = useSidebarPause();
  const {
    playTracked,
    clearActive: clearActiveVoice,
    beginPause: beginSidebarPause,
    endPause: endSidebarPause,
  } = sidebarPause;
  const pondPaused = isSymbolPopupOpen || sidebarPause.isSidebarPaused;
  // Beat = current phase. Set during render so a clip started this render is tagged with it.
  sidebarPause.setBeat(String(sceneState?.phase));
  const { setGlobalVolume } = useGameSounds();
  const { startMusic, stopMusic, setVoiceVolume, playCorrect, playPowerUnlock, playCelebration } = useVoiceGuidance(
    zoneId, sceneId, {
      enableMusic: true,
      musicVolume: 0.06,
      sfxVolume: 0.7,
      idleTimeout: 20,
      resumeDelay: RESUME_DELAY_MS,
    }
  );
  const playBloom = playCorrect;
  const playChime = playCorrect;
  const playGlow = playPowerUnlock;
  const playTwinkle = playCelebration;
  const revealConfigRef = useRef(null);
  revealConfigRef.current = revealConfig;
  const firstLineStartedRef = useRef(new Set());
  const {
    showRevealOnce,
    markShown,
    resetReveals,
    expectReveal,
    stall: revealStall,
    resolveStall: resolveRevealStall,
  } = useGuardedReveal({
    sceneKey: 'pond',
    getRevealConfig: () => revealConfig,
    setRevealConfig,
    paused: pondPaused,
    getSnapshot: () => ({
      phase: sceneStateRef.current?.phase,
      revealConfig: revealConfigRef.current?.symbolId || null,
    }),
  });
  const {
    arm: armFirstLineWatch,
    markStarted: markFirstLineStarted,
    stall: firstLineStall,
    resolveStall: resolveFirstLineStall,
  } = useFirstLineWatch({
    sceneKey: 'pond',
    paused: pondPaused,
    getSnapshot: () => ({ phase: sceneStateRef.current?.phase }),
  });
  const stall = revealStall || firstLineStall;
  const resolveStall = revealStall ? resolveRevealStall : resolveFirstLineStall;

  const getRevealDetails = useCallback((symbolId) => {
    if (symbolId === 'trunk') return {
      symbolId: 'trunk', symbolName: 'Trunk',
      affirmation: 'I can be strong and gentle.', symbolImage: symbolTrunkColored
    };
    return {
      symbolId: 'lotus', symbolName: 'Lotus',
      affirmation: 'I can keep growing when things are hard.', symbolImage: symbolLotusColored
    };
  }, []);
  const showPondReveal = useCallback((symbolId, source) => {
    return showRevealOnce(symbolId, getRevealDetails(symbolId), source);
  }, [getRevealDetails, showRevealOnce]);

  useEffect(() => {
    if (revealConfig?.symbolId) markShown(revealConfig.symbolId);
  }, [markShown, revealConfig?.symbolId]);
  useEffect(() => {
    setVoiceVolume(isAudioOn ? 1 : 0);
    if (!isAudioOn) muteSpokenVoice(); // finish any in-flight line silently, on schedule
  }, [isAudioOn, setVoiceVolume, muteSpokenVoice]);
  useEffect(() => { if (sceneState?.welcomeShown) startMusic(); }, [sceneState?.welcomeShown]);
  useEffect(() => {
    setGlobalVolume(0.35);
    return () => { stopMusic(); setGlobalVolume(1.0); };
  }, []);

  // Resume popup timeout ref
  const resumePopupTimeoutRef = useRef(null);

  // Backfill missing phase for older saved state objects (effect, not render).
  useEffect(() => {
    if (!sceneState?.phase) sceneActions.updateState({ phase: 'initial' });
  }, [sceneState?.phase, sceneActions]);

  // Live ref of sceneState so rAF hold callbacks never read a stale snapshot
  // (two-finger simultaneous holds were losing blooms).
  const sceneStateRef = useRef(sceneState);
  useEffect(() => { sceneStateRef.current = sceneState; }, [sceneState]);

  const progressiveHintRef = useRef(null);
  const reloadHandledRef = useRef(false);
  const pondCompletionSavedRef = useRef(false);

  const lastAnnouncedPromptRef = useRef(null);
  const resumePromptPlayedRef = useRef(false);
  const idleVoGateRef = useRef(false);
  const wasAudioOnRef = useRef(isAudioOn);
  const [hintResetKey, setHintResetKey] = useState(0);
  const [idleHintLevel, setIdleHintLevel] = useState(0);
  const lastIdleInteractionAtRef = useRef(Date.now());
  const l2VoiceEndedAtRef = useRef(null);
  const IDLE_HINT_L1_MS = 12000;
  const IDLE_HINT_L3_MS = 25000;
  // Pilot: the reminder clock runs only once this step's instruction has been heard.
  const pilotArmedRef = useRef(false);
  const pilotSpokenRef = useRef(new Set());

  // Time-based hint level still comes from 10 / 18 / 26. forcedHintLevel lets
  // repeated incorrect attempts move help forward without making an
  // actively-trying child wait out the full ladder.
  const [forcedHintLevel, setForcedHintLevel] = useState(0);
  const lastSpokenHintLevelRef = useRef(0);

  const rockFailedAttemptsRef = useRef(0);
  const reedsFailedAttemptsRef = useRef(0);
  const lotusFailedAttemptsRef = useRef(0);

  const rockMeaningfulInteractionRef = useRef(false);
  const reedsMeaningfulInteractionRef = useRef(false);
  const lotusMeaningfulInteractionRef = useRef(false);
  const rockHoldLearnedRef = useRef(false);
  const reedsDragLearnedRef = useRef(false);

  const rockHoldProgressRef = useRef(0);
  const holdProgressRef = useRef(0);

  const effectiveHintLevel = Math.max(idleHintLevel, forcedHintLevel);

  const resetIdleBaseline = useCallback(() => {
    pilotArmedRef.current = true;
    idleVoGateRef.current = false;
    setIdleHintLevel(0);
    setForcedHintLevel(0);
    lastSpokenHintLevelRef.current = 0;
    lastIdleInteractionAtRef.current = Date.now();
    l2VoiceEndedAtRef.current = null;
  }, []);

  const rearmIdleHints = useCallback(() => {
    setHintResetKey(k => k + 1);
  }, []);

  // A genuine attempt (hold past ~20%, drag past ~12%) earns a fresh 10 / 18 / 26 window ONLY when
  // no hint is showing. It is not progress, so a hint already up (L1/L2/L3, hand + VO) stays until
  // the mechanic is completed — and it no longer wipes the failed-attempt streak, so repeated
  // partial tries still earn L2/L3 help early.
  const effectiveHintLevelRef = useRef(0);
  effectiveHintLevelRef.current = effectiveHintLevel;
  const markMeaningfulInteraction = useCallback(() => {
    if (effectiveHintLevelRef.current >= 1) return;
    setForcedHintLevel(0);
    lastSpokenHintLevelRef.current = 0;
    rearmIdleHints();
  }, [rearmIdleHints]);

  // Show the gesture demo (rock hold / flower drag) right away
  // when each phase starts, same "introGesture" pattern as FlowerJourneyGame2 —
  // not just after the idle-hint ladder escalates. Auto-clears after 6s (or
  // instantly on any touch, via GestureDemo's own dismiss-on-pointerdown).
  const [pondIntroGesture, setPondIntroGesture] = useState(false);
  const safeSetTimeoutRef = useRef((fn, ms) => { const id = window.setTimeout(fn, ms); return () => window.clearTimeout(id); });
  // Keyed on the actual gameplay beat (rock / flowers / lotus), not on every
  // raw phase change — INITIAL -> ROCK_MOVING is a beat the child causes by
  // already holding, and retriggering the tutorial mid-hold is wrong.
  const interactionBeat = !sceneState?.welcomeShown
    ? null
    : (sceneState.phase === PHASES.INITIAL || sceneState.phase === PHASES.ROCK_MOVING)
      ? 'rock'
      : sceneState.phase === PHASES.REEDS_ACTIVE
        ? 'flowers'
        : sceneState.phase === PHASES.LOTUS_ACTIVE
          ? 'lotus'
          : null;
  useEffect(() => {
    if (!interactionBeat) {
      setPondIntroGesture(false);
      return undefined;
    }
    // The hand is cued to the ACTION WORD of this beat's prompt line (see speakPondPromptRaw),
    // not to a guessed delay — a beat change just clears any hand left from the previous beat.
    setPondIntroGesture(false);
    return undefined;
  }, [interactionBeat]);

  // Play Again / Replay keeps this component mounted, so the local visuals (rock moved, water,
  // reveal card, mandala) must be put back by hand: resetScene() only resets saved state.
  const resetPondLocalState = () => {
    stopSpokenVoice();
    setRockHoldProgress(0);
    setReedsProgress(0);
    setWaterStage(0);
    setLeafWaterDone(false);
    setLeafGameKey((value) => value + 1);
    setLeafIntroDone(false);
    setLeafHand(null);
    setRevealConfig(null);
    resetReveals();
    firstLineStartedRef.current.clear();
    setShowMandala(false);
    setShowSparkle(null);
    setShowSceneCompletion(false);
    setPondIntroGesture(false);
  };

  // True once the scene is leaving/unmounted (a cancelled utterance still fires its onEnd).
  const leftSceneRef = useRef(false);
  useEffect(() => {
    leftSceneRef.current = false;
    return () => { leftSceneRef.current = true; };
  }, []);

  const speakPondPromptRaw = useCallback((key, onEnd) => {
    if (!VOICE_LINES[key]) {
      onEnd?.();
      return;
    }
    // Round prompts carry the teaching hand: it appears exactly when the action word is spoken.
    const showHand = () => {
      setPondIntroGesture(true);
      safeSetTimeoutRef.current(() => setPondIntroGesture(false), 6000);
    };
    // Leaf-game lines show their hand ONLY while the action word is spoken: "Drag" shows the short
    // drag hand, "turn" shows the hand swinging the round button. It never shows where to put the leaf.
    const leafHandFor = LEAF_HAND_BY_LINE[key];
    const showLeafHand = () => {
      setLeafHand(leafHandFor);
      safeSetTimeoutRef.current(() => setLeafHand(null), 4500);
    };
    speak(VOICE_LINES[key], {
      age: 7,
      style: 'child',
      moment: key === 'complete' ? 'celebration' : 'encouragement',
      onEnd,
      cue: leafHandFor
        ? getLineCue(`pond:${key}`, showLeafHand)
        : ['rockRound', 'reedsRound', 'lotusRound'].includes(key) ? getLineCue(`pond:${key}`, showHand) : null
    });
  }, [isAudioOn, speak]);

  // Every prompt / hint line runs through playTracked so a sidebar stop can never fire
  // its onEnd (the ladder would arm behind the panel) and it can be replayed on close.
  // Which line is speaking right now — read when the sidebar opens so the hand that goes with
  // it (teaching / hint demo) can come back with the replayed line.
  const currentLineKeyRef = useRef(null);
  const interruptedLineKeyRef = useRef(null);
  const replayGestureTimersRef = useRef([]);
  const speakPondPrompt = useCallback((key, onEnd) => {
    playTracked('line', (done) => {
      currentLineKeyRef.current = key;
      speakPondPromptRaw(key, () => {
        if (currentLineKeyRef.current === key) currentLineKeyRef.current = null;
        done();
      });
    }, onEnd);
  }, [playTracked, speakPondPromptRaw]);

  // The replayed line brings its hand back: prompt lines re-cue the teaching hand on their
  // action word automatically (the cue is part of the line); hint lines re-show that level's demo.
  const replayGestureFor = useCallback((key) => {
    const later = (fn, ms) => { replayGestureTimersRef.current.push(window.setTimeout(fn, ms)); };
    const SETTLE = 400; // matches the sidebar-pause settle before the replay starts
    const hintLevel = /L3$/.test(key) ? 3 : /L2$/.test(key) ? 2 : 0;
    if (hintLevel) {
      later(() => {
        // Mark it spoken so the hint effect doesn't speak it a second time.
        lastSpokenHintLevelRef.current = hintLevel;
        setForcedHintLevel(hintLevel);
      }, SETTLE);
    }
  }, []);

  // 1st mistake: a short, specific corrective VO when useful.
  // Repeated misses move visual help forward, but do not bring back a full
  // teaching hand once the mechanic has been meaningfully tried.
  const promoteHintFromErrors = useCallback((attemptRef, earlyVoiceKey) => {
    attemptRef.current += 1;
    if (attemptRef.current === 1 && earlyVoiceKey) {
      speakPondPrompt(earlyVoiceKey);
    }
    if (attemptRef.current >= 2) {
      setForcedHintLevel((level) => Math.max(level, 2));
    }
  }, [speakPondPrompt]);

  const getPromptKeyForPhase = useCallback(() => {
    if (!sceneState?.welcomeShown) return 'opening';
    if (revealConfig || showSparkle === 'final-fireworks') return null;
    // 'complete' is spoken inside the Mandala (after the Lotus petal line), not here.
    // BLOOMED = the lotus already bloomed and its card is coming: never say the "hold" prompt
    // again (on Continue it used to play, get cut by the card, then "say it with me").
    if (sceneState?.phase === PHASES.LOTUS_ACTIVE) return 'lotusRound';
    if (sceneState?.phase === PHASES.INITIAL || sceneState?.phase === PHASES.ROCK_MOVING) return POND_ROCK_GAME ? 'rockRound' : null;
    if (sceneState?.phase === PHASES.REEDS_ACTIVE) return POND_ROCK_GAME ? 'reedsRound' : null;
    return null;
  }, [
    sceneState?.phase,
    sceneState?.welcomeShown,
    revealConfig,
    showSparkle
  ]);
  // Replay counts as engagement: restart the idle clock when it starts (so no hint fires over the
  // line) and again when it really ends (so the L1/L3 window starts after the child heard it).
  // `done` releases the button's lock on the line's real end (see VOReplayButton).
  const replayCurrentVoice = useCallback((done) => {
    const replayKey = getPromptKeyForPhase();
    if (!replayKey) { done?.(); return; }
    resetIdleBaseline();
    speakPondPrompt(replayKey, () => { resetIdleBaseline(); done?.(); });
  }, [getPromptKeyForPhase, speakPondPrompt, resetIdleBaseline]);
  // The moment the child touches a leaf (Modak pattern): the line stops, its hand goes, and a
  // stopped opening line still counts as heard so the hint clock can run. A deliberate stop is
  // not a sidebar interruption, so nothing is left to replay.
  const stopVoiceForAction = useCallback(() => {
    if (currentLineKeyRef.current) {
      clearActiveVoice();
      stopSpokenVoice();
      currentLineKeyRef.current = null;
    }
    setLeafHand(null);
    setLeafIntroDone(true);
  }, [clearActiveVoice, stopSpokenVoice]);

  function onPauseHide() {
    stopSpokenVoice();
    if (rockHoldRafRef.current) {
      cancelAnimationFrame(rockHoldRafRef.current);
      rockHoldRafRef.current = null;
    }
    rockHoldStartRef.current = null;
    setReedsDragActive(false);
    reedsStartXRef.current = null;
    // Lotus press-and-hold uses its own rAF loops (not covered by
    // cancelActiveDrag, which only tracks the rock-drag state) — a
    // pointercancel-equivalent pause (tab hidden mid-hold) must stop them too,
    // or the hold silently keeps progressing/animating in the background.
    if (holdTimerRef.current) {
      cancelAnimationFrame(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (holdReleaseRef.current) {
      cancelAnimationFrame(holdReleaseRef.current);
      holdReleaseRef.current = null;
    }
    if (holdResetTimerRef.current) {
      clearTimeout(holdResetTimerRef.current);
      holdResetTimerRef.current = null;
    }
    setHoldProgress(0);
  }
  const onPauseShow = useCallback(() => {
    // resume prompt ends -> then the 10s clock starts, never before.
    const replayKey = getPromptKeyForPhase();
    if (replayKey) {
      speakPondPrompt(replayKey, resetIdleBaseline);
    } else {
      rearmIdleHints();
    }
  }, [getPromptKeyForPhase, resetIdleBaseline, speakPondPrompt, rearmIdleHints]);

  const { safeSetTimeout, clearAll: clearAllTimeouts, freeze: freezeTimeouts, thaw: thawTimeouts } = usePauseAwareTimeout({
    onHide: onPauseHide,
    onShow: onPauseShow,
    resumeDelay: RESUME_DELAY_MS,
  });
  safeSetTimeoutRef.current = safeSetTimeout;

  // Sidebar hold released (after any replay finished): thaw timers and start a fresh
  // 10/18/26 clock — the child just switched context and needs time to look and act.
  const wasSidebarPausedRef = useRef(false);
  useEffect(() => {
    const paused = sidebarPause.isSidebarPaused;
    if (wasSidebarPausedRef.current && !paused) {
      thawTimeouts();
      resetIdleBaseline();
      rearmIdleHints();
    }
    wasSidebarPausedRef.current = paused;
  }, [sidebarPause.isSidebarPaused, thawTimeouts, resetIdleBaseline, rearmIdleHints]);

  const { countdownValue } = useResumeCountdown(RESUME_DELAY_MS / 1000);

  useEffect(() => {
    return () => {
      clearAllTimeouts();
      stopSpokenVoice();
      if (rockHoldRafRef.current) cancelAnimationFrame(rockHoldRafRef.current);
      reloadHandledRef.current = false;
    };
  }, [clearAllTimeouts, stopSpokenVoice]);

  useEffect(() => {
    const wasAudioOn = wasAudioOnRef.current;
    wasAudioOnRef.current = isAudioOn;

    if (!wasAudioOn && isAudioOn) {
      idleVoGateRef.current = false;
      lastAnnouncedPromptRef.current = null;
      resumePromptPlayedRef.current = false;

      const replayKey = getPromptKeyForPhase();
      if (replayKey) speakPondPrompt(replayKey);
    }
  }, [isAudioOn, revealConfig, getPromptKeyForPhase, speakPondPrompt]);

  // Reset hook:
  // 1) clear current hint visuals
  // 2) reset idle hint level to 0
  // 3) restart the level timer from now
  useEffect(() => {
    setIdleHintLevel(0);
    setForcedHintLevel(0);
    l2VoiceEndedAtRef.current = null;
    idleVoGateRef.current = false;
    lastSpokenHintLevelRef.current = 0;
    lastIdleInteractionAtRef.current = Date.now();
  }, [hintResetKey]);

  useEffect(() => {
    if (!isAudioOn) return;
    const promptKey = getPromptKeyForPhase();
    if (!promptKey || revealConfig || showSceneCompletion || pondPaused) return;
    if (lastAnnouncedPromptRef.current === promptKey) return;

    const promptDelay = promptKey === 'rockRound'
      ? 850
      : promptKey === 'reedsRound'
        ? WATER_TO_REEDS_MS
        : 500;
    const firstLineId = `${sceneState.phase}:${promptKey}`;
    const startPrompt = () => {
      if (firstLineStartedRef.current.has(firstLineId)) return;
      firstLineStartedRef.current.add(firstLineId);
      markFirstLineStarted(firstLineId);
      speakPondPrompt(promptKey, resetIdleBaseline);
      lastAnnouncedPromptRef.current = promptKey;
    };
    armFirstLineWatch({ id: firstLineId, recover: startPrompt });

    const timer = setTimeout(() => {
      startPrompt();
    }, promptDelay);
    return () => clearTimeout(timer);
  }, [
    isAudioOn,
    sceneState?.phase,
    sceneState?.welcomeShown,
    sceneState?.completed,
    pondPaused,
    revealConfig,
    showSceneCompletion,
    armFirstLineWatch,
    markFirstLineStarted
  ]);
  // eslint-disable-next-line react-hooks/exhaustive-deps

  // Deterministic idle ladder:
  // L1 @ ~12s (subtle visual), L3 @ ~25s (stronger visual / rescue).
  useEffect(() => {
    const hintPhases = [
      PHASES.INITIAL,
      PHASES.ROCK_MOVING,
      PHASES.REEDS_ACTIVE,
      PHASES.LOTUS_ACTIVE
    ];
    const isHintPhase = (POND_ROCK_GAME ? hintPhases.includes(sceneState?.phase) : sceneState?.phase === PHASES.LOTUS_ACTIVE)
      && sceneState?.welcomeShown
      && !pondPaused
      && !revealConfig
      && !showSceneCompletion;

    if (!isHintPhase) {
      setIdleHintLevel(0);
      return;
    }

    if (HINT_PILOT) { // new step or unpaused: fresh clock
      lastIdleInteractionAtRef.current = Date.now();
      l2VoiceEndedAtRef.current = null;
    }

    const tick = setInterval(() => {
      const idleFor = Date.now() - lastIdleInteractionAtRef.current;
      let nextLevel = 0;
      if (HINT_PILOT) {
        // Reminder 1 (level 2), then reminder 2 (level 3) the same gap after line 1 ends.
        if (pilotArmedRef.current && idleFor >= PILOT_FIRST_MS) nextLevel = 2;
        if (nextLevel === 2 && l2VoiceEndedAtRef.current
          && Date.now() - l2VoiceEndedAtRef.current >= PILOT_GAP_MS) nextLevel = 3;
      } else if (idleFor >= IDLE_HINT_L3_MS) nextLevel = 3;
      else if (idleFor >= IDLE_HINT_L1_MS) nextLevel = 1;
      setIdleHintLevel(prev => (prev === nextLevel ? prev : nextLevel));
    }, 250);

    return () => clearInterval(tick);
  }, [
    sceneState?.phase,
    sceneState?.welcomeShown,
    pondPaused,
    revealConfig,
    showSceneCompletion
  ]);


  // Pilot only: speak the step's instruction at each of the two reminders.
  // Keyed on the instruction, not the phase: letting go of the rock early flips the phase back and forth
  // without a new instruction, and must not switch the reminders off.
  const pilotPromptKey = HINT_PILOT ? getPromptKeyForPhase() : null;
  useEffect(() => {
    if (HINT_PILOT) pilotArmedRef.current = false;
  }, [pilotPromptKey]);

  useEffect(() => {
    if (!HINT_PILOT) return;
    if (idleHintLevel === 0) { pilotSpokenRef.current.clear(); return; }
    if (idleHintLevel < 2 || pondPaused || revealConfig || showSceneCompletion) return;
    const promptKey = getPromptKeyForPhase();
    const spokenKey = `${promptKey}:${idleHintLevel}`;
    if (!promptKey || pilotSpokenRef.current.has(spokenKey)) return;
    pilotSpokenRef.current.add(spokenKey);
    const lineKey = { rockRound: 'rockRemind', reedsRound: 'reedsRemind' }[promptKey] || promptKey;
    if (idleHintLevel > 2) { speakPondPrompt(lineKey); return; }
    const clock = lastIdleInteractionAtRef.current;
    const stampEnded = () => {
      if (lastIdleInteractionAtRef.current !== clock) return; // old line, clock restarted
      if (!l2VoiceEndedAtRef.current) l2VoiceEndedAtRef.current = Date.now();
    };
    speakPondPrompt(lineKey, stampEnded);
    window.setTimeout(() => { if (pilotSpokenRef.current.has(spokenKey)) stampEnded(); }, 10000);
  }, [idleHintLevel, pondPaused, revealConfig, showSceneCompletion, getPromptKeyForPhase, speakPondPrompt]);

  // Idle hints are visual in Pond. Prompt VO teaches each new mechanic once;
  // corrective VO is reserved for early release / partial drag.

  // NOTE: idle-hint baseline is re-armed from inside the phase-prompt VO's
  // onEnd callback above (see speakPondPrompt(promptKey, resetIdleBaseline)),
  // not on every phase change directly — otherwise the countdown would start
  // before the child has heard the prompt.

  // Leaf game opening line ("…Drag a leaf into the water…"). The hint clock starts only when it ends
  // (KNOWN_PITFALLS 25). The started-marker is set inside the timer, so a paused/re-run effect can still speak it.
  useEffect(() => {
    const leafBeat = [PHASES.INITIAL, PHASES.ROCK_MOVING, PHASES.REEDS_ACTIVE].includes(sceneState?.phase);
    if (POND_ROCK_GAME || !sceneState?.welcomeShown || !leafBeat || leafWaterDone || leafIntroDone
      || pondPaused || revealConfig || showSceneCompletion) return undefined;
    const startTimer = window.setTimeout(() => {
      if (leftSceneRef.current || firstLineStartedRef.current.has('leaf:opening')) return;
      firstLineStartedRef.current.add('leaf:opening');
      speakPondPrompt('leafOpening', () => { if (!leftSceneRef.current) setLeafIntroDone(true); });
    }, 700);
    // A line whose "ended" event never arrives must not leave the hint clock off for good.
    const fallback = window.setTimeout(() => { if (!leftSceneRef.current) setLeafIntroDone(true); }, 12000);
    return () => { window.clearTimeout(startTimer); window.clearTimeout(fallback); };
  }, [
    sceneState?.phase,
    sceneState?.welcomeShown,
    leafWaterDone,
    leafIntroDone,
    pondPaused,
    revealConfig,
    showSceneCompletion,
    speakPondPrompt,
  ]);

  // ==================== RELOAD / RESUME LOGIC ====================
  // Runs once on mount — same pattern as Modak (empty deps, no isReload check).
  useEffect(() => {
    // NOTE: no isAudioOn guard here — this effect repairs STATE (reveal cards,
    // drag-drop seeding, completion screen), not just VO. Gating it on audio
    // soft-locked the scene for muted players reloading mid-phase.
    if (!sceneState?.welcomeShown) return;

    if (sceneState.phase === PHASES.INITIAL) {
      setRockHoldProgress(0);
      setReedsProgress(0);
      setWaterStage(0);
      return;
    }

    if (sceneState.phase === PHASES.ROCK_MOVING) {
      sceneActions.updateState({
        phase: PHASES.INITIAL,
        rockMoved: false
      });
      setRockHoldProgress(0);
      setReedsProgress(0);
      setWaterStage(0);
      return;
    }

    if (sceneState.phase === PHASES.REEDS_ACTIVE) {
      setRockHoldProgress(1);
      setReedsProgress(0);
      setWaterStage(1);
      return;
    }

    // 2. TRUNK SOLVED BUT CARD NOT YET SHOWN (rare mid-transition reload)
    if (sceneState.phase === PHASES.TRUNK_SOLVED) {
      setRockHoldProgress(1);
      setReedsProgress(1);
      setWaterStage(2);
      expectReveal('trunk', () => getRevealDetails('trunk'), 'restore');
      // Left during the "The water reached the lotus" success line: play it again, then the
      // card — same order as the normal flow in completeReeds, not a silent jump to the card.
      safeSetTimeout(() => {
        speakPondPrompt('trunkSuccess', () => {
          safeSetTimeout(() => {
            sceneActions.updateState({ phase: PHASES.TRUNK_REVEAL });
            playChime();
            showPondReveal('trunk', 'restore');
          }, 1200);
        });
      }, 600);
      return;
    }

    // 3. RESTORE TRUNK CARD FLIP
    if (sceneState.phase === PHASES.TRUNK_REVEAL) {
      setRockHoldProgress(1);
      setReedsProgress(1);
      setWaterStage(2);
      expectReveal('trunk', () => getRevealDetails('trunk'), 'restore');
      safeSetTimeout(() => {
        playChime();
        showPondReveal('trunk', 'restore');
      }, 1200);
      return;
    }

    // 4. RESTORE LOTUS PRESS-HOLD PHASE — nothing to seed, target just needs
    // to render (handled by JSX reading sceneState.phase directly).
    if (sceneState.phase === PHASES.LOTUS_ACTIVE) {
      setRockHoldProgress(1);
      setReedsProgress(1);
      setWaterStage(2);
      return;
    }

    // 5. LOTUS BLOOMED BUT CARD NOT YET SHOWN
    if (sceneState.phase === PHASES.BLOOMED && !sceneState.completed) {
      setRockHoldProgress(1);
      setReedsProgress(1);
      setWaterStage(2);
      expectReveal('lotus', () => getRevealDetails('lotus'), 'restore');
      // Left during "The lotus bloomed..." success line: replay it, then the card. If that line had
      // already finished, go straight to the card.
      safeSetTimeout(() => {
        const showLotusCard = () => safeSetTimeout(() => {
          playChime();
          showPondReveal('lotus', 'restore');
        }, 1200);
        if (sceneState.lotusSuccessDone) showLotusCard();
        else speakPondPrompt('lotusBloomed', showLotusCard);
      }, 600);
      return;
    }
    // Defensive repair: if a stale save marks completed during lotus reveal phase,
    // clear it so reload resumes the card flow instead of treating scene as done.
    if (sceneState.phase === PHASES.BLOOMED && sceneState.completed) {
      sceneActions.updateState({
        completed: false,
        showingCompletionScreen: false,
        phase: PHASES.BLOOMED
      });
      expectReveal('lotus', () => getRevealDetails('lotus'), 'restore');
      safeSetTimeout(() => {
        playChime();
        showPondReveal('lotus', 'restore');
      }, 300);
      return;
    }

    // 6. RESTORE COMPLETION SCREEN
    if (sceneState.phase === PHASES.COMPLETE && !sceneState.showingCompletionScreen) {
      safeSetTimeout(() => setShowSceneCompletion(true), 500);
      return;
    }

  }, []); // Empty array — runs once on mount, same as Modak

  // Scene 2 resume/continue VO guard:
  // when entering with welcomeShown already true (mid-scene continue/reload),
  // replay the current phase prompt once so guidance never feels silent.
  useEffect(() => {
    if (!sceneState?.welcomeShown) return;
    if (resumePromptPlayedRef.current) return;
    if (showSceneCompletion || revealConfig || pondPaused) return;
    const promptKey = getPromptKeyForPhase();
    if (!promptKey || promptKey === 'opening') return;

    resumePromptPlayedRef.current = true;
    const timer = setTimeout(() => {
      // resume prompt must finish before the 10s clock starts.
      speakPondPrompt(promptKey, resetIdleBaseline);
      lastAnnouncedPromptRef.current = promptKey;
    }, promptKey === 'rockRound' ? 850 : 500);
    return () => clearTimeout(timer);
  }, [
    isAudioOn,
    sceneState?.welcomeShown,
    showSceneCompletion,
    revealConfig,
    pondPaused,
    getPromptKeyForPhase,
    resetIdleBaseline,
    speakPondPrompt
  ]);

  // Completion message intentionally disabled for Pond (remove orange popup).

  const getNextDiscoveryText = (currentSymbol) => {
    const nextActions = { trunk: '🌸 Discover Lotus', lotus: '✨ End Scene' };
    return nextActions[currentSymbol] || '➡️ Continue';
  };

  const getPowerDescription = (symbolKey) => {
    const descriptions = {
      lotus: 'The lotus grows through muddy water and still blooms.\nIt reminds us that we can keep growing through difficult things.',
      trunk: "Ganesha's trunk can move something heavy or handle something tiny.\nIt reminds us to know when to use strength and when to be gentle."
    };
    return descriptions[symbolKey] || 'You unlocked a special power!';
  };

  // -- SymbolAutoReveal helpers -----------------------------------------------
  // SymbolAutoReveal owns the reveal-card VO ("Say with me, <affirmation>")
  // for all 13 scenes - no separate speakPondPrompt call here, or the two
  // would race and speechSynthesis.cancel() would cut the first one off
  // mid-line.

  const getSidebarTarget = useCallback((symbolId) => {
    const el = getCollectionTarget(symbolId);
    if (!el) return { x: 220, y: 0 };
    const r = el.getBoundingClientRect();
    return {
      x: (r.left + r.width / 2) - (window.innerWidth / 2),
      y: (r.top + r.height / 2) - (window.innerHeight / 2),
    };
  }, []);

  const triggerFireworks = () => {
    setShowSparkle('final-fireworks');
  };

  const persistPondCompletion = useCallback(() => {
    // Called from both the fireworks-finish effect and the Continue button —
    // guard so a normal playthrough doesn't double-save/double-unlock.
    if (pondCompletionSavedRef.current) return;
    pondCompletionSavedRef.current = true;

    const profileId = localStorage.getItem('activeProfileId');
    if (!profileId) return;

    GameStateManager.saveGameState('symbol-mountain', 'pond', {
      completed: true,
      stars: 5,
      symbols: { lotus: true, trunk: true },
      phase: 'complete',
      timestamp: Date.now()
    });

    ProgressManager.updateSceneCompletion(profileId, 'symbol-mountain', 'pond', {
      completed: true,
      stars: 5,
      symbols: { lotus: true, trunk: true }
    });

    localStorage.removeItem(`temp_session_${profileId}_symbol-mountain_pond`);
    SimpleSceneManager.clearCurrentScene();
  }, []);

  // NEW VAKRATUNDA MECHANIC: the child's leaves create a water route.
  // Do not use the original rock-hold / flower-swipe success chain.
  const finishLeafWater = useCallback(() => {
    if (sceneStateRef.current?.streamSolved) return;
    sceneStateRef.current = {
      ...sceneStateRef.current,
      streamSolved: true,
      reedsParted: true,
      rockMoved: true,
      phase: PHASES.TRUNK_SOLVED,
    };
    setLeafWaterDone(true);
    setWaterStage(2);
    sceneActions.updateState({
      streamSolved: true,
      rockMoved: true,
      reedsParted: true,
      phase: PHASES.TRUNK_SOLVED,
      progress: { percentage: 50, starsEarned: 0 },
    });
    // The lotus straightens as the line says so; the Trunk card waits for the line to really end
    // (same order as the old reeds flow: success line, then the card).
    safeSetTimeout(() => {
      setShowSparkle('lotus-wake');
      sceneActions.updateState({ lotusUpright: true });
      triggerMiniGesture('victory', 'center', 1800);
      safeSetTimeout(() => setShowSparkle(null), LOTUS_GLOW_MS);
      expectReveal('trunk', () => getRevealDetails('trunk'), 'live');
      speakPondPrompt('trunkSuccess', () => {
        safeSetTimeout(() => {
          sceneActions.updateState({ phase: PHASES.TRUNK_REVEAL });
          showPondReveal('trunk', 'live');
        }, 1200);
      });
    }, 950);
  }, [sceneActions, safeSetTimeout, expectReveal, getRevealDetails, showPondReveal, speakPondPrompt, triggerMiniGesture]);

  const handleRevealComplete = (symbolId) => {
    setRevealConfig(null);

    if (symbolId === 'trunk') {
      // Update phase immediately — prevents reload handler re-triggering card during 950ms window
      sceneActions.updateState({ phase: PHASES.LOTUS_ACTIVE, currentFocus: 'lotus' });
      // discoveredSymbols delayed 950ms to protect sidebar bloom animation
      safeSetTimeout(() => {
        sceneActions.updateState({
          discoveredSymbols: { ...sceneState.discoveredSymbols, trunk: true }
        });
      }, 950);

    } else if (symbolId === 'lotus') {
      // Update phase immediately — prevents reload handler re-triggering card during 950ms window
      sceneActions.updateState({ phase: PHASES.COMPLETE, completed: false, showingCompletionScreen: false });
      // discoveredSymbols delayed 950ms to protect sidebar bloom animation
      safeSetTimeout(() => {
        sceneActions.updateState({ discoveredSymbols: { trunk: true, lotus: true } });
      }, 950);
      safeSetTimeout(() => triggerFireworks(), 2450);
    }
  };

  // -------------------------------------------------------------------------

  // ==================== V5 PHASE 1 — HOLD TO BLOOM ====================
  // Press and hold a lotus. A glow ring fills around it (1.5s for lotus 1 & 2,
  // 2s for lotus 3). Releasing early shrinks the glow at 2× speed; if the
  // child re-presses within 1s, hold resumes from current value. After 1s
  // grace, hold fully resets. No fail state, no reset on the lotus that's
  // already bloomed.

  // ==================== TRUNK GAME — STRENGTH THEN GENTLENESS ====================
  const completeRockMove = useCallback(() => {
    if (sceneStateRef.current?.rockMoved) return;
    sceneStateRef.current = {
      ...sceneStateRef.current,
      rockMoved: true,
      phase: PHASES.REEDS_ACTIVE
    };

    if (rockHoldRafRef.current) {
      cancelAnimationFrame(rockHoldRafRef.current);
      rockHoldRafRef.current = null;
    }
    rockHoldStartRef.current = null;

    stopRockHoldSound();
    sfx.play('rockMoves'); // one sound for the action: the boulder giving way
    rockHoldProgressRef.current = 1;
    setRockHoldProgress(1);
    setWaterStage(1);

    sceneActions.updateState({
      rockMoved: true,
      phase: PHASES.REEDS_ACTIVE,
      progress: {
        percentage: 25,
        starsEarned: 0
      }
    });

    triggerMiniGesture('thumbsup', 'center', 1500);
    // The phase-prompt effect below is the single owner of the reedsRound
    // VO (it reads WATER_TO_REEDS_MS as its own delay for this phase) —
    // firing it here too raced that effect into playing it twice.
  }, [
    playGlow,
    playChime,
    sceneActions,
    triggerMiniGesture,
    safeSetTimeout
  ]);

  const handleRockHoldStart = useCallback((e) => {
    const rect = e.currentTarget?.getBoundingClientRect?.();
    if (rect) {
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const insideRock = (((x - 0.5) / 0.5) ** 2) + (((y - 0.5) / 0.5) ** 2) <= 1;
      if (!insideRock) return;
    }

    e.preventDefault?.();

    if (
      sceneState.phase !== PHASES.INITIAL &&
      sceneState.phase !== PHASES.ROCK_MOVING
    ) return;

    stopSpokenVoice();
    setPondIntroGesture(false);
    rockMeaningfulInteractionRef.current = false;

    if (rockHoldRafRef.current) {
      cancelAnimationFrame(rockHoldRafRef.current);
      rockHoldRafRef.current = null;
    }
    sceneActions.updateState({ phase: PHASES.ROCK_MOVING });
    rockHoldStartRef.current = performance.now();
    stopRockHoldSound();
    rockHoldSoundRef.current = sfx.hold('holdRock', { delayMs: 120, swellMs: 700 });

    const tick = () => {
      if (!rockHoldStartRef.current) return;
      const elapsed = performance.now() - rockHoldStartRef.current;
      const progress = Math.min(elapsed / ROCK_HOLD_MS, 1);
      rockHoldProgressRef.current = progress;
      setRockHoldProgress(progress);

      // Around 20% of a hold is enough to say: yes, the child understood
      // the mechanic — earn a fresh hint window and clear the error streak.
      if (progress >= 0.2 && !rockMeaningfulInteractionRef.current) {
        rockMeaningfulInteractionRef.current = true;
        rockHoldLearnedRef.current = true;
        markMeaningfulInteraction();
      }

      if (progress >= 1) {
        completeRockMove();
        return;
      }

      rockHoldRafRef.current = requestAnimationFrame(tick);
    };

    rockHoldRafRef.current = requestAnimationFrame(tick);
  }, [
    sceneState.phase,
    sceneActions,
    completeRockMove,
    stopSpokenVoice,
    markMeaningfulInteraction
  ]);

  const handleRockHoldEnd = useCallback(() => {
    if (sceneStateRef.current?.rockMoved) return;
    stopRockHoldSound();

    if (rockHoldRafRef.current) {
      cancelAnimationFrame(rockHoldRafRef.current);
      rockHoldRafRef.current = null;
    }
    rockHoldStartRef.current = null;

    // A short release (well before 20%) suggests tapping rather than
    // understanding "hold" — accelerate help instead of waiting 26s.
    const finalProgress = rockHoldProgressRef.current;
    if (finalProgress < 0.35) {
      promoteHintFromErrors(rockFailedAttemptsRef, 'earlyRock');
    }

    rockHoldProgressRef.current = Math.max(0, finalProgress - 0.18);
    setRockHoldProgress(rockHoldProgressRef.current);
    sceneActions.updateState({ phase: PHASES.INITIAL });
  }, [sceneActions, promoteHintFromErrors]);

  const completeReeds = useCallback(() => {
    if (sceneStateRef.current?.reedsParted) return;
    sceneStateRef.current = {
      ...sceneStateRef.current,
      reedsParted: true,
      streamSolved: true,
      phase: PHASES.TRUNK_SOLVED
    };

    setReedsDragActive(false);
    setReedsProgress(1);
    sfx.play('flowersPart');
    playChime();
    setWaterStage(2);

    sceneActions.updateState({
      reedsParted: true,
      streamSolved: true,
      phase: PHASES.TRUNK_SOLVED,
      progress: {
        percentage: 50,
        starsEarned: 0
      }
    });

    safeSetTimeout(() => {
      setShowSparkle('lotus-wake');
      sceneActions.updateState({ lotusUpright: true });
      triggerMiniGesture('victory', 'center', 1800);
      // No second playGlow() here: this is the same achievement as the reeds parting (the Trunk symbol,
      // one card), which already played its unlock when the drag completed 1.1s earlier. Visual burst + VO only.

      // The glow burst clears on its own short timer (visual only), but
      // the reveal card must wait for "The water reached the lotus."
      // (~2.4s) to actually finish — the old fixed LOTUS_GLOW_MS (900ms)
      // timer was opening the card mid-sentence.
      safeSetTimeout(() => setShowSparkle(null), LOTUS_GLOW_MS);
      expectReveal('trunk', () => getRevealDetails('trunk'), 'live');
      speakPondPrompt('trunkSuccess', () => {
        safeSetTimeout(() => {
          sceneActions.updateState({ phase: PHASES.TRUNK_REVEAL });
          showPondReveal('trunk', 'live');
        }, 1200);
      });
    }, WATER_TO_POND_MS);
  }, [
    playGlow,
    playChime,
    safeSetTimeout,
    sceneActions,
    speakPondPrompt,
    triggerMiniGesture,
    expectReveal,
    getRevealDetails,
    showPondReveal
  ]);

  const handleReedsPointerDown = useCallback((e) => {
    if (sceneState.phase !== PHASES.REEDS_ACTIVE) return;
    e.preventDefault?.();
    stopSpokenVoice();
    setPondIntroGesture(false);
    // Merely touching the flowers doesn't count as understanding — only
    // actually beginning to move them does (see handleReedsPointerMove).
    reedsMeaningfulInteractionRef.current = false;
    setReedsDragActive(true);
    reedsStartXRef.current = e.clientX;
  }, [
    sceneState.phase,
    stopSpokenVoice
  ]);

  const handleReedsPointerMove = useCallback((e) => {
    if (!reedsDragActive) return;
    if (reedsStartXRef.current == null) return;
    // Only LEFT-TO-RIGHT movement counts (QA 2026-12-02): the hint hand moves left -> right, so
    // dragging right-to-left must not part the flowers (it used to: Math.abs).
    const distance = Math.max(0, e.clientX - reedsStartXRef.current);
    const progress = Math.min(distance / REEDS_DRAG_DISTANCE, 1);
    setReedsProgress(progress);

    if (progress >= 0.12 && !reedsMeaningfulInteractionRef.current) {
      reedsMeaningfulInteractionRef.current = true;
      reedsDragLearnedRef.current = true;
      markMeaningfulInteraction();
      sfx.play('flowerBrush'); // once per swipe, as the flowers start to move
    }
  }, [reedsDragActive, markMeaningfulInteraction]);

  const handleReedsPointerUp = useCallback(() => {
    if (!reedsDragActive) return;
    setReedsDragActive(false);
    reedsStartXRef.current = null;

    if (reedsProgress >= 0.75) {
      reedsFailedAttemptsRef.current = 0;
      completeReeds();
      return;
    }

    // Child tried, but didn't move far enough — clarify distance/direction.
    promoteHintFromErrors(reedsFailedAttemptsRef, 'earlyReeds');
    setReedsProgress(prev => prev * 0.65);
  }, [
    reedsDragActive,
    reedsProgress,
    completeReeds,
    promoteHintFromErrors
  ]);
  // ==========================================================================================

  // ==================== V6 PHASE 2 (LOTUS, SECOND) — PRESS AND HOLD TO BLOOM ====================
  // Same forgiving-release feel as before, now driving a single lotus through
  // dormant → upright (already done by the Trunk phase) → bloomed.

  const completeLotusBloom = useCallback(() => {
    if (!sceneActions) return;
    sfx.play('lotusBloom'); // one sound for the action: the petals opening
    triggerMiniGesture('victory', 'center', 2500);
    sceneActions.updateState({
      lotusBloomed: true,
      phase: PHASES.BLOOMED,
      progress: { percentage: 100, starsEarned: 5 }
    });
    setShowSparkle('lotus-bloom');
    safeSetTimeout(() => setShowSparkle(null), 2000);

    // Give the child a clear moment to see the lotus actually bloom, and
    // let "The lotus bloomed, even in the muddy pond." finish speaking
    // (~3.5-4s) before the reveal card covers the scene — a fixed 2400ms
    // timer was opening the card mid-sentence.
    const lineStartedAt = Date.now();
    expectReveal('lotus', () => getRevealDetails('lotus'), 'live');
    speakPondPrompt('lotusBloomed', () => {
      // Leaving mid-line cancels the speech, which still fires this callback: only a line that
      // really played out counts as done (else Continue skips the line and shows only the card).
      if (leftSceneRef.current || Date.now() - lineStartedAt < 1500) return;
      // The success line finished: a Continue from here goes straight to the card.
      sceneActions.checkpoint({ lotusSuccessDone: true });
      safeSetTimeout(() => {
        showPondReveal('lotus', 'live');
      }, 1200);
    });
  }, [sceneActions, playBloom, playChime, speakPondPrompt, triggerMiniGesture, safeSetTimeout, expectReveal, getRevealDetails, showPondReveal]);

  const handleLotusHoldStart = () => {
    if (progressiveHintRef.current?.hideHint) progressiveHintRef.current.hideHint();
    if (!sceneState || !sceneActions) return;
    if (sceneState.phase !== PHASES.LOTUS_ACTIVE) return;
    if (sceneState.lotusBloomed) return;

    stopSpokenVoice();
    setPondIntroGesture(false);
    lotusMeaningfulInteractionRef.current = false;

    if (holdReleaseRef.current) {
      cancelAnimationFrame(holdReleaseRef.current);
      holdReleaseRef.current = null;
    }
    if (holdResetTimerRef.current) {
      clearTimeout(holdResetTimerRef.current);
      holdResetTimerRef.current = null;
    }

    const startProgress = holdProgress; // resume from current value
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const added = elapsed / LOTUS_HOLD_MS;
      const next = Math.min(1, startProgress + added);
      holdProgressRef.current = next;
      setHoldProgress(next);

      if (next >= 0.18 && !lotusMeaningfulInteractionRef.current) {
        lotusMeaningfulInteractionRef.current = true;
        markMeaningfulInteraction();
      }

      if (next >= 1) {
        holdTimerRef.current = null;
        completeLotusBloom();
        setTimeout(() => setHoldProgress(0), 600);
        return;
      }
      holdTimerRef.current = requestAnimationFrame(tick);
    };

    holdTimerRef.current = requestAnimationFrame(tick);
  };

  const handleLotusHoldEnd = () => {
    if (!sceneState || sceneState.lotusBloomed) return;

    if (holdTimerRef.current) {
      cancelAnimationFrame(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    // Short release suggests tapping rather than understanding "hold".
    const releasedAt = holdProgressRef.current;
    if (releasedAt < 0.35) {
      promoteHintFromErrors(lotusFailedAttemptsRef, 'earlyLotus');
    }

    const decayDurationMs = LOTUS_HOLD_MS / HOLD_DECAY_MULTIPLIER;
    const startProgress = holdProgress;
    if (startProgress <= 0) return;

    const startTime = performance.now();
    const decayTick = (now) => {
      const elapsed = now - startTime;
      const shrinkRatio = elapsed / decayDurationMs;
      const next = Math.max(0, startProgress - shrinkRatio);
      holdProgressRef.current = next;
      setHoldProgress(next);

      if (next <= 0) {
        holdReleaseRef.current = null;
        return;
      }
      holdReleaseRef.current = requestAnimationFrame(decayTick);
    };
    holdReleaseRef.current = requestAnimationFrame(decayTick);

    holdResetTimerRef.current = setTimeout(() => {
      if (holdReleaseRef.current) {
        cancelAnimationFrame(holdReleaseRef.current);
        holdReleaseRef.current = null;
      }
      holdProgressRef.current = 0;
      setHoldProgress(0);
      holdResetTimerRef.current = null;
    }, HOLD_RESET_GRACE_MS);
  };

  // Cleanup hold/drag timers on unmount
  useEffect(() => {
    return () => {
      if (holdTimerRef.current) cancelAnimationFrame(holdTimerRef.current);
      if (holdReleaseRef.current) cancelAnimationFrame(holdReleaseRef.current);
      if (holdResetTimerRef.current) clearTimeout(holdResetTimerRef.current);
    };
  }, []);
  // ===============================================================================================

  const shouldEnableHints = () => {
    const disabledPhases = [PHASES.COMPLETE, PHASES.BLOOMED];
    return !disabledPhases.includes(sceneState?.phase);
  };

  const getHintConfigs = () => [
    {
      id: 'trunk-hint',
      message: 'Hold the rock, then gently move the flowers',
      position: { bottom: '60%', left: '30%', transform: 'translateX(-50%)' },
      condition: (sceneState) => sceneState?.phase === PHASES.INITIAL
    },
    {
      id: 'lotus-hint',
      message: 'Press and hold the lotus 🌸',
      position: { bottom: '60%', right: '20%', transform: 'translateX(50%)' },
      condition: (sceneState) => sceneState?.phase === PHASES.LOTUS_ACTIVE && !sceneState?.lotusBloomed
    }
  ];

  // Play the rise / bloom animation once when that change happens LIVE. On mount (Continue,
  // reload) the refs start at the saved values, so a resumed lotus just shows its still.
  // Each play gets its own blob: URL: Safari/iPad keeps a finished play-once webp finished
  // for the same URL (Play Again would show only the last frame). fetch() uses the SW cache.
  const [lotusAnimSrc, setLotusAnimSrc] = useState('');
  const [lotusSettle, setLotusSettle] = useState(null); // 'a' | 'b' | null — settle-bounce after the rise
  const lotusPrevRef = useRef({ upright: !!sceneState?.lotusUpright, bloomed: !!sceneState?.lotusBloomed });
  // Fetch both animations once on mount, so the swap is synchronous (no flash of the
  // end-still while a fetch is in flight).
  const lotusBlobsRef = useRef({});
  useEffect(() => {
    let alive = true;
    [['rise', lotusRiseAnim], ['bloom', lotusBloomAnim]].forEach(([k, url]) => {
      fetch(url).then((r) => (r.ok ? r.blob() : null)).then((b) => { if (alive && b) lotusBlobsRef.current[k] = b; }).catch(() => {});
    });
    return () => { alive = false; };
  }, []);
  // Layout effect: the anim src is in place before the browser paints the new state.
  useLayoutEffect(() => {
    const prev = lotusPrevRef.current;
    const upright = !!sceneState?.lotusUpright;
    const bloomed = !!sceneState?.lotusBloomed;
    lotusPrevRef.current = { upright, bloomed };
    const kind = bloomed && !prev.bloomed ? 'bloom' : upright && !prev.upright && !bloomed ? 'rise' : null;
    if (!kind) {
      if (!upright && !bloomed) { setLotusAnimSrc(''); setLotusSettle(null); } // Play Again reset
      return undefined;
    }
    // The rise ends with a small settle-bounce (CSS, delayed to the end of the rise); a/b restarts it each time.
    if (kind === 'rise') setLotusSettle((s) => (s === 'a' ? 'b' : 'a'));
    const blob = lotusBlobsRef.current[kind];
    const objectUrl = blob ? URL.createObjectURL(blob) : '';
    setLotusAnimSrc(objectUrl || (kind === 'bloom' ? lotusBloomAnim : lotusRiseAnim));
    const done = setTimeout(() => setLotusAnimSrc(''), LOTUS_ANIM_MS[kind] + 400);
    return () => {
      clearTimeout(done);
      // Revoke after the still has taken over (PoseImage may still be fading out the anim).
      if (objectUrl) setTimeout(() => URL.revokeObjectURL(objectUrl), 2000);
    };
  }, [sceneState?.lotusUpright, sceneState?.lotusBloomed]);

  const getLotusImage = () => {
    if (lotusAnimSrc) return lotusAnimSrc;
    if (sceneState?.lotusBloomed) return lotusBloomedImg;
    if (sceneState?.lotusUpright) return lotusUpright;
    return lotusDormant;
  };

  const isFinalCelebrationActive = showSparkle === 'final-fireworks' || showMandala || showSceneCompletion;

  // Fireworks completion handler (matches Modak-style fireworks swap)
  useEffect(() => {
    if (showSparkle !== 'final-fireworks') return;
    setFireworksFinished(false);
    const timer = setTimeout(() => {
      setShowSparkle(null);
      setFireworksFinished(true);
      persistPondCompletion();
      setShowMandala(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, [persistPondCompletion, showSparkle]);

  // Keep completion UI sticky across tab switch/remount.
  useEffect(() => {
    if (sceneState?.showingCompletionScreen && !showSceneCompletion) {
      setShowSceneCompletion(true);
      setShowSparkle(null);
    }
  }, [sceneState?.showingCompletionScreen, showSceneCompletion]);

  if (!sceneState) {
    return <div className="loading">Loading scene state...</div>;
  }
  const isCompletionView = showSceneCompletion || sceneState.showingCompletionScreen || showMandala;
  const isFinalFireworksView = showSparkle === 'final-fireworks';

  // 1. WRAP IN GAMELAYOUT
  // Press-and-hold (rock, lotus) and reeds drag: block the iPad's "Save to Photos / Search inside
  // image" menu on the pond background, and let go of any hold if the touch is lost without a
  // pointerup (menu opened, app hidden). KNOWN_PITFALLS 66.
  useNoLongPressMenu(pondStageRef);
  const releaseHoldsRef = useRef(null);
  releaseHoldsRef.current = () => {
    if (rockHoldStartRef.current) handleRockHoldEnd();
    if (holdTimerRef.current) handleLotusHoldEnd();
    if (reedsDragActive) handleReedsPointerUp();
  };
  useEffect(() => {
    const release = () => releaseHoldsRef.current?.();
    window.addEventListener('blur', release);
    window.addEventListener('pagehide', release);
    window.addEventListener('touchcancel', release);
    document.addEventListener('visibilitychange', release);
    return () => {
      window.removeEventListener('blur', release);
      window.removeEventListener('pagehide', release);
      window.removeEventListener('touchcancel', release);
      document.removeEventListener('visibilitychange', release);
    };
  }, []);

  return (
    <GameLayout
      zoneId="symbol-mountain"
      sceneState={sceneState}
      onHome={() => onNavigate?.('home')}
      onReplay={() => { pondCompletionSavedRef.current = false; resetPondLocalState(); resetScene(); }}
      isAudioOn={isAudioOn}
      onAudioToggle={toggleAudio}
      showMenu={false}
    >
      <InteractionManager sceneState={sceneState} sceneActions={sceneActions}>
        <MessageManager messages={[]} sceneState={sceneState} sceneActions={sceneActions}>
          <div className={`pond-scene-container${pondPaused ? ' is-paused' : ''}`}>
            <div
              ref={pondStageRef}
              className="pond-background"
              style={{
                '--pond-rock-x': `${pondLayout.rock.x}%`,
                '--pond-rock-y': `${pondLayout.rock.y}%`,
                '--pond-rock-size': `calc(${pondLayout.rock.size} * var(--pond-u))`,
                '--pond-rock-hit-x': `${pondLayout.rockHit.x}%`,
                '--pond-rock-hit-y': `${pondLayout.rockHit.y}%`,
                '--pond-rock-hit-size': `calc(${pondLayout.rockHit.size} * var(--pond-u))`,
                '--pond-flowers-x': `${pondLayout.flowers.x}%`,
                '--pond-flowers-y': `${pondLayout.flowers.y}%`,
                '--pond-flowers-size': `calc(${pondLayout.flowers.size} * var(--pond-u))`,
                '--pond-lotus-x': `${pondLayout.lotus.x}%`,
                '--pond-lotus-y': `${pondLayout.lotus.y}%`,
                '--pond-lotus-size': `calc(${pondLayout.lotus.size} * var(--pond-u))`,
                '--pond-lotus-hit-x': `${pondLayout.lotusHit.x}%`,
                '--pond-lotus-hit-y': `${pondLayout.lotusHit.y}%`,
                '--pond-lotus-hit-size': `calc(${pondLayout.lotusHit.size} * var(--pond-u))`,
                '--pond-reflection-x': `${pondLayout.reflection.x}%`,
                '--pond-reflection-y': `${pondLayout.reflection.y}%`,
                '--pond-reflection-size': `${pondLayout.reflection.size}%`,
                '--pond-water-x': `${pondLayout.water.x}%`,
                '--pond-water-y': `${pondLayout.water.y}%`,
                '--pond-water-size': `${pondLayout.water.size}%`,
                '--pond-stream-overlay-x': `${pondLayout.streamOverlay.x}%`,
                '--pond-stream-overlay-y': `${pondLayout.streamOverlay.y}%`,
                '--pond-stream-overlay-size': `${pondLayout.streamOverlay.size}%`,
                '--pond-flower1-x': `${pondLayout.flower1.x}%`,
                '--pond-flower1-y': `${pondLayout.flower1.y}%`,
                '--pond-flower1-size': `calc(${pondLayout.flower1.size} * var(--pond-u))`,
                '--pond-flower2-x': `${pondLayout.flower2.x}%`,
                '--pond-flower2-y': `${pondLayout.flower2.y}%`,
                '--pond-flower2-size': `calc(${pondLayout.flower2.size} * var(--pond-u))`,
                '--pond-flower3-x': `${pondLayout.flower3.x}%`,
                '--pond-flower3-y': `${pondLayout.flower3.y}%`,
                '--pond-flower3-size': `calc(${pondLayout.flower3.size} * var(--pond-u))`,
                '--pond-flower4-x': `${pondLayout.flower4.x}%`,
                '--pond-flower4-y': `${pondLayout.flower4.y}%`,
                '--pond-flower4-size': `calc(${pondLayout.flower4.size} * var(--pond-u))`,
                '--pond-pebble1-x': `${pondLayout.pebble1.x}%`,
                '--pond-pebble1-y': `${pondLayout.pebble1.y}%`,
                '--pond-pebble1-size': `calc(${pondLayout.pebble1.size} * var(--pond-u))`,
                '--pond-pebble2-x': `${pondLayout.pebble2.x}%`,
                '--pond-pebble2-y': `${pondLayout.pebble2.y}%`,
                '--pond-pebble2-size': `calc(${pondLayout.pebble2.size} * var(--pond-u))`,
                '--pond-pebble3-x': `${pondLayout.pebble3.x}%`,
                '--pond-pebble3-y': `${pondLayout.pebble3.y}%`,
                '--pond-pebble3-size': `calc(${pondLayout.pebble3.size} * var(--pond-u))`,
                '--pond-pebble4-x': `${pondLayout.pebble4.x}%`,
                '--pond-pebble4-y': `${pondLayout.pebble4.y}%`,
                '--pond-pebble4-size': `calc(${pondLayout.pebble4.size} * var(--pond-u))`,
                '--pond-turtle-x': `${pondLayout.turtle.x}%`,
                '--pond-turtle-y': `${pondLayout.turtle.y}%`,
                '--pond-turtle-size': `calc(${pondLayout.turtle.size} * var(--pond-u))`,
              }}
              onPointerMoveCapture={layoutOpen ? onElementDragMove : undefined}
              onPointerUpCapture={layoutOpen ? endElementDrag : undefined}
              onPointerCancelCapture={layoutOpen ? endElementDrag : undefined}
              onContextMenu={(e) => e.preventDefault()}
            >
              {/* Scene picture on its own untouchable layer, not on the element the finger presses and
                  holds (rock / lotus): browsers offer "Save to Photos / Search inside image" for whatever
                  picture is under the finger. KNOWN_PITFALLS 66. */}
              <div className="pond-bg-overlay pond-bg-overlay--base" style={{ backgroundImage: `url(${pondBgFixed})` }} aria-hidden="true" />
              {!isCompletionView && !isFinalFireworksView && (
                <>
              {POND_OVERLAY_MID ? (
                <div className="pond-bg-overlay pond-bg-overlay--mid" style={{ backgroundImage: `url(${POND_OVERLAY_MID})` }} aria-hidden="true" />
              ) : null}

              {/* REMOVE OLD MANUAL RENDERCOUNTER, UNIFIED HEADER IS HANDLED BELOW */}

              {/* UnifiedHeaderV2 disabled per request */}

              {sceneState.phase === PHASES.INITIAL && !sceneState.welcomeShown && (
                <OpeningModal
                  zoneId={zoneId}
                  sceneId={sceneId}
                  onStart={() => {
                    rearmIdleHints();
                    sceneActions.updateState({ welcomeShown: true });
                  }}
                  characterImg={ganeshaCharacter}
                  showButton={true}
                />
              )}

              {false && <div
                className="pond-water-stream"
                aria-hidden="true"
                onPointerDown={layoutOpen ? (e) => startMainDrag('streamOverlay', e) : undefined}
                style={layoutOpen ? { pointerEvents: 'auto', cursor: 'move' } : undefined}
              >
                <img
                  src={pondStreamOverlay}
                  alt=""
                  className="pond-water-stream__img"
                  draggable={false}
                />
              </div>}

              {/* Flow accent — anchored to the actual visible blue stream's own
                  position (the 'water' layout slot), not the streamOverlay
                  decal box above, which doesn't line up with it. Flows out of
                  the stream, along the mud path, toward the flowers/lotus. */}
              {false && waterStage > 0 && (
                <div
                  className={`pond-water-ripples ${waterStage === 1 ? 'pond-water-ripples--blocked' : 'pond-water-ripples--flowing'}`}
                  style={{
                    left: `${pondLayout.water.x}%`,
                    top: `${pondLayout.water.y}%`,
                  }}
                  aria-hidden="true"
                />
              )}

              <img
                src={muddyPondAsset}
                className="pond-leaf-mud-asset"
                style={{ left: `${pondLayout.mud.x}%`, top: `${pondLayout.mud.y}%`, width: `${pondLayout.mud.size}%` }}
                alt=""
                aria-hidden="true"
                draggable={false}
              />

              {POND_ROCK_GAME && <GestureDemo
                paused={isSymbolPopupOpen}
                // Hold demos show the full progress ring, matching drag/swipe
                // demos that teach the complete action path.
                type="hold-progress-l3"
                from={pondLayout.rockCue}
                anchor="fingertip"
                active={
                  (pondIntroGesture || (effectiveHintLevel >= (HINT_PILOT ? 2 : 3) && !rockHoldLearnedRef.current)) &&
                  (
                    sceneState.phase === PHASES.INITIAL ||
                    sceneState.phase === PHASES.ROCK_MOVING
                  ) &&
                  !sceneState.rockMoved &&
                  rockHoldProgress <= 0
                }
                idleDelay={0}
                replayKey={effectiveHintLevel}
                // Hold gesture already shows one full press-ring-release
                // cycle — playing it twice reads as two separate presses.
                iterations={HINT_PILOT && effectiveHintLevel >= 2 ? 2 : 1}
                zIndex={28}
              />}

              <div
                className={`
                  pond-strength-rock-wrap
                  ${POND_ROCK_GAME && sceneState.rockMoved ? 'moved' : ''}
                `}
                onPointerDown={layoutOpen ? (e) => startMainDrag('rock', e) : undefined}
                style={layoutOpen ? { cursor: 'move' } : undefined}
                aria-hidden="true"
              >
                <img
                  src={pondBigRock}
                  alt=""
                  aria-hidden="true"
                  className="pond-trunk-rock"
                  draggable={false}
                />

                {/* L1 only — the plain breathing ring is the affordance
                    cue. From L2 on, the full GestureDemo below (hand + its
                    own hold ring) takes over; showing both at once was two
                    overlapping rings pulsing at different rates. */}
                {POND_ROCK_GAME && !sceneState.rockMoved && rockHoldProgress <= 0 && effectiveHintLevel >= 1 && (
                  <div
                    className="pond-hold-hint-ring pond-hold-hint-ring--rock"
                    aria-hidden="true"
                  />
                )}

                {POND_ROCK_GAME && !sceneState.rockMoved && rockHoldProgress > 0 && (
                  <svg
                    viewBox="0 0 100 100"
                    className="pond-rock-strength-ring"
                    aria-hidden="true"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#FFD86B"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 45}
                      strokeDashoffset={2 * Math.PI * 45 * (1 - rockHoldProgress)}
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                )}
              </div>

              {POND_ROCK_GAME && !sceneState.rockMoved && (
                <div
                  role="button"
                  aria-label="Press and hold zone for the heavy rock"
                  className="pond-rock-hit-zone"
                  onPointerDown={layoutOpen ? (e) => startMainDrag('rockHit', e) : handleRockHoldStart}
                  onPointerUp={layoutOpen ? undefined : handleRockHoldEnd}
                  onPointerLeave={layoutOpen ? undefined : handleRockHoldEnd}
                  onPointerCancel={layoutOpen ? undefined : handleRockHoldEnd}
                  style={layoutOpen ? { cursor: 'move' } : undefined}
                >
                  {(SHOW_HIT_ZONES || layoutOpen) && (
                    <div className="pond-debug-hit-zone pond-debug-hit-zone--rock" title="hold start zone: rock" aria-hidden="true" />
                  )}
                </div>
              )}

              {POND_LAYOUT_UI_ENABLED && (
                <div
                  className="pond-layout-panel"
                  aria-label="Pond layout controls"
                  style={layoutPanelPos ? { top: layoutPanelPos.y, left: layoutPanelPos.x, right: 'auto' } : undefined}
                >
                  <div
                    className="pond-layout-panel__drag-handle"
                    onPointerDown={handleLayoutDragStart}
                    onPointerMove={handleLayoutDragMove}
                    onPointerUp={handleLayoutDragEnd}
                    onPointerCancel={handleLayoutDragEnd}
                    title="Drag to move"
                  >
                    ⠿
                  </div>
                  <button type="button" onClick={() => setLayoutOpen((open) => !open)}>
                    {layoutOpen ? 'Hide layout' : 'Layout'}
                  </button>
                  {layoutOpen && (
                    <div className="pond-layout-panel__body">
                      <p style={{ margin: 0, fontWeight: 400, fontSize: 11 }}>
                        Drag any element directly on the scene to place it — the fields below are for fine-tuning.
                      </p>
                      <label>Element
                        <select value={layoutKey} onChange={(e) => setLayoutKey(e.target.value)}>
                          <optgroup label="1 · Physical objects">
                            <option value="rock">Rock (picture)</option>
                            <option value="lotus">Lotus (picture)</option>
                            <option value="lotusHit">Lotus hold zone</option>
                            <option value="turtle">Sad turtle</option>
                            <option value="mud">Muddy pond (picture)</option>
                          </optgroup>
                          {POND_ROCK_GAME ? (
                            <>
                              <optgroup label="2 · Rock and flowers">
                                <option value="rockHit">Rock hold zone</option>
                                <option value="flowers">Flowers swipe zone</option>
                                <option value="cluster">Flowers + pebbles (move as a group)</option>
                                <option value="flower1">Flower 1</option>
                                <option value="flower2">Flower 2</option>
                                <option value="flower3">Flower 3</option>
                                <option value="flower4">Flower 4</option>
                                <option value="pebble1">Pebble 1</option>
                                <option value="pebble2">Pebble 2</option>
                              </optgroup>
                              <optgroup label="3 · Water">
                                <option value="leafSource">Water source (stream start)</option>
                                <option value="leafPond">Pond (where the water ends)</option>
                              </optgroup>
                              <optgroup label="4 · Hand cue">
                                <option value="rockCue">Rock hand hold point</option>
                                <option value="reedsCueFrom">Flowers hand start</option>
                                <option value="reedsCueToIntro">Flowers hand end</option>
                                <option value="lotusCue">Lotus hand hold point</option>
                              </optgroup>
                            </>
                          ) : (
                            <>
                              <optgroup label="2 · Game start">
                                <option value="leafSource">Water source (stream start)</option>
                                <option value="leaf1">Leaf 1 start</option>
                                <option value="leaf2">Leaf 2 start</option>
                                <option value="leaf3">Leaf 3 start</option>
                              </optgroup>
                              <optgroup label="3 · Game target &amp; blocker">
                                <option value="leafRock">Rock blocker (oval)</option>
                                <option value="leafPond">Pond target (oval)</option>
                              </optgroup>
                              <optgroup label="4 · Hand cue">
                                <option value="lotusCue">Lotus hand hold point</option>
                              </optgroup>
                            </>
                          )}
                        </select>
                      </label>
                      {[
                        ...(layoutKey.endsWith('Cue') || layoutKey.startsWith('reedsCue') || ['leafSource', 'leaf1', 'leaf2', 'leaf3'].includes(layoutKey) ? ['x', 'y'] : ['x', 'y', 'size']),
                        // A single flower can also lean: it turns around the bottom of its stem.
                        ...(/^flower\d$/.test(layoutKey) ? ['rot'] : []),
                      ].map((field) => {
                        const isRot = field === 'rot';
                        const min = isRot ? -90 : 0;
                        const max = isRot ? 90 : 100;
                        const value = activeLayout[field] ?? 0;
                        return (
                          <label key={field}>{isRot ? 'ROTATE°' : field.toUpperCase()}
                            <input type="range" min={min} max={max} step={isRot ? 1 : 0.5} value={value} onChange={(e) => updatePondLayout(field, e.target.value)} />
                            <input type="number" min={min} max={max} step={isRot ? 1 : 0.5} value={value} onChange={(e) => updatePondLayout(field, e.target.value)} />
                          </label>
                        );
                      })}
                      <label style={{ fontWeight: 400 }}>
                        <input type="checkbox" checked={showLayoutPoints} onChange={(e) => setShowLayoutPoints(e.target.checked)} />
                        {' '}Show all hand / water points
                      </label>
                      <button type="button" onClick={() => setPondLayout(DEFAULT_POND_LAYOUT)}>Reset</button>
                      <button
                        type="button"
                        onClick={() => {
                          const json = JSON.stringify(pondLayout, null, 2);
                          if (navigator.clipboard?.writeText) {
                            navigator.clipboard.writeText(json)
                              .then(() => setLayoutCopyMsg('Copied!'))
                              .catch(() => setLayoutCopyMsg('Copy failed — see textarea below'));
                          } else {
                            setLayoutCopyMsg('Copy from textarea below');
                          }
                          safeSetTimeout(() => setLayoutCopyMsg(''), 2500);
                        }}
                      >
                        Copy layout JSON
                      </button>
                      {layoutCopyMsg && <span style={{ fontSize: 11 }}>{layoutCopyMsg}</span>}
                      <textarea
                        readOnly
                        value={JSON.stringify(pondLayout, null, 2)}
                        onFocus={(e) => e.target.select()}
                        rows={3}
                        style={{ width: '100%', fontFamily: 'monospace', fontSize: 11 }}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Layout debug only: the hand cue points have no element of their own, so show a
                  draggable dot for each (the label says which one) to place the hand by eye. */}
              {layoutOpen && (POND_ROCK_GAME ? [
                ['leafSource', 'water source'],
                ['leafPond', 'pond'],
                ['mud', 'mud corner'],
                ['rockCue', 'rock hold'],
                ['reedsCueFrom', 'flowers hand start'],
                ['reedsCueToIntro', 'flowers hand end'],
                ['lotusCue', 'lotus hold'],
              ] : [
                ['leafSource', 'water source'],
                ['leafRock', 'rock blocker'],
                ['leafPond', 'pond target'],
                ['leaf1', 'leaf 1'],
                ['leaf2', 'leaf 2'],
                ['leaf3', 'leaf 3'],
                ['mud', 'mud corner'],
                ['lotusCue', 'lotus hold'],
              ]).filter(([key]) => showLayoutPoints || key === layoutKey).map(([key, label]) => (
                <div
                  key={key}
                  onPointerDown={(e) => startMainDrag(key, e)}
                  style={{
                    position: 'absolute',
                    left: `${pondLayout[key].x}%`,
                    top: `${pondLayout[key].y}%`,
                    transform: 'translate(-50%, -50%)',
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: layoutKey === key ? 'rgba(229,57,53,0.85)' : 'rgba(255,152,0,0.8)',
                    border: '2px solid #fff',
                    cursor: 'move',
                    zIndex: 60,
                    touchAction: 'none',
                  }}
                >
                  <span style={{ position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontSize: 10, fontWeight: 700, color: '#fff', background: 'rgba(0,0,0,0.65)', padding: '1px 5px', borderRadius: 4, pointerEvents: 'none' }}>{label}</span>
                </div>
              ))}

              {POND_ROCK_GAME && <GestureDemo
                paused={isSymbolPopupOpen}
                type="drag"
                from={pondLayout.reedsCueFrom}
                anchor="fingertip"
                to={
                  pondIntroGesture
                    ? pondLayout.reedsCueToIntro
                    : effectiveHintLevel >= 3
                      ? pondLayout.reedsCueToL3
                      : pondLayout.reedsCueToL2
                }
                active={
                  (pondIntroGesture || (effectiveHintLevel >= (HINT_PILOT ? 2 : 3) && !reedsDragLearnedRef.current)) &&
                  sceneState.phase === PHASES.REEDS_ACTIVE &&
                  !sceneState.reedsParted &&
                  !reedsDragActive
                }
                idleDelay={0}
                replayKey={effectiveHintLevel}
                iterations={HINT_PILOT && effectiveHintLevel >= 2 ? 2 : 1}
                zIndex={28}
              />}

              {POND_ROCK_GAME && !sceneState.reedsParted && (
                <div
                  role="button"
                  aria-label="Gently move the flowers aside"
                  className="pond-trunk-reeds"
                  data-gmb-swipe=""
                  onPointerDown={layoutOpen ? (e) => startMainDrag('flowers', e) : handleReedsPointerDown}
                  onPointerMove={layoutOpen ? undefined : handleReedsPointerMove}
                  onPointerUp={layoutOpen ? undefined : handleReedsPointerUp}
                  onPointerCancel={layoutOpen ? undefined : handleReedsPointerUp}
                  onPointerLeave={layoutOpen ? undefined : handleReedsPointerUp}
                  style={{
                    '--reeds-progress': reedsProgress,
                    cursor: layoutOpen ? 'move' : undefined,
                    pointerEvents: layoutOpen ? 'auto' : undefined,
                  }}
                >
                  {(SHOW_HIT_ZONES ? sceneState.phase === PHASES.REEDS_ACTIVE : layoutOpen) && (
                    <div className="pond-debug-hit-zone pond-debug-hit-zone--reeds" aria-hidden="true" title="swipe start zone: flowers" />
                  )}
                </div>
              )}

              {/* Flowers and pebbles — each fully independent, own x/y/size,
                  dragged directly (not nested inside the reeds hit-zone above).
                  Stay visible after the flowers are swept aside — sweeping
                  them aside doesn't make them disappear, just clears the way
                  for the water. Only the (invisible) hit-zone above unmounts
                  once parted, since it has no more job to do. */}
              {POND_ROCK_GAME && ['flower1', 'flower2', 'flower3', 'flower4'].map((key, i) => {
                // L1 hint: the flowers themselves briefly part outward and
                // return — "these move sideways" — instead of a gold glow.
                // Only while nothing is actively dragging, so it never
                // fights a real swipe transform.
                const shouldShowFlowerL1 = sceneState.phase === PHASES.REEDS_ACTIVE
                  && effectiveHintLevel >= 1
                  && !reedsDragActive
                  && !sceneState.reedsParted;
                return (
                  <img
                    key={key}
                    src={pondFlower}
                    className={`pond-flower-item ${sceneState.reedsParted ? 'pond-flower-item--parted' : ''} ${shouldShowFlowerL1 ? 'pond-flower-item--hint-l1' : ''}`}
                    alt=""
                    draggable={false}
                    style={{
                      left: `var(--pond-${key}-x)`,
                      top: `var(--pond-${key}-y)`,
                      width: `var(--pond-${key}-size)`,
                      cursor: layoutOpen ? 'move' : undefined,
                      pointerEvents: layoutOpen ? 'auto' : 'none',
                      ...layoutPieceStyle(key),
                      // Lean set in the layout panel, turned around the bottom of the stem. The
                      // separate `rotate` property stacks with the parting / hint transforms.
                      rotate: `${pondLayout[key].rot || 0}deg`,
                      transformOrigin: '50% 100%',
                      '--pond-flower-hint-x': i % 2 === 0 ? '-6px' : '6px',
                    }}
                    onPointerDown={layoutOpen ? (e) => startMainDrag(key, e) : undefined}
                  />
                );
              })}
              {POND_ROCK_GAME && ['pebble1', 'pebble2'].map((key) => (
                <img
                  key={key}
                  src={pondPebble}
                  className="pond-pebble-item"
                  alt=""
                  draggable={false}
                  style={{
                    left: `var(--pond-${key}-x)`,
                    top: `var(--pond-${key}-y)`,
                    width: `var(--pond-${key}-size)`,
                    cursor: layoutOpen ? 'move' : undefined,
                    pointerEvents: layoutOpen ? 'auto' : 'none',
                    ...layoutPieceStyle(key),
                  }}
                  onPointerDown={layoutOpen ? (e) => startMainDrag(key, e) : undefined}
                />
              ))}

              {/* Sad turtle — static decorative asset, gentle breathing loop, independently draggable */}
              <img
                src={pondTurtleSad}
                alt=""
                className="pond-turtle-item"
                draggable={false}
                style={{
                  left: 'var(--pond-turtle-x)',
                  top: 'var(--pond-turtle-y)',
                  width: 'var(--pond-turtle-size)',
                  cursor: layoutOpen ? 'move' : undefined,
                  pointerEvents: layoutOpen ? 'auto' : 'none',
                  // Lift above the rock/reeds/lotus layers while editing so it can be grabbed.
                  zIndex: layoutOpen ? 40 : undefined,
                  touchAction: layoutOpen ? 'none' : undefined,
                }}
                onPointerDown={layoutOpen ? (e) => startMainDrag('turtle', e) : undefined}
              />

              {/* New free-form leaf puzzle: live water reaches the muddy pond.
                  The overlay is active only during the first gameplay beat. */}
              <VakratundaLeafWater
                key={leafGameKey}
                paused={pondPaused}
                active={!POND_ROCK_GAME && sceneState.welcomeShown && [PHASES.INITIAL, PHASES.ROCK_MOVING, PHASES.REEDS_ACTIVE].includes(sceneState.phase)}
                scriptedWaterStage={POND_ROCK_GAME ? waterStage : null}
                bankEndX={POND_ROCK_GAME ? (pondLayout.mud.x / 100) * 1024 + 110 : null}
                scriptedStops={{
                  // The water stops at the rock picture's left edge (~4.8% in from its box), so it follows the rock when it is moved.
                  rockX: ((pondLayout.rock.x + 4.8) / 100) * 1024,
                  flowersX: (pondLayout.flowers.x / 100) * 1024,
                }}
                onWaterReached={finishLeafWater}
                speakLine={speakPondPrompt}
                isLineSpeaking={() => !!currentLineKeyRef.current}
                introDone={leafIntroDone}
                handCue={leafHand}
                onActionStart={stopVoiceForAction}
                allowThirdLeaf={false}
                geometry={leafGeometry}
                leafStarts={leafStarts}
                showDebug={SHOW_HIT_ZONES || layoutOpen}
              />

              {/* Lotus — dormant → upright (Trunk success) → bloomed (Lotus success) */}
              <GestureDemo
                paused={isSymbolPopupOpen}
                type="hold-progress-l3"
                from={pondLayout.lotusCue}
                anchor="fingertip"
                active={
                  pondIntroGesture &&
                  sceneState.phase === PHASES.LOTUS_ACTIVE &&
                  !sceneState.lotusBloomed &&
                  holdProgress <= 0
                }
                idleDelay={0}
                replayKey={effectiveHintLevel}
                // Lotus gets one intro hand on "Hold"; later stuck help stays
                // visual-only with the ring/glow around the bud.
                iterations={1}
                zIndex={28}
              />

              <div
                className="pond-trunk-lotus"
                onPointerDown={layoutOpen ? (e) => startMainDrag('lotus', e) : undefined}
                style={layoutOpen ? { cursor: 'move' } : undefined}
              >
                <PoseImage
                  imageStyle={{ height: '100%' }}
                  src={getLotusImage()}
                  alt="Lotus"
                  // The old scale "pop" is gone: the bloom animation now carries the motion, and the pop
                  // (0.75 -> 1.18 -> 1 over 0.9s) on top of it made the opening feel slow (QA 2026-12-02).
                  className={`pond-lotus-image${lotusSettle ? ` pond-lotus-settle-${lotusSettle}` : ''}`}
                  style={{
                    transform: sceneState.phase === PHASES.LOTUS_ACTIVE && !sceneState.lotusBloomed && holdProgress > 0
                      ? `scale(${1 + holdProgress * 0.06})`
                      : undefined,
                  }}
                  draggable={false}
                />
                {showSparkle === 'lotus-bloom' && (
                  <SparkleAnimation type="star" count={15} color="#ff9ebd" size={10} duration={2000} fadeOut={true} area="full" />
                )}
              </div>

              <div
                className="pond-lotus-hit-zone"
                onPointerDown={layoutOpen ? (e) => startMainDrag('lotusHit', e) : undefined}
                style={layoutOpen ? { cursor: 'move' } : undefined}
              >
                {/* The wake glow is centred on the hit zone (same centre as the hold ring and hand). */}
                {showSparkle === 'lotus-wake' && (
                  <div className="pond-lotus-wake-glow" aria-hidden="true">
                    <SparkleAnimation type="star" count={18} color="#FFD86B" size={10} duration={LOTUS_GLOW_MS} fadeOut={true} area="full" />
                  </div>
                )}
                {(SHOW_HIT_ZONES || layoutOpen) && !sceneState.lotusBloomed && (
                  <div className="pond-debug-hit-zone pond-debug-hit-zone--lotus" aria-hidden="true" title="hold start zone: lotus" />
                )}
                {/* Visual reminders after the intro hand: ring/glow only. */}
                {sceneState.phase === PHASES.LOTUS_ACTIVE && !sceneState.lotusBloomed && holdProgress <= 0 && effectiveHintLevel >= 1 && (
                  <div
                    className="pond-hold-hint-ring pond-hold-hint-ring--lotus"
                    aria-hidden="true"
                  />
                )}
                {sceneState.phase === PHASES.LOTUS_ACTIVE && !sceneState.lotusBloomed && holdProgress > 0 && (
                  <svg viewBox="0 0 100 100" className="pond-hold-ring" aria-hidden="true">
                    <circle
                      cx="50" cy="50" r="46" fill="none" stroke="#FFD86B" strokeWidth="3" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 46}`}
                      strokeDashoffset={`${2 * Math.PI * 46 * (1 - holdProgress)}`}
                      transform="rotate(-90 50 50)"
                      style={{
                        filter: `drop-shadow(0 0 ${4 + holdProgress * 8}px rgba(255, 216, 107, ${0.5 + holdProgress * 0.4}))`,
                        transition: 'filter 0.1s linear',
                      }}
                    />
                  </svg>
                )}
                <div
                  role="button"
                  aria-label="Press and hold the lotus to let it bloom"
                  onPointerDown={layoutOpen ? undefined : (e) => {
                    const rect = e.currentTarget?.getBoundingClientRect?.();
                    if (rect) {
                      const x = (e.clientX - rect.left) / rect.width;
                      const y = (e.clientY - rect.top) / rect.height;
                      const insideLotus = (((x - 0.5) / 0.5) ** 2) + (((y - 0.5) / 0.5) ** 2) <= 1;
                      if (!insideLotus) return;
                    }
                    e.preventDefault?.();
                    handleLotusHoldStart();
                  }}
                  onPointerUp={layoutOpen ? undefined : handleLotusHoldEnd}
                  onPointerLeave={layoutOpen ? undefined : handleLotusHoldEnd}
                  onPointerCancel={layoutOpen ? undefined : handleLotusHoldEnd}
                  className="pond-lotus-hold-target"
                  data-gmb-hold=""
                  data-gmb-feel-target=".pond-trunk-lotus"
                  style={{ cursor: layoutOpen ? 'move' : (sceneState.phase === PHASES.LOTUS_ACTIVE && !sceneState.lotusBloomed ? 'pointer' : 'default'), pointerEvents: layoutOpen ? 'none' : undefined }}
                />
              </div>


              {POND_OVERLAY_FRONT ? (
                <div className="pond-bg-overlay pond-bg-overlay--front" style={{ backgroundImage: `url(${POND_OVERLAY_FRONT})` }} aria-hidden="true" />
              ) : null}

              {/* Symbol Learning Sparkles */}
              {showSparkle === 'lotus-to-sidebar' && (
                <div className="pond-symbol-stream pond-symbol-stream--lotus">
                  <SparkleAnimation type="stream" count={20} color="#4ECDC4" size={10} duration={3000} fadeOut={true} area="full" />
                </div>
              )}

              {showSparkle === 'trunk-to-sidebar' && (
                <div className="pond-symbol-stream pond-symbol-stream--trunk">
                  <SparkleAnimation type="stream" count={20} color="#FFD700" size={10} duration={3000} fadeOut={true} area="full" />
                </div>
              )}

              {/* ProgressiveHintSystem disabled per request */}

              {/* MINI GESTURE CUE — thumbs up / victory / ok */}
              {miniGesture.show && (
                <GaneshaGestureCue
                  key={miniGesture.key}
                  gestureType={miniGesture.type}
                  position={miniGesture.position}
                  anchor={miniGesture.anchor}
                  size={72}
                />
              )}
                </>
              )}
            </div>

            {/* Resume Popup */}
              {!isCompletionView && !isFinalFireworksView && showResumePopup && (
              <div className="pond-resume-popup">
                {resumeMessage}
              </div>
            )}

            {/* Fireworks (Modak-style) */}
            {!isCompletionView && (
              <FireworksCompletion
                show={showSparkle === 'final-fireworks'}
                showCard={false}
              />
            )}
            {!isCompletionView && (
              <CalmGoldenFireworks
                show={showSparkle === 'final-fireworks'}
                particles={14}
                duration={3500}
              />
            )}

            {showMandala && (
              <InnerMandala
                childName={profileName}
                symbolPetalStates={{
                  1: 'awakened',
                  2: 'awakened',
                  3: 'awakened',
                }}
                justEarnedPetals={[
                  { ring: 'middle', id: 4 },
                  { ring: 'middle', id: 5 },
                ]}
                /* Trunk (reeds) is discovered before Lotus (bloom) in actual
                   gameplay — see completeReeds/completeLotusBloom above —
                   so it takes the earlier petal slot, matching the sidebar
                   order fix in SymbolSidebar.jsx. */
                earnedSymbols={[
                  { id: 'trunk', petalId: 4, ring: 'middle', image: symbolTrunkColored },
                  { id: 'lotus', petalId: 5, ring: 'middle', image: symbolLotusColored },
                ]}
                waitForVoice
                onEarnedPetalReveal={(earnedPetal, _index, done) => {
                  const symbolByPetal = {
                    4: 'trunk',
                    5: 'lotus',
                  };
                  const lines = {
                    trunk: 'You were strong and gentle.',
                    lotus: 'You kept growing through something hard.',
                  };
                  const symbol = symbolByPetal[earnedPetal?.id];
                  // The Mandala holds the next symbol until this line ends (done). No extra
                  // scene-complete line: it repeated the petal lines (2026-10-10).
                  if (lines[symbol]) {
                    speakWithRetry((onEnd, onStart) => speak(lines[symbol], { age: 7, style: 'child', moment: 'celebration', onEnd, onStart }), done);
                  } else {
                    done?.();
                  }
                }}
                autoCloseMs={3000 + (2 * 950) + 2600 + 5500}
                message="That power is growing inside you"
                onClose={() => {
                  setShowMandala(false);
                  setShowSceneCompletion(true);
                  // Persist so the sticky-completion effect and reload restore work.
                  sceneActions.updateState({ showingCompletionScreen: true });
                }}
              />
            )}

            {/* SYMBOL AUTO REVEAL */}
            <SceneStallPrompt show={!!stall} onTap={resolveStall} />
            {!isCompletionView && !isFinalFireworksView && revealConfig && (
              <SymbolAutoReveal
                key={revealConfig.symbolId}
                symbolId={revealConfig.symbolId}
                symbolName={revealConfig.symbolName}
                affirmation={revealConfig.affirmation}
                symbolImage={revealConfig.symbolImage}
                sidebarTargetRect={getSidebarTarget(revealConfig.symbolId)}
                enableTapHintPrompt={!sceneState?.discoveredSymbols?.trunk}
                onComplete={() => handleRevealComplete(revealConfig.symbolId)}
              />
            )}

            {/* Scene Completion */}
            {isCompletionView && !showMandala && (
              <SceneCompletionCelebration
                sharedShell
                show={isCompletionView}
                zoneId={zoneId}
                sceneName="Find a Way to the Lotus"
                completionTitle={completionModalContent?.title}
                completionSubtitle={completionModalContent?.subtitle}
                sceneNumber={2}
                totalScenes={4}
                starsEarned={5}
                totalStars={5}
                discoveredSymbols={['trunk', 'lotus']}
                symbolImages={{
                  trunk: symbolTrunkColored,
                  lotus: symbolLotusColored
                }}
                symbolData={{
                  trunk: {
                    title: "Ganesha's Trunk",
                    description: "Ganesha's trunk can move something heavy or handle something tiny. It reminds us to know when to use strength and when to be gentle."
                  },
                  lotus: {
                    title: "Lotus",
                    description: "The lotus grows through muddy water and still blooms. It reminds us that we can keep growing through difficult things."
                  }
                }}
                nextSceneName="Ganesha's Eyes, Ears & Tusk"
                sceneId="pond"
                completionData={{
                  stars: 5,
                  symbols: { lotus: true, trunk: true },
                  completed: true,
                  totalStars: 5
                }}
                onComplete={onComplete}
                onReplay={() => {
                  setShowSceneCompletion(false);
                  pondCompletionSavedRef.current = false;
                  resetPondLocalState();
                  resetScene();
                }}
                onContinue={() => {
                  stopSpokenVoice();
                  persistPondCompletion();

                  setTimeout(() => {
                    SimpleSceneManager.setCurrentScene('symbol-mountain', 'temple', false, false);
                    onNavigate?.('scene-complete-continue');
                  }, 100);
                }}
              />
            )}

            {/* DELETE MANUAL TOCABOCA NAV - GameLayout HANDLES THIS NOW */}

            {/* BackToMapButton disabled per request */}

            {!isCompletionView && !isFinalFireworksView && (
              <CulturalCelebrationModal
                show={showCulturalCelebration}
                onClose={() => setShowCulturalCelebration(false)}
              />
            )}

            {!isCompletionView && !isFinalFireworksView && sceneState.welcomeShown && !isFinalCelebrationActive && (
              <SymbolSidebar
                discoveredSymbols={{
                  mooshika: true,
                  modak: true,
                  belly: true,
                  ...(sceneState.discoveredSymbols || {})
                }}
                onSymbolClick={(symbolId) => {
                  if (import.meta.env.DEV) console.log(`Sidebar symbol clicked: ${symbolId}`);
                }}
                onPopupOpen={() => {
                  setIsSymbolPopupOpen(true);
                  replayGestureTimersRef.current.forEach(clearTimeout);
                  replayGestureTimersRef.current = [];
                  setPondIntroGesture(false);
                  interruptedLineKeyRef.current = currentLineKeyRef.current;
                  // Capture the interrupted line BEFORE stopping voice, then freeze the scene.
                  beginSidebarPause();
                  freezeTimeouts();
                  stopSpokenVoice();
                  resetIdleBaseline();
                }}
                onPopupClose={() => {
                  setIsSymbolPopupOpen(false);
                  // Replays ONLY an interrupted line (once, from the start); if nothing was
                  // interrupted the child just gets a fresh idle clock — see the release effect.
                  endSidebarPause();
                  const interruptedKey = interruptedLineKeyRef.current;
                  interruptedLineKeyRef.current = null;
                  if (interruptedKey) replayGestureFor(interruptedKey);
                }}
              />
            )}

          </div>
        </MessageManager>
      </InteractionManager>

      <ZoneBadgeButton variant="gameplay" zoneId="symbol-mountain" onBack={() => { stopSpokenVoice(); onNavigate?.('zone-welcome'); }} />
      {/* [per-scene mute removed 2026-10-09] <AudioToggle variant="gameplay" isAudioOn={isAudioOn} onToggle={toggleAudio} /> */}
      <VOReplayButton variant="gameplay"
        onReplay={replayCurrentVoice}
        disabled={!isAudioOn || !getPromptKeyForPhase()}
      />
      {/* 3-2-1 resume countdown — renders on top of everything when child returns to tab */}
      <ResumeCountdown value={countdownValue} />
    </GameLayout>
  );
};

export default PondSceneSimplifiedV5;
