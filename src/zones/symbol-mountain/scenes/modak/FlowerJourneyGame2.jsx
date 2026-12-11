import PoseImage, { usePreloadPoses } from '../../../../lib/components/animation/PoseImage';
// FlowerJourneyGame2 — Bush (swipe) -> Branch (pull+hold) -> Marsh (guide
// across stepping stones) -> Belly-feeling storytelling beat, then hands off
// to the live scene's existing SymbolAutoReveal for the real "belly" symbol
// card via the onComplete callback (this component owns NO card-flip UI).
//
// Ported from the approved dev preview at
// src/dev/modakGame2Preview/ModakGame2Preview.jsx (see SESSION_NOTES.md for
// the tuned layout/pacing this is based on). Debug/layout-tuning UI has been
// stripped for production; the locked LAYOUT_DEFAULTS from that session are
// baked in as constants below. No "Lambodara" name anywhere — the belly
// symbol keeps whatever name the live scene's SymbolAutoReveal already uses.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import GestureDemo from '../../../../lib/components/feedback/GestureDemo';
import useAppVisibility from '../../../../lib/hooks/useAppVisibility';
import usePausableTimers from '../../../../lib/hooks/usePausableTimers';
import { getLineCue } from '../../../../lib/config/content/voiceCues';
import { attachSpeechCue, startCueTimer } from '../../../../lib/utils/speechCue';
import { getVoClipUrl, playVoClip } from '../../../../lib/audio/voClip';
import { sfx } from '../../../../lib/audio/sfx';
import './FlowerJourneyGame2.css';

import forestBackground from './assets/images/modak-fj-bg.webp';
// Mooshika is the looping calm GIF (same one as the end of beat 1), so she stays alive through the flower game.
import mooshikaTurnedGif from './assets/images/mooshika-blink-anim.webp'; // plain blink (2.5 s rest); the calm GIF is only for the calm moment in beat 1
import mooshikaTurnedStill from './assets/images/mooshika-blink-still.webp'; // shown while a symbol reveal / panel is up (the GIF would distract)
const mooshikaTurned = mooshikaTurnedGif;
import bushClosed from './assets/images/fj-bush-closed-new.webp';
import bushOpen from './assets/images/fj-bush-open-new.webp';
import branchArt from './assets/images/fj-branch-new.webp';
import treeArt from './assets/images/fj-tree-new.webp';
import marshArt from './assets/images/fj-mud-plain.webp';
import marshClumpArt from './assets/images/fj-marsh-clump.webp';
import flowerPink from './assets/images/fj-flower-coral.webp';
import flowerCream from './assets/images/fj-flower-cream.webp';
import emotionAngry from './assets/images/emotion-angry-game3-opt.webp';
import emotionSad from './assets/images/emotion-sad-game3-opt.webp';
import emotionWorried from './assets/images/emotion-worried-game3-opt.webp';
import emotionPleased from './assets/images/emotion-pleased-game3-opt.webp';
import emotionExcited from './assets/images/emotion-excited-game3-opt.webp';
import emotionRelieved from './assets/images/emotion-relieved-game3-opt.webp';
import ganeshaArt from './assets/images/ganesha-garland-blink-anim.webp'; // the original (open-palm, no modak) Ganesha, blinking with a 2.5 s rest
import { HINT_PILOT, PILOT_FIRST_MS, PILOT_GAP_MS } from '../../../../lib/utils/hintPilot';

const PHASES = {
  FLOWER_BUSH: 'flower_bush',
  FLOWER_BRANCH: 'flower_branch',
  FLOWER_MARSH: 'flower_marsh',
  BELLY_RECOGNITION: 'belly_recognition',
};
const WORKING_PHASES = [PHASES.FLOWER_BUSH, PHASES.FLOWER_BRANCH, PHASES.FLOWER_MARSH];
// Beat intros wait this long after the beat mounts before speaking. Speaking at t=0 was
// silent on Continue (the scene is still restoring); the belly beat's 600ms wait is fine.
const INTRO_START_DELAY_MS = 500;

// Locked tuning from the dev-preview session (SESSION_NOTES.md "current tuned
// layout") — percent-of-stage positions for every element.
const DEFAULT_LAYOUT = {
  marshExit: { l: 86.3, t: 4.1 },
  ganesha: { l: 50.7, t: 29.4, s: 100 },
  emojiBush: { l: 80, t: -38, s: 100 },
  emojiBranch: { l: 80, t: -38, s: 100 },
  emojiMarsh: { l: 80, t: -38, s: 72 },
  bush: { l: 21, t: 59.6, s: 140.2 },
  tree: { l: 76, t: 47.9, s: 120 },
  branch: { l: 67.6, t: 44.8, s: 100 },
  marsh: { l: 45.2, t: 87, s: 200 },
  mooshikaBush: { l: 19, t: 64, s: 100 },
  mooshikaBranch: { l: 66.3, t: 72.8, s: 100 },
  mooshikaBelly: { l: 51.7, t: 52.5, s: 100 },
  branchFlower1: { l: 49.1, t: 34.4, s: 100 },
  branchFlower2: { l: 20.3, t: 48.1, s: 100 },
  marshFlower1: { l: 58, t: 49.9, s: 100 },
  marshFlower2: { l: 88, t: 43.7, s: 100 },
};
const MARSH_START = { x: 2, y: 80 };
const MARSH_STOPS = [
  { x: 19.8, y: 47.2 },
  { x: 41.8, y: 39.2 },
  { x: 56, y: 57 },
  { x: 84.9, y: 55.4 },
];
const MARSH_HIT_RX = 11;
const MARSH_HIT_RY = 9;
const FLOWER_FLIGHT_MS = 1500;  // long enough to watch each flower spin into the basket
const FLOWER_GAP_MS = 450;      // so two flowers land (and chime) one after the other
// Fractions of the bush box. Wider than the bush so a swipe can start and end outside it.
const BUSH_SWIPE_ZONE = {
  left: -0.6,
  top: -0.05,
  width: 2.2,
  height: 1.15,
};
// Bush and branch success order (owner, 2026-12-10): leaf sound -> each flower's drop sound -> short pause -> line.
const COLLECT_AFTER_MS = 900;  // the leaf sound is over or fading by then
const LINE_AFTER_LANDING_MS = 250;
const MARSH_LINE_AFTER_STEP_MS = 900;   // the step sound first, then the line
const MARSH_FLOWER_AFTER_STEP_MS = 400; // so its drop sound lands after the step has faded
const LEAVE_AFTER_LINE_MS = 600;
const LEAVE_FALLBACK_MS = 8000; // moves on even if the line never reports an end
const BRANCH_PULL_POLYGON = [
  { x: 0.045, y: 0.53 },
  { x: 0.18, y: 0.52 },
  { x: 0.27, y: 0.48 },
  { x: 0.6, y: 0.325 },
  { x: 0.975, y: 0.16 },
  { x: 0.94, y: 0.36 },
  { x: 0.84, y: 0.45 },
  { x: 0.47, y: 0.6 },
  { x: 0.25, y: 0.815 },
  { x: 0.13, y: 0.885 },
];
const SHOW_HIT_ZONES = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('hitzones');

// Emoji placement/size. Bush/Branch/Marsh are % offsets from Mooshika's box;
// belly emojis are % offsets from the named edge of Mooshika's box (x is
// measured from `side`, negative = outside). s = size %. Tunable live from the
// dev-only "Emoji tuner" panel (Copy JSON -> paste back here).
const DEFAULT_EMOJI_LAYOUT = {
  emojiBush: { x: 80, y: -38, s: 100 },
  emojiBranch: { x: 80, y: -38, s: 100 },
  emojiMarsh: { x: 80, y: -38, s: 72 },
  bellyUpset: { side: 'left', x: -15, y: -45, s: 100 },
  bellyNervous: { side: 'left', x: -8.5, y: 100.5, s: 100 },
  bellySad: { side: 'left', x: 119.5, y: 23, s: 100 },
  bellyPleased: { side: 'right', x: -32.5, y: -47, s: 100 },
  bellyHappy: { side: 'right', x: 104, y: 32, s: 100 },
  bellyExcited: { side: 'right', x: -52, y: 90, s: 100 },
};
const EMOJI_TUNER_ENABLED = (() => {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.has('debugModak') || window.localStorage.getItem('debugModakUI') === '1') return true;
  let isDev = false;
  try { isDev = !!import.meta.env?.DEV; } catch { isDev = false; }
  return isDev && /game-test|modak-test|\/dev\//.test(window.location.pathname);
})();

const LAYOUT_EDIT_KEYS = [
  ['bush', 'Bush'], ['mooshikaBush', 'Mooshika @bush'],
  ['tree', 'Tree'], ['branch', 'Branch'], ['mooshikaBranch', 'Mooshika @branch'],
  ['marsh', 'Marsh'],
  ['ganesha', 'Ganesha'], ['mooshikaBelly', 'Mooshika @belly'],
];

const IDLE_HINT_L1_MS = HINT_PILOT ? PILOT_FIRST_MS : 10000;
const IDLE_HINT_L2_MS = HINT_PILOT ? PILOT_FIRST_MS : 18000;
const IDLE_HINT_L3_MS = HINT_PILOT ? PILOT_FIRST_MS + PILOT_GAP_MS : 26000;

const VO = {
  bushStart: 'Two flowers are hiding in the leaves. Swipe them apart.',
  bushSuccess: 'There they are! Two flowers.',
  // Timed hints
  bushIdle: 'Swipe the branches apart.',
  bushDirect: 'Swipe all the way to open the branches.',

  branchStart: 'Two flowers are too high for Mooshika. Pull the branch down.',
  branchGesture: 'Pull the branch down and hold it.',
  branchDirect: 'Pull the branch down and keep holding.',
  branchSuccess: 'Got them! Two more flowers.',
  // Per-error-type tiered feedback (1st = corrective VO, 2nd = physical
  // only, 3rd = gesture demo + VO again) — see registerBushMistake /
  // registerBranchMistake below.
  branchWrongDir1: 'Pull it downward.',
  branchWrongDir3: 'Pull downward.',
  branchEarly1: 'Keep pulling down.',
  branchEarly3: 'Keep pulling down.',

  bushWrongDir1: 'Try swiping sideways.',
  bushWrongDir3: 'Swipe sideways.',
  bushTooShort1: 'Swipe a little farther.',
  bushTooShort3: 'Swipe farther.',

  marshStart: 'The last two flowers are across the mud. Guide Mooshika from safe spot to safe spot.',
  marshIdle: 'Guide Mooshika to the next safe spot.',
  marshRemind: 'Drag to the next safe spot.', // hint pilot reminders (mountain-modak-49)
  marshDirect: 'Find the glowing safe spot.',
  marshKeepGoing: 'Good jump! Now the next safe spot.',
  marshWobble: 'Ooh… that’s wobbly.',
  marshWrong: 'Back to the safe spot. Try again.',
  marshDone: 'You made it! All six flowers.',

  bellyReflection: 'Mooshika felt upset, sad, nervous, pleased, happy, and excited.',
  bellyHeld: 'His big belly held all those feelings.',
  bellyAffirmation: 'I can have lots of feelings and keep going.',
};

const SCENE_IMAGES = [
  forestBackground,
  mooshikaTurned,
  mooshikaTurnedStill,
  bushClosed,
  bushOpen,
  branchArt,
  treeArt,
  marshArt,
  marshClumpArt,
  flowerPink,
  flowerCream,
  emotionAngry,
  emotionSad,
  emotionWorried,
  emotionPleased,
  emotionExcited,
  emotionRelieved,
  ganeshaArt,
];

