// zones/shloka-river/scenes/Scene3/NirvighnamChantSimplified.jsx
// Cloned from VakratundaGroveSimplified — words: Nirvighnam + Kurumedeva

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ambience } from '../../../../lib/audio/ambience';
import { useGameSounds } from '../../../../lib/hooks/useGameSounds';
import { getVoiceScript } from '../../../../lib/config/content/voiceGuidance';
import './NirvighnamChantSimplified.css';

import SceneManager from "../../../../lib/components/scenes/SceneManager";
import useVoiceGuidance, { estimateSpeechMs } from '../../../../lib/hooks/useVoiceGuidance';
import useSidebarPause from '../../../../lib/hooks/useSidebarPause';
import { getLineCue } from '../../../../lib/config/content/voiceCues';
import { attachSpeechCue, startCueTimer } from '../../../../lib/utils/speechCue';
import { getVoClipUrl, playVoClip } from '../../../../lib/audio/voClip';
import MessageManager from "../../../../lib/components/scenes/MessageManager";
import InteractionManager from "../../../../lib/components/scenes/InteractionManager";
import GameStateManager from "../../../../lib/services/GameStateManager";
import ProgressManager from '../../../../lib/services/ProgressManager';
import SimpleSceneManager from '../../../../lib/services/SimpleSceneManager';
import useSceneReset from '../../../../lib/hooks/useSceneReset';
import { getSceneResetConfig } from '../../../../lib/config/SceneResetConfigs';

import SparkleAnimation from '../../../../lib/components/animation/SparkleAnimation';
import FireworksCompletion from '../../../../lib/components/feedback/FireworksCompletion';
import CalmGoldenFireworks from '../../../../lib/components/feedback/CalmGoldenFireworks';
import SceneCompletionCelebration from '../../../../lib/components/celebration/SceneCompletionCelebration';
import InnerMandala from '../../../../lib/components/celebration/InnerMandala';
// import ProgressiveHintSystem from '../../../../lib/components/interactive/ProgressiveHintSystem';
import SymbolAutoReveal from '../../../../lib/components/reveal/SymbolAutoReveal';
import AudioToggle from '../../../../lib/components/ui/AudioToggle/AudioToggle';
import ZoneBadgeButton from '../../../../lib/components/navigation/ZoneBadgeButton';
import { getCollectionTarget } from '../../../../lib/utils/collectionTarget';
import { SCENE_TO_OUTER_PETAL_ID } from '../../../../lib/components/navigation/ProgressPopup';
import VOReplayButton from '../../../../lib/components/feedback/VOReplayButton';
import useAudioPreference from '../../../../lib/hooks/useAudioPreference';
import useResumeCountdown from '../../../../lib/hooks/useResumeCountdown';
import useSceneWatchdog from '../../../../lib/hooks/useSceneWatchdog';
import useFirstLineWatch from '../../../../lib/hooks/useFirstLineWatch';
import createSpeechStartWatcher from '../../../../lib/utils/speechStartWatch';
import { logSceneEvent } from '../../../../lib/utils/sceneEventLog';
import SceneStallPrompt from '../../../../lib/components/feedback/SceneStallPrompt';
import usePauseAwareTimeout from '../../../../lib/hooks/usePauseAwareTimeout';
import ResumeCountdown from '../../../../lib/components/feedback/ResumeCountdown';
import GaneshaGestureCue from '../../../../lib/components/gesture/GaneshaGestureCue';
import { useMiniGesture } from '../../../../lib/hooks/useMiniGesture';

import AppSidebar from '../../shared/AppSidebar';
import OpeningModal from '../../../shared/components/OpeningModal';

import { getCompletionModal, getDiscoveryContent } from '../../../../lib/config/content';

// Game components
import NirvighnamGame from './NirvighnamGame';
import { HINT_PILOT } from '../../../../lib/utils/hintPilot';
import KurumedevaGame from './KurumedevaGame';

// Assets
import ganeshaHeadphones from './assets/images/ganesha_with_headphones.webp';
import nirvighnamBg from './assets/images/nirvighnam/bg.webp';
import mooshikaCoach from './assets/images/mooshika-coach.webp';

// Symbol icons — TODO: replace with actual nirvighnam/kurumedeva symbols
import { symbolKurumedeva, symbolMahakaya, symbolNirvighnam, symbolSamaprabha, symbolSuryakoti, symbolVakratunda } from '../../shared/shlokaSymbolGifs'; // animated pictures for the 8 words