export default function FlowerJourneyGame2({
  isActive = true,
  isPaused: isPausedProp = false,
  isAudioOn = true,
  freezeMooshika = false,
  onFlowersUpdate,
  onComplete,
  stopVoice,
  onLineSpoken,
  initialFlowers = 0,
  initialSuccessDone = 0,
  onSuccessDone,
}) {
  usePreloadPoses(SCENE_IMAGES);
  // Resume at a beat boundary (Continue): flowers are saved 2 per beat, so
  // floor(flowers / 2) = beats already finished. A half-finished beat (odd
  // count) restarts that beat fresh. Only read at mount.
  const [startBeat] = useState(() => Math.max(0, Math.min(3, Math.floor((Number(initialFlowers) || 0) / 2))));
  // Continue after a beat whose success line did NOT finish (2/4/6 flowers): start on THAT beat in its finished state
  // (the saved state below already shows it solved), replay its success line, then move on to the next beat the way the
  // live game does. 0 = no replay. (Starting on the next beat played the old line over the new picture.)
  const [resumeReplayBeat] = useState(() => (
    startBeat >= 1 && (Number(initialSuccessDone) || 0) < startBeat * 2 ? startBeat : 0
  ));
  const [phase, setPhase] = useState(
    [PHASES.FLOWER_BUSH, PHASES.FLOWER_BRANCH, PHASES.FLOWER_MARSH, PHASES.BELLY_RECOGNITION][
      resumeReplayBeat > 0 ? resumeReplayBeat - 1 : startBeat
    ]
  );
  const [flowerCount, setFlowerCount] = useState(startBeat * 2);
  const [emotion, setEmotion] = useState(null);
  // Small persistent "emotion trace" left near each challenge once it's
  // solved — a quiet visual recap (bush→pleased, branch→excited,
  // marsh→relieved), not a collectible/badge. Stays visible through the
  // rest of the game so the belly-reflection VO ("lots of feelings came
  // and went") has something to point back to.
  const [emotionTraces, setEmotionTraces] = useState(() => ({
    bush: startBeat >= 1 ? 'pleased' : null,
    branch: startBeat >= 2 ? 'relieved' : null,
    marsh: startBeat >= 3 ? 'excited' : null,
  }));

  const [emojiLayout, setEmojiLayout] = useState(DEFAULT_EMOJI_LAYOUT);
  const [showEmojiTuner, setShowEmojiTuner] = useState(false);
  // Dev tuner open = game frozen (timers, VO, hints) so nothing moves under
  // the child-less tester's cursor. Only the real sidebar pause greys the scene.
  const isPaused = isPausedProp || (EMOJI_TUNER_ENABLED && showEmojiTuner);
  const [LAYOUT, setLayout] = useState(DEFAULT_LAYOUT);
  const [tunerTab, setTunerTab] = useState('elements');
  const [selectedEl, setSelectedEl] = useState('bush');
  const [branchPullPolygon, setBranchPullPolygon] = useState(BRANCH_PULL_POLYGON);
  const [selectedBranchPoint, setSelectedBranchPoint] = useState(0);
  const elDragRef = useRef(null);
  const updateLayout = useCallback((key, field, value) => {
    setLayout((prev) => ({ ...prev, [key]: { ...prev[key], [field]: Number(value) } }));
  }, []);
  const updateBranchPullPoint = useCallback((index, axis, value) => {
    setBranchPullPolygon((prev) => prev.map((point, i) => (
      i === index ? { ...point, [axis]: Number(value) / 100 } : point
    )));
  }, []);
  const [dbgShowEmojis, setDbgShowEmojis] = useState(false);
  const [dbgCopyStatus, setDbgCopyStatus] = useState('');
  const updateEmojiLayout = useCallback((key, axis, value) => {
    setEmojiLayout((prev) => ({ ...prev, [key]: { ...prev[key], [axis]: Number(value) } }));
  }, []);
  const anchoredEmojiStyle = (key) => ({
    left: `${emojiLayout[key].x}%`,
    top: `${emojiLayout[key].y}%`,
    '--emoji-scale': emojiLayout[key].s / 100,
  });
  const bellyEmojiStyle = (key) => {
    const e = emojiLayout[key];
    return { [e.side]: `${e.x}%`, top: `${e.y}%`, '--emoji-scale': e.s / 100 };
  };

  // Drag-to-place (dev tuner only). Active while the tuner is open with
  // "Show all emojis" on. Pointer deltas are converted to % of the emoji's
  // parent box (Mooshika), matching how x/y are stored. Right-side belly
  // emojis are measured from the right edge, so their x moves inversely.
  const [selectedEmoji, setSelectedEmoji] = useState('emojiBush');
  const emojiDragRef = useRef(null);
  const emojiEditing = EMOJI_TUNER_ENABLED && showEmojiTuner && dbgShowEmojis && tunerTab === 'emojis';
  const emojiEditProps = (key) => {
    if (!emojiEditing) return {};
    return {
      'data-edit': selectedEmoji === key ? 'sel' : 'on',
      onPointerDown: (e) => {
        e.preventDefault();
        e.stopPropagation();
        const box = e.currentTarget.parentElement.getBoundingClientRect();
        e.currentTarget.setPointerCapture(e.pointerId);
        setSelectedEmoji(key);
        emojiDragRef.current = { key, cx: e.clientX, cy: e.clientY, box, start: emojiLayout[key] };
      },
      onPointerMove: (e) => {
        const d = emojiDragRef.current;
        if (!d || d.key !== key) return;
        const dx = ((e.clientX - d.cx) / d.box.width) * 100;
        const dy = ((e.clientY - d.cy) / d.box.height) * 100;
        const flip = d.start.side === 'right' ? -1 : 1;
        setEmojiLayout((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            x: Math.round((d.start.x + dx * flip) * 2) / 2,
            y: Math.round((d.start.y + dy) * 2) / 2,
          },
        }));
      },
      onPointerUp: (e) => {
        e.stopPropagation();
        emojiDragRef.current = null;
      },
      onPointerCancel: () => { emojiDragRef.current = null; },
    };
  };
  const EMOJI_KEYS_BY_PHASE = {
    [PHASES.FLOWER_BUSH]: ['emojiBush'],
    [PHASES.FLOWER_BRANCH]: ['emojiBranch'],
    [PHASES.FLOWER_MARSH]: ['emojiMarsh'],
    [PHASES.BELLY_RECOGNITION]: ['bellyUpset', 'bellyNervous', 'bellySad', 'bellyPleased', 'bellyHappy', 'bellyExcited'],
  };
  const phaseEmojiKeys = EMOJI_KEYS_BY_PHASE[phase] || [];
  const activeEmojiKey = phaseEmojiKeys.includes(selectedEmoji) ? selectedEmoji : phaseEmojiKeys[0];

  const lineSpokenRef = useRef(onLineSpoken);
  lineSpokenRef.current = onLineSpoken;
  const mutedRef = useRef(!isAudioOn);
  useEffect(() => { mutedRef.current = !isAudioOn; }, [isAudioOn]);

  // Sidebar = true pause: every game timer freezes (and resumes with its remaining
  // time), and speech is interrupted + replayed — see interruptSpeech/resumeSpeech.
  const { after, cancel: cancelTimer } = usePausableTimers(isPaused);
  const pausedRef = useRef(isPaused);
  pausedRef.current = isPaused;
  // Set by the belly-feelings sequence: re-pops the six emotion emojis (used when its
  // VO line is replayed after a sidebar pause, so the visuals replay with the voice).
  const bellyPopRef = useRef(null);

  // Tab-hide safety for this game's direct speechSynthesis use (it bypasses the
  // scene's useVoiceGuidance hook). On hide: detach the active utterance's
  // handlers BEFORE cancel() so a story beat awaiting speakAsync doesn't resolve
  // and advance while nobody is watching; remember it. On return: re-speak the
  // interrupted line from the start after 2s, resolving the same promise so the
  // awaiting sequence continues naturally.
  const activeSpeechRef = useRef(null); // { text, resolve } — resolve is null for fire-and-forget
  const interruptedSpeechRef = useRef(null);
  const replayTimerRef = useRef(null);
  // The line waiting out resumeSpeech's settle delay. If the sidebar opens again inside that
  // window it must go back into interruptedSpeechRef, otherwise its promise is never resolved,
  // the intro sequence never finishes, and the idle-hint ladder is never armed (hints frozen).
  const pendingReplayRef = useRef(null);

  const startUtterance = useCallback((text, resolve, cue = null) => {
    // Tell the scene which line is current so its Replay button repeats this game's line.
    lineSpokenRef.current?.(text);
    // A line requested while the sidebar is open must not speak behind it —
    // queue it as the interrupted line so it plays, from the start, on close.
    if (pausedRef.current) {
      interruptedSpeechRef.current?.resolve?.(false);
      interruptedSpeechRef.current = { text, resolve, cue };
      return;
    }
    // Stop the parent scene's own voice engine first — its MP3 audio element
    // isn't touched by window.speechSynthesis.cancel() below, so without this
    // a still-playing scene VO keeps going under this mini-game's line.
    stopVoice?.();
    // Recorded clip for this exact line (voiceover/script.csv)? Play it instead of Web Speech,
    // same lookup as useGaneshaVoice. No clip -> falls through to TTS unchanged. The entry keeps
    // an utterance-shaped stub so interruptSpeech / silenceIntroVO treat it like any other line.
    const clipUrl = getVoClipUrl(text);
    if (clipUrl && !document.hidden) {
      const prev = activeSpeechRef.current;
      if (prev?.clip) { prev.clip.stop(false); prev.cancelCue?.(); prev.utterance.onerror?.(); }
      try { window.speechSynthesis.cancel(); } catch { /* no-op */ }
      const handlers = { onend: null, onerror: null };
      const clipEntry = { text, resolve, utterance: handlers, cue, clip: null };
      const clipDone = (finished) => {
        if (activeSpeechRef.current === clipEntry) activeSpeechRef.current = null;
        resolve?.(finished);
      };
      handlers.onend = () => clipDone(true);
      handlers.onerror = () => clipDone(false);
      clipEntry.cancelCue = startCueTimer(text, cue);
      activeSpeechRef.current = clipEntry;
      clipEntry.clip = playVoClip(clipUrl, { onEnd: () => handlers.onend?.() });
      return;
    }
    // Chrome drops a speak() issued in the same tick as a cancel() that interrupts a
    // line still starting up (two mounts on Continue). Wait briefly in that case.
    const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    const entry = { text, resolve, utterance: u, cue };
    // resolve(true) = the line played to its end; resolve(false) = it was cancelled (the child
    // left mid-line), so a "success line finished" checkpoint must NOT be saved for it.
    const done = (finished) => {
      if (activeSpeechRef.current === entry) activeSpeechRef.current = null;
      resolve?.(finished);
    };
    u.onend = () => done(true);
    u.onerror = () => done(false);
    // The teaching hand (or other cue) fires exactly when the action word is spoken.
    entry.cancelCue = attachSpeechCue(u, text, cue);
    activeSpeechRef.current = entry;
    if (wasBusy) {
      setTimeout(() => {
        // Skip if this line was superseded or interrupted (sidebar / tab hide) meanwhile.
        if (activeSpeechRef.current !== entry) return;
        try { window.speechSynthesis.speak(u); } catch { done(false); }
      }, 120);
    } else {
      window.speechSynthesis.speak(u);
    }
  }, [stopVoice]);

  const speak = useCallback((text) => {
    try {
      if (mutedRef.current || typeof window === 'undefined' || !window.speechSynthesis) return;
      startUtterance(text, null);
    } catch { /* no-op */ }
  }, [startUtterance]);

  const speakAsync = useCallback((text, cue = null) => new Promise((resolve) => {
    try {
      if (mutedRef.current || typeof window === 'undefined' || !window.speechSynthesis) {
        startCueTimer(text, cue);
        after(Math.max(700, text.length * 45), resolve);
        return;
      }
      startUtterance(text, resolve, cue);
    } catch { resolve(); }
  }), [after, startUtterance]);

  // Detach the active utterance's handlers BEFORE cancel() (so nothing awaiting it
  // resolves and advances), and remember it. Shared by tab-hide and sidebar-open.
  const interruptSpeech = useCallback(() => {
    if (replayTimerRef.current) {
      clearTimeout(replayTimerRef.current);
      replayTimerRef.current = null;
      if (pendingReplayRef.current) {
        interruptedSpeechRef.current = pendingReplayRef.current;
        pendingReplayRef.current = null;
      }
    }
    const entry = activeSpeechRef.current;
    activeSpeechRef.current = null;
    if (entry) {
      entry.utterance.onend = null;
      entry.utterance.onerror = null;
      entry.cancelCue?.();
      entry.clip?.stop(false); // recorded clip: stop the audio without firing its end
      interruptedSpeechRef.current = { text: entry.text, resolve: entry.resolve, cue: entry.cue };
    }
    try { window.speechSynthesis?.cancel(); } catch { /* no-op */ }
  }, []);

  // Grabbing the game cuts whatever line is speaking (the intro instruction) —
  // detach handlers first, resolve the awaiting promise so the intro sequence
  // moves on to arming the idle ladder, then cancel the audio.
  const silenceIntroVO = useCallback(() => {
    const entry = activeSpeechRef.current;
    if (!entry) return;
    activeSpeechRef.current = null;
    entry.utterance.onend = null;
    entry.utterance.onerror = null;
    entry.cancelCue?.();
    entry.clip?.stop(false);
    try { window.speechSynthesis?.cancel(); } catch { /* no-op */ }
    entry.resolve?.();
  }, []);

  // Re-speak the interrupted line from the start after `settleMs`, resolving the same
  // promise so the awaiting sequence continues; `onSettled` runs once it has finished
  // (or immediately when nothing was interrupted).
  const resumeSpeech = useCallback((settleMs, onSettled) => {
    const entry = interruptedSpeechRef.current;
    interruptedSpeechRef.current = null;
    if (!entry) { onSettled?.(); return; }
    pendingReplayRef.current = entry;
    replayTimerRef.current = setTimeout(() => {
      replayTimerRef.current = null;
      pendingReplayRef.current = null;
      try {
        if (mutedRef.current || !window.speechSynthesis) { entry.resolve?.(); onSettled?.(); return; }
        startUtterance(entry.text, () => { entry.resolve?.(); onSettled?.(); }, entry.cue);
      } catch { entry.resolve?.(); onSettled?.(); }
    }, settleMs);
  }, [startUtterance]);

  useAppVisibility(
    interruptSpeech,
    useCallback(() => resumeSpeech(2000), [resumeSpeech])
  );

  // Unmount: only drop the pending replay. Don't cancel() here — the parent scene
  // may already have started its next VO line in the same commit, and the scene's
  // own navigation teardown cancels speech globally anyway.
  useEffect(() => () => {
    if (replayTimerRef.current) clearTimeout(replayTimerRef.current);
    replayTimerRef.current = null;
    interruptedSpeechRef.current = null;
    // Our own recorded clip is an <audio> that speechSynthesis.cancel() (and the scene) can't stop.
    { const c = activeSpeechRef.current?.clip; activeSpeechRef.current = null; c?.stop(false); }
    if (teachingTimerRef.current) {
      cancelTimer(teachingTimerRef.current);
      teachingTimerRef.current = null;
    }
  }, [cancelTimer]);
  const wait = useCallback((ms) => new Promise((resolve) => after(ms, resolve)), [after]);

  const safeTimeout = useCallback((fn, ms) => after(ms, fn), [after]);

  // Drop-in for window.setTimeout(fn, ms) / clearTimeout(handle) that respects the pause.
  const pTimeout = useCallback((fn, ms) => after(ms, fn), [after]);

  // ---------------------------------------------------------
  // HINT SYSTEM
  // VO finishes -> arm -> 10s / 18s / 26s.
  // Meaningful interaction resets the idle clock.
  // Repeated genuine failures can promote help early.
  // ---------------------------------------------------------
  const [teachingGesture, setTeachingGesture] = useState(false);
  const [idleHintLevel, setIdleHintLevel] = useState(0);
  const [forcedHintLevel, setForcedHintLevel] = useState(0);

  const idleArmedAtRef = useRef(null);
  const teachingTimerRef = useRef(null);
  const spokenHintRef = useRef(new Set());
  const failureCountsRef = useRef({});
  // When the L2 hint line finished speaking — L3's 8s gap counts from THIS,
  // not from the original arm point. Without it, L3 was a fixed 26s-from-arm
  // regardless of how long the L2 line took to speak, so a slow L2 line could
  // leave only a few real seconds between "hearing L2 finish" and L3 firing.
  const l2VoiceEndedAtRef = useRef(null);

  const effectiveHintLevel = Math.max(idleHintLevel, forcedHintLevel);

  const armIdleHints = useCallback((showTeaching = true) => {
    idleArmedAtRef.current = Date.now();
    l2VoiceEndedAtRef.current = null;
    setIdleHintLevel(0);
    setForcedHintLevel(0);
    failureCountsRef.current[phase] = 0;

    if (teachingTimerRef.current) cancelTimer(teachingTimerRef.current);
    setTeachingGesture(showTeaching);
    if (showTeaching) {
      teachingTimerRef.current = after(3800, () => {
        teachingTimerRef.current = null;
        setTeachingGesture(false);
      });
    }
  }, [phase, after, cancelTimer]);

  const effectiveHintLevelRef = useRef(0);
  effectiveHintLevelRef.current = effectiveHintLevel;

  // keepVisibleHint: for genuine-but-incomplete attempts (partial pull, wrong way). They are
  // NOT progress, so a hint that is already showing (L1/L2/L3) must stay up with its gesture;
  // only when nothing is showing does the attempt restart the idle clock.
  const resetIdleBaseline = useCallback((clearEscalation = false, keepVisibleHint = false) => {
    if (!idleArmedAtRef.current) return;
    if (keepVisibleHint && effectiveHintLevelRef.current >= 1) return;
    idleArmedAtRef.current = Date.now();
    l2VoiceEndedAtRef.current = null;
    setIdleHintLevel(0);
    setTeachingGesture(false);
    if (clearEscalation) {
      setForcedHintLevel(0);
      failureCountsRef.current[phase] = 0;
    }
  }, [phase]);

  // Teaching hand brought back for the bush and branch: after any miss, and with every spoken hint
  // (level 2+). It repeats until the child touches the item (QA 2026-12-03: one showing was not enough
  // for children who don't yet know the words "swipe" / "pull").
  const [handAfterMiss, setHandAfterMiss] = useState(false);
  const [handTouching, setHandTouching] = useState(false);
  // Always listening, so a very quick tap can't lift before the listener exists.
  useEffect(() => {
    const release = () => setHandTouching(false);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    return () => {
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
    };
  }, []);
  useEffect(() => { setHandAfterMiss(false); setHandTouching(false); }, [phase]);
  const hintHand = !handTouching && (handAfterMiss || effectiveHintLevel >= 2);
  // Pilot: a hand shown only because the child is waiting plays twice; after a miss it still repeats.
  const hintHandPasses = HINT_PILOT && !handAfterMiss && forcedHintLevel === 0 ? 2 : 99;

  // First mistake: normal feedback only. Later misses promote visual help.
  const registerFailedAttempt = useCallback(() => {
    if (!WORKING_PHASES.includes(phase)) return;
    const next = (failureCountsRef.current[phase] || 0) + 1;
    failureCountsRef.current[phase] = next;
    setHandAfterMiss(true);
    if (next === 2) setForcedHintLevel((level) => Math.max(level, 2));
    if (next >= 3) setForcedHintLevel(3);
  }, [phase]);

  // Sidebar open = true pause: interrupt the current line WITHOUT resolving it (so no
  // story beat advances behind the panel) and disarm the idle ladder. On close, wait a
  // beat, replay the interrupted line from the start (its promise resolves then, so the
  // sequence continues), and only after that start a fresh 10/18/26 clock.
  const wasPausedRef = useRef(false);
  const wasArmedRef = useRef(false);
  useEffect(() => {
    if (isPaused) {
      if (!wasPausedRef.current) {
        wasArmedRef.current = !!idleArmedAtRef.current;
        idleArmedAtRef.current = null;
        l2VoiceEndedAtRef.current = null;
        setIdleHintLevel(0);
        setForcedHintLevel(0);
        setTeachingGesture(false);
      }
      interruptSpeech();
    } else if (wasPausedRef.current) {
      // A replayed line brings its teaching hand back with it, timed like the original
      // (the hand lands on the action word) — otherwise the hand would be gone after the
      // first showing even though the instruction is spoken again.
      const replayText = interruptedSpeechRef.current?.text;
      if (replayText) {
        const showFlag = (setter, delay) => after(400 + delay, () => {
          setter(true);
          after(3800, () => setter(false));
        });
        // Intro lines (bush / branch / marsh) re-fire their own cue with the replayed line, so
        // only belly emojis and non-intro lines (hints) need an explicit restart here.
        if (replayText === VO.bellyReflection) after(400, () => bellyPopRef.current?.());
        else if (![VO.bushStart, VO.branchStart, VO.marshStart].includes(replayText)) showFlag(setTeachingGesture, 400);
      }
      resumeSpeech(400, () => {
        // If the resumed story beat armed the ladder itself, leave that alone.
        if (wasArmedRef.current && !idleArmedAtRef.current) idleArmedAtRef.current = Date.now();
        wasArmedRef.current = false;
      });
    }
    wasPausedRef.current = isPaused;
  }, [isPaused, interruptSpeech, resumeSpeech, after]);

  useEffect(() => {
    idleArmedAtRef.current = null;
    l2VoiceEndedAtRef.current = null;
    setIdleHintLevel(0);
    setForcedHintLevel(0);
    setTeachingGesture(false);
    failureCountsRef.current[phase] = 0;
    if (teachingTimerRef.current) {
      cancelTimer(teachingTimerRef.current);
      teachingTimerRef.current = null;
    }
  }, [phase, cancelTimer]);

  useEffect(() => {
    if (!isActive || isPaused || !WORKING_PHASES.includes(phase)) return undefined;

    const tick = window.setInterval(() => {
      const startedAt = idleArmedAtRef.current;
      // Intro / VO not finished yet — clock isn't armed.
      if (!startedAt) return;

      const idleFor = Date.now() - startedAt;
      let nextLevel = 0;
      if (idleFor >= IDLE_HINT_L2_MS) nextLevel = 2;
      else if (idleFor >= IDLE_HINT_L1_MS) nextLevel = 1;

      // L3 is an 8s gap AFTER the L2 line finishes speaking, not a fixed
      // 26s-from-arm mark — otherwise a slow L2 line eats into the gap the
      // child actually gets to try again before L3 fires.
      if (nextLevel === 2 && l2VoiceEndedAtRef.current) {
        const sinceL2Voice = Date.now() - l2VoiceEndedAtRef.current;
        if (sinceL2Voice >= (IDLE_HINT_L3_MS - IDLE_HINT_L2_MS)) nextLevel = 3;
      }

      setIdleHintLevel((current) => (current === nextLevel ? current : nextLevel));
    }, 250);

    return () => window.clearInterval(tick);
  }, [phase, isActive, isPaused]);

  // L2/L3 spoken once per (phase, level) pair. L2's line is awaited so L3's
  // 8s gap (above) can start counting from when the child actually hears it
  // finish, not from the fixed idle-arm timestamp.
  useEffect(() => {
    // A fresh ladder (level back at 0 after real progress / a restarted clock) may speak its
    // L2 and L3 hint lines again. Partial attempts keep the level up, so they never re-trigger it.
    if (effectiveHintLevel === 0) spokenHintRef.current.clear();
    if (!WORKING_PHASES.includes(phase) || !idleArmedAtRef.current) return;

    let level = 0;
    if (effectiveHintLevel >= 3) level = 3;
    else if (effectiveHintLevel >= 2) level = 2;
    if (!level) return;

    const key = `${phase}:${level}`;
    if (spokenHintRef.current.has(key)) return;

    let line = null;
    // Pilot reminder 2 repeats reminder 1; a level 3 forced by wrong tries stays silent as before.
    const silentL3 = level === 3 && !(HINT_PILOT && forcedHintLevel < 3);
    if (phase === PHASES.FLOWER_BUSH) line = silentL3 ? null : VO.bushIdle;
    if (phase === PHASES.FLOWER_BRANCH) line = silentL3 ? null : VO.branchGesture;
    if (phase === PHASES.FLOWER_MARSH) line = silentL3 ? null : (HINT_PILOT ? VO.marshRemind : VO.marshIdle);
    if (!line) return;

    spokenHintRef.current.add(key);
    if (level === 2) {
      // L3's 8s gap counts from the end of this line. Browser speech sometimes never fires its
      // "ended" event, which would leave L3 gated forever — so also stamp it after a time limit
      // (pausable via `after`, so a sidebar pause doesn't burn it).
      let stamped = false;
      const clock = idleArmedAtRef.current;
      const stampEnded = () => {
        if (stamped) return;
        if (HINT_PILOT && idleArmedAtRef.current !== clock) return; // old line, clock restarted
        stamped = true;
        l2VoiceEndedAtRef.current = Date.now();
      };
      speakAsync(line).then(stampEnded);
      after(Math.max(4000, line.length * 90 + 2500), stampEnded);
    } else {
      speak(line);
    }
  }, [effectiveHintLevel, forcedHintLevel, phase, speak, speakAsync, after]);

  // ---- BUSH ----
  const [bushIntroReaction, setBushIntroReaction] = useState(false);
  const [bushIntroDone, setBushIntroDone] = useState(false);
  // Teaching gesture is tied to the ACTION WORD inside the instruction VO,
  // not to the VO finishing. This flag lets the GestureDemo appear mid-VO
  // (aligned with "Swipe...") while bushIntroDone (which still gates real
  // interaction) only flips once the whole line has finished.
  const [bushTeachingReady, setBushTeachingReady] = useState(false);
  const [bushOpenState, setBushOpenState] = useState(startBeat >= 1);
  const [bushSpringing, setBushSpringing] = useState(false);
  const bushSwipeStartRef = useRef(null);
  const bushSolvedRef = useRef(false);
  // Per-error-type tiered feedback counters — 1st occurrence of a given
  // mistake gets a corrective VO, 2nd is physical-only, 3rd repeats the VO
  // and re-shows the teaching gesture. Two distinct error types for Bush
  // (wrong direction vs. correct direction but too short) each get their
  // own count, so a child who fixed one problem doesn't get penalized on
  // the other's counter.
  const bushWrongDirCountRef = useRef(0);
  const bushTooShortCountRef = useRef(0);

  // ---- BRANCH ----
  const [branchIntroReaction, setBranchIntroReaction] = useState(false);
  const [branchIntroDone, setBranchIntroDone] = useState(false);
  const [branchTeachingReady, setBranchTeachingReady] = useState(false);
  const [branchComplete, setBranchComplete] = useState(startBeat >= 2);
  const [branchPull, setBranchPull] = useState(startBeat >= 2 ? 1 : 0);
  const [branchHolding, setBranchHolding] = useState(false);
  const branchDragRef = useRef({ active: false, startY: 0 });
  const branchHoldTimerRef = useRef(null);
  // Same per-error-type tiering as Bush — wrong direction (pulling up) vs.
  // correct direction but released too early are tracked separately.
  const branchWrongDirCountRef = useRef(0);
  const branchEarlyCountRef = useRef(0);
  const branchWrongDirectionRef = useRef(false);
  const branchMeaningfulPullRef = useRef(false);
  const branchCompletedRef = useRef(startBeat >= 2);

  // ---- MARSH ----
  const marshRef = useRef(null);
  const [marshStep, setMarshStep] = useState(startBeat >= 3 ? 4 : 0);
  const [marshIntroDone, setMarshIntroDone] = useState(false);
  const [marshTeachingReady, setMarshTeachingReady] = useState(false);
  const [marshExiting, setMarshExiting] = useState(false);
  // Each safe stone is a fresh mini-round: a hand brought back by a miss goes away after a good jump.
  useEffect(() => { setHandAfterMiss(false); }, [marshStep]);
  const [marshExitPos, setMarshExitPos] = useState(null);
  const marshMooshikaRef = useRef(null);
  const layoutRef = useRef(null);
  layoutRef.current = LAYOUT;
  useEffect(() => { setMarshExiting(false); setMarshExitPos(null); setMarshWakeStep(null); }, [phase]);
  // Mooshika walks off the marsh onto exactly where the belly scene places her
  // (mooshikaBelly), so there is no jump when the phase switches. Marsh
  // positions are % of the marsh box, so convert from the belly anchor in px.
  const computeMarshExitToBelly = () => {
    const boxEl = marshRef.current;
    const el = marshMooshikaRef.current?.getBoundingClientRect();
    const stageEl = boxEl?.offsetParent;
    if (!boxEl || !stageEl || !el) return null;
    const box = boxEl.getBoundingClientRect();
    const stage = stageEl.getBoundingClientRect();
    const b = layoutRef.current.mooshikaBelly;
    const cx = stage.left + (b.l / 100) * stage.width;
    const cy = stage.top + (b.t / 100) * stage.height;
    // marsh Mooshika's anchor (left/top) sits at translate(-55%, -90%) of her box.
    return {
      x: ((cx + 0.05 * el.width - box.left) / box.width) * 100,
      y: ((cy + 0.4 * el.height - box.top) / box.height) * 100,
    };
  };
  const [marshDrag, setMarshDrag] = useState({ active: false, x: 0, y: 0 });
  const [marshWobble, setMarshWobble] = useState(false);
  const [marshSlip, setMarshSlip] = useState(false);
  const marshMeaningfulMoveRef = useRef(false);
  // Index of the safe-spot clump currently doing its brief "wake-up" pulse
  // (tiny lift/glow, ~500ms) right after Mooshika lands on the spot before
  // it — this is what tells the child which spot is next, instead of
  // printing 1/2/3/4 on the clumps. It's a normal game-state change, not
  // part of the L1/L2/L3 idle-hint ladder.
  const [marshWakeStep, setMarshWakeStep] = useState(null);

  // ---- flying-flower + basket ----
  const basketTargetRef = useRef(null);
  const [flyingFlowers, setFlyingFlowers] = useState([]);

  // ---- belly beats ----
  const [bellyBeat, setBellyBeat] = useState(0);
  // On Continue the previous beat's success line is replayed once before the resumed beat.
  const resumeLineDoneRef = useRef(false);
  // Replay of the finished beat's success line on Continue (see resumeReplayBeat). speakAsync / wait are read through
  // refs and the flag is set when the timer FIRES, so a re-render or StrictMode's second mount cannot strand it.
  const speakAsyncRef = useRef(speakAsync);
  speakAsyncRef.current = speakAsync;
  const waitRef = useRef(wait);
  waitRef.current = wait;
  const resumeReplayStartedRef = useRef(false);
  useEffect(() => {
    if (!resumeReplayBeat || !isActive) return undefined;
    let cancelled = false;
    const timer = setTimeout(async () => {
      if (resumeReplayStartedRef.current) return;
      resumeReplayStartedRef.current = true;
      const line = [VO.bushSuccess, VO.branchSuccess, VO.marshDone][resumeReplayBeat - 1];
      const ok = await speakAsyncRef.current(line);
      if (cancelled) return;
      if (ok !== false) onSuccessDoneRef.current?.(resumeReplayBeat * 2);
      await waitRef.current(resumeReplayBeat === 3 ? 700 : 2200);
      if (cancelled) return;
      setPhase([PHASES.FLOWER_BRANCH, PHASES.FLOWER_MARSH, PHASES.BELLY_RECOGNITION][resumeReplayBeat - 1]);
    }, INTRO_START_DELAY_MS);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [resumeReplayBeat, isActive]);

  // Notify the parent scene of the flower count without re-firing this
  // effect just because the parent re-rendered and handed us a new
  // `onFlowersUpdate` function identity (e.g. because its own callback is
  // rebuilt whenever `sceneActions` changes) - that pattern caused a real
  // infinite-render loop (parent update -> new prop identity -> effect
  // reruns -> parent update -> ...), starving this component's own timers.
  // Only `flowerCount` actually changing should trigger a notification.
  const onFlowersUpdateRef = useRef(onFlowersUpdate);
  useEffect(() => { onFlowersUpdateRef.current = onFlowersUpdate; }, [onFlowersUpdate]);
  const onSuccessDoneRef = useRef(onSuccessDone);
  // Cleared on unmount: a success line still speaking after the child left must not be
  // saved as "finished" (it would skip the replay on Continue).
  useEffect(() => {
    onSuccessDoneRef.current = onSuccessDone;
    return () => { onSuccessDoneRef.current = null; };
  }, [onSuccessDone]);
  useEffect(() => { onFlowersUpdateRef.current?.(flowerCount); }, [flowerCount]);

  const bushIntroStartedRef = useRef(resumeReplayBeat === 1); // a finished beat replays its success line, not its intro

  useEffect(() => {
    if (phase !== PHASES.FLOWER_BUSH || !isActive || bushIntroStartedRef.current) return undefined;
    let cancelled = false;
    const introTimer = setTimeout(() => {
    if (bushIntroStartedRef.current) return;
    bushIntroStartedRef.current = true;
    (async () => {
      // Action is live from the first frame — the child can swipe while the
      // intro VO is still speaking (grabbing cuts the VO, see silenceIntroVO).
      setBushIntroDone(true);
      // Tiny physical approach + recoil from the thorns — a wordless beat that
      // now runs alongside the VO instead of delaying it.
      setBushIntroReaction(true);
      pTimeout(() => { if (!cancelled) setBushIntroReaction(false); }, 900);

      // VO.bushStart = "Two flowers are hiding in the leaves. Swipe them
      // apart." — two short sentences, no named emotion word anymore. At
      // this scene's TTS rate (~142 wpm + sentence-end pause), the first
      // sentence (7 words) runs ~3.3s before "Swipe" (word 8, the action
      // word) begins, so the teaching hand is synced there. The reaction
      // emoji has no word to sync to, so it just follows the wordless
      // approach beat immediately.
      const emotionTimer = pTimeout(() => {
        if (cancelled) return;
        setEmotion('angry');
      }, 200);
      // The teaching hand lands exactly when the action word ("Swipe") is spoken.
      await speakAsync(VO.bushStart, getLineCue('fjg:bushStart', () => {
        if (cancelled) return;
        setBushTeachingReady(true);
        pTimeout(() => { if (!cancelled) setBushTeachingReady(false); }, 3800);
      }));
      cancelTimer(emotionTimer);
      if (cancelled) return;
      setBushIntroDone(true);
      // Teaching already shown mid-VO above — just arm the 10/18/26 idle ladder.
      armIdleHints(false);
    })();
    }, INTRO_START_DELAY_MS);
    return () => { cancelled = true; clearTimeout(introTimer); };
  }, [phase, isActive, wait, speakAsync, armIdleHints, pTimeout, cancelTimer]);

  const flyFlowerToBasket = useCallback(({ el, src, delay = 0 }) => {
    const basket = basketTargetRef.current;
    if (!basket) return;
    const rect = basket.getBoundingClientRect();
    const endX = rect.left + rect.width / 2;
    const endY = rect.top + rect.height / 2;
    const from = el.getBoundingClientRect();
    const startX = from.left + from.width / 2;
    const startY = from.top + from.height / 2;
    const size = from.width;
    // The flyer replaces the picked flower: hide the original at take-off.
    pTimeout(() => { el.style.visibility = 'hidden'; }, delay);
    const midX = (startX + endX) / 2;
    const midY = (startY + endY) / 2 - 55;
    const id = `${Date.now()}-${Math.random()}`;
    setFlyingFlowers((prev) => [...prev, { id, src, size, startX, startY, endX, endY, midX, midY, delay }]);
    pTimeout(() => {
      setFlyingFlowers((prev) => prev.filter((f) => f.id !== id));
      sfx.play('flowerDrop'); // the flower has landed in the basket
    }, FLOWER_FLIGHT_MS + delay);
  }, [pTimeout]);

  const collectChallengeFlowers = useCallback(({ firstEl, secondEl, newFlowerCount }) => {
    if (!firstEl || !secondEl) { setFlowerCount(newFlowerCount); return; }
    flyFlowerToBasket({ el: firstEl, src: flowerPink, delay: 0 });
    flyFlowerToBasket({ el: secondEl, src: flowerCream, delay: FLOWER_GAP_MS });
    pTimeout(() => setFlowerCount(newFlowerCount), FLOWER_FLIGHT_MS + FLOWER_GAP_MS);
  }, [flyFlowerToBasket, pTimeout]);

  const bushFlowerOneRef = useRef(null);
  const bushFlowerTwoRef = useRef(null);

  const pointInsideBushSwipeZone = useCallback((clientX, clientY, element) => {
    const rect = element?.getBoundingClientRect?.();
    if (!rect) return false;
    const left = rect.left + rect.width * BUSH_SWIPE_ZONE.left;
    const top = rect.top + rect.height * BUSH_SWIPE_ZONE.top;
    const right = left + rect.width * BUSH_SWIPE_ZONE.width;
    const bottom = top + rect.height * BUSH_SWIPE_ZONE.height;
    return clientX >= left && clientX <= right && clientY >= top && clientY <= bottom;
  }, []);

  // A solved bush / branch: the flowers fly and land (each with its drop sound), a short pause, Ganesha's
  // line, then the next phase. The fallback moves on even if the line never reports an end.
  const collectThenSpeak = useCallback(({ trace, flowers, line, nextPhase }) => {
    let left = false;
    const leave = () => {
      if (left) return;
      left = true;
      setPhase(nextPhase);
    };
    safeTimeout(() => {
      setEmotion(null);
      setEmotionTraces((prev) => ({ ...prev, ...trace }));
      // Refs are read now, not at the swipe: the bush flowers only exist once the bush has opened.
      collectChallengeFlowers({ firstEl: flowers.firstRef.current, secondEl: flowers.secondRef.current, newFlowerCount: flowers.newFlowerCount });
      // The second flower lands FLOWER_FLIGHT_MS + FLOWER_GAP_MS after take-off.
      safeTimeout(() => {
        safeTimeout(leave, LEAVE_FALLBACK_MS);
        speakAsync(line).then((ok) => {
          if (ok !== false) onSuccessDoneRef.current?.(flowers.newFlowerCount);
          safeTimeout(leave, LEAVE_AFTER_LINE_MS);
        });
      }, FLOWER_FLIGHT_MS + FLOWER_GAP_MS + LINE_AFTER_LANDING_MS);
    }, COLLECT_AFTER_MS);
  }, [safeTimeout, collectChallengeFlowers, speakAsync]);

  const handleBushPointerDown = useCallback((e) => {
    if (phase !== PHASES.FLOWER_BUSH || isPaused) return;
    if (!pointInsideBushSwipeZone(e.clientX, e.clientY, e.currentTarget)) {
      bushSwipeStartRef.current = null;
      return;
    }
    e.preventDefault();
    // Keep receiving the release even when the swipe ends outside the zone.
    e.currentTarget.setPointerCapture?.(e.pointerId);
    silenceIntroVO();
    setBushTeachingReady(false);
    setHandTouching(true);
    bushSwipeStartRef.current = { x: e.clientX, y: e.clientY, rustled: false };
  }, [phase, isPaused, pointInsideBushSwipeZone, silenceIntroVO]);

  // The rustle belongs to the swipe itself: it starts as soon as the finger is moving left to right.
  const handleBushPointerMove = useCallback((e) => {
    const start = bushSwipeStartRef.current;
    if (!start || start.rustled || bushSolvedRef.current) return;
    const dx = e.clientX - start.x;
    if (dx >= 25 && dx > Math.abs(e.clientY - start.y)) {
      start.rustled = true;
      sfx.play('bushRustle');
    }
  }, []);

  const handleBushPointerUp = useCallback((e) => {
    if (phase !== PHASES.FLOWER_BUSH || isPaused) return;
    const start = bushSwipeStartRef.current;
    bushSwipeStartRef.current = null;
    if (!start || bushSolvedRef.current) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const horizontalEnough = Math.abs(dx) > Math.abs(dy);
    const totalDistance = Math.hypot(dx, dy);
    // Any real drag counts as a genuine attempt now, not just a horizontal
    // one — a vertical swipe used to be silently ignored (same as a stray
    // tap), which left the child with zero feedback for a real-but-wrong
    // attempt.
    const meaningfulSwipe = totalDistance >= 15;
    // Only a LEFT-TO-RIGHT swipe opens the bush (QA 2026-12-02): the hand hint shows left -> right,
    // so a right-to-left swipe must not work. A long leftward swipe springs back (wrongWay).
    // The wider zone must not let a swipe entirely beside the bush open it.
    const box = e.currentTarget.getBoundingClientRect();
    const crossesBush = start.x <= box.left + box.width * 0.75 && e.clientX >= box.left + box.width * 0.25;
    const successfulSwipe = horizontalEnough && dx >= 55 && crossesBush;
    const wrongWay = horizontalEnough && dx <= -55;

    // Tiny tap / accidental movement: do nothing, don't reset the clock.
    if (!meaningfulSwipe) return;

    // A genuine attempt happened — not progress, so a hint already showing stays up.
    // (A successful swipe moves to the next phase, which resets the ladder itself.)
    resetIdleBaseline(false, true);

    // Genuine but insufficient or wrong-direction swipe — bush resists and
    // springs back. Two distinct error types, each with its own 1st-VO /
    // 2nd-silent / 3rd-VO+demo ladder, so the correction is specific to
    // what actually went wrong.
    if (!successfulSwipe) {
      setBushSpringing(true);
      safeTimeout(() => setBushSpringing(false), 650);
      registerFailedAttempt();

      // Wrong way (right to left): the bush resists and springs back, no spoken correction
      // (there is no recorded line for it; the left-to-right hand hint ladder does the teaching).
      if (wrongWay) return;

      const countRef = horizontalEnough ? bushTooShortCountRef : bushWrongDirCountRef;
      countRef.current += 1;
      const [voFirst, voThird] = horizontalEnough
        ? [VO.bushTooShort1, VO.bushTooShort3]
        : [VO.bushWrongDir1, VO.bushWrongDir3];

      if (countRef.current === 1) {
        speak(voFirst);
      } else if (countRef.current >= 3) {
        speak(voThird);
      }
      // 2nd occurrence: physical spring-back only, no VO.
      return;
    }

    // First correct swipe succeeds.
    setEmotion(null);
    bushSolvedRef.current = true;
    setBushOpenState(true);
    if (!start.rustled) sfx.play('bushRustle'); // a flick too quick to send any move events
    onFlowersUpdateRef.current?.(2); // saved the moment the bush is solved, not when the flowers land
    setEmotion('pleased');

    collectThenSpeak({
      trace: { bush: 'pleased' },
      flowers: { firstRef: bushFlowerOneRef, secondRef: bushFlowerTwoRef, newFlowerCount: 2 },
      line: VO.bushSuccess,
      nextPhase: PHASES.FLOWER_BRANCH,
    });
  }, [phase, isPaused, resetIdleBaseline, registerFailedAttempt, safeTimeout, speak, collectThenSpeak]);

  const branchFlowerOneRef = useRef(null);
  const branchFlowerTwoRef = useRef(null);
  const branchRef = useRef(null);
  const branchIntroStartedRef = useRef(resumeReplayBeat === 2);
  const branchPullSvgPoints = branchPullPolygon
    .map((point) => `${point.x * 100},${point.y * 100}`)
    .join(' ');

  const pointInsideBranchPullZone = useCallback((clientX, clientY, element) => {
    const rect = element?.getBoundingClientRect?.();
    if (!rect) return false;
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    let inside = false;
    for (let i = 0, j = branchPullPolygon.length - 1; i < branchPullPolygon.length; j = i, i += 1) {
      const pi = branchPullPolygon[i];
      const pj = branchPullPolygon[j];
      const crosses = ((pi.y > y) !== (pj.y > y))
        && (x < ((pj.x - pi.x) * (y - pi.y)) / (pj.y - pi.y) + pi.x);
      if (crosses) inside = !inside;
    }
    return inside;
  }, [branchPullPolygon]);

  useEffect(() => {
    if (phase !== PHASES.FLOWER_BRANCH || !isActive || branchIntroStartedRef.current) return undefined;
    let cancelled = false;
    const introTimer = setTimeout(() => {
    if (branchIntroStartedRef.current) return;
    branchIntroStartedRef.current = true;
    (async () => {
      // Action is live from the first frame (see Bush intro).
      setBranchIntroDone(true);
      // Mooshika stretches upward, but the flowers are simply too high —
      // runs alongside the VO instead of delaying it.
      setBranchIntroReaction(true);
      pTimeout(() => { if (!cancelled) setBranchIntroReaction(false); }, 900);

      // VO.branchStart = "Two flowers are too high for Mooshika. Pull the
      // branch down." — one sentence before the action word, no named
      // emotion word anymore. At this scene's TTS rate, the first sentence
      // (7 words) runs ~3.3s before "Pull" (word 8, the action word)
      // begins, so the teaching hand is synced there. The reaction emoji
      // has no word to sync to, so it just follows the wordless stretch
      // beat immediately.
      const emotionTimer = pTimeout(() => {
        if (cancelled) return;
        setEmotion('sad');
      }, 200);
      // The teaching hand lands exactly when the action word ("Pull") is spoken.
      await speakAsync(VO.branchStart, getLineCue('fjg:branchStart', () => {
        if (cancelled) return;
        setBranchTeachingReady(true);
        pTimeout(() => { if (!cancelled) setBranchTeachingReady(false); }, 3800);
      }));
      cancelTimer(emotionTimer);
      if (cancelled) return;
      setBranchIntroDone(true);
      armIdleHints(false);
    })();
    }, INTRO_START_DELAY_MS);
    return () => { cancelled = true; clearTimeout(introTimer); };
  }, [phase, isActive, wait, speakAsync, armIdleHints, pTimeout, cancelTimer]);

  const clearBranchHold = useCallback(() => {
    if (branchHoldTimerRef.current) { clearTimeout(branchHoldTimerRef.current); branchHoldTimerRef.current = null; }
    setBranchHolding(false);
  }, []);
  useEffect(() => { sfx.preload(['bushRustle', 'flowerDrop', 'branchMove', 'marshStep', 'flowersAll', 'bellyGlow']); }, []);

  const finishBranchChallenge = useCallback(() => {
    if (branchCompletedRef.current) return;
    clearBranchHold();
    // First correct pull + hold succeeds.
    setBranchPull(1);
    setBranchComplete(true);
    branchCompletedRef.current = true;
    onFlowersUpdateRef.current?.(4); // saved the moment the branch is solved
    setEmotion('relieved');
    collectThenSpeak({
      trace: { branch: 'relieved' },
      flowers: { firstRef: branchFlowerOneRef, secondRef: branchFlowerTwoRef, newFlowerCount: 4 },
      line: VO.branchSuccess,
      nextPhase: PHASES.FLOWER_MARSH,
    });
  }, [clearBranchHold, collectThenSpeak]);

  const handleBranchPointerDown = useCallback((e) => {
    if (phase !== PHASES.FLOWER_BRANCH || branchComplete || isPaused) return;
    if (!pointInsideBranchPullZone(e.clientX, e.clientY, e.currentTarget)) {
      branchDragRef.current = { active: false, startY: 0 };
      return;
    }
    e.preventDefault();
    silenceIntroVO();
    setBranchTeachingReady(false);
    setHandTouching(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    branchMeaningfulPullRef.current = false;
    branchWrongDirectionRef.current = false;
    branchDragRef.current = { active: true, startY: e.clientY };
    clearBranchHold();
  }, [phase, branchComplete, isPaused, clearBranchHold, pointInsideBranchPullZone, silenceIntroVO]);

  const handleBranchPointerMove = useCallback((e) => {
    if (!branchDragRef.current.active) return;
    const dy = e.clientY - branchDragRef.current.startY;
    const progress = Math.max(0, Math.min(1, dy / 120));
    setBranchPull(progress);

    // Only a real pull resets the timer — touching the branch does not.
    if (!branchMeaningfulPullRef.current && progress >= 0.18) {
      branchMeaningfulPullRef.current = true;
      sfx.play('branchMove'); // the branch is heard as soon as it is pulled (once per pull)
      resetIdleBaseline(false, true);
      // Intro disappointment has done its job.
      setEmotion(null);
    }

    // A genuine pull the wrong way (up, not down) used to just clamp to 0
    // and go completely unnoticed — same silent-ignore gap as Bush's
    // vertical swipe. Flag it so pointer-up can give real feedback.
    if (!branchMeaningfulPullRef.current && dy <= -15) {
      branchWrongDirectionRef.current = true;
    }

    // Once the hold has started, give some slack (0.55) so a small finger
    // wobble doesn't silently cancel the timer — only crossing back below
    // that lower bar counts as letting go. Starting the hold still needs
    // the full pull (0.72) so it can't be triggered by accident.
    if (branchHoldTimerRef.current) {
      if (progress < 0.55) clearBranchHold();
    } else if (progress >= 0.72) {
      branchHoldTimerRef.current = setTimeout(finishBranchChallenge, 900);
      setBranchHolding(true);
    }
  }, [finishBranchChallenge, clearBranchHold, resetIdleBaseline]);

  const handleBranchPointerEnd = useCallback(() => {
    if (!branchDragRef.current.active) return;
    branchDragRef.current.active = false;
    if (branchComplete) return;
    clearBranchHold();
    if (branchPull > 0.15) {
      // Correct direction, released too early — its own error-type ladder.
      setEmotion('sad');
      registerFailedAttempt();
      branchEarlyCountRef.current += 1;
      if (branchEarlyCountRef.current === 1) {
        speak(VO.branchEarly1);
      } else if (branchEarlyCountRef.current >= 3) {
        speak(VO.branchEarly3);
      }
      // 2nd occurrence: sad emotion + physical only, no VO.
    } else if (branchWrongDirectionRef.current) {
      // A real attempt happened, it just went the wrong way — give it the
      // same "genuine attempt" treatment as an insufficient pull, instead
      // of leaving it completely unacknowledged. Own error-type ladder.
      resetIdleBaseline(false, true);
      registerFailedAttempt();
      branchWrongDirCountRef.current += 1;
      if (branchWrongDirCountRef.current === 1) {
        speak(VO.branchWrongDir1);
      } else if (branchWrongDirCountRef.current >= 3) {
        speak(VO.branchWrongDir3);
      }
    }
    branchWrongDirectionRef.current = false;
    setBranchPull(0);
  }, [branchComplete, branchPull, clearBranchHold, registerFailedAttempt, resetIdleBaseline, safeTimeout, speak]);

  const marshStopsLive = MARSH_STOPS;
  const marshStartLive = MARSH_START;
  const getCurrentMarshPosition = useCallback(
    () => (marshStep === 0 ? marshStartLive : (marshStopsLive[marshStep - 1] || marshStartLive)),
    [marshStep]
  );

  const marshIntroStartedRef = useRef(resumeReplayBeat === 3);

  useEffect(() => {
    if (
      phase !== PHASES.FLOWER_MARSH ||
      !isActive ||
      !branchCompletedRef.current ||
      marshIntroStartedRef.current
    ) return undefined;

    let cancelled = false;
    const introTimer = setTimeout(() => {
    if (marshIntroStartedRef.current) return;
    marshIntroStartedRef.current = true;
    (async () => {
      // Action is live from the first frame (see Bush intro).
      setMarshIntroDone(true);

      // "The last two flowers are across the mud. Guide Mooshika from safe
      // spot to safe spot." — only one short setup clause before "Guide",
      // so the teaching hand appears sooner than Bush/Branch's ~1.1s.
      // Unlike Bush/Branch, no nervous emoji here at the start — Marsh
      // already has its own wobble/wrong-attempt moment mid-crossing where
      // that emotion actually reads as caused by something.
      // The teaching hand lands exactly when the action word ("Guide") is spoken.
      await speakAsync(VO.marshStart, getLineCue('fjg:marshStart', () => {
        if (cancelled) return;
        setMarshTeachingReady(true);
        pTimeout(() => { if (!cancelled) setMarshTeachingReady(false); }, 3800);
      }));
      if (cancelled) return;
      setMarshIntroDone(true);
      armIdleHints(false);
    })();
    }, INTRO_START_DELAY_MS);
    return () => { cancelled = true; clearTimeout(introTimer); };
  }, [phase, isActive, wait, speakAsync, armIdleHints, pTimeout, cancelTimer]);

  const marshPointerRef = useRef(null);
  const marshPointFromEvent = (e) => {
    const rect = marshRef.current?.getBoundingClientRect();
    if (!rect?.width || !rect?.height) return null;
    return { x: (e.clientX - rect.left) / rect.width * 100, y: (e.clientY - rect.top) / rect.height * 100 };
  };
  const marshLandingFromEvent = (e) => {
    const point = marshPointFromEvent(e);
    const gesture = marshPointerRef.current;
    if (!point || !gesture || gesture.id !== e.pointerId) return null;
    return { x: point.x + gesture.offsetX, y: point.y + gesture.offsetY };
  };

  const handleMarshPointerDown = useCallback((e) => {
    if (phase !== PHASES.FLOWER_MARSH || marshStep >= 4 || marshPointerRef.current || isPaused) return;
    e.preventDefault();
    silenceIntroVO();
    setMarshTeachingReady(false);
    const point = marshPointFromEvent(e);
    if (!point) return;
    const current = getCurrentMarshPosition();
    marshMeaningfulMoveRef.current = false;
    marshPointerRef.current = { id: e.pointerId, offsetX: current.x - point.x, offsetY: current.y - point.y };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setMarshDrag({ active: true, x: current.x, y: current.y });
  }, [phase, marshStep, isPaused, getCurrentMarshPosition, silenceIntroVO]);

  const handleMarshPointerMove = useCallback((e) => {
    const position = marshLandingFromEvent(e);
    if (!position) return;
    setMarshDrag({ active: true, ...position });

    if (!marshMeaningfulMoveRef.current) {
      const start = getCurrentMarshPosition();
      const distance = Math.hypot(position.x - start.x, position.y - start.y);
      if (distance >= 6) {
        marshMeaningfulMoveRef.current = true;
        // Dragging is an attempt, not progress: keep a visible hint. Only a correct drop
        // (resetIdleBaseline(true) in handleMarshPointerEnd) clears it.
        resetIdleBaseline(false, true);
      }
    }
  }, [getCurrentMarshPosition, resetIdleBaseline]);

  const handleMarshPointerCancel = useCallback(() => {
    marshPointerRef.current = null;
    setMarshDrag({ active: false, ...getCurrentMarshPosition() });
  }, [getCurrentMarshPosition]);

  const marshFlowerOneRef = useRef(null);
  const marshFlowerTwoRef = useRef(null);
  const marshWrongWarnedRef = useRef(false);

  const flyOneFlowerToBasket = useCallback((el, src, newFlowerCount) => {
    if (!el) { setFlowerCount(newFlowerCount); return; }
    flyFlowerToBasket({ el, src });
    pTimeout(() => setFlowerCount(newFlowerCount), FLOWER_FLIGHT_MS);
  }, [flyFlowerToBasket, pTimeout]);

  const marshStepRef = useRef(0);
  const handleMarshPointerEnd = useCallback((e) => {
    const position = marshLandingFromEvent(e);
    if (!position) return;
    marshPointerRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    const meaningfulAttempt = marshMeaningfulMoveRef.current;
    marshMeaningfulMoveRef.current = false;

    const target = marshStopsLive[marshStep];
    if (!target) { setMarshDrag((d) => ({ ...d, active: false })); return; }
    const dx = (position.x - target.x) / MARSH_HIT_RX;
    const dy = (position.y - target.y) / MARSH_HIT_RY;

    if ((dx * dx) + (dy * dy) <= 1) {
      const nextStep = marshStep + 1;
      sfx.play('marshStep');
      marshStepRef.current = nextStep;
      // Skipped if the child has already made the next jump.
      const sayAfterStep = (line) => safeTimeout(() => { if (marshStepRef.current === nextStep) speak(line); }, MARSH_LINE_AFTER_STEP_MS);
      // After the FIRST jump only: say what to do next (the 2nd jump has its own wobble line).
      if (nextStep === 1) sayAfterStep(VO.marshKeepGoing);
      if (nextStep === 2) {
        setMarshWobble(true);
        setEmotion('worried');
        sayAfterStep(VO.marshWobble);
        safeTimeout(() => setMarshWobble(false), 700);
      }
      setMarshStep(nextStep);
      setMarshDrag({ active: false, x: target.x, y: target.y });

      // A new safe spot is effectively a new mini-round — fresh clock.
      if (nextStep < MARSH_STOPS.length) {
        resetIdleBaseline(true);
        // Wake up the next safe spot so it's visually obvious where to go
        // next, without labeling it — a short pulse, then it settles into
        // its normal look same as every other still-ahead spot.
        setMarshWakeStep(nextStep);
        safeTimeout(() => setMarshWakeStep((cur) => (cur === nextStep ? null : cur)), 550);
      }

      if (nextStep >= MARSH_STOPS.length) {
        // Solved: no hint may speak over the exit and success lines.
        idleArmedAtRef.current = null;
        l2VoiceEndedAtRef.current = null;
        setIdleHintLevel(0);
        setForcedHintLevel(0);
        setHandAfterMiss(false);
      }

      if (nextStep === 3) {
        safeTimeout(() => flyOneFlowerToBasket(marshFlowerOneRef.current, flowerPink, 5), MARSH_FLOWER_AFTER_STEP_MS);
      }
      if (nextStep === 4) {
        safeTimeout(async () => {
          onFlowersUpdateRef.current?.(6); // saved the moment the marsh is solved
          flyOneFlowerToBasket(marshFlowerTwoRef.current, flowerCream, 6);
          setEmotion('excited');
          await wait(2000);
          setEmotion(null);
          setEmotionTraces((prev) => ({ ...prev, marsh: 'excited' }));
          setMarshExitPos(computeMarshExitToBelly());
          setMarshExiting(true);
          await wait(1400);
          const ok = await speakAsync(VO.marshDone);
          if (ok !== false) onSuccessDoneRef.current?.(6);
          await wait(700);
          setPhase(PHASES.BELLY_RECOGNITION);
        }, MARSH_FLOWER_AFTER_STEP_MS);
      }
      return;
    }

    setMarshSlip(true);

    const safePosition = getCurrentMarshPosition();
    setMarshDrag({ active: false, x: safePosition.x, y: safePosition.y });

    // A tap without real movement doesn't count as a failure.
    if (meaningfulAttempt) {
      setEmotion('worried');
      registerFailedAttempt();
      if (!marshWrongWarnedRef.current) {
        marshWrongWarnedRef.current = true;
        speak(VO.marshWrong);
      }
    }

    safeTimeout(() => setMarshSlip(false), 500);
  }, [marshStep, marshStopsLive, flyOneFlowerToBasket, getCurrentMarshPosition, resetIdleBaseline, registerFailedAttempt, safeTimeout, speak, speakAsync, wait]);

  // ---- BELLY beats -> hand off to live SymbolAutoReveal via onComplete ----
  // bellyBeat 1-6 = that many feeling emojis visible (upset, sad, nervous,
  // pleased, happy, excited — VO.bellyReflection's naming order, harder
  // feelings on the left, lighter feelings on the right).
  // bellyBeat 7 = belly glow on. bellyBeat 8 = glow strong / settled, held
  // through VO.bellyAffirmation's handoff.
  useEffect(() => {
    if (phase !== PHASES.BELLY_RECOGNITION || !isActive) { setBellyBeat(0); return undefined; }
    let cancelled = false;
    const beatTimers = [];
    (async () => {
      await wait(600);
      if (cancelled) return;
      sfx.play('flowersAll'); // all six flowers are in: the bamboo chimes first, then the feelings line
      await wait(1800);
      if (cancelled) return;

      // All 6 emojis pop in one by one while VO.bellyReflection names them,
      // ~320ms apart so all six are up by ~2s into the line.
      // Each emoji lands when its word is spoken ("Mooshika felt" runs ~0.9s before
      // "upset"), for the first run and any replay alike.
      // Measured from the recorded line (public/audio/mountain-modak-34.mp3, 6.5s) with
      // ffmpeg silencedetect: upset ~1.1s, sad 1.92, nervous 2.82, pleased 3.79,
      // happy 4.60, excited ~5.5. The old TTS-tuned values ran up to 2s early on iPad.
      const WORD_SYNCED_MS = [1100, 1920, 2820, 3790, 4600, 5500];
      const popEmojis = () => {
        beatTimers.forEach(cancelTimer);
        beatTimers.length = 0;
        setBellyBeat(0);
        for (let i = 1; i <= 6; i++) {
          beatTimers.push(pTimeout(() => { if (!cancelled) setBellyBeat(i); }, WORD_SYNCED_MS[i - 1]));
        }
      };
      bellyPopRef.current = popEmojis;
      popEmojis();
      await speakAsync(VO.bellyReflection);
      bellyPopRef.current = null;
      if (cancelled) return;
      setBellyBeat(6);

      await wait(300);
      if (cancelled) return;
      setBellyBeat(7);
      sfx.play('bellyGlow'); // soft breeze as the belly lights up, before the line
      await wait(1000);
      if (cancelled) return;
      await speakAsync(VO.bellyHeld);

      await wait(450);
      if (cancelled) return;
      setBellyBeat(8);
      // Don't speak VO.bellyAffirmation here — it's the exact same line the
      // parent scene's SymbolAutoReveal card says next ("Say with me, I can
      // have lots of feelings and keep going.") once onComplete hands off.
      // Speaking it here too made the child hear the identical sentence
      // twice in a row with no "say it with me" framing on the first one.
      await wait(1400);
      if (cancelled) return;
      onComplete?.();
    })();
    return () => { cancelled = true; beatTimers.forEach(cancelTimer); };
  }, [phase, isActive, onComplete]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!isActive) return null;

  const isBushPhase = phase === PHASES.FLOWER_BUSH;
  const isBranchPhase = phase === PHASES.FLOWER_BRANCH;
  const isMarshPhase = phase === PHASES.FLOWER_MARSH;
  const isBellyPhase = phase === PHASES.BELLY_RECOGNITION;

  const showBush = true;
  const showTree = isBranchPhase || isMarshPhase || isBellyPhase;
  const showMarsh = isMarshPhase || isBellyPhase;
  const bushSceneryComplete = showBush && !isBushPhase;
  const treeSceneryComplete = showTree && !isBranchPhase;
  const marshSceneryComplete = showMarsh && !isMarshPhase;

  const mooshikaPhaseKey = isBushPhase ? 'mooshikaBush' : isBranchPhase ? 'mooshikaBranch' : null;
  const showSharedMooshika = !!mooshikaPhaseKey;

  return (
    <div className={`fjg2 ${isPausedProp ? 'fjg2--paused' : ''} ${isBellyPhase ? 'fjg2--belly-focus' : ''}`} style={{ backgroundImage: `url(${forestBackground})` }}>

      {/* Small "memory" marker left near a challenge right after it's solved
          — but only for as long as that challenge's own phase is still on
          screen. Each one is gated to its own phase so it doesn't keep
          floating above the bush/tree once the game has moved on to the
          next challenge (e.g. the branch's emoji staying up once marsh
          starts looked like a stuck/stale emotion). */}
      {emotionTraces.bush && isBushPhase && (
        <img
          src={emotionPleased}
          alt="Pleased"
          className="fjg2-emotion-trace"
          style={{ left: `${LAYOUT.bush.l + 11}%`, top: `${LAYOUT.bush.t - 6}%` }}
        />
      )}
      {emotionTraces.branch && isBranchPhase && (
        <img
          src={emotionRelieved}
          alt="Happy"
          className="fjg2-emotion-trace"
          style={{ left: `${LAYOUT.branch.l + 10}%`, top: `${LAYOUT.branch.t - 6}%` }}
        />
      )}
      {emotionTraces.marsh && isMarshPhase && (
        <img
          src={emotionExcited}
          alt="Excited"
          className="fjg2-emotion-trace"
          style={{ left: `${LAYOUT.marsh.l + 9}%`, top: `${LAYOUT.marsh.t - 10}%` }}
        />
      )}

      {/* ---------------- BUSH ---------------- */}
      {showBush && (
        <div
          className={`fjg2-bush-area ${isBushPhase ? 'is-active' : ''} ${bushSceneryComplete ? 'is-complete' : ''}`}
          style={{ left: `${LAYOUT.bush.l}%`, top: `${LAYOUT.bush.t}%`, '--layout-scale': (LAYOUT.bush.s || 100) / 100 }}
        >
          <button
            type="button"
            className={`fjg2-bush ${bushSpringing ? 'fjg2-bush--springing' : ''} ${bushOpenState ? 'fjg2-bush--open' : ''} ${isBushPhase && bushIntroDone && effectiveHintLevel >= 1 ? 'fjg2-bush--hint-l1' : ''} ${isBushPhase && bushIntroDone && effectiveHintLevel >= 3 ? 'fjg2-bush--hint-l3' : ''}`}
            data-gmb-swipe=""
            onPointerDown={isBushPhase ? handleBushPointerDown : undefined}
            onPointerMove={isBushPhase ? handleBushPointerMove : undefined}
            onPointerUp={isBushPhase ? handleBushPointerUp : undefined}
            onPointerCancel={() => { bushSwipeStartRef.current = null; }}
            disabled={!isBushPhase}
            aria-label="Swipe the leaves apart"
          >
            {SHOW_HIT_ZONES && isBushPhase && !bushOpenState && (
              <span
                style={{
                  position: 'absolute',
                  left: `${BUSH_SWIPE_ZONE.left * 100}%`,
                  top: `${BUSH_SWIPE_ZONE.top * 100}%`,
                  width: `${BUSH_SWIPE_ZONE.width * 100}%`,
                  height: `${BUSH_SWIPE_ZONE.height * 100}%`,
                  borderRadius: '20px',
                  border: '2px solid rgba(0, 120, 255, 0.88)',
                  background: 'rgba(0, 120, 255, 0.08)',
                  pointerEvents: 'none',
                  zIndex: 20,
                }}
                aria-hidden="true"
                title="swipe zone: bush"
              />
            )}
            {isBushPhase && !bushOpenState && (
              <span
                className="fjg2-bush-swipepad"
                style={{
                  left: `${BUSH_SWIPE_ZONE.left * 100}%`,
                  top: `${BUSH_SWIPE_ZONE.top * 100}%`,
                  width: `${BUSH_SWIPE_ZONE.width * 100}%`,
                  height: `${BUSH_SWIPE_ZONE.height * 100}%`,
                }}
                aria-hidden="true"
              />
            )}
            <PoseImage src={bushOpenState ? bushOpen : bushClosed} alt="" />
          </button>

          {bushOpenState && flowerCount < 2 && (
            <div className="fjg2-bush-flowers">
              <img ref={bushFlowerOneRef} src={flowerPink} alt="" />
              <img ref={bushFlowerTwoRef} src={flowerCream} alt="" />
            </div>
          )}
        </div>
      )}

      {/* ---------------- BRANCH / TREE ---------------- */}
      {showTree && (
        <div className={`fjg2-tree-area ${isBranchPhase ? 'is-active' : ''} ${treeSceneryComplete ? 'is-complete' : ''}`}>
          <img
            src={treeArt} alt="" className="fjg2-tree"
            style={{ left: `${LAYOUT.tree.l}%`, top: `${LAYOUT.tree.t}%`, '--layout-scale': (LAYOUT.tree.s || 100) / 100 }}
          />
          <button
            ref={branchRef}
            type="button"
            className={`fjg2-branch ${isBranchPhase && branchIntroDone && !branchComplete && effectiveHintLevel >= 1 ? 'fjg2-branch--hint-l1' : ''}`}
            style={{ '--pull': branchComplete ? 1 : branchPull, '--layout-scale': (LAYOUT.branch.s || 100) / 100, left: `${LAYOUT.branch.l}%`, top: `${LAYOUT.branch.t}%` }}
            data-gmb-drag=""
            onPointerDown={isBranchPhase ? handleBranchPointerDown : undefined}
            onPointerMove={isBranchPhase ? handleBranchPointerMove : undefined}
            onPointerUp={isBranchPhase ? handleBranchPointerEnd : undefined}
            onPointerCancel={isBranchPhase ? handleBranchPointerEnd : undefined}
            onContextMenu={(e) => e.preventDefault()}
            disabled={!isBranchPhase || branchComplete}
            aria-label="Pull the branch down and hold"
          >
            {SHOW_HIT_ZONES && isBranchPhase && !branchComplete && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  zIndex: 20,
                }}
                aria-hidden="true"
                title="pull and hold zone: branch"
              >
                <polygon
                  points={branchPullSvgPoints}
                  fill="rgba(0, 170, 90, 0.08)"
                  stroke="rgba(0, 170, 90, 0.9)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            )}
            <img src={branchArt} alt="" className="fjg2-branch-art" />
            {branchHolding && !branchComplete && (
              <span className="fjg2-branch-hold-ring" aria-hidden="true" />
            )}
            {/* kept until they land: the flight starts from these two (hidden at take-off) */}
            {flowerCount < 4 && (
              <>
                <img
                  ref={branchFlowerOneRef} src={flowerPink} alt="" className="fjg2-branch-flower"
                  style={{ left: `${LAYOUT.branchFlower1.l}%`, top: `${LAYOUT.branchFlower1.t}%`, '--layout-scale': (LAYOUT.branchFlower1.s || 100) / 100 }}
                />
                <img
                  ref={branchFlowerTwoRef} src={flowerCream} alt="" className="fjg2-branch-flower"
                  style={{ left: `${LAYOUT.branchFlower2.l}%`, top: `${LAYOUT.branchFlower2.t}%`, '--layout-scale': (LAYOUT.branchFlower2.s || 100) / 100 }}
                />
              </>
            )}
          </button>
        </div>
      )}

      {/* ---------------- MARSH ---------------- */}
      {showMarsh && (
        <div
          ref={marshRef}
          className={`fjg2-marsh-area ${isMarshPhase ? 'is-active' : ''} ${marshSceneryComplete ? 'is-complete' : ''}`}
          style={{ left: `${LAYOUT.marsh.l}%`, top: `${LAYOUT.marsh.t}%`, '--layout-scale': (LAYOUT.marsh.s || 100) / 100 }}
        >
          <img src={marshArt} alt="" className="fjg2-marsh" />

          {isMarshPhase && !marshExiting && (
            <svg className="fjg2-marsh-trail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline points={[MARSH_START, ...MARSH_STOPS].map((p) => `${p.x},${p.y}`).join(' ')} />
            </svg>
          )}

          {MARSH_STOPS.map((stop, i) => (
            <img
              key={i}
              src={marshClumpArt}
              alt=""
              className={`fjg2-marsh-clump ${isMarshPhase && marshIntroDone && effectiveHintLevel >= 2 && i === marshStep ? 'fjg2-marsh-clump--hint-target' : ''} ${isMarshPhase && i === marshWakeStep ? 'fjg2-marsh-clump--wake' : ''}`}
              style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
            />
          ))}

          {SHOW_HIT_ZONES && MARSH_STOPS.map((stop, i) => (
            <div
              key={`marsh-hit-zone-${i}`}
              style={{
                position: 'absolute',
                left: `${stop.x - MARSH_HIT_RX}%`,
                top: `${stop.y - MARSH_HIT_RY}%`,
                width: `${MARSH_HIT_RX * 2}%`,
                height: `${MARSH_HIT_RY * 2}%`,
                borderRadius: '50%',
                border: `2px ${i === marshStep ? 'solid' : 'dashed'} rgba(255, 0, 90, 0.85)`,
                background: i === marshStep ? 'rgba(255, 0, 90, 0.1)' : 'rgba(255, 0, 90, 0.04)',
                pointerEvents: 'none',
                zIndex: 50,
              }}
              aria-hidden="true"
            />
          ))}

          {flowerCount < 5 && (
            <img
              ref={marshFlowerOneRef} src={flowerPink} alt="" className="fjg2-marsh-flower"
              style={{ left: `${LAYOUT.marshFlower1.l}%`, top: `${LAYOUT.marshFlower1.t}%` }}
            />
          )}
          {flowerCount < 6 && (
            <img
              ref={marshFlowerTwoRef} src={flowerCream} alt="" className="fjg2-marsh-flower"
              style={{ left: `${LAYOUT.marshFlower2.l}%`, top: `${LAYOUT.marshFlower2.t}%` }}
            />
          )}

          {isMarshPhase && (() => {
            const safePosition = getCurrentMarshPosition();
            const position = marshExiting ? (marshExitPos || { x: LAYOUT.marshExit.l, y: LAYOUT.marshExit.t }) : marshDrag.active ? marshDrag : safePosition;
            return (
              <button
                ref={marshMooshikaRef}
                type="button"
                className={`fjg2-marsh-mooshika ${marshExiting ? 'fjg2-marsh-mooshika--exiting' : ''} ${marshWobble ? 'fjg2-marsh-mooshika--wobble' : ''} ${marshSlip ? 'fjg2-marsh-mooshika--slip' : ''} ${marshIntroDone && effectiveHintLevel === 1 ? 'fjg2-marsh-mooshika--hint-l1' : ''}`}
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
                disabled={false}
                data-gmb-drag=""
                onPointerDown={handleMarshPointerDown}
                onPointerMove={handleMarshPointerMove}
                onPointerUp={handleMarshPointerEnd}
                onPointerCancel={handleMarshPointerCancel}
                aria-label="Guide Mooshika across the stepping stones"
              >
                <MooshikaWithBasket flowerCount={flowerCount} basketRef={basketTargetRef} frozen={freezeMooshika} />
                {(emotion === 'worried' || dbgShowEmojis) && (
                  <img src={emotionWorried} alt="Nervous" className="fjg2-emotion fjg2-emotion--anchored" style={anchoredEmojiStyle('emojiMarsh')} {...emojiEditProps('emojiMarsh')} />
                )}
                {emotion === 'excited' && (
                  <img src={emotionExcited} alt="Excited" className="fjg2-emotion fjg2-emotion--anchored" style={anchoredEmojiStyle('emojiMarsh')} {...emojiEditProps('emojiMarsh')} />
                )}
              </button>
            );
          })()}

          {isMarshPhase && (marshIntroDone || marshTeachingReady) && (() => {
            const from = getCurrentMarshPosition();
            const target = marshStopsLive[marshStep] || from;
            const isTeaching = marshStep === 0 && (teachingGesture || marshTeachingReady) && effectiveHintLevel < 2;

            // Teaching and hints both drag all the way to the next safe stone.
            const to = target;
            const hasNextStone = marshStep < marshStopsLive.length && !marshExiting;
            const showDemo = !isPaused && !marshDrag.active && hasNextStone && (isTeaching || hintHand);

            return (
              <GestureDemo
                type="drag"
                from={{ x: from.x, y: from.y }}
                to={{ x: to.x, y: to.y }}
                active={showDemo}
                idleDelay={0}
                replayKey={`${marshStep}:${effectiveHintLevel}`}
                iterations={hintHand ? hintHandPasses : 2}
                zIndex={30}
              />
            );
          })()}
        </div>
      )}

      {/* ---------------- Shared Mooshika (Bush + Branch) ---------------- */}
      {showSharedMooshika && (
        <div
          className={`fjg2-mooshika-shared ${isBushPhase && bushIntroReaction ? 'fjg2-mooshika-shared--thorn-reaction' : ''} ${isBranchPhase && branchIntroReaction ? 'fjg2-mooshika-shared--reach-high' : ''}`}
          style={{ left: `${LAYOUT[mooshikaPhaseKey].l}%`, top: `${LAYOUT[mooshikaPhaseKey].t}%`, '--layout-scale': (LAYOUT[mooshikaPhaseKey].s || 100) / 100 }}
        >
          <MooshikaWithBasket flowerCount={flowerCount} basketRef={basketTargetRef} frozen={freezeMooshika} />
          {isBushPhase && (emotion === 'angry' || dbgShowEmojis) && (
            <img src={emotionAngry} alt="Upset" className="fjg2-emotion fjg2-emotion--anchored" style={anchoredEmojiStyle('emojiBush')} {...emojiEditProps('emojiBush')} />
          )}
          {isBushPhase && emotion === 'pleased' && (
            <img src={emotionPleased} alt="Pleased" className="fjg2-emotion fjg2-emotion--anchored" style={anchoredEmojiStyle('emojiBush')} {...emojiEditProps('emojiBush')} />
          )}
          {isBranchPhase && (emotion === 'sad' || dbgShowEmojis) && (
            <img src={emotionSad} alt="Sad" className="fjg2-emotion fjg2-emotion--anchored" style={anchoredEmojiStyle('emojiBranch')} {...emojiEditProps('emojiBranch')} />
          )}
          {isBranchPhase && emotion === 'relieved' && (
            <img src={emotionRelieved} alt="Happy" className="fjg2-emotion fjg2-emotion--anchored" style={anchoredEmojiStyle('emojiBranch')} {...emojiEditProps('emojiBranch')} />
          )}
        </div>
      )}

      {/* ---------------- GESTURE DEMOS (Bush + Branch) ---------------- */}
      {/* swipe-left ignores `to` and always sweeps ±15% (30% of the whole
          scene width) regardless of where it's anchored — far wider than
          the actual bush swipe threshold. An explicit short drag over the
          real bush instead teaches "move sideways through here" without
          sweeping halfway across the screen. */}
      <GestureDemo
        type="drag"
        from={{ x: LAYOUT.bush.l - 6, y: LAYOUT.bush.t }}
        to={{ x: LAYOUT.bush.l + 6, y: LAYOUT.bush.t }}
        active={!isPaused && isBushPhase && !bushOpenState && (bushTeachingReady || hintHand)}
        idleDelay={0}
        replayKey={effectiveHintLevel}
        iterations={hintHand ? hintHandPasses : 2}
        zIndex={30}
      />
      {/* pull-down and hold are two separate animations with no compound
          type — showing both left two overlapping hand graphics on screen.
          pull-down-hold is one hand: press, pull, KEEP HOLDING, release. */}
      {/* Unlike .fjg2-bush / .fjg2-marsh-area, .fjg2-branch has no
          translate(-X%,-Y%) centering transform in CSS — its left/top
          mark the button's TOP-LEFT corner, not the visible branch
          artwork. LAYOUT.branch (67.6, 44.8) is that corner; the actual
          branch/flower cluster renders lower-right of it. (78.9, 57.2) is
          measured from the branch's own rendered box using the same
          local-percent convention as branchFlower1 (49.1%, 34.4% of the
          branch box) converted to stage percent — verified against the
          live DOM, matches where the flowers actually sit. */}
      <GestureDemo
        type="pull-down-hold"
        from={{ x: 78.9, y: 57.2 }}
        to={{ x: 78.9, y: 72.2 }}
        active={!isPaused && isBranchPhase && !branchComplete && (branchTeachingReady || hintHand)}
        idleDelay={0}
        replayKey={effectiveHintLevel}
        // A hold-type gesture already shows the full press → ring → release
        // cycle in one pass (~3s) — playing it twice looks like two separate
        // presses instead of one sustained hold, so keep the teaching showing at 1.
        // As a hint it repeats until the child touches the branch.
        iterations={hintHand ? hintHandPasses : 1}
        zIndex={30}
      />

      {/* ---------------- BELLY-FEELING STORYTELLING BEAT ---------------- */}
      {isBellyPhase && (
        <div className="fjg2-belly">
          <div className="fjg2-belly-ganesha" style={{ left: `${LAYOUT.ganesha.l}%`, top: `${LAYOUT.ganesha.t}%`, transform: `translate(-50%, -50%) scale(${LAYOUT.ganesha.s / 100})` }}>
            <img src={ganeshaArt} alt="Ganesha" />
            {bellyBeat >= 7 && <div className={`fjg2-belly-glow ${bellyBeat >= 8 ? 'fjg2-belly-glow--strong' : ''}`} aria-hidden="true" />}
          </div>

          <div
            className="fjg2-belly-mooshika"
            style={{ left: `${LAYOUT.mooshikaBelly.l}%`, top: `${LAYOUT.mooshikaBelly.t}%`, '--layout-scale': (LAYOUT.mooshikaBelly.s || 100) / 100 }}
          >
            <MooshikaWithBasket flowerCount={6} basketRef={basketTargetRef} frozen={freezeMooshika} />
            {(bellyBeat >= 1 || dbgShowEmojis) && <img src={emotionAngry} alt="Upset" className="fjg2-belly-emotion fjg2-belly-emotion--upset" style={bellyEmojiStyle('bellyUpset')} {...emojiEditProps('bellyUpset')} />}
            {(bellyBeat >= 2 || dbgShowEmojis) && <img src={emotionSad} alt="Sad" className="fjg2-belly-emotion fjg2-belly-emotion--sad" style={bellyEmojiStyle('bellySad')} {...emojiEditProps('bellySad')} />}
            {(bellyBeat >= 3 || dbgShowEmojis) && <img src={emotionWorried} alt="Nervous" className="fjg2-belly-emotion fjg2-belly-emotion--nervous" style={bellyEmojiStyle('bellyNervous')} {...emojiEditProps('bellyNervous')} />}
            {(bellyBeat >= 4 || dbgShowEmojis) && <img src={emotionPleased} alt="Pleased" className="fjg2-belly-emotion fjg2-belly-emotion--pleased" style={bellyEmojiStyle('bellyPleased')} {...emojiEditProps('bellyPleased')} />}
            {(bellyBeat >= 5 || dbgShowEmojis) && <img src={emotionRelieved} alt="Happy" className="fjg2-belly-emotion fjg2-belly-emotion--happy" style={bellyEmojiStyle('bellyHappy')} {...emojiEditProps('bellyHappy')} />}
            {(bellyBeat >= 6 || dbgShowEmojis) && <img src={emotionExcited} alt="Excited" className="fjg2-belly-emotion fjg2-belly-emotion--excited" style={bellyEmojiStyle('bellyExcited')} {...emojiEditProps('bellyExcited')} />}
          </div>
        </div>
      )}

      {/* ---------------- DEV-ONLY emoji tuner ---------------- */}
      {EMOJI_TUNER_ENABLED && (
        <div className="fjg2-dbg" onPointerDown={(e) => e.stopPropagation()}>
          {!showEmojiTuner ? (
            <button type="button" className="fjg2-dbg__toggle" onClick={() => { setShowEmojiTuner(true); setDbgShowEmojis(true); }}>Emoji tuner</button>
          ) : (
            <div className="fjg2-dbg__panel">
              <div className="fjg2-dbg__head">
                <span>Flower Journey emojis</span>
                <button type="button" onClick={() => setShowEmojiTuner(false)}>close</button>
              </div>
              <div className="fjg2-dbg__jump">
                {[['elements', 'Elements'], ['hitzones', 'Hit zones'], ['emojis', 'Emojis']].map(([id, label]) => (
                  <button key={id} type="button" className={tunerTab === id ? 'is-on' : ''} onClick={() => setTunerTab(id)}>{label}</button>
                ))}
              </div>
              <div className="fjg2-dbg__jump">
                {[['Bush', PHASES.FLOWER_BUSH], ['Branch', PHASES.FLOWER_BRANCH], ['Marsh', PHASES.FLOWER_MARSH], ['Belly', PHASES.BELLY_RECOGNITION]].map(([label, ph]) => (
                  <button
                    key={ph}
                    type="button"
                    className={phase === ph ? 'is-on' : ''}
                    onClick={() => {
                      if (ph === PHASES.FLOWER_MARSH) branchCompletedRef.current = true;
                      setEmotion(null);
                      setPhase(ph);
                    }}
                  >{label}</button>
                ))}
              </div>
              {tunerTab === 'elements' && (
                <>
                  <div className="fjg2-dbg__hint">Drag a purple marker in the scene to move that element. Tap to select; sliders set position and size.</div>
                  <div className="fjg2-dbg__chips">
                    {LAYOUT_EDIT_KEYS.map(([key, label]) => (
                      <button key={key} type="button" className={selectedEl === key ? 'is-on' : ''} onClick={() => setSelectedEl(key)}>{label}</button>
                    ))}
                  </div>
                  <div className="fjg2-dbg__body">
                    {[['l', 'x', -20, 120], ['t', 'y', -20, 120], ['s', 'size', 30, 300]].map(([field, label, min, max]) => (
                      LAYOUT[selectedEl][field] == null ? null : (
                        <label key={field} className="fjg2-dbg__row">
                          <span>{label}</span>
                          <input type="range" min={min} max={max} step={0.1} value={LAYOUT[selectedEl][field]} onChange={(e) => updateLayout(selectedEl, field, e.target.value)} />
                          <input type="number" min={min} max={max} step={0.1} value={LAYOUT[selectedEl][field]} onChange={(e) => updateLayout(selectedEl, field, e.target.value)} />
                        </label>
                      )
                    ))}
                  </div>
                </>
              )}
              {tunerTab === 'hitzones' && (
                <>
                  <div className="fjg2-dbg__hint">Branch polygon points are local to the branch image box. Select a point, then tune x/y.</div>
                  <div className="fjg2-dbg__chips">
                    {branchPullPolygon.map((_, index) => (
                      <button
                        key={`branch-point-${index}`}
                        type="button"
                        className={selectedBranchPoint === index ? 'is-on' : ''}
                        onClick={() => setSelectedBranchPoint(index)}
                      >
                        P{index + 1}
                      </button>
                    ))}
                  </div>
                  <div className="fjg2-dbg__body">
                    {['x', 'y'].map((axis) => (
                      <label key={axis} className="fjg2-dbg__row">
                        <span>{axis}</span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={0.5}
                          value={Math.round(branchPullPolygon[selectedBranchPoint][axis] * 200) / 2}
                          onChange={(e) => updateBranchPullPoint(selectedBranchPoint, axis, e.target.value)}
                        />
                        <input
                          type="number"
                          min={0}
                          max={100}
                          step={0.5}
                          value={Math.round(branchPullPolygon[selectedBranchPoint][axis] * 200) / 2}
                          onChange={(e) => updateBranchPullPoint(selectedBranchPoint, axis, e.target.value)}
                        />
                      </label>
                    ))}
                  </div>
                </>
              )}
              {tunerTab === 'emojis' && (<>
              <label className="fjg2-dbg__row fjg2-dbg__row--check">
                <span>Show all emojis (ignore game state)</span>
                <input type="checkbox" checked={dbgShowEmojis} onChange={(e) => setDbgShowEmojis(e.target.checked)} />
              </label>
              <div className="fjg2-dbg__hint">
                {dbgShowEmojis ? 'Drag an emoji in the scene to move it. Tap to select; sliders fine-tune.' : 'Turn on "Show all emojis" to drag them.'}
              </div>
              <div className="fjg2-dbg__chips">
                {phaseEmojiKeys.map((key) => (
                  <button key={key} type="button" className={activeEmojiKey === key ? 'is-on' : ''} onClick={() => setSelectedEmoji(key)}>{key.replace(/^(emoji|belly)/, '')}</button>
                ))}
              </div>
              <div className="fjg2-dbg__body">
                {(activeEmojiKey ? [activeEmojiKey] : []).map((key) => (
                  <div key={key}>
                    <div className="fjg2-dbg__section">{key}</div>
                    {[['x', -150, 150], ['y', -150, 200], ['s', 30, 250]].map(([axis, min, max]) => (
                      <label key={axis} className="fjg2-dbg__row">
                        <span>{axis === 's' ? 'size' : axis}</span>
                        <input type="range" min={min} max={max} step={0.5} value={emojiLayout[key][axis]} onChange={(e) => updateEmojiLayout(key, axis, e.target.value)} />
                        <input type="number" min={min} max={max} step={0.5} value={emojiLayout[key][axis]} onChange={(e) => updateEmojiLayout(key, axis, e.target.value)} />
                      </label>
                    ))}
                  </div>
                ))}
              </div>
              </>)}
              <div className="fjg2-dbg__actions">
                <button
                  type="button"
                  onClick={() => {
                    const json = JSON.stringify({ LAYOUT, emojiLayout, branchPullPolygon }, null, 2);
                    (navigator.clipboard?.writeText(json) || Promise.reject())
                      .then(() => setDbgCopyStatus('Copied!'))
                      .catch(() => setDbgCopyStatus('Copy failed — see console'))
                      .finally(() => setTimeout(() => setDbgCopyStatus(''), 2000));
                    console.log('[FJ emoji layout]', json);
                  }}
                >Copy Layout JSON</button>
                {dbgCopyStatus && <span>{dbgCopyStatus}</span>}
                <button type="button" onClick={() => { setEmojiLayout(DEFAULT_EMOJI_LAYOUT); setLayout(DEFAULT_LAYOUT); setBranchPullPolygon(BRANCH_PULL_POLYGON); }}>Reset</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ---------------- DEV-ONLY element markers (drag to place) ---------------- */}
      {EMOJI_TUNER_ENABLED && showEmojiTuner && tunerTab === 'elements' && (
        <div className="fjg2-lay-layer">
          {LAYOUT_EDIT_KEYS.map(([key, label]) => (
            <div
              key={key}
              className={`fjg2-lay-marker ${selectedEl === key ? 'is-sel' : ''}`}
              style={{ left: `${LAYOUT[key].l}%`, top: `${LAYOUT[key].t}%` }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.setPointerCapture(e.pointerId);
                setSelectedEl(key);
                elDragRef.current = { key, cx: e.clientX, cy: e.clientY, box: e.currentTarget.parentElement.getBoundingClientRect(), l: LAYOUT[key].l, t: LAYOUT[key].t };
              }}
              onPointerMove={(e) => {
                const d = elDragRef.current;
                if (!d || d.key !== key) return;
                setLayout((prev) => ({
                  ...prev,
                  [key]: {
                    ...prev[key],
                    l: Math.round((d.l + ((e.clientX - d.cx) / d.box.width) * 100) * 10) / 10,
                    t: Math.round((d.t + ((e.clientY - d.cy) / d.box.height) * 100) * 10) / 10,
                  },
                }));
              }}
              onPointerUp={() => { elDragRef.current = null; }}
              onPointerCancel={() => { elDragRef.current = null; }}
            ><span>{label}</span></div>
          ))}
        </div>
      )}

      {/* ---------------- flying flowers ---------------- */}
      <div className="fjg2-flight-layer">
        {flyingFlowers.map((f) => (
          <img
            key={f.id}
            src={f.src}
            alt=""
            className="fjg2-flying-flower"
            style={{
              '--start-x': `${f.startX}px`,
              '--start-y': `${f.startY}px`,
              '--mid-x': `${f.midX}px`,
              '--mid-y': `${f.midY}px`,
              '--end-x': `${f.endX}px`,
              '--end-y': `${f.endY}px`,
              '--delay': `${f.delay}ms`,
              '--duration': `${FLOWER_FLIGHT_MS}ms`,
              width: `${f.size}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function MooshikaWithBasket({ flowerCount = 0, basketRef, frozen = false }) {
  return (
    <div className="fjg2-basket-character">
      <img src={frozen ? mooshikaTurnedStill : mooshikaTurned} alt="Mooshika" className="fjg2-basket-character__mouse" />
      <div ref={basketRef} className={`fjg2-basket-flowers fjg2-basket-flowers--${flowerCount}`} aria-hidden="true">
        {flowerCount >= 2 && (
          <>
            <img src={flowerPink} className="fjg2-basket-flower fjg2-basket-flower--1" alt="" />
            <img src={flowerCream} className="fjg2-basket-flower fjg2-basket-flower--2" alt="" />
          </>
        )}
        {flowerCount >= 4 && <img src={flowerPink} className="fjg2-basket-flower fjg2-basket-flower--3" alt="" />}
        {flowerCount >= 6 && (
          <>
            <img src={flowerCream} className="fjg2-basket-flower fjg2-basket-flower--4" alt="" />
            <img src={flowerPink} className="fjg2-basket-flower fjg2-basket-flower--5" alt="" />
          </>
        )}
      </div>
    </div>
  );
}