// ── Local UI ─────────────────────────────────────────────────────────────────
const VOGatedButton = ({ visible, onClick, children, className = '', style = {} }) => {
  if (!visible) return null;
  return (
    <button onClick={onClick} className={className} style={{
      ...style,
      animation: 'buttonFadeIn 0.35s ease-out',
      opacity: 1,
      transform: 'translateY(0)'
    }}>
      {children}
      <style>{`
        @keyframes buttonFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </button>
  );
};

const RESUME_DELAY_MS = 3000;
const sceneOuterPetalId = SCENE_TO_OUTER_PETAL_ID['The River Needs You!'];
const sceneOuterPetalIds = [sceneOuterPetalId - 1, sceneOuterPetalId];

const PHASES = {
  INITIAL:              'initial',
  NIRVIGHNAM_GAME:      'nirvighnam_game',
  NIRVIGHNAM_COMPLETE:  'nirvighnam_complete',
  NIRVIGHNAM_POWER:     'nirvighnam_power',
  KURUMEDEVA_GAME:      'kurumedeva_game',
  KURUMEDEVA_COMPLETE:  'kurumedeva_complete',
  KURUMEDEVA_POWER:     'kurumedeva_power',
  SCENE_COMPLETE:       'complete',
  COMPLETE:             'complete'
};

const stripLeadingSpeechText = (text, leadingText) => {
  if (!text || !leadingText) return text;
  const pattern = new RegExp(`^\\s*${leadingText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[:.!,-]*\\s*`, 'i');
  return text.replace(pattern, '').trim();
};

const powerConfig = {
  nirvighnam: {
    name: 'Clear Path Power',
    image: symbolNirvighnam,
    color: '#6DBF67',
    affirmation: 'I can solve one thing at a time.',
    story: 'When something blocks you, you can find a way through.'
  },
  kurumedeva: {
    name: 'Ask for Help',
    image: symbolKurumedeva,
    color: '#7B9ED9',
    affirmation: 'I can ask for help when I need it.',
    story: 'Asking for help is a superpower.'
  }
};

class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return (
      <div className="error-boundary">
        <h2>Something went wrong.</h2>
        <button onClick={() => window.location.reload()}>Reload</button>
      </div>
    );
    return this.props.children;
  }
}

// ── Root component ────────────────────────────────────────────────────────────
const NirvighnamChantSimplified = ({
  onComplete,
  onNavigate,
  zoneId  = 'shloka-river',
  sceneId = 'nirvighnam-chant'
}) => (
  <ErrorBoundary>
    <SceneManager
      zoneId={zoneId}
      sceneId={sceneId}
      initialState={{
        phase: PHASES.INITIAL,
        learnedWords:    { nirvighnam: false, kurumedeva: false },
        chantedVerses:   {},
        learnedSyllables:{},
        unlockedApps:    {
          vakratunda: true,
          mahakaya: true,
          suryakoti: true,
          samaprabha: true,
        },
        welcomeShown:    false,
        finalCardCollected: false,
        obstaclesCleared: 0,
        roundsDone: 0,
        currentPopup:    null,
        showingCompletionScreen: false,
        stars:     0,
        completed: false,
        progress:  { percentage: 0, starsEarned: 0, completed: false },
      }}
    >
      {({ sceneState, sceneActions, isReload }) => (
        <NirvighnamChantContent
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

// ── Content component ─────────────────────────────────────────────────────────
const NirvighnamChantContent = ({
  sceneState, sceneActions, isReload, onComplete, onNavigate, zoneId, sceneId
}) => {
  useEffect(() => ambience.play('river'), []); // soft riverbank loop while the scene is open
  const { resetScene } = useSceneReset(sceneActions, zoneId, sceneId, getSceneResetConfig(sceneId));
  const completionModalContent = getCompletionModal(zoneId, sceneId);
  const { miniGesture, triggerMiniGesture } = useMiniGesture();

  const [showSparkle,          setShowSparkle]          = useState(null);
  const [showSceneCompletion,  setShowSceneCompletion]  = useState(false);
  const [showMandala,          setShowMandala]          = useState(false);
  const [showCenteredWord,     setShowCenteredWord]     = useState(null);
  const [showPowerOverlay,     setShowPowerOverlay]     = useState(false);
  const [revealConfig,         setRevealConfig]         = useState(null);
  // Words whose reveal card was already started (live trigger, reload restore or the fallback effect below):
  // only the first may show it, so a card can neither be missing nor shown twice.
  const revealStartedRef = useRef(new Set());
  const [currentWord,          setCurrentWord]          = useState(null);
  const [showTapSparkles,      setShowTapSparkles]      = useState(false);
  const [showWordStar,         setShowWordStar]         = useState(false);
  const fxBgRef = useRef(null);
  const lastPointRef = useRef(null);
  const [sparklePos, setSparklePos] = useState(null);
  const recordPoint = useCallback((e) => {
    const el = fxBgRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const cx = e.clientX != null ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : null);
    const cy = e.clientY != null ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : null);
    if (cx == null || cy == null) return;
    lastPointRef.current = {
      x: Math.min(95, Math.max(5, ((cx - r.left) / r.width) * 100)),
      y: Math.min(95, Math.max(5, ((cy - r.top) / r.height) * 100)),
    };
  }, []);

  const [savedRecordings,      setSavedRecordings]      = useState({});
  const handleSaveRecording = useCallback((wordId, data) => {
    setSavedRecordings((prev) => ({ ...prev, [wordId]: data }));
  }, []);
  const handleDeleteRecording = useCallback((wordId) => {
    setSavedRecordings((prev) => {
      const next = { ...prev };
      delete next[wordId];
      return next;
    });
  }, []);
  const [showAppDiscovery,     setShowAppDiscovery]     = useState(false);
  const [isRecorderOpen,       setIsRecorderOpen]       = useState(false);
  // Sidebar = true pause: tracks the in-flight VO so it can be replayed after the sidebar closes.
  const sidebarPause = useSidebarPause();

  const { isAudioOn, toggleAudio } = useAudioPreference();
  const audioEnabledRef = useRef(isAudioOn);
  audioEnabledRef.current = isAudioOn;

  const activeProfile = GameStateManager.getActiveProfile();
  const profileName   = activeProfile?.name || 'explorer';
  const sidebarUnlockedApps = {
    ...(sceneState.unlockedApps || {}),
    vakratunda: true,
    mahakaya: true,
    suryakoti: true,
    samaprabha: true,
  };

  const isFinalCelebrationActive =
    showSparkle === 'final-fireworks' || showMandala || showSceneCompletion ||
    showAppDiscovery || sceneState.phase === PHASES.COMPLETE;
  const shouldShowOpeningModal =
    sceneState.phase === PHASES.INITIAL &&
    !sceneState.welcomeShown &&
    !showSceneCompletion &&
    !showMandala &&
    !showAppDiscovery &&
    showSparkle !== 'final-fireworks';

  const isCelebrationOrOverlayActive =
    isFinalCelebrationActive || !!revealConfig || showPowerOverlay || showCenteredWord;

  // ── Voice guidance ─────────────────────────────────────────────────────────
  const {
    stopVoice, muteVoicePlayback, playSilent, setVoiceVolume, playSfx, setCurrentPhase, startIdleTimer, stopIdleTimer,
    playWord: playWordAudio, playSyllable, isPlaying: isVOPlaying, playVoice: playHookVoice,
  } = useVoiceGuidance(zoneId, sceneId, {
    enableMusic: false, voiceVolume: 1, sfxVolume: 0.7,
    idleTimeout: 999999, resumeDelay: RESUME_DELAY_MS,
  });

  const { playUiTap, playChime } = useGameSounds();
  const speechSynthRef = useRef(typeof window !== 'undefined' ? window.speechSynthesis : null);
  const webSpeechRef = useRef(null); // in-flight scene-owned utterance, for mute-mid-line
  const speechStartWatcherRef = useRef(null);
  const firstLineArmIdRef = useRef(null);
  const firstLineStartedRef = useRef(new Set());
  const nirvIntroPlayedRef = useRef(false);
  const kuruIntroPlayedRef = useRef(false);
  const [kuruIntroComplete, setKuruIntroComplete] = useState(false);
  const [nirvIntroComplete, setNirvIntroComplete] = useState(false);
  const [nirvIntroVoStarted, setNirvIntroVoStarted] = useState(false);
  const hintRef = useRef(null);
  const revealTimeoutsRef = useRef([]);

  const stopWebSpeech = useCallback(() => {
    if (webSpeechRef.current) {
      logSceneEvent('nirvighnam', 'speech:cancelled-by-stop', { key: webSpeechRef.current.key || null });
    }
    // A recorded line is an <audio> that speechSynthesis.cancel() can't stop. Like a cancelled
    // utterance (see speakWebSpeech's onerror), stopping it does NOT fire the line's callback:
    // a cancelled line is not a finished line.
    { const w = webSpeechRef.current; if (w?.clip) { webSpeechRef.current = null; w.cancelCue?.(); w.clip.stop(false); } }
    speechStartWatcherRef.current?.cancelPending();
    try { speechSynthRef.current?.cancel(); } catch {}
  }, []);

  if (!speechStartWatcherRef.current && speechSynthRef.current) {
    speechStartWatcherRef.current = createSpeechStartWatcher({
      speechSynthesis: speechSynthRef.current,
      onDropBeforeStart: ({ attempt }) => logSceneEvent('nirvighnam', 'speech:dropped-and-retried', { attempt, key: webSpeechRef.current?.key || null }),
    });
  }

  const {
    arm: armFirstLineWatch,
    markStarted: markFirstLineStarted,
    reset: resetFirstLineWatch,
    stall: firstLineStall,
    resolveStall: resolveFirstLineStall,
  } = useFirstLineWatch({ sceneKey: 'nirvighnam' });

  const noteFirstLineStarted = useCallback(() => {
    const id = firstLineArmIdRef.current;
    if (!id) return;
    firstLineStartedRef.current.add(id);
    markFirstLineStarted(id);
    firstLineArmIdRef.current = null;
  }, [markFirstLineStarted]);

  useEffect(() => () => {
    speechStartWatcherRef.current?.cancelPending();
  }, []);

  const speakWebSpeech = useCallback((text, onEnded, onStart, cue, key = null) => {
    logSceneEvent('nirvighnam', 'speech:requested', { key });
    if (!text) {
      logSceneEvent('nirvighnam', 'speech:skipped-by-guard', { key, reason: 'empty-text' });
      onEnded?.();
      return;
    }
    if (!audioEnabledRef.current) {
      // Muted: finish on a silent timer matching the line's length, not instantly,
      // so mute never skips a step (DECISIONS.md 2026-09-29).
      onStart?.();
      startCueTimer(text, cue); // muted: the hand still lands on the action word's estimated time
      playSilent(text, onEnded);
      return;
    }
    // Recorded clip for this exact line (voiceover/script.csv)? Play it instead of Web Speech, same
    // lookup as useGaneshaVoice. No clip -> falls through to Web Speech unchanged.
    const clipUrl = getVoClipUrl(text);
    if (clipUrl && !document.hidden) {
      { const prev = webSpeechRef.current; if (prev?.clip) { webSpeechRef.current = null; prev.cancelCue?.(); prev.clip.stop(false); } }
      speechStartWatcherRef.current?.cancelPending();
      try { speechSynthRef.current?.cancel(); } catch { /* no-op */ }
      let clipFinished = false;
      let safetyTimer = null;
      const cancelCue = startCueTimer(text, cue);
      const finishClip = () => {
        if (clipFinished) return;
        clipFinished = true;
        clearTimeout(safetyTimer);
        if (webSpeechRef.current?.clip === clipHandle) webSpeechRef.current = null;
        logSceneEvent('nirvighnam', 'speech:finished', { key, clip: true });
        onEnded?.();
      };
      const clipHandle = playVoClip(clipUrl, {
        onStart: () => {
          logSceneEvent('nirvighnam', 'speech:started', { key, clip: true });
          noteFirstLineStarted();
          onStart?.();
        },
        onEnd: finishClip,
      });
      // A clip that stalls (failed load, blocked play) must not freeze the sequence.
      safetyTimer = setTimeout(() => { clipHandle.stop(false); finishClip(); }, Math.max(8000, text.length * 130));
      webSpeechRef.current = { utterance: { onend: null, onerror: null }, onEnded: finishClip, key, at: Date.now(), ms: estimateSpeechMs(text), clip: clipHandle, cancelCue };
      return;
    }
    const synth = speechSynthRef.current;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
      logSceneEvent('nirvighnam', 'speech:skipped-by-guard', { key, reason: 'speech-unavailable' });
      return;
    }
    try {
      synth.cancel();
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        webSpeechRef.current = null;
        logSceneEvent('nirvighnam', 'speech:finished', { key });
        onEnded?.();
      };
      speechStartWatcherRef.current?.speak({
        buildUtterance: () => {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'en-IN';
          utterance.rate = 0.95;
          utterance.pitch = 1;
          utterance.volume = 0.95;
          utterance.onstart = () => {
            logSceneEvent('nirvighnam', 'speech:started', { key });
            noteFirstLineStarted();
            onStart?.();
          };
          attachSpeechCue(utterance, text, cue);
          utterance.onend = finish;
          utterance.onerror = (event) => {
            if (event && (event.error === 'canceled' || event.error === 'interrupted')) {
              if (!finished) {
                finished = true;
                webSpeechRef.current = null;
                logSceneEvent('nirvighnam', event.error === 'canceled' ? 'speech:cancelled-by-stop' : 'speech:skipped-by-guard', { key, reason: event.error });
              }
              return;
            }
            finish();
          };
          webSpeechRef.current = { utterance, onEnded: finish, key, at: Date.now(), ms: estimateSpeechMs(text) };
          return utterance;
        },
      });
    } catch {
      logSceneEvent('nirvighnam', 'speech:skipped-by-guard', { key, reason: 'speech-exception' });
    }
  }, [noteFirstLineStarted, playSilent]);

  // Mute pressed mid-line: silence the utterance now but let its callback fire
  // once, when it would have finished, so mute never skips or stalls a step.
  const muteWebSpeech = useCallback(() => {
    const w = webSpeechRef.current;
    if (!w) return;
    webSpeechRef.current = null;
    w.utterance.onend = null;
    w.utterance.onerror = null;
    w.cancelCue?.();
    w.clip?.stop(false); // recorded line: stop the audio; the silent timer below carries the callback
    try { speechSynthRef.current?.cancel(); } catch {}
    playSilent(Math.max(0, w.ms - (Date.now() - w.at)), w.onEnded);
  }, [playSilent]);

  const playGuidanceVoiceRaw = useCallback((key, onEnded, options = {}) => {
    // Stop both channels before speaking: playHookVoice already cancels Web
    // Speech internally, but speakWebSpeech only cancels its own utterance —
    // without this, a still-playing MP3 line keeps going under a new
    // Web-Speech line (same two-speech-source issue as Family Tree).
    stopVoice();
    stopWebSpeech();
    const map = {
      welcome:             "The way ahead is tricky. Let’s help our friends through.",
      scene12_nir_intro:   "Turtle’s way home is blocked. Press and hold the rock to move it.",
      nirv_branch_intro:    "The branch is still blocking the way. Drag it onto the bank.",
      nirv_reed_intro:      "The reeds are blocking the way. Swipe them apart.",
      scene12_nir_drag:    "Something’s still blocking Turtle’s way.",
      // Pilot line is cut from the intro recording (river-nirvighnam-28): keep the text identical.
      nirv_hint_stone:     HINT_PILOT ? "Press and hold the rock to move it." : "Hold the rock.",
      nirv_hint_branch:    "Drag the branch onto the bank.",
      nirv_hint_reed:      "Swipe the reeds apart.",
      nirv_hint_keep_stone:  "Keep holding.",
      nirv_hint_keep_branch: "Drag the branch onto the bank.",
      nirv_hint_keep_reed:   "Swipe the reeds apart.",
      nirv_done:           "You cleared the way and helped Turtle through.",
      scene12_kuru_intro:  "Baby Beaver is across the river.",
      scene12_kuru_tap:    "The logs are too heavy. Drag the help bubble to someone who can help.",
      kuru_logs_after:     "Elephant helped put the logs in place.",
      kuru_rope_after:     "Monkey helped tie the rope.",
      kuru_plank_instruction: "Now drag the planks into place.",
      kuru_plank_continue: "Good. Continue dragging the planks.",
      kuru_ask_elephant:   "The logs are too heavy. Drag the help bubble to someone who can help.",
      kuru_ask_monkey:     "The rope needs tying. Drag the help bubble to someone who can help.",
      kuru_hint_ask:       "Drag the help bubble to someone who can help.",
      kuru_hint_elephant:  "Drag the help bubble to Elephant.",
      kuru_hint_monkey:    "Drag the help bubble to Monkey.",
      kuru_hint_monkey_clue: "Who can help tie the rope?",
      kuru_hint_plank_soft: "Drag a plank toward the bridge.",
      kuru_hint_plank_direct: "Drag the plank onto the glowing place.",
      scene12KuruDone:      "Kurumedeva! You asked for help and built the bridge.",
      sceneComplete:       "You cleared the path and asked for help when things got hard.",
    };
    if (map[key]) { speakWebSpeech(stripLeadingSpeechText(map[key], options.stripLeadingText), onEnded, options.onStart, options.cue, key); return; }
    const script = getVoiceScript(zoneId, sceneId, key);
    if (script) {
      playHookVoice(key, onEnded, options);
      return;
    }
    logSceneEvent('nirvighnam', 'speech:skipped-by-guard', { key, reason: 'missing-script' });
    onEnded?.();
  }, [playHookVoice, sceneId, speakWebSpeech, stopVoice, stopWebSpeech, zoneId]);

  const { playTracked, clearActive: clearActiveVoice } = sidebarPause;
  const playGuidanceVoice = useCallback((key, onEnded, options = {}) => {
    playTracked(
      'line',
      (done, overrides) => playGuidanceVoiceRaw(key, done, { ...options, ...overrides }),
      onEnded,
    );
  }, [playTracked, playGuidanceVoiceRaw]);

  const replayCurrentVoice = useCallback(() => {
    if (!isAudioOn) return;
    if (!sceneState.welcomeShown || sceneState.phase === PHASES.INITIAL) {
      playGuidanceVoice('welcome'); return;
    }
    if (sceneState.phase === PHASES.NIRVIGHNAM_GAME)  { playGuidanceVoice('scene12_nir_drag');  return; }
    if (sceneState.phase === PHASES.KURUMEDEVA_GAME)  { playGuidanceVoice('scene12_kuru_tap');  return; }
    if (showSceneCompletion) playGuidanceVoice('sceneComplete');
  }, [isAudioOn, playGuidanceVoice, sceneState.phase, sceneState.welcomeShown, showSceneCompletion]);

  const stopAllVoice = useCallback(() => {
    // A deliberate stop is not a sidebar interruption — don't leave a stale replay entry.
    clearActiveVoice();
    stopVoice();
    stopWebSpeech();
  }, [clearActiveVoice, stopVoice, stopWebSpeech]);

  // Beat = which game step we're on. Set during render (not in an effect) so a
  // clip started by a child effect this render is tagged with the current beat.
  sidebarPause.setBeat(String(sceneState.phase));

  useEffect(() => {
    if (!sceneState?.phase) {
      sceneActions.updateState({ phase: PHASES.INITIAL });
    }
  }, [sceneActions, sceneState?.phase]);

  // ── Pause/resume ───────────────────────────────────────────────────────────
  const pauseCelebRef = useRef(null);
  const onPauseHide = useCallback(() => pauseCelebRef.current?.(), []);
  const onPauseShow = useCallback(() => {
    if ([PHASES.NIRVIGHNAM_GAME, PHASES.KURUMEDEVA_GAME].includes(sceneState.phase)) startIdleTimer();
  }, [sceneState.phase, startIdleTimer]);

  const { safeSetTimeout, clearAll: clearAllTimeouts } = usePauseAwareTimeout({
    onHide: onPauseHide, onShow: onPauseShow, resumeDelay: RESUME_DELAY_MS,
  });
  const { countdownValue } = useResumeCountdown(RESUME_DELAY_MS / 1000);

  useEffect(() => () => {
    revealTimeoutsRef.current.forEach((cancel) => cancel?.());
    revealTimeoutsRef.current = [];
    clearAllTimeouts();
  }, [clearAllTimeouts]);
  useEffect(() => () => stopWebSpeech(), [stopWebSpeech]);

  // ── SymbolAutoReveal VO ────────────────────────────────────────────────────
  const getSidebarTarget = (symbolId) => {
    const el = getCollectionTarget(symbolId);
    if (!el) return { x: 220, y: 0 };
    const r = el.getBoundingClientRect();
    return {
      x: (r.left + r.width / 2) - (window.innerWidth / 2),
      y: (r.top + r.height / 2) - (window.innerHeight / 2)
    };
  };

  // ── Reveal complete → advance phase ───────────────────────────────────────
  const persistCompletion = useCallback(() => {
    const profileId = localStorage.getItem('activeProfileId');
    if (!profileId) return;

    try {
      GameStateManager.saveGameState(zoneId, sceneId, {
        completed: true, stars: 5, phase: PHASES.COMPLETE,
        words: sceneState.learnedWords || {},
        syllables: sceneState.learnedSyllables || {},
        apps: sceneState.unlockedApps || {},
        chantedVerses: sceneState.chantedVerses || {},
        timestamp: Date.now()
      });
      ProgressManager.updateSceneCompletion(profileId, zoneId, sceneId, {
        completed: true,
        stars: 5,
      });
      localStorage.removeItem(`temp_session_${profileId}_${zoneId}_${sceneId}`);
      SimpleSceneManager.clearCurrentScene();
    } catch (e) {
      console.error('Error saving game state:', e);
    }
  }, [sceneId, sceneState.chantedVerses, sceneState.learnedSyllables, sceneState.learnedWords, sceneState.unlockedApps, zoneId]);

  const handleRevealComplete = (symbolId) => {
    logSceneEvent('nirvighnam', 'reveal:complete', { symbolId });
    setRevealConfig(null);
    const appsNow = sceneState.unlockedApps;

    if (symbolId === 'nirvighnam') {
      const timer = safeSetTimeout(() => {
        sceneActions.updateState({
          unlockedApps: { ...appsNow, nirvighnam: true },
          phase: PHASES.KURUMEDEVA_GAME,
          roundsDone: 0,
        });
      }, 950);
      revealTimeoutsRef.current.push(timer);
    } else if (symbolId === 'kurumedeva') {
      sceneActions.checkpoint({ finalCardCollected: true });
      const unlockTimer = safeSetTimeout(() => {
        sceneActions.updateState({ unlockedApps: { ...appsNow, kurumedeva: true } });
      }, 950);
      const celebrateTimer = safeSetTimeout(() => handleAppDiscoveryCelebrate(), 1500);
      revealTimeoutsRef.current.push(unlockTimer, celebrateTimer);
    }
  };

  const handleHomeToMainMap = () => {
    stopAllVoice(); stopIdleTimer();
    const activeProfileId = localStorage.getItem('activeProfileId');
    if (activeProfileId) localStorage.removeItem(`temp_session_${activeProfileId}_${zoneId}_${sceneId}`);
    SimpleSceneManager.clearCurrentScene();
    onNavigate?.('direct-to-map');
  };

  // ── Welcome VO ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (sceneState.phase === PHASES.INITIAL && !sceneState.welcomeShown) {
      if (!audioEnabledRef.current) return;
      const t = setTimeout(() => playGuidanceVoice('welcome', () => playSfx('chime')), 800);
      return () => clearTimeout(t);
    }
  }, [sceneState.phase, sceneState.welcomeShown, isAudioOn, playGuidanceVoice]);

  const handleAudioToggle = () => {
    const nextOn = !isAudioOn;
    setVoiceVolume(nextOn ? 1 : 0);
    if (!nextOn) {
      muteVoicePlayback();
      muteWebSpeech();
    }
    toggleAudio();
  };

  // ── Idle timer per game phase ──────────────────────────────────────────────
  useEffect(() => {
    if (sceneState.phase === PHASES.NIRVIGHNAM_GAME && sceneState.welcomeShown) {
      setCurrentPhase('nirvighnamGame');
      // Resumed after cleared obstacles: skip the stone intro; the game speaks the next obstacle's line.
      if ((sceneState.obstaclesCleared || 0) > 0 && !nirvIntroPlayedRef.current) {
        nirvIntroPlayedRef.current = true;
        setNirvIntroComplete(true);
        setNirvIntroVoStarted(true);
        startIdleTimer();
        return;
      }
      if (isAudioOn && !nirvIntroPlayedRef.current) {
        setNirvIntroComplete(!HINT_PILOT); // pilot: the reminder clock starts when the intro ends
        if (HINT_PILOT) window.setTimeout(() => setNirvIntroComplete(true), 10000); // safety net
        setNirvIntroVoStarted(false);
        // ~500ms wait (first-instant speech is silent on Continue); flag set when the timer fires (StrictMode).
        const introTimer = window.setTimeout(() => {
          nirvIntroPlayedRef.current = true;
          playGuidanceVoice('scene12_nir_intro', () => {
            setNirvIntroComplete(true);
            setNirvIntroVoStarted(true);
            startIdleTimer();
          }, { cue: getLineCue('scene12_nir_intro', () => setNirvIntroVoStarted(true)) });
        }, 500);
        return () => window.clearTimeout(introTimer);
      }
      setNirvIntroComplete(true);
      setNirvIntroVoStarted(true);
      startIdleTimer();
      return;
    }
    if (sceneState.phase !== PHASES.NIRVIGHNAM_GAME) {
      nirvIntroPlayedRef.current = false;
      setNirvIntroComplete(false);
      setNirvIntroVoStarted(false);
    }
  }, [isAudioOn, playGuidanceVoice, sceneState.phase, sceneState.welcomeShown, setCurrentPhase, startIdleTimer, safeSetTimeout]);

  useEffect(() => {
    if (sceneState.phase === PHASES.KURUMEDEVA_GAME) {
      setCurrentPhase('kurumedevaGame');
      // Resumed after finished rounds: skip the opening line; the game asks the next round's question.
      if ((sceneState.roundsDone || 0) > 0 && !kuruIntroPlayedRef.current) {
        kuruIntroPlayedRef.current = true;
        setKuruIntroComplete(true);
        startIdleTimer();
        return;
      }
      if (isAudioOn && !kuruIntroPlayedRef.current) {
        setKuruIntroComplete(false);
        const introTimer = window.setTimeout(() => {
          kuruIntroPlayedRef.current = true;
          playGuidanceVoice('scene12_kuru_intro', () => {
            setKuruIntroComplete(true);
            startIdleTimer();
          });
        }, 500);
        return () => window.clearTimeout(introTimer);
      }
      setKuruIntroComplete(true);
      startIdleTimer();
      return;
    }
    if (sceneState.phase !== PHASES.KURUMEDEVA_GAME) {
      kuruIntroPlayedRef.current = false;
      setKuruIntroComplete(false);
    }
  }, [isAudioOn, playGuidanceVoice, sceneState.phase, setCurrentPhase, startIdleTimer, safeSetTimeout]);

  // Continue recovery only for saved states whose next line is owned by the child game.
  // Fresh intros and the saved plank state remain child-owned and are intentionally unarmed here.
  useEffect(() => {
    if (!isReload) return undefined;
    let id = null;
    let key = null;
    if (sceneState.phase === PHASES.NIRVIGHNAM_GAME) {
      const cleared = Number(sceneState.obstaclesCleared || 0);
      if (cleared === 1) { id = 'nirvighnam:resume:branch'; key = 'nirv_branch_intro'; }
      if (cleared === 2) { id = 'nirvighnam:resume:reed'; key = 'nirv_reed_intro'; }
    } else if (sceneState.phase === PHASES.KURUMEDEVA_GAME && Number(sceneState.roundsDone || 0) === 1) {
      id = 'kurumedeva:resume:monkey';
      key = 'kuru_ask_monkey';
    }
    if (!id || !key) return undefined;
    const recover = () => {
      if (firstLineStartedRef.current.has(id)) return;
      firstLineArmIdRef.current = id;
      playGuidanceVoice(key);
    };
    firstLineArmIdRef.current = id;
    armFirstLineWatch({ id, recover });
    return undefined;
  }, [armFirstLineWatch, isReload, playGuidanceVoice, sceneState.obstaclesCleared, sceneState.phase, sceneState.roundsDone]);

  // ── Reload: clear mini-game states ────────────────────────────────────────
  useEffect(() => {
    if (
      sceneState.phase === PHASES.COMPLETE &&
      !showSparkle &&
      !showMandala &&
      !showSceneCompletion
    ) {
      setShowMandala(true);
    }
  }, [sceneState.phase, showMandala, showSparkle, showSceneCompletion]);

  // ── Stall watchdog: a finished word whose card never shows ─────────────────
  // The card paths above (live timer, restore, 1.8s fallback) all share `revealStartedRef`, which says "a
  // card was STARTED", not "a card was SHOWN": if something started it and the card was lost (e.g. the
  // scene was re-mounted by Next adventure), every path stays blocked and the scene sits there for good.
  // This watches what is really on screen: if a finished word has shown no card after 12s it logs the
  // recent events, forces the card once, and if that fails shows a "Tap to keep going" button.
  const revealConfigRef = useRef(null);
  revealConfigRef.current = revealConfig;
  const sceneStateRef = useRef(sceneState);
  sceneStateRef.current = sceneState;
  const revealShownRef = useRef(new Set());
  const { arm: armWatchdog, disarm: disarmWatchdog, stall: revealStall, resolveStall: resolveRevealStall } = useSceneWatchdog({
    sceneKey: 'nirvighnam',
    paused: isRecorderOpen || sidebarPause.isSidebarPaused,
    getSnapshot: () => ({
      phase: sceneStateRef.current?.phase,
      revealConfig: revealConfigRef.current?.symbolId || null,
      revealStarted: [...revealStartedRef.current],
      revealShown: [...revealShownRef.current],
      finalCardCollected: !!sceneStateRef.current?.finalCardCollected,
    }),
  });
  const stall = revealStall || firstLineStall;
  const resolveStall = revealStall ? resolveRevealStall : resolveFirstLineStall;

  useEffect(() => {
    const word = revealConfig?.symbolId;
    if (!word) return;
    revealShownRef.current.add(word);
    logSceneEvent('nirvighnam', 'reveal:shown', { word });
    disarmWatchdog('reveal-card');
  }, [revealConfig?.symbolId, disarmWatchdog]);

  useEffect(() => {
    const phase = sceneState?.phase;
    const word = [PHASES.NIRVIGHNAM_COMPLETE, PHASES.NIRVIGHNAM_POWER].includes(phase) ? 'nirvighnam'
      : ([PHASES.KURUMEDEVA_COMPLETE, PHASES.KURUMEDEVA_POWER].includes(phase) && !sceneState?.finalCardCollected) ? 'kurumedeva'
        : null;
    if (!word || revealConfig || revealShownRef.current.has(word)) {
      disarmWatchdog('reveal-card');
      return;
    }
    logSceneEvent('nirvighnam', 'reveal:waiting', { word, phase });
    armWatchdog('reveal-card', 12000, () => {
      // Safe to run twice: it acts only if no card is on screen and this word's card never showed.
      if (revealConfigRef.current || revealShownRef.current.has(word)) return;
      revealStartedRef.current.add(word);
      const discoveryData = getDiscoveryContent(zoneId, sceneId, word);
      playChime();
      setShowSparkle(null);
      setRevealConfig({
        symbolId: word,
        symbolImage: powerConfig[word].image,
        symbolName: discoveryData?.title || powerConfig[word].name,
        affirmation: discoveryData?.affirmation || powerConfig[word].affirmation,
        sidebarTarget: getSidebarTarget(word),
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneState?.phase, sceneState?.finalCardCollected, !!revealConfig]);

  // ── Reload: restore SymbolAutoReveal if resumed mid-reveal ─────────────────
  // Guarded to run once per mount (not on every live phase change) — otherwise
  // this races the live completion handler's own reveal trigger for the same
  // phase transition and both fire playChime()/setRevealConfig() (double SFX).
  const hasRestoredRevealRef = useRef(false);
  useEffect(() => {
    if (!sceneState || revealConfig) return;
    if (hasRestoredRevealRef.current) return;
    // Mark handled only when the timer FIRES: React StrictMode (dev) cleans up and re-runs this effect,
    // and a flag set up front would stop the second run from ever scheduling the card.
    let restoreTimer = null;
    const cleanup = () => window.clearTimeout(restoreTimer);

    const restoreReveal = (word) => {
      restoreTimer = window.setTimeout(() => {
        hasRestoredRevealRef.current = true;
        if (revealStartedRef.current.has(word)) return;
        revealStartedRef.current.add(word);
        logSceneEvent('nirvighnam', 'reveal:start:restore', { word });
        const discoveryData = getDiscoveryContent(zoneId, sceneId, word);
        playChime();
        setShowSparkle(null);
        setRevealConfig({
          symbolId: word,
          symbolImage: powerConfig[word].image,
          symbolName: discoveryData?.title || powerConfig[word].name,
          affirmation: discoveryData?.affirmation || powerConfig[word].affirmation,
          sidebarTarget: getSidebarTarget(word)
        });
      }, 1200);
    };

    // Final card already collected before leaving: never show it twice, go on to the celebration.
    if (sceneState.finalCardCollected && [PHASES.KURUMEDEVA_COMPLETE, PHASES.KURUMEDEVA_POWER].includes(sceneState.phase)) {
      sceneActions.updateState({ unlockedApps: { ...(sceneState.unlockedApps || {}), kurumedeva: true } });
      restoreTimer = window.setTimeout(() => { hasRestoredRevealRef.current = true; handleAppDiscoveryCelebrate(); }, 600);
      return cleanup;
    }

    if ([PHASES.NIRVIGHNAM_COMPLETE, PHASES.NIRVIGHNAM_POWER].includes(sceneState.phase)) {
      restoreReveal('nirvighnam');
      return cleanup;
    }

    if ([PHASES.KURUMEDEVA_COMPLETE, PHASES.KURUMEDEVA_POWER].includes(sceneState.phase)) {
      restoreReveal('kurumedeva');
      return cleanup;
    }
    hasRestoredRevealRef.current = true; // nothing to restore
  }, [sceneState?.phase]); // eslint-disable-line react-hooks/exhaustive-deps

  // Fallback: a finished word whose card never appeared (the live trigger timer was lost) gets its card after
  // ~1.8s. Does nothing when a card is showing or was already started for that word.
  useEffect(() => {
    if (!sceneState || revealConfig) return undefined;
    const phase = sceneState.phase;
    const word = [PHASES.NIRVIGHNAM_COMPLETE, PHASES.NIRVIGHNAM_POWER].includes(phase) ? 'nirvighnam'
      : ([PHASES.KURUMEDEVA_COMPLETE, PHASES.KURUMEDEVA_POWER].includes(phase) && !sceneState.finalCardCollected) ? 'kurumedeva'
        : null;
    if (!word) return undefined;
    const timer = window.setTimeout(() => {
      if (revealStartedRef.current.has(word)) return;
      revealStartedRef.current.add(word);
      logSceneEvent('nirvighnam', 'reveal:start:fallback', { word });
      const discoveryData = getDiscoveryContent(zoneId, sceneId, word);
      playChime();
      setShowSparkle(null);
      setRevealConfig({
        symbolId: word,
        symbolImage: powerConfig[word].image,
        symbolName: discoveryData?.title || powerConfig[word].name,
        affirmation: discoveryData?.affirmation || powerConfig[word].affirmation,
        sidebarTarget: getSidebarTarget(word),
      });
    }, 1800);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealConfig, sceneState?.phase, sceneState?.finalCardCollected, sceneId, zoneId]);

  // ── Phase complete handler ─────────────────────────────────────────────────
  const handlePhaseComplete = useCallback((word) => {
    logSceneEvent('nirvighnam', 'phase-complete', { word });
    triggerMiniGesture('blessing', 'center', 2500);
    setShowWordStar(true);
    window.setTimeout(() => setShowWordStar(false), 1500);
    stopIdleTimer();
    setCurrentPhase(null);

    sceneActions.updateState({
      learnedWords:  { ...sceneState.learnedWords, [word]: true },
      chantedVerses: { ...sceneState.chantedVerses, [`${word}-chant`]: true },
      phase: word === 'nirvighnam' ? PHASES.NIRVIGHNAM_COMPLETE : PHASES.KURUMEDEVA_COMPLETE,
    });

    setShowSparkle(`${word}-celebration`);

    let revealTriggered = false;
    const triggerReveal = () => {
      if (revealTriggered || revealStartedRef.current.has(word)) return;
      revealTriggered = true;
      revealStartedRef.current.add(word);
      logSceneEvent('nirvighnam', 'reveal:start:live', { word });
      setShowSparkle(null);
      const discoveryData = getDiscoveryContent(zoneId, sceneId, word);
      playChime();
      setRevealConfig({
        symbolId:      word,
        symbolImage:   powerConfig[word].image,
        symbolName:    discoveryData?.title || powerConfig[word].name,
        affirmation:   discoveryData?.affirmation || powerConfig[word].affirmation,
        sidebarTarget: getSidebarTarget(word),
      });
      sceneActions.updateState({
        phase: word === 'nirvighnam' ? PHASES.NIRVIGHNAM_POWER : PHASES.KURUMEDEVA_POWER,
      });
    };

    const revealDelay = isAudioOn ? 400 : 1500;
    const revealTimer = safeSetTimeout(() => triggerReveal(), revealDelay);
    revealTimeoutsRef.current.push(revealTimer);
  }, [sceneState, sceneActions, zoneId, sceneId, isAudioOn, playChime, playGuidanceVoice,
      stopIdleTimer, setCurrentPhase, triggerMiniGesture, safeSetTimeout]);

  const handleMicroWin = useCallback(() => {
    setSparklePos(lastPointRef.current);
    setShowTapSparkles(true);
    window.setTimeout(() => setShowTapSparkles(false), 1600);
  }, []);

  const handleAppDiscoveryCelebrate = () => {
    setShowAppDiscovery(false);
    sceneActions.updateState({
      phase: PHASES.COMPLETE, stars: 5, completed: true,
      progress: { percentage: 100, starsEarned: 5, completed: true },
    });
    persistCompletion();
    setShowSparkle('final-fireworks');
  };

  if (!sceneState) return <div className="loading">Loading...</div>;

  return (
    <InteractionManager sceneState={sceneState} sceneActions={sceneActions}>
      <MessageManager messages={[]} sceneState={sceneState} sceneActions={sceneActions}>
        <div className="nirv-scene-container">
          {!(showSparkle === 'final-fireworks' || showMandala) && (
            <ZoneBadgeButton variant="gameplay" zoneId="shloka-river" onBack={() => { stopAllVoice(); onNavigate?.('zone-welcome'); }} />
          )}
          {/* [per-scene mute removed 2026-10-09] <AudioToggle variant="gameplay" isAudioOn={isAudioOn} onToggle={handleAudioToggle} /> */}
          <VOReplayButton variant="gameplay" onReplay={replayCurrentVoice} disabled={!isAudioOn} />
          <ResumeCountdown value={countdownValue} />

          <div className="nirv-scene-background" ref={fxBgRef} onPointerDownCapture={recordPoint} style={{ backgroundImage: `url(${nirvighnamBg})` }}>
            {!showSceneCompletion && (
            <>
              {/* ── NIRVIGHNAM GAME — drag obstacles ── */}
              <NirvighnamGame
                isActive={sceneState.phase === PHASES.NIRVIGHNAM_GAME}
                introComplete={nirvIntroComplete}
                introVoStarted={nirvIntroVoStarted}
                hideElements={showCenteredWord || showPowerOverlay || !!revealConfig}
                onMicroWin={handleMicroWin}
                initialCleared={sceneState.obstaclesCleared || 0}
                onBeatComplete={(n) => sceneActions.checkpoint({ obstaclesCleared: n })}
                onPhaseComplete={() => window.setTimeout(() => handlePhaseComplete('nirvighnam'), 0)}
                onGameComplete={() => {}}
                voiceGuidance={{
                  playVoice: playGuidanceVoice,
                  playWord: (word, onEnded) => playTracked('word', (done) => playWordAudio(word, done), onEnded),
                  playSyllable: (syllable, onEnded) => {
                    stopAllVoice();
                    playTracked('syllable', (done) => playSyllable('nirvighnam', syllable, done), onEnded);
                  },
                  stopVoice: stopAllVoice,
                }}
                isPaused={isRecorderOpen || sidebarPause.isSidebarPaused}
                  isSidebarOpen={isRecorderOpen}
              />

              {/* ── KURUMEDEVA GAME — tap friends ── */}
              <KurumedevaGame
                warmImages={sceneState.phase === PHASES.NIRVIGHNAM_GAME && !isRecorderOpen && !sidebarPause.isSidebarPaused}
                isActive={sceneState.phase === PHASES.KURUMEDEVA_GAME}
                initialRounds={sceneState.roundsDone || 0}
                onBeatComplete={(n) => sceneActions.checkpoint({ roundsDone: n })}
                introComplete={kuruIntroComplete}
                hideElements={showCenteredWord || showPowerOverlay || !!revealConfig}
                onMicroWin={handleMicroWin}
                onPhaseComplete={() => window.setTimeout(() => handlePhaseComplete('kurumedeva'), 0)}
                onGameComplete={() => {}}
                voiceGuidance={{
                  playVoice: playGuidanceVoice,
                  playWord: (word, onEnded) => playTracked('word', (done) => playWordAudio(word, done), onEnded),
                  playSyllable: (syllable, onEnded) => {
                    stopAllVoice();
                    playTracked('syllable', (done) => playSyllable('kurumedeva', syllable, done), onEnded);
                  },
                  stopVoice: stopAllVoice,
                }}
                isPaused={isRecorderOpen || sidebarPause.isSidebarPaused}
                  isSidebarOpen={isRecorderOpen}
              />

              {showWordStar && (
                <div className="nirv-word-star">
                  <SparkleAnimation type="star" count={20} color="#FFD54F" size={14} duration={1500} area="full" />
                </div>
              )}
              {showTapSparkles && (
                <div className="nirv-tap-sparkles" style={sparklePos ? { left: `${sparklePos.x}%`, top: `${sparklePos.y}%`, width: '32%', height: '32%', right: 'auto', bottom: 'auto', transform: 'translate(-50%, -50%)' } : undefined}>
                  <SparkleAnimation type="dust" count={22} color="#FFD54F" size={5} duration={1600} area="full" />
                </div>
              )}

              {/* ── SYMBOL AUTO REVEAL ── */}
              {revealConfig && (
                <SymbolAutoReveal
                  key={revealConfig.symbolId}
                  symbolId={revealConfig.symbolId}
                  symbolImage={revealConfig.symbolImage}
                  symbolName={revealConfig.symbolName}
                  affirmation={revealConfig.affirmation}
                  revealVoice={{
                    isEnabled: isAudioOn,
                    wordId: revealConfig.symbolId,

                    playWord: playWordAudio,
                    playLine: playGuidanceVoice,
                    stopVoice: stopAllVoice,
                  }}
                  sidebarTargetRect={revealConfig.sidebarTarget}
                  zoneId={zoneId}
                  sceneId={sceneId}
                  onComplete={() => handleRevealComplete(revealConfig.symbolId)}
                />
              )}

              {/* ── SIDEBAR ── */}
              {!showAppDiscovery &&
                !isFinalCelebrationActive &&
                !(sceneState.phase === PHASES.INITIAL && !sceneState.welcomeShown) && (
                  <AppSidebar
                    unlockedApps={sidebarUnlockedApps}
                    savedRecordings={savedRecordings}
                    onSaveRecording={handleSaveRecording}
                    onDeleteRecording={handleDeleteRecording}
                    isReload={isReload}
                    onPopupOpen={() => {
                      if ([PHASES.NIRVIGHNAM_GAME, PHASES.KURUMEDEVA_GAME].includes(sceneState.phase)) sidebarPause.beginPause();
                      // Re-time the stone's teaching hand to the replayed intro's action word.
                      if (sceneState.phase === PHASES.NIRVIGHNAM_GAME) setNirvIntroVoStarted(false);
                      stopAllVoice();
                      stopIdleTimer();
                      setIsRecorderOpen(true);
                    }}
                    onPopupClose={() => {
                      setIsRecorderOpen(false);
                      const activeGamePhases = [PHASES.NIRVIGHNAM_GAME, PHASES.KURUMEDEVA_GAME];
                      if (activeGamePhases.includes(sceneState.phase) && !showPowerOverlay && !revealConfig && !showCenteredWord) {
                        startIdleTimer();
                      }
                      sidebarPause.endPause();
                    }}
                  />
                )}

              {miniGesture.show && (
                <GaneshaGestureCue key={miniGesture.key} gestureType={miniGesture.type} position={miniGesture.position} size={120} />
              )}

              {showSparkle === 'final-fireworks' && (
                <>
                  <FireworksCompletion show={showSparkle === 'final-fireworks'} showCard={false} />
                  <CalmGoldenFireworks
                    show={showSparkle === 'final-fireworks'}
                    particles={14}
                    duration={3500}
                    onComplete={() => {
                      setShowSparkle(null);
                      setShowMandala(true);
                    }}
                  />
                </>
              )}

              {showMandala && (
                <InnerMandala
                  childName={profileName}
                  shlokaPetalStates={{ 1: 'activated', 2: 'activated', 3: 'activated', 4: 'activated' }}
                  justEarnedPetals={sceneOuterPetalIds.map((id) => ({ ring: 'outer', id }))}
                  earnedSymbols={[
                    { id: 'nirvighnam', petalId: 5, ring: 'outer', image: symbolNirvighnam },
                    { id: 'kurumedeva', petalId: 6, ring: 'outer', image: symbolKurumedeva },
                  ]}
                  waitForVoice
                  onEarnedPetalReveal={(earnedPetal, _index, done) => {
                    const symbolByPetal = {
                      5: 'nirvighnam',
                      6: 'kurumedeva',
                    };
                    const lines = {
                      nirvighnam: 'You solved one thing at a time.',
                      kurumedeva: 'You asked for help when you needed it.',
                    };
                    const symbol = symbolByPetal[earnedPetal?.id];
                    // The Mandala holds the next symbol until this line ends (done). The
                    // scene-complete line plays on the completion screen, not here.
                    if (lines[symbol]) {
                      speakWebSpeech(lines[symbol], done, undefined, undefined, `mandala_${symbol}`);
                    } else {
                      done?.();
                    }
                  }}
                  highlightPetals={sceneOuterPetalIds}
                  message="These meanings are growing inside you"
                  autoCloseMs={3000 + (2 * 950) + 2600 + 5500}
                  onClose={() => { setShowMandala(false); setShowSceneCompletion(true); }}
                />
              )}
            </>
            )}

            {/* ── OPENING MODAL ── */}
            {shouldShowOpeningModal && (
              <OpeningModal
                zoneId={zoneId}
                sceneId={sceneId}
                isOpen
                onStart={() => {
                  playUiTap();
                  stopAllVoice();
                  sceneActions.checkpoint({ welcomeShown: true, phase: PHASES.NIRVIGHNAM_GAME, obstaclesCleared: 0 });
                }}
                characterImg={ganeshaHeadphones}
              />
            )}

            <SceneCompletionCelebration
              sharedShell
              show={showSceneCompletion && !showMandala}
              zoneId={zoneId}
              sceneName="Clear the Way Together!"
              completionTitle={completionModalContent?.title}
              completionSubtitle={completionModalContent?.subtitle}
              sceneNumber={3}
              totalScenes={5}
              starsEarned={5}
              totalStars={5}
              discoveredSymbols={['nirvighnam', 'kurumedeva']}
              containerType="backpack"
              symbolImages={{ nirvighnam: symbolNirvighnam, kurumedeva: symbolKurumedeva }}
              symbolData={{
                nirvighnam:  { title: 'Nirvighnam - Obstacle Free',   description: 'Nothing blocks the way. Chant: NIR-VIGH-NAM' },
                kurumedeva:  { title: 'Kurumedeva - Please Help Me',  description: 'Ask and help arrives. Chant: KU-RU-ME-DE-VA' },
              }}
              savedRecordings={savedRecordings}
              nextSceneName="Ganesha All Day"
              sceneId="nirvighnam-chant"
              completionData={{ stars: 5, syllables: sceneState.learnedSyllables, words: sceneState.learnedWords, completed: true }}
              onComplete={() => onNavigate?.('zone-welcome')}
              onReplay={() => {
                stopAllVoice();
                setShowSceneCompletion(false);
                setShowMandala(false);
                setRevealConfig(null);
                revealStartedRef.current.clear();
                revealShownRef.current.clear();
                resetFirstLineWatch();
                firstLineArmIdRef.current = null;
                firstLineStartedRef.current.clear();
                setShowSparkle(null);
                setShowPowerOverlay(false);
                resetScene();
              }}
              onContinue={() => { stopAllVoice(); onNavigate?.('scene-complete-continue'); }}
            />

            <SceneStallPrompt show={!!stall} onTap={resolveStall} />

            {/* ProgressiveHintSystem disabled per request */}
          </div>
        </div>
      </MessageManager>
    </InteractionManager>
  );
};

export default NirvighnamChantSimplified;
