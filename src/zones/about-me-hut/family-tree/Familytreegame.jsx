import { usePreloadPoses } from '../../../lib/components/animation/PoseImage';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useGameSounds } from '../../../lib/hooks/useGameSounds';
import './Familytreegame.css';
import SceneCompletionCelebration from "../../../lib/components/celebration/SceneCompletionCelebration";
import AboutMeSparkle from '../components/AboutMeSparkle';
import GaneshaGestureCue from '../../../lib/components/gesture/GaneshaGestureCue';
import { useMiniGesture } from '../../../lib/hooks/useMiniGesture';

// Import SceneManager & Navigation
import SceneManager from "../../../lib/components/scenes/SceneManager";
import BackToMapButton from '../../../lib/components/navigation/BackToMapButton';

// Voice Guidance Hook
import useVoiceGuidance from '../../../lib/hooks/useVoiceGuidance';
import { useGaneshaVoice } from '../../../lib/hooks/useGaneshaVoice';

// Pause Menu Components (commented out replaced by HomeButton)
// import { PauseButton, PauseMenu, PauseBlurOverlay, usePauseEnhancements } from '../../../lib/components/ui/PauseMenu';
import AudioToggle from '../../../lib/components/ui/AudioToggle/AudioToggle';
import ZoneBadgeButton from '../../../lib/components/navigation/ZoneBadgeButton';
import VOReplayButton from '../../../lib/components/feedback/VOReplayButton';
import CloseButton from '../../../components/CloseButton';
import useAudioPreference from '../../../lib/hooks/useAudioPreference';
import useResumeCountdown from '../../../lib/hooks/useResumeCountdown';
import ResumeCountdown from '../../../lib/components/feedback/ResumeCountdown';
import usePauseAwareTimeout from '../../../lib/hooks/usePauseAwareTimeout';
import GameStateManager from '../../../lib/services/GameStateManager';
import ProgressManager from '../../../lib/services/ProgressManager';
import SimpleSceneManager from '../../../lib/services/SimpleSceneManager';
import useKeyboardAwareModal from '../../../lib/hooks/useKeyboardAwareModal';

// Content Configs
import { getOpeningModal, getCompletionModal } from '../../../lib/config/content';
import { getZoneTheme, getProfilePillBtnStyle } from '../../../lib/config/ZoneThemes';
import ProfilePillBtn from '../../../lib/components/shared/ProfilePillBtn';
import { getVoiceScript } from '../../../lib/config/content/voiceGuidance';

// Shared Components
import OpeningModal from '../../shared/components/OpeningModal';

// --- IMPORT ASSETS (Ganesha's Family) ---
import familyTreeBg from './assets/images/family_background.webp';
import familyTree from './assets/images/family_tree.webp';

// Animated Ganesha and family (each GIF plays once and rests on its last frame).
// Ganesha is the same celebration GIF the other About Me scenes use (public/images/ganesha-favorite-happy.gif, plays once).
const babyGaneshaImg = '/images/ganesha-favorite-happy-anim.webp';
import shivaImg from './assets/images/ganesha-gifs/shiva-anim.webp';
import parvatiImg from './assets/images/ganesha-gifs/parvati-anim.webp';
import kartikeyaImg from './assets/images/ganesha-gifs/kartikeya-anim.webp';

// --- IMPORT ASSETS (Child's Family) ---
import childDadImg from './assets/images/child/family-dad.webp';
import childMomImg from './assets/images/child/family-mom.webp';
import childGrandpaImg from './assets/images/child/family-grandpa.webp';
import childGrandmaImg from './assets/images/child/family-grandma.webp';
import childBrotherImg from './assets/images/child/family-brother.webp';
import childSisterImg from './assets/images/child/family-sister.webp';
import childMyselfImg from './assets/images/child/family-myself.webp';
import childPetImg from './assets/images/child/family-pet.webp';
import familyIconImg from './assets/images/family-icon.webp';
import heartIconImg from './assets/images/heart-icon.webp';
import purpleHeartIconImg from './assets/images/purple-heart.svg';
import homeIconImg from './assets/images/house-icon.webp';
import { getExplorerAvatarId } from '../../../lib/utils/explorerAvatar';

// ?hitzones paints the real tap zones. Valid: inside the round circle only.
// Invalid: the label under it and the square corners around it.
// Same condition as the phone block in Familytreegame.css.
const PHONE_LANDSCAPE_QUERY = '(orientation: landscape) and (max-height: 500px) and (max-width: 1023px)';
const SHOW_HIT_ZONES = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('hitzones');
const HIT_ZONE_OVERLAY = SHOW_HIT_ZONES
  ? { outline: '3px dashed #E91E63', background: 'rgba(233, 30, 99, 0.18)' }
  : null;

// ========================================
// VO-GATED BUTTON COMPONENT
// ========================================
const VOGatedButton = ({
 visible,
 onClick,
 children,
 className = '',
 style = {}
}) => {
 if (!visible) return null;

 return (
 <button
 onClick={onClick}
 className={className}
 style={{
...style,
 animation: 'buttonFadeIn 0.35s ease-out',
 opacity: 1,
 transform: 'translateY(0)'
 }}
 >
 {children}
 <style>{`
 @keyframes buttonFadeIn {
 from {
 opacity: 0;
 transform: translateY(4px) scale(0.96);
 }
 to {
 opacity: 1;
 transform: translateY(0) scale(1);
 }
 }
 `}</style>
 </button>
 );
};

// Error Boundary
class ErrorBoundary extends React.Component {
 constructor(props) {
 super(props);
 this.state = { hasError: false };
 }
 static getDerivedStateFromError(error) { return { hasError: true }; }
 componentDidCatch(error, errorInfo) { console.error("Error:", error, errorInfo); }
 render() {
 if (this.state.hasError) return <button onClick={() => window.location.reload()}>Reload Scene</button>;
 return this.props.children;
 }
}

// =========================================================
// 1. MAIN WRAPPER (Handles SceneManager)
// =========================================================
const FamilyTreeGame = ({
 onComplete,
 onNavigate,
 onBack,
 zoneId = 'about-me-hut',
 sceneId = 'family-tree'
}) => {
 return (
 <ErrorBoundary>
 <SceneManager
 zoneId={zoneId}
 flushKeys={['gamePhase', 'placedGaneshaMembers', 'childFamily']}
 sceneId={sceneId}
 initialState={{
 // Game Phase Control
 gamePhase: 'intro',

 // Ganesha Tree State (Arrays for JSON compatibility)
 placedGaneshaMembers: [],
 // Done tapped on the finished Ganesha tree; saved at the tap, cleared by Play Again (KNOWN_PITFALLS 11d)
 ganeshaDoneTapped: false,
 // Id of the member whose line is playing ('myself' = Ganesha's own line). Saved at the placement, cleared
 // when the line really ends; Continue replays it if the child left during it. Cleared by Play Again.
 pendingMemberLine: null,
 tappedMembers: [],

 justPlacedId: null,

 // Modals & Popups
 showFunFactModal: null,
 flippedMember: null,
 showTreeSparkles: false,
 showCelebration: null,

 // Transition & Child Tree State
 isSequencePlaying: false,
 showBottomTray: false,

 // Child Family Data
 childFamily: [],
 showNameModal: false,
 currentFamilyType: null,
 callName: '',
 selectedMemberIndex: null,

 // Completion
 showingCompletionScreen: false,
 stars: 0,
 completed: false
 }}
 >
 {({ sceneState, sceneActions, isReload }) => (
 <FamilyTreeGameContent
 sceneState={sceneState}
 sceneActions={sceneActions}
 isReload={isReload}
 onComplete={onComplete}
 onNavigate={onNavigate}
 onBack={onBack}
 />
 )}
 </SceneManager>
 </ErrorBoundary>
 );
};

// =========================================================
// 2. CONTENT COMPONENT (Logic & UI)
// =========================================================
const SCENE_IMAGES = [
  familyTreeBg,
  familyTree,
  babyGaneshaImg,
  shivaImg,
  parvatiImg,
  kartikeyaImg,
  childDadImg,
  childMomImg,
  childGrandpaImg,
  childGrandmaImg,
  childBrotherImg,
  childSisterImg,
  childMyselfImg,
  childPetImg,
  familyIconImg,
  heartIconImg,
  purpleHeartIconImg,
  homeIconImg,
];

const FamilyTreeGameContent = ({
 sceneState,
 sceneActions,
 isReload,
 onComplete,
 onNavigate,
 onBack
}) => {
  usePreloadPoses(SCENE_IMAGES);
 const { modalStyle: kbStyle } = useKeyboardAwareModal();

 useEffect(() => {
 SimpleSceneManager.setCurrentScene('about-me-hut', 'family-tree', false, false);
 }, []);

 if (!sceneState ||!sceneActions) return <div>Loading...</div>;

 // Get content from configs
 const openingModalContent = getOpeningModal('about-me-hut', 'family-tree');
 const completionModalContent = getCompletionModal('about-me-hut', 'family-tree');
 const completionIcons = ['home', 'heart', 'family'];
 const activeProfile = GameStateManager.getCurrentProfile?.() || null;
 const profileDisplayName = (activeProfile?.name || 'Friend').trim();
 const rawProfileAvatar = activeProfile?.avatar;
 const profileAnimalId = getExplorerAvatarId(rawProfileAvatar);
 const profileAvatarImage = profileAnimalId? `/images/new-explorer-${profileAnimalId}.webp`: null;
 const profileAvatar = (typeof rawProfileAvatar === 'string' && rawProfileAvatar.trim().length <= 2)
? rawProfileAvatar
: profileDisplayName.charAt(0).toUpperCase();
 // Spoken on Continue when all 4 members are met but Done has not been tapped (new line, needs the VO handoff).
 const RESUME_VO = { allPlaced: "You've met my whole family. Tap Continue.", keepTapping: "Continue tapping." };
 const MYSELF_LINE = "And that's me, Ganesha!";
 const FINAL_VO = {
 comparison: "Our family trees are different, and each one tells a story.",
 completion: ""
 };

 // IMPORTANT: Ensure phase exists (just like Modak code)
// ========================================
// VOICE GUIDANCE HOOK
// ========================================
 const RESUME_DELAY_MS = 3000;
 const { isAudioOn, toggleAudio } = useAudioPreference();
 const audioEnabledRef = useRef(isAudioOn);
 audioEnabledRef.current = isAudioOn;

 const setCurrentPhaseRef = useRef(null);

 const onReturnHint = useCallback(() => {
 // Called when child returns to tab triggers idle timer reset in useVoiceGuidance
 setCurrentPhaseRef.current?.(sceneState?.gamePhase?? null);
 }, [sceneState?.gamePhase]);

 const {
 playVoice,
 stopVoice,
 muteVoicePlayback,
 setVoiceVolume,
 playSfx,
 playTap,
 startMusic,
 stopMusic,
 startIdleTimer,
 stopIdleTimer,
 setCurrentPhase,
 recordInteraction
 } = useVoiceGuidance('about-me-hut', 'family-tree', {
 enableMusic: true,
 musicVolume: 0.07,
 voiceVolume: 0.65,
 sfxVolume: 0.7,
 idleTimeout: 10,
 resumeDelay: RESUME_DELAY_MS,
 onReturnHint
 });
 setCurrentPhaseRef.current = setCurrentPhase;

 const { playSparkle, playChime, playGlow, playTwinkle } = useGameSounds();

 // Web Speech API for idle hint VO (arbitrary text)
 const { speak: speakHint, stop: stopSpokenVoice, mute: muteSpokenVoice } = useGaneshaVoice();
 const replayCurrentVoice = useCallback(() => {
 if (!isAudioOn) return;
 // Stop whatever either speech engine is mid-line before starting a replay
 // (see the two-speech-source note above handleGaneshaTreeDone/finalReveal).
 stopVoice();
 stopSpokenVoice();
 if (sceneState.showingCompletionScreen) {
 if (FINAL_VO.completion) speakHint(FINAL_VO.completion, { age: 7, style: 'child', moment: 'celebration' });
 return;
 }
 if (sceneState.gamePhase === 'intro') {
 const welcomeScript = getVoiceScript('about-me-hut', 'family-tree', 'welcome');
 if (welcomeScript?.text) speakHint(welcomeScript.text, { age: 7, style: 'child', moment: 'encouragement' });
 else playVoice('welcome');
 return;
 }
 if (sceneState.gamePhase === 'ganeshaTree') {
 if (sceneState.flippedMember) {
 speakHint('Tap anywhere to close.', { age: 7, style: 'child', moment: 'encouragement' });
 } else {
 playVoice('tapCircle');
 }
 return;
 }
 if (sceneState.gamePhase === 'transition') {
 const transitionScript = getVoiceScript('about-me-hut', 'family-tree', 'transition');
 speakHint(transitionScript?.text || "Now let's make your family tree.", { age: 7, style: 'child', moment: 'encouragement' });
 return;
 }
 if (sceneState.gamePhase === 'childInput') {
 playVoice('childStart');
 return;
 }
 if (sceneState.gamePhase === 'sideBySide') {
 speakHint(FINAL_VO.comparison, { age: 7, style: 'child', moment: 'celebration' });
 }
 }, [isAudioOn, playVoice, stopVoice, stopSpokenVoice, sceneState.flippedMember, sceneState.gamePhase, sceneState.showingCompletionScreen, speakHint]);

 // Audio toggle no syllable/word game audio here, stopVoice() is safe on toggle-off
 const handleAudioToggle = () => {
 const nextOn =!isAudioOn;
 setVoiceVolume(nextOn? 0.65: 0);
 if (!nextOn) {
 muteVoicePlayback();
 muteSpokenVoice();
 }
 if (nextOn) setShowVoiceOffPill(false);
 toggleAudio();
 };

 // ========================================
 // PAUSE MENU STATE (commented out replaced by HomeButton)
 // ========================================
 // const [showPauseMenu, setShowPauseMenu] = useState(false);
 // const [isSoundOn, setIsSoundOn] = useState(true);

 // usePauseEnhancements(showPauseMenu, setShowPauseMenu,...) removed

 // ========================================
 // VO-GATED BUTTON STATE
 // ========================================
 const [showVoiceOffPill, setShowVoiceOffPill] = useState(false);

 // ========================================
 // TRANSITION & CHILD PHASE VO STATE
 // ========================================
 const [transitionButtonVisible, setTransitionButtonVisible] = useState(false);
 const [childProgressCount, setChildProgressCount] = useState(0); // Track which progress VO to play
 const ganeshaTreeDoneClickedRef = useRef(false);
 const allPlacedSequenceStartedRef = useRef(false);
 const [placeSparkleKey, setPlaceSparkleKey] = useState(0); // visual only: one gold burst per placed member
 const [completeSparkleKey, setCompleteSparkleKey] = useState(0); // visual only: big shower on the Ganesha-tree Continue and the child Done! buttons
 const allPlacedSequenceTimerRef = useRef(null);
 const allPlacedSparkleTimerRef = useRef(null);

 // --- LOCAL REFS & STATE (Not persisted in SceneManager) ---

 // --- RELOAD DETECTION STATE ---
 const reloadHandledRef = useRef(false);
 // False once the scene is left: a line that ends or is cancelled after unmount must not advance
 // or save (KNOWN_PITFALLS 11b/11c). Set true in the effect body so StrictMode's remount keeps it true.
 const aliveRef = useRef(true);
 useEffect(() => {
 aliveRef.current = true;
 return () => { aliveRef.current = false; };
 }, []);
 const resumePopupTimeoutRef = useRef(null);
 const [showResumePopup, setShowResumePopup] = useState(false);
 const [showResumePill, setShowResumePill] = useState(false);

 // Resume is seamless: the voice line says what to do. With the voice OFF only, a small pill shows for ~2 s
 // (the old big progress banner repeated the voice and added a counter). showResumePopup is still set by the reload
 // handler for 5 s because other guards read it; it just no longer draws a banner.
 useEffect(() => {
 if (!showResumePopup || isAudioOn) return undefined;
 setShowResumePill(true);
 const pillTimer = setTimeout(() => setShowResumePill(false), 2000);
 return () => clearTimeout(pillTimer);
 }, [showResumePopup, isAudioOn]);
 // Remove flow: tap avatar -> "Remove" pill -> removed with a 5s Undo chip.
 const [undoRemoval, setUndoRemoval] = useState(null); // { member, index }
 const [familyTrayOpen, setFamilyTrayOpen] = useState(false);
 useEffect(() => {
 if (!undoRemoval) return undefined;
 const t = setTimeout(() => setUndoRemoval(null), 5000);
 return () => clearTimeout(t);
 }, [undoRemoval]);
 // Tapping anywhere except an avatar or its Remove pill dismisses the pill.
 const selectedMemberIndexForDismiss = sceneState.selectedMemberIndex;
 useEffect(() => {
 if (selectedMemberIndexForDismiss === null || selectedMemberIndexForDismiss === undefined) return undefined;
 const onPointerDown = (e) => {
 if (e.target?.closest?.('.member-avatar-small, .remove-member-pill')) return;
 sceneActions.updateState({ selectedMemberIndex: null });
 };
 document.addEventListener('pointerdown', onPointerDown);
 return () => document.removeEventListener('pointerdown', onPointerDown);
 // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [selectedMemberIndexForDismiss]);
 const isPausedRef = useRef(false);
 const scheduledTimeoutsRef = useRef([]);
 const [showReturnHint, setShowReturnHint] = useState(false);
 // GMB Hint Standard v1: gates the placedCount===0 case of the repeat-tap
 // ladder below on the immediate tapCircle teaching cue actually finishing.
 const [ganeshaTapVoComplete, setGaneshaTapVoComplete] = useState(true);
 const prevCountdownRef = useRef(null);
 const childStartTimerRef = useRef(null);
 const [childStartVoComplete, setChildStartVoComplete] = useState(false);
 const childIdleHintTimerRef = useRef(null);
 const [tabReturnNonce, setTabReturnNonce] = useState(0);
 const childIdleRepeatPlayedRef = useRef(false);
 const tapCircleTimerRef = useRef(null);
 const flipCloseHintTimerRef = useRef(null);
 const transitionContinueInFlightRef = useRef(false);
 const resumeSpeechTokenRef = useRef(0);

 const cancelTimer = useCallback((ref) => {
 if (!ref?.current) return;
 if (typeof ref.current === 'function') {
 ref.current();
 } else {
 clearTimeout(ref.current);
 }
 ref.current = null;
 }, []);

 // Mini gesture (thumbs up) on successful taps
 const { miniGesture, triggerMiniGesture } = useMiniGesture();

 // Idle hint system (tree circles)
 const [treeIdleHintLevel, setTreeIdleHintLevel] = useState(0); // 0=none, 1=hint, 2=hint-strong, 3=hint-final
 const treeIdleHintTimersRef = useRef([]);
 const IDLE_HINT_FIRST_DELAY_MS = 10000;
 const IDLE_HINT_STEP_MS = 8000;

 // Resume Countdown & Pause-Aware Timeout
 const { countdownValue } = useResumeCountdown(RESUME_DELAY_MS / 1000);

 const { safeSetTimeout, clearAll: clearAllTimeouts } = usePauseAwareTimeout({
 onHide: () => {
 // On tab hide: stop all voices + kill idle hint timers so they don't fire in background
 stopVoice();
 stopSpokenVoice();
 setShowReturnHint(false);
 // Clear idle hint timers and hide glow
 treeIdleHintTimersRef.current.forEach(id => clearTimeout(id));
 treeIdleHintTimersRef.current = [];
 setTreeIdleHintLevel(0);
 if (tapCircleTimerRef.current) {
 clearTimeout(tapCircleTimerRef.current);
 tapCircleTimerRef.current = null;
 }
 // Child-input hint is a raw setTimeout: clear it so its line cannot speak while the tab is hidden.
 // onShow bumps tabReturnNonce, which re-arms it.
 if (childIdleHintTimerRef.current) {
 clearTimeout(childIdleHintTimerRef.current);
 childIdleHintTimerRef.current = null;
 }
 // Dismiss resume popup on tab hide it's temporary reload feedback
 setShowResumePopup(false);
 cancelTimer(resumePopupTimeoutRef);
 // Close flip card if open on tab hide
 sceneActions.updateState({ flippedMember: null });
 },
 onShow: () => {
 setTabReturnNonce(n => n + 1); // re-arm the child-input hint (cleared on hide)
 // IMPORTANT: Do NOT call onReturnHint here.
 // useVoiceGuidance already invokes onReturnHint after resumeDelay when
 // no VO is queued. Calling it here too can double-trigger return logic.
 },
 resumeDelay: RESUME_DELAY_MS
 });


 // Show return hint on tab return hint VO guides child back into game
 useEffect(() => {
 if (countdownValue === null && prevCountdownRef.current!== null) {
 // Countdown just finished show hint if in ganeshaTree phase with circles remaining
 const canShowHint =
 sceneState.gamePhase === 'ganeshaTree' &&
 sceneState.placedGaneshaMembers.length < 4 &&
!sceneState.isSequencePlaying &&
!sceneState.showFunFactModal &&
!sceneState.flippedMember;

 if (canShowHint) {
 setShowReturnHint(true);
 const voiceDelayId = setTimeout(() => {
 if (isAudioOn) playVoice('tapCircle');
 }, 2000);
 const hideId = setTimeout(() => setShowReturnHint(false), 3000);
 return () => {
 clearTimeout(voiceDelayId);
 clearTimeout(hideId);
 };
 }
 }
 prevCountdownRef.current = countdownValue;
 }, [
 countdownValue,
 sceneState.gamePhase,
 sceneState.placedGaneshaMembers.length,
 sceneState.isSequencePlaying,
 sceneState.showFunFactModal,
 sceneState.flippedMember,
 isAudioOn
 ]);

 // scheduleTimeout now uses pause-aware timeout management
 const scheduleTimeout = (fn, delay) => {
 return safeSetTimeout(fn, delay);
 };

 useEffect(() => {
 if (!sceneState?.gamePhase) {
 sceneActions.updateState({ gamePhase: 'intro' });
 }
 }, [sceneActions, sceneState?.gamePhase]);


 // --- DATA DEFINITIONS ---
 const ganeshaFamily = [
 {
 id: 'father',
 role: 'Father',
 name: 'Shiva',
 image: shivaImg,
 voiceLine: 'This is my father, Shiva.',
 flipTitle: 'My Father',
 funFact: 'My father is calm and strong. He sits in deep meditation high in the mountains.'
 },
 {
 id: 'mother',
 role: 'Mother',
 name: 'Parvati',
 image: parvatiImg,
 voiceLine: 'This is my mother, Parvati.',
 flipTitle: 'My Mother',
 funFact: 'My mother is kind and loving. She cares for everyone and fills our home with warmth.'
 },
 {
 id: 'brother',
 role: 'Brother',
 name: 'Kartikeya',
 image: kartikeyaImg,
 voiceLine: 'This is my brother, Kartikeya.',
 flipTitle: 'My Brother',
 funFact: 'My brother is brave and travels on his peacock.'
 },
 {
 id: 'myself',
 role: 'Me',
 name: 'Ganesha',
 image: babyGaneshaImg,
 voiceLine: "And that's me!",
 flipTitle: 'Me',
 funFact: "That's me! I love modaks and helping my friends."
 }
 ];

 const familyMemberTypes = [
 { id: 'dad', label: 'Dad', image: childDadImg, color: '#6BB6FF', row: 2 },
 { id: 'mom', label: 'Mom', image: childMomImg, color: '#FF8FB1', row: 2 },
 { id: 'grandparent-m', label: 'Grandpa', image: childGrandpaImg, color: '#BEE7D8', row: 1 },
 { id: 'grandparent-f', label: 'Grandma', image: childGrandmaImg, color: '#F7C6D9', row: 1 },
 { id: 'brother', label: 'Brother', image: childBrotherImg, color: '#7EDC9A', row: 3 },
 { id: 'sister', label: 'Sister', image: childSisterImg, color: '#FFA6C9', row: 3 },
 { id: 'myself', label: 'Myself', image: childMyselfImg, color: '#FFD966', row: 3 },
 { id: 'someone-else-m', label: 'Someone Else', image: childDadImg, color: '#D8C7E8', row: 2 },
 { id: 'someone-else-f', label: 'Someone Else', image: childMomImg, color: '#D8C7E8', row: 2 },
 { id: 'pet', label: 'Pet', image: childPetImg, color: '#F2D3A2', row: 3 }
 ];

 // A member's line only counts as finished when it really played to its end: not cancelled, scene not left.
 // Then the saved pendingMemberLine is cleared (Continue replays it only if the child left during it).
 const memberLineCallbacks = () => {
 let cancelled = false;
 const startedAt = Date.now();
 return {
 onError: (e) => { if (e?.error === 'canceled' || e?.error === 'interrupted') cancelled = true; },
 onEnd: () => {
 if (!aliveRef.current || cancelled || Date.now() - startedAt < 300) return;
 sceneActions.checkpoint({ pendingMemberLine: null });
 },
 };
 };
 // Continue in the Ganesha tree: replay the interrupted member's line (if any), then the short next-step line.
 const speakResumeLines = (afterLine) => {
 const resumeToken = ++resumeSpeechTokenRef.current;
 const pending = sceneState.pendingMemberLine;
 const pendingLine = pending === 'myself' ? MYSELF_LINE : ganeshaFamily.find(m => m.id === pending)?.voiceLine;
 const say = (text, onDone) => {
 let cancelled = false;
 speakHint(text, {
 age: 7,
 style: 'child',
 moment: 'encouragement',
 onError: (e) => { if (e?.error === 'canceled' || e?.error === 'interrupted') cancelled = true; },
 onEnd: () => {
 if (!aliveRef.current || cancelled || resumeSpeechTokenRef.current !== resumeToken) return;
 onDone?.();
 },
 });
 };
 if (pendingLine) {
 say(pendingLine, () => { sceneActions.checkpoint({ pendingMemberLine: null }); if (afterLine) say(afterLine); });
 } else if (afterLine) {
 say(afterLine);
 }
 };

 // ==================== RELOAD DETECTION (Exactly like Modak) ====================
 useEffect(() => {
 // If we are reloading and haven't handled it yet
 // Runs for any re-entry (Continue from the map, relaunch, reload), not only a browser
 // refresh. The first run consumes the ref, so a fresh game (gamePhase 'intro') is a no-op.
 if (!reloadHandledRef.current) {
 reloadHandledRef.current = true;

 const { gamePhase, placedGaneshaMembers, childFamily } = sceneState;

 if (import.meta.env.DEV) console.log(" Reload detected, gamePhase:", gamePhase);

 // Clear any existing timeouts
 cancelTimer(resumePopupTimeoutRef);

 // Always clear transient modal/overlay states on reload never restore mid-modal
sceneActions.updateState({
 showFunFactModal: null,
 isSequencePlaying: false,
 flippedMember: null,
 showNameModal: false,
 currentFamilyType: null,
callName: '',
justPlacedId: null,
showTreeSparkles: false,
...(gamePhase === 'childInput' ? { showBottomTray: true } : {})
});

 // 1. INTRO - Don't show popup
 if (gamePhase === 'intro') {
 return;
 }

 // 2. GANESHA TREE - Some placed (Note:.length for arrays)
 if (gamePhase === 'ganeshaTree' && placedGaneshaMembers && placedGaneshaMembers.length > 0 && placedGaneshaMembers.length < 4) {
 setShowResumePopup(true);
 resumePopupTimeoutRef.current = scheduleTimeout(() => setShowResumePopup(false), 5000);
 // Continue: replay the interrupted member's line (if any), then "Continue tapping." after the 500 ms
 // first-instant wait. The idle 'tapCircle' hint line is unchanged.
 // With exactly 3 met, Ganesha fills his own place next ("And that's me, Ganesha!"), so no extra line.
 const ganeshaFillsNext = placedGaneshaMembers.length === 3 && !placedGaneshaMembers.includes('myself');
 scheduleTimeout(() => { stopVoice(); stopSpokenVoice(); speakResumeLines(ganeshaFillsNext ? null : RESUME_VO.keepTapping); }, 500);
 return;
 }

 // 2b. GANESHA TREE - Done was tapped, child left during "You met everyone in my family":
 // replay that line, then go on to the transition. (The tap is saved as ganeshaDoneTapped.)
 if (gamePhase === 'ganeshaTree' && sceneState.ganeshaDoneTapped && placedGaneshaMembers && placedGaneshaMembers.length === 4) {
 ganeshaTreeDoneClickedRef.current = false;
 handleGaneshaTreeDone(true);
 return;
 }

 // 3. GANESHA TREE - All placed
 if (gamePhase === 'ganeshaTree' && placedGaneshaMembers && placedGaneshaMembers.length === 4) {
 setShowResumePopup(true);
 resumePopupTimeoutRef.current = scheduleTimeout(() => setShowResumePopup(false), 5000);
 // Continue with all 4 met but Done not tapped: say what to do next.
 scheduleTimeout(() => { stopVoice(); stopSpokenVoice(); speakResumeLines(RESUME_VO.allPlaced); }, 500);
 return;
 }

 // 4. CHILD INPUT - Some added
 if (gamePhase === 'childInput' && childFamily && childFamily.length > 0) {
 setShowResumePopup(true);
 resumePopupTimeoutRef.current = scheduleTimeout(() => setShowResumePopup(false), 5000);
 // Continue while adding family: remind the child they can keep adding (existing 'childStart' line).
 scheduleTimeout(() => { stopVoice(); stopSpokenVoice(); if (isAudioOn) playVoice('childStart'); }, 500);
 return;
 }

 // 5. TRANSITION / SIDE BY SIDE
 // Just show the UI as-is, no special popup needed
 }
 }, [isReload, sceneState.gamePhase]); // Run when isReload changes

 // Cleanup ref on unmount
 useEffect(() => {
 return () => {
 resumeSpeechTokenRef.current += 1;
 reloadHandledRef.current = false;
 // So StrictMode's remount can run the resumed Done line again (its timers were just cleared).
 ganeshaTreeDoneClickedRef.current = false;
 cancelTimer(resumePopupTimeoutRef);
 };
 }, []);

 // --- HELPER FUNCTIONS ---
 const getPlacedDeityImage = (memberId) => {
 return ganeshaFamily.find(member => member.id === memberId) || null;
 };

 const getFamilyByRow = (rowNumber) => {
 return sceneState.childFamily? sceneState.childFamily.filter(m => m.row === rowNumber): [];
 };

 const getNamePromptQuestion = (typeId, fallbackLabel) => {
 const promptMap = {
 dad: 'What do you call your Dad?',
 mom: 'What do you call your Mom?',
 brother: 'What do you call your Brother?',
 sister: 'What do you call your Sister?',
 myself: 'What do you call yourself?',
 'someone-else-m': 'What do you call them?',
 'someone-else-f': 'What do you call them?'
 };
 return promptMap[typeId] || `What do you call your ${fallbackLabel}?`;
 };

 const getNamePromptPlaceholder = (typeId) => {
 const placeholderMap = {
 dad: 'e.g., Papa, Chachu...',
 mom: 'e.g., Mama, Maasi...',
 brother: 'e.g., Bhaiya, Cousin...',
 sister: 'e.g., Didi, Cousin...',
 myself: 'e.g., My nickname...'
 };
 return placeholderMap[typeId] || 'e.g., Papa, Mama...';
 };

 // ========================================
 // VOICE: Play welcome on OPENING MODAL (before game starts)
 // Button is visible immediately (like ModakScene)
 // ========================================
 // The shared OpeningModal speaks the welcome line itself on mount. A second copy here (800 ms later)
 // cut the first one off, so it was removed (same as Dreams). Replay still uses the welcome script.

 // Show "Voice is off" nudge pill when game begins with audio off
 // Only fires when game phase starts (not on opening modal)
 useEffect(() => {
 if (sceneState.gamePhase === 'ganeshaTree' &&!isAudioOn) {
 const timer = setTimeout(() => setShowVoiceOffPill(true), 800);
 return () => clearTimeout(timer);
 }
 }, [sceneState.gamePhase, isAudioOn]);

 // Auto-dismiss pill after 5s so child has time to notice and tap the toggle
 useEffect(() => {
 if (!showVoiceOffPill) return;
 const timer = setTimeout(() => setShowVoiceOffPill(false), 5000);
 return () => clearTimeout(timer);
 }, [showVoiceOffPill]);

 // ========================================
 // MOUNT SYNC: Sync voice volume with stored audio preference
 // Skip intro phase welcome VO should always play on opening modal.
 // Mute is applied in handleStartGame when game begins.
 // On continue/reload to a non-intro phase, mute immediately.
 // ========================================
 useEffect(() => {
 if (!isAudioOn && sceneState.gamePhase!== 'intro') {
 setVoiceVolume(0);
 }
 }, []); // eslint-disable-line react-hooks/exhaustive-deps

 // ========================================
 // CLEANUP: Stop music and timers on unmount
 // ========================================
 useEffect(() => {
 return () => {
 clearAllTimeouts();
 if (tapCircleTimerRef.current) {
 clearTimeout(tapCircleTimerRef.current);
 tapCircleTimerRef.current = null;
 }
 if (repeatTapHintTimerRef.current) {
 clearTimeout(repeatTapHintTimerRef.current);
 repeatTapHintTimerRef.current = null;
 }
 treeIdleHintTimersRef.current.forEach(id => clearTimeout(id));
 treeIdleHintTimersRef.current = [];
 if (flipCloseHintTimerRef.current) {
 if (typeof flipCloseHintTimerRef.current === 'function') {
 flipCloseHintTimerRef.current();
 } else {
 clearTimeout(flipCloseHintTimerRef.current);
 }
 flipCloseHintTimerRef.current = null;
 }
 cancelTimer(allPlacedSequenceTimerRef);
 cancelTimer(allPlacedSparkleTimerRef);
 stopMusic();
 stopIdleTimer();
 };
 }, [clearAllTimeouts, stopMusic, stopIdleTimer]);


 // When flip card is open, no hints should run; reset everything immediately.
 useEffect(() => {
 if (sceneState.gamePhase!== 'ganeshaTree' ||!sceneState.flippedMember) return;

 setShowReturnHint(false);
 setTreeIdleHintLevel(0);

 if (tapCircleTimerRef.current) {
 clearTimeout(tapCircleTimerRef.current);
 tapCircleTimerRef.current = null;
 }
 if (repeatTapHintTimerRef.current) {
 clearTimeout(repeatTapHintTimerRef.current);
 repeatTapHintTimerRef.current = null;
 }

 treeIdleHintTimersRef.current.forEach(id => clearTimeout(id));
 treeIdleHintTimersRef.current = [];

 stopVoice();
 stopSpokenVoice();
 }, [sceneState.gamePhase, sceneState.flippedMember, stopVoice, stopSpokenVoice]);

 // Flip-card helper VO: remind child how to close if card stays open.
 useEffect(() => {
 if (flipCloseHintTimerRef.current) {
 if (typeof flipCloseHintTimerRef.current === 'function') {
 flipCloseHintTimerRef.current();
 } else {
 clearTimeout(flipCloseHintTimerRef.current);
 }
 flipCloseHintTimerRef.current = null;
 }

 if (sceneState.gamePhase!== 'ganeshaTree' ||!sceneState.flippedMember ||!isAudioOn) return;

 // Say the fun fact when the card opens (recorded rows hut-family-tree-17..20), then remind how to close
 // only after it has finished so the reminder never cuts it off.
 const funFactText = ganeshaFamily.find((m) => m.id === sceneState.flippedMember)?.funFact || '';
 let funFactTimer = null;
 if (funFactText) {
 funFactTimer = setTimeout(() => {
 speakHint(funFactText, { age: 7, style: 'child', moment: 'encouragement' });
 }, 400);
 }
 const closeHintDelay = funFactText ? Math.max(5000, funFactText.length * 75 + 3500) : 5000;

 flipCloseHintTimerRef.current = scheduleTimeout(() => {
 stopVoice();
 stopSpokenVoice();
 speakHint('Tap anywhere to close.', { age: 7, style: 'child', moment: 'encouragement' });
 flipCloseHintTimerRef.current = null;
 }, closeHintDelay);

 return () => {
 clearTimeout(funFactTimer);
 if (flipCloseHintTimerRef.current) {
 if (typeof flipCloseHintTimerRef.current === 'function') {
 flipCloseHintTimerRef.current();
 } else {
 clearTimeout(flipCloseHintTimerRef.current);
 }
 flipCloseHintTimerRef.current = null;
 }
 };
 }, [sceneState.gamePhase, sceneState.flippedMember, isAudioOn, speakHint]);

 // ========================================
 // GANESHA PHASE: Sparkle helper when all 4 members are placed
 // ========================================
 useEffect(() => {
 const canRunAllPlacedSequence =
 sceneState.gamePhase === 'ganeshaTree' &&
 sceneState.placedGaneshaMembers.length === 4 &&
!sceneState.showFunFactModal &&
!sceneState.isSequencePlaying;

 if (!canRunAllPlacedSequence) {
 allPlacedSequenceStartedRef.current = false;
 cancelTimer(allPlacedSequenceTimerRef);
 cancelTimer(allPlacedSparkleTimerRef);
 if (sceneState.showTreeSparkles) {
 sceneActions.updateState({ showTreeSparkles: false });
 }
 return;
 }

 if (allPlacedSequenceStartedRef.current) return;
 // The started flag is set when the timer FIRES, not here: StrictMode's simulated unmount clears
 // the timer, and a flag set up front would stop the second run from rescheduling it (KNOWN_PITFALLS 1).
 if (import.meta.env.DEV) console.log(" allPlaced sequence STARTED");

 // Wait for last deity VO to complete (varies by deity: 2.5-3.5s) + 1s gap
 // Using 5000ms to safely account for all deity VOs + TTS variation
 const ALL_PLACED_SPARKLE_DELAY_MS = 5000;
 const ALL_PLACED_SPARKLE_MS = 2500;

allPlacedSequenceTimerRef.current = scheduleTimeout(() => {
allPlacedSequenceStartedRef.current = true;
if (import.meta.env.DEV) console.log(" allPlaced timeout FIRED, calling speakHint");
sceneActions.updateState({ showTreeSparkles: true });
allPlacedSparkleTimerRef.current = scheduleTimeout(() => {
sceneActions.updateState({ showTreeSparkles: false });
}, ALL_PLACED_SPARKLE_MS);
allPlacedSequenceTimerRef.current = null;
}, ALL_PLACED_SPARKLE_DELAY_MS);
return () => { cancelTimer(allPlacedSequenceTimerRef); };
}, [
sceneState.gamePhase,
sceneState.placedGaneshaMembers.length,
sceneState.showFunFactModal,
sceneState.isSequencePlaying,
]);

 // ========================================
 // GANESHA PHASE: immediate teaching cue (0-150ms), same convention as the
 // gesture demos other scenes show right away â€” this scene has no visual
 // gesture demo, so tapCircle stands in for it. GMB Hint Standard v1: this
 // is teaching, not a hint, so it plays once immediately and is separate
 // from the 10s/18s/26s idle-hint ladder below (no more 3.5s mid-delay).
 // ========================================
 useEffect(() => {
 const canPlayTapHint =
 sceneState.gamePhase === 'ganeshaTree' &&
 sceneState.placedGaneshaMembers.length === 0 &&
!sceneState.showFunFactModal &&
!sceneState.flippedMember &&
!sceneState.isSequencePlaying;

 if (!canPlayTapHint) return undefined;

 setGaneshaTapVoComplete(false);
 tapCircleTimerRef.current = setTimeout(() => {
 playVoice('tapCircle', () => setGaneshaTapVoComplete(true));
 tapCircleTimerRef.current = null;
 }, 150);

 return () => {
 if (tapCircleTimerRef.current) {
 clearTimeout(tapCircleTimerRef.current);
 tapCircleTimerRef.current = null;
 }
 };
 }, [
 sceneState.gamePhase,
 sceneState.placedGaneshaMembers.length,
 sceneState.showFunFactModal,
 sceneState.flippedMember,
 sceneState.isSequencePlaying
 ]);

 // ========================================
 // REPEAT TAP HINT FLOW (Tree): hint -> hint-strong -> final
 // VO plays only on level 1, matching other scenes.
 // ========================================
 const repeatTapHintTimerRef = useRef(null);

 useEffect(() => {
 if (repeatTapHintTimerRef.current) {
 clearTimeout(repeatTapHintTimerRef.current);
 repeatTapHintTimerRef.current = null;
 }
 treeIdleHintTimersRef.current.forEach(id => clearTimeout(id));
 treeIdleHintTimersRef.current = [];
 setTreeIdleHintLevel(0);

 const placedCount = sceneState.placedGaneshaMembers.length;
 const shouldPlayRepeatHint =
 sceneState.gamePhase === 'ganeshaTree' &&
 (placedCount === 0 || placedCount === 1 || placedCount === 2 || placedCount === 3) &&
 (placedCount !== 0 || ganeshaTapVoComplete) &&
!sceneState.showFunFactModal &&
!sceneState.flippedMember &&
!sceneState.isSequencePlaying;

 if (shouldPlayRepeatHint) {
 const level1Timer = setTimeout(() => {
 setTreeIdleHintLevel(1);

 // Level 3's 8s gap counts from when the level 2 VO finishes speaking,
 // not from the moment the level 2 timer fires â€” otherwise level 3
 // could land while (or right on top of) that line still talking.
 const armLevel3 = () => {
 const level3Timer = setTimeout(() => {
 setTreeIdleHintLevel(3);
 }, IDLE_HINT_STEP_MS);
 treeIdleHintTimersRef.current.push(level3Timer);
 };

 const level2Timer = setTimeout(() => {
 setTreeIdleHintLevel(2);
 stopVoice();
 playVoice('tapCircle', armLevel3); // VO only on level 2
 }, IDLE_HINT_STEP_MS);
 treeIdleHintTimersRef.current.push(level2Timer);
 }, IDLE_HINT_FIRST_DELAY_MS);

 treeIdleHintTimersRef.current = [level1Timer];
 }

 return () => {
 if (repeatTapHintTimerRef.current) {
 clearTimeout(repeatTapHintTimerRef.current);
 repeatTapHintTimerRef.current = null;
 }
 treeIdleHintTimersRef.current.forEach(id => clearTimeout(id));
 treeIdleHintTimersRef.current = [];
 setTreeIdleHintLevel(0);
 };
 }, [sceneState.placedGaneshaMembers.length, sceneState.gamePhase, sceneState.showFunFactModal, sceneState.flippedMember, sceneState.isSequencePlaying, ganeshaTapVoComplete]);

 // ========================================
 // CHILD PHASE: immediate entry VO (0-150ms), then ONE repeat at 10s if the
 // child hasn't started. This is a personal/reflection phase â€” no 10/18/26
 // ladder, no glow on the family choices. Just: ask once, wait, ask again,
 // stop.
 // ========================================
 useEffect(() => {
 if (sceneState.gamePhase !== 'childInput' || sceneState.childFamily.length > 0) {
 setChildStartVoComplete(false);
 return;
 }

 setChildStartVoComplete(false);
 childIdleRepeatPlayedRef.current = false;

 childStartTimerRef.current = scheduleTimeout(() => {
 childStartTimerRef.current = null;

 // Muted: playVoice completes on a silent timer (DECISIONS.md 2026-09-29),
 // so the idle-hint ladder starts after the same delay as with audio.
 playVoice('childStart', () => {
 setChildStartVoComplete(true);
 });
 }, 150);

 return () => {
 cancelTimer(childStartTimerRef);
 };
 }, [sceneState.gamePhase, sceneState.childFamily.length, isAudioOn]);

 useEffect(() => {
 if (childIdleHintTimerRef.current) {
 clearTimeout(childIdleHintTimerRef.current);
 childIdleHintTimerRef.current = null;
 }

 const shouldRun =
 sceneState.gamePhase === 'childInput' &&
 sceneState.childFamily.length === 0 &&
 !sceneState.showNameModal &&
 childStartVoComplete &&
 !childIdleRepeatPlayedRef.current;

 if (!shouldRun) return;

 childIdleHintTimerRef.current = setTimeout(() => {
 childIdleHintTimerRef.current = null;
 if (document.hidden) return;
 childIdleRepeatPlayedRef.current = true;

 if (isAudioOn) {
 playVoice('childStart');
 }
 }, 10000);

 return () => {
 if (childIdleHintTimerRef.current) {
 clearTimeout(childIdleHintTimerRef.current);
 childIdleHintTimerRef.current = null;
 }
 };
 }, [sceneState.gamePhase, sceneState.childFamily.length, sceneState.showNameModal, childStartVoComplete, isAudioOn, tabReturnNonce]);

 // ========================================
 // TRANSITION PHASE: Play transition VO on phase entry
 // ========================================
 useEffect(() => {
 if (sceneState.gamePhase === 'transition') {
 stopVoice();
 stopSpokenVoice();
 scheduleTimeout(() => {
 if (isAudioOn) {
 const transitionScript = getVoiceScript('about-me-hut', 'family-tree', 'transition');
 speakHint(
 transitionScript?.text || "Now let's make your family tree.",
 { age: 7, style: 'child', moment: 'encouragement' }
 );
 }
 setTransitionButtonVisible(true);
 transitionContinueInFlightRef.current = false;
 }, 500);
 }
 }, [sceneState.gamePhase, isAudioOn, stopSpokenVoice, speakHint]);




 // ========================================
 // OLD: Removed childProgressFull logic - now using milestone system in handleAddFamilyMember
 // ========================================

 // ========================================
 // FINAL SCENE: Play final reveal and scene complete VOs
 // ========================================
 const [finalRevealPlayed, setFinalRevealPlayed] = useState(false);
 const completionVoPlayedRef = useRef(false);
 const finalComparisonTimerRef = useRef(null);

 useEffect(() => {
 if (sceneState.gamePhase!== 'sideBySide') {
 setFinalRevealPlayed(false);
 cancelTimer(finalComparisonTimerRef);
 }
 }, [sceneState.gamePhase]);

 // This scene mixes TWO speech sources - useVoiceGuidance's playVoice/stopVoice
 // AND a separate useGaneshaVoice() instance's speakHint/stopSpokenVoice - both
 // ultimately call the shared speechSynthesis.cancel()+speak(). Every speakHint
 // call below is preceded by BOTH stopVoice() and stopSpokenVoice() on purpose -
 // if you add a new speakHint/playVoice call near here, keep that pairing or the
 // two hooks will cut each other off mid-line (see the Modak/Pond VO fix).
 useEffect(() => {
 if (sceneState.gamePhase === 'sideBySide' &&!sceneState.showingCompletionScreen &&!finalRevealPlayed) {
 setFinalRevealPlayed(true);
 stopVoice();
 stopSpokenVoice();
 if (isAudioOn) {
 finalComparisonTimerRef.current = scheduleTimeout(() => {
 speakHint(FINAL_VO.comparison, { age: 7, style: 'child', moment: 'celebration' });
 finalComparisonTimerRef.current = null;
 }, 1400); // lets the Done! glow (audible about 1.5s) fade before the line starts
 }
 }
 // No cleanup that cancels the timer: setFinalRevealPlayed(true) above re-runs this effect, and its
 // cleanup cancelled the 500 ms comparison line every time, so it never played (KNOWN_PITFALLS 4).
 // The effect above cancels it when the child leaves sideBySide; unmount clears all timers.
 }, [sceneState.gamePhase, sceneState.showingCompletionScreen, finalRevealPlayed, isAudioOn, stopVoice, stopSpokenVoice, speakHint]);

 useEffect(() => {
 if (!sceneState.showingCompletionScreen) {
 completionVoPlayedRef.current = false;
 return;
 }
 if (completionVoPlayedRef.current) return;
 completionVoPlayedRef.current = true;
 stopVoice();
 stopSpokenVoice();
 if (isAudioOn) {
 scheduleTimeout(() => {
 if (FINAL_VO.completion) speakHint(FINAL_VO.completion, { age: 7, style: 'child', moment: 'celebration' });
 }, 180);
 }
 }, [sceneState.showingCompletionScreen, isAudioOn, stopVoice, stopSpokenVoice, speakHint]);

 // --- EVENT HANDLERS (Using sceneActions) ---
 const handleStartGame = () => {
 stopVoice();
 stopSpokenVoice(); // Stop Web Speech opening VO immediately on CTA tap
 if (!isAudioOn) setVoiceVolume(0); // Apply audio-off preference when game begins
 startMusic();

 // Transition to game
 sceneActions.updateState({ gamePhase: 'ganeshaTree' });
 };

 const handleClickCircle = (circleId) => {
 // Dismiss resume popup on any circle interaction
 if (showResumePopup) {
 setShowResumePopup(false);
 cancelTimer(resumePopupTimeoutRef);
 }

 if (sceneState.isSequencePlaying) return;
 if (sceneState.flippedMember) return;
 setShowReturnHint(false);
 stopVoice();
 stopSpokenVoice();
 playTap();
 recordInteraction();

 const member = ganeshaFamily.find(m => m.id === circleId);
 if (!member) return;

 // Check if already placed flip card (no VO)
 if (sceneState.placedGaneshaMembers.includes(circleId)) {
 sceneActions.updateState({
 flippedMember: sceneState.flippedMember === circleId? null: circleId,
 tappedMembers: sceneState.tappedMembers.includes(circleId)
? sceneState.tappedMembers
: [...sceneState.tappedMembers, circleId]
 });
 return;
 }

 // Ganesha fills himself automatically after the other three are found.
 if (circleId === 'myself') return;

 const updatedMembers = [
 ...sceneState.placedGaneshaMembers,
 circleId
 ];

 sceneActions.updateState({
 placedGaneshaMembers: updatedMembers,
 justPlacedId: circleId,
 isSequencePlaying: true,
 pendingMemberLine: circleId
 });

 playSparkle(); setPlaceSparkleKey(k => k + 1);
 triggerMiniGesture('thumbsup', 'center', 1100);

 // isSequencePlaying gates the idle-hint ladder (GMB Hint Standard v1) â€”
 // it only clears once BOTH the placement animation and this member's
 // voice line have finished, not on a flat timer alone.
 let voDone = false; // muted lines finish on the hook's silent timer, not instantly
 let animDone = false;
 let finished = false; // chime + clear once: the 4 s failsafe and onEnd both call finishSequence
 const finishSequence = () => {
 if (!voDone || !animDone || finished) return;
 finished = true;
 sceneActions.updateState({
 justPlacedId: null,
 isSequencePlaying: false
 });
 };

 const memberCb = memberLineCallbacks();
 speakHint(member.voiceLine, {
 age: 7,
 style: 'child',
 moment: 'story',
 onError: memberCb.onError,
 onEnd: () => { memberCb.onEnd(); voDone = true; finishSequence(); }
 });
 // Safety net: if the VO's onEnd never fires (speechSynthesis.cancel()
 // race, no TTS engine available, etc.), don't leave the child stuck
 // with isSequencePlaying true and no Continue button forever.
 scheduleTimeout(() => { voDone = true; finishSequence(); }, 4000);

 scheduleTimeout(() => { animDone = true; finishSequence(); }, 1400);
 };

 useEffect(() => {
 if (sceneState.gamePhase !== 'ganeshaTree') return;
 if (sceneState.isSequencePlaying || sceneState.flippedMember) return;
 // Wait for the last member's line to finish. After Continue the resume code replays it first, then this
 // runs: otherwise "And that's me, Ganesha!" cut the replayed line off.
 if (sceneState.pendingMemberLine) return;

 const hasFather = sceneState.placedGaneshaMembers.includes('father');
 const hasMother = sceneState.placedGaneshaMembers.includes('mother');
 const hasBrother = sceneState.placedGaneshaMembers.includes('brother');
 const hasMe = sceneState.placedGaneshaMembers.includes('myself');

 if (!hasFather || !hasMother || !hasBrother || hasMe) return;

 const cancel = scheduleTimeout(() => {
 sceneActions.updateState({
 placedGaneshaMembers: [
 ...sceneState.placedGaneshaMembers,
 'myself'
 ],
 justPlacedId: 'myself',
 isSequencePlaying: true,
 pendingMemberLine: 'myself'
 });

 playSparkle(); setPlaceSparkleKey(k => k + 1);

 let voDone = false; // muted lines finish on the hook's silent timer, not instantly
 let animDone = false;
 let finished = false; // chime + clear once: the 4 s failsafe and onEnd both call finishSequence
 const finishSequence = () => {
 if (!voDone || !animDone || finished) return;
 finished = true;
 sceneActions.updateState({
 justPlacedId: null,
 isSequencePlaying: false
 });
 };

 stopVoice();
 stopSpokenVoice();
 const myselfCb = memberLineCallbacks();
 speakHint(MYSELF_LINE, {
 age: 7,
 style: 'child',
 moment: 'story',
 onError: myselfCb.onError,
 onEnd: () => { myselfCb.onEnd(); voDone = true; finishSequence(); }
 });
 // Safety net: if the VO's onEnd never fires (speechSynthesis.cancel()
 // race, no TTS engine available, etc.), don't leave the child stuck
 // with isSequencePlaying true and no Continue button forever.
 scheduleTimeout(() => { voDone = true; finishSequence(); }, 4000);

 scheduleTimeout(() => { animDone = true; finishSequence(); }, 1400);
 }, 900);

 return () => cancel?.();
 }, [
 sceneState.gamePhase,
 sceneState.placedGaneshaMembers,
 sceneState.isSequencePlaying,
 sceneState.flippedMember,
 sceneState.pendingMemberLine,
 isAudioOn
 ]);

 // `resumed`: Continue after the child tapped Done but left during "You met everyone in my family".
 // The Done tap is saved the moment it happens (ganeshaDoneTapped); the line ending moves the phase
 // to 'transition' (saved instantly), so "left after it finished" is already covered by the phase.
 const handleGaneshaTreeDone = (resumed = false) => {
 if (ganeshaTreeDoneClickedRef.current) return;
 ganeshaTreeDoneClickedRef.current = true;
 stopVoice();
 stopSpokenVoice();
 if (!resumed) { playTap(); setCompleteSparkleKey(k => k + 1); } // visual only: big gold shower on Continue
 sceneActions.checkpoint({ showTreeSparkles: false, showCelebration: null, ganeshaDoneTapped: true });

// Muted: speakHint completes on the hook's silent timer, so the transition
// keeps the same pacing as with audio instead of jumping instantly.
const advancedRef = { current: false };
const proceedToTransition = () => {
if (advancedRef.current) return;
advancedRef.current = true;
ganeshaTreeDoneClickedRef.current = false;
sceneActions.updateState({ gamePhase: 'transition' });
};

 const advanceFailsafe = scheduleTimeout(proceedToTransition, 6000);
 const cancelAdvanceFailsafe = () => {
 if (typeof advanceFailsafe === 'function') advanceFailsafe();
 else clearTimeout(advanceFailsafe);
 };

 let lineCancelled = false;
 const allPlacedScript = getVoiceScript('about-me-hut', 'family-tree', 'allPlaced');
 // A resumed line waits 500 ms: speech at the very first instant after mount is dropped
 // (KNOWN_PITFALLS 2). A fresh tap speaks at once.
 const speakAllPlaced = (text, opts) => {
 if (!resumed) { speakHint(text, opts); return; }
 scheduleTimeout(() => speakHint(text, opts), 500);
 };
 speakAllPlaced(
 allPlacedScript?.text || 'You met everyone in my family.',
 {
 age: 7,
 style: 'child',
 moment: 'celebration',
 // A cancelled/interrupted line is not a finished line, and nothing runs after the scene is
 // left. The 6 s failsafe above still advances a child who stays.
 onEnd: () => {
 if (!aliveRef.current || lineCancelled) return;
 cancelAdvanceFailsafe();
 proceedToTransition();
 },
 onError: (e) => {
 if (e?.error === 'canceled' || e?.error === 'interrupted') { lineCancelled = true; return; }
 if (!aliveRef.current) return;
 cancelAdvanceFailsafe();
 proceedToTransition();
 }
 }
 );
 };

 const proceedToChildInput = () => {
 if (sceneState.gamePhase!== 'transition') return;
 sceneActions.updateState({ gamePhase: 'childInput' });
 scheduleTimeout(() => {
 sceneActions.updateState({ showBottomTray: true });
 setFamilyTrayOpen(true);
 }, 100);
 };

 const handleSelectFamilyType = (type) => {
 // Cancel childStart VO if user taps before 3.5s timer fires
 if (childStartTimerRef.current) {
 cancelTimer(childStartTimerRef);
 }
 stopVoice(); // Stop file-based VO
 stopSpokenVoice(); // Stop Web Speech API VO (idle hints, etc.)
 playTap();
 recordInteraction();

 sceneActions.updateState({
 currentFamilyType: type,
 callName: '',
 showNameModal: true
 });
 // Phone: the right-side tray would sit on top of the name modal (and its X) — clear it.
 setFamilyTrayOpen(false);
 };

 const handleAddFamilyMember = () => {
 if (!sceneState.callName.trim()) return;

 stopVoice();
 playTap();
 recordInteraction();

 const newMember = {
...sceneState.currentFamilyType,
 callName: sceneState.callName.trim() || 'My ' + sceneState.currentFamilyType.label
 };

 const newChildFamily = [...sceneState.childFamily, newMember];
 const memberCount = newChildFamily.length;
 // Visual only: a gold pop for every member added (the big shower is on the Done! button).
 setPlaceSparkleKey(k => k + 1);
 const previousChildFamily = sceneState.childFamily;

 sceneActions.updateState({
 childFamily: newChildFamily,
 showNameModal: false,
 currentFamilyType: null,
 callName: ''
 });
 setFamilyTrayOpen(false);

 // Count members in each row
 const prevRow1Count = previousChildFamily.filter(m => m.row === 1).length; // Grandparents
 const prevRow2Count = previousChildFamily.filter(m => m.row === 2).length; // Parents
 const prevRow3Count = previousChildFamily.filter(m => m.row === 3).length; // Siblings/Pets

 const row1Count = newChildFamily.filter(m => m.row === 1).length; // Grandparents
 const row2Count = newChildFamily.filter(m => m.row === 2).length; // Parents
 const row3Count = newChildFamily.filter(m => m.row === 3).length; // Siblings/Pets

 // Play VOs:
 // - Row completion VO only for the first two rows that become full (dynamic order)
 // - Third row completion does NOT play a row-limit VO
 // - Milestones (including 21 complete) still play
 const playVO = () => {
 // Progress milestones (most kids add ~8 max, 21 is the limit)
 if (memberCount === 1) {
 playVoice('childProgressStart');
 } else if (memberCount === 3) {
 playVoice('childProgressSmall');
 } else if (memberCount === 6) {
 playVoice('childProgressMid');
 } else if (memberCount === 15) {
 playVoice('childProgressNearFull');
 } else if (memberCount === 21) {
 playVoice('childProgressComplete');
 }
 };

 // Delay VO slightly after member is added
 scheduleTimeout(() => {
 playVO();
 }, 800);
 };

 const handleDeleteMember = (index) => {
 const removed = sceneState.childFamily[index];
 const newFamily = sceneState.childFamily.filter((_, i) => i!== index);
 sceneActions.updateState({
 childFamily: newFamily,
 selectedMemberIndex: null
 });
 if (removed) setUndoRemoval({ member: removed, index });
 };

 const handleUndoRemoval = () => {
 if (!undoRemoval) return;
 const restored = [...sceneState.childFamily];
 restored.splice(Math.min(undoRemoval.index, restored.length), 0, undoRemoval.member);
 sceneActions.updateState({ childFamily: restored, selectedMemberIndex: null });
 setUndoRemoval(null);
 };

 return (
 <div
 className={[
 'family-tree-game',
 familyTrayOpen ? 'family-tray-is-open' : ''
 ].filter(Boolean).join(' ')}
 >
 <img src={familyTreeBg} alt="Background" className="tree-background" />

 <ZoneBadgeButton variant="gameplay" zoneId="about-me-hut" onBack={() => {
 stopVoice();
 stopSpokenVoice();
 SimpleSceneManager.clearCurrentScene();
 onNavigate?.('zone-welcome');
 }} />
 {/* [per-scene mute removed 2026-10-09] <AudioToggle variant="gameplay" isAudioOn={isAudioOn} onToggle={handleAudioToggle} /> */}
 <VOReplayButton variant="gameplay" onReplay={replayCurrentVoice} disabled={!isAudioOn} />

 {showVoiceOffPill && (
 <div className="voice-off-pill">
 <span className="voice-off-pill__icon"></span>
 Voice is off Tap to hear story
 </div>
 )}
 <ResumeCountdown value={countdownValue} />

 {/* Mini Gesture (Thumbs Up) on Success */}
 {miniGesture.show && (
 <GaneshaGestureCue
 key={miniGesture.key}
 gestureType={miniGesture.type}
 position={miniGesture.position}
 anchor={miniGesture.anchor}
 size={72}
 />
 )}

 {/* Back to Map Button - Commented out like in Modak */}
 {/* {!sceneState.showingCompletionScreen && (
 <BackToMapButton onNavigate={onNavigate} />
 )} */}

 {/* INTRO PHASE */}
 {sceneState.gamePhase === 'intro' && (
 <>
 <div className="ganesha-tree-wrapper">
 <img src={familyTree} alt="Family Tree" className="tree-overlay intro-tree-overlay" />
 </div>
 <OpeningModal
 zoneId="about-me-hut"
 sceneId="family-tree"
 onStart={() => {
 handleStartGame();
 }}
 characterImg={babyGaneshaImg}
 />
 </>
 )}

 {/* GANESHA'S TREE */}
 {sceneState.gamePhase === 'ganeshaTree' && (
 <>

 <div className="game-header-hud">
 {/* Header instruction commented out - using VO instead */}
 {/* {sceneState.placedGaneshaMembers.length < 2 && (
 <div className="hud-instruction-bubble">
 Tap a circle to meet my family!
 </div>
 )} */}
 {/* Hearts progress row removed per Madhurima â€” clipped at iPad landscape
 and no longer matches the current (non-quiz) tree-building design. */}
 {/* <div className="hud-hearts-row">
 {ganeshaFamily.map((m, i) => (
 <img
 key={i}
 src={purpleHeartIconImg}
 alt=""
 aria-hidden="true"
 className={`heart-icon ${sceneState.placedGaneshaMembers.includes(m.id)? 'filled': ''}`}
 />
 ))}
 </div> */}
 </div>

 <div className="tree-and-circles-wrapper">
 <img src={familyTree} alt="Family Tree" className="tree-overlay ganesha-tree-overlay" />

 {(() => {
 return ganeshaFamily.map(member => (
 <div
 key={member.id}
 className={[
 'circle-spot-with-label',
 `family-tree-member--${member.id}`,
 sceneState.isSequencePlaying? 'blocked': '',
 member.id === 'myself' && !sceneState.placedGaneshaMembers.includes('myself')? 'self-waiting': ''
 ].filter(Boolean).join(' ')}
 style={{ pointerEvents: 'none' }}
 >
 {!sceneState.placedGaneshaMembers.includes(member.id)? (
 <div className="tap-hitbox" aria-hidden="true">
 <div
 style={{ pointerEvents: 'auto', ...HIT_ZONE_OVERLAY }}
 onClick={() => {
 if (member.id !== 'myself' || sceneState.placedGaneshaMembers.includes('myself')) {
 handleClickCircle(member.id);
 }
 }}
 className={[
 'empty-circle',
 'tap-circle',
 member.id !== 'myself' && treeIdleHintLevel === 1? 'tree-hint-attention': '',
 member.id !== 'myself' && treeIdleHintLevel === 2? 'tree-hint-reminder': '',
 member.id !== 'myself' && treeIdleHintLevel >= 3? 'tree-hint-final': ''
 ].filter(Boolean).join(' ')}>
 </div>
 </div>
 ): (
 <div
 className={`placed-deity ${sceneState.justPlacedId === member.id? 'just-placed-glow': ''}`}
 style={{ pointerEvents: 'auto', borderRadius: '50%', ...HIT_ZONE_OVERLAY }}
 data-gmb-press=""
 onClick={() => handleClickCircle(member.id)}
 >
 <div className="deity-front">
 <div className="deity-circle">
 <img src={getPlacedDeityImage(member.id).image} alt="Deity" className="deity-image" />
 </div>
 {/* Tap hint commented out
 {!sceneState.tappedMembers.includes(member.id) && (
 <div className="tap-to-learn"> Tap!</div>
 )}
 */}
 </div>
 </div>
 )}
 <div className="circle-label">
 {sceneState.placedGaneshaMembers.includes(member.id)
? member.name
: member.role}
 </div>
 </div>
 ));
 })()}
 </div>

 {sceneState.placedGaneshaMembers.length === ganeshaFamily.length &&!sceneState.showFunFactModal &&!sceneState.isSequencePlaying && (
 <ProfilePillBtn
 label="Continue"
 onClick={() => handleGaneshaTreeDone()}
 // Not disabled during the all-placed sparkle: the "Tap Continue" line plays then, and the tap itself clears
 // the sparkle. handleGaneshaTreeDone ignores a second tap (ganeshaTreeDoneClickedRef).
 className="tree-done-btn done-btn-pulse"
 style={getProfilePillBtnStyle('about-me-hut')}
 fullWidth={false}
 />
 )}
 </>
 )}

 {/* SPARKLE LAYER */}
 <div className={`tree-sparkle-layer ${sceneState.showTreeSparkles? 'active': ''}`}>
 {sceneState.showTreeSparkles && (
 <AboutMeSparkle preset="big" />
 )}
 {placeSparkleKey > 0 && <AboutMeSparkle key={`place-${placeSparkleKey}`} preset="burst" />}
 {completeSparkleKey > 0 && <AboutMeSparkle key={`complete-${completeSparkleKey}`} preset="big" />}
 </div>

 {/* BIG FLIP CARD OVERLAY */}
 {sceneState.flippedMember && (
 <div className="flip-card-overlay" onClick={() => {
 sceneActions.updateState({ flippedMember: null });
 }}>
 <div className="flip-card-big" onClick={(e) => {
 // Phone: tapping the card closes it too (bubbles to the overlay); other sizes keep X / outside-tap.
 if (!window.matchMedia(PHONE_LANDSCAPE_QUERY).matches) e.stopPropagation();
 }}>
 <CloseButton
 className="flip-card-close"
 onClose={() => {
 sceneActions.updateState({ flippedMember: null });
 }}
 />
 <div className="flip-card-deity">
 <img src={getPlacedDeityImage(sceneState.flippedMember).image} alt="Deity" />
 </div>
 <div className="flip-card-content">
 <h3 className="flip-card-title">{ganeshaFamily.find(m => m.id === sceneState.flippedMember)?.flipTitle}</h3>
 <p className="flip-card-fact">{ganeshaFamily.find(m => m.id === sceneState.flippedMember)?.funFact}</p>
 </div>
 <div className="flip-card-hint">Tap anywhere to close</div>
 </div>
 </div>
 )}

 {/* TRANSITION PHASE */}
 {sceneState.gamePhase === 'transition' && (
 <div className="transition-modal-simple">
 <img src={babyGaneshaImg} alt="Ganesha" className="transition-ganesha-float" />
 <div className="transition-card-simple">
 <h2 className="transition-title">Your Turn!</h2>
 <p className="transition-text">
 Show me your family!
 </p>
 <VOGatedButton
 visible={transitionButtonVisible}
 className="continue-btn-simple done-btn-pulse profile-cta-btn-unified profile-cta-btn-md"
 style={getProfilePillBtnStyle('about-me-hut')}
 onClick={() => {
 if (transitionContinueInFlightRef.current) return;
 transitionContinueInFlightRef.current = true;
 playSfx('tap');
 setTransitionButtonVisible(false);

 stopVoice();
 stopSpokenVoice();
 proceedToChildInput();
 }}
 >
 <span className="profile-cta-btn-text">Continue</span>
 </VOGatedButton>
 </div>
 </div>
 )}

 {/* CHILD'S FAMILY INPUT */}
 {sceneState.gamePhase === 'childInput' && (
 <>
 <img src={familyTree} alt="Family Tree" className="tree-overlay child-tree-overlay" />

 {/* Header instruction commented out - using VO instead */}
 {/* {sceneState.childFamily.length < 3 && (
 <div className="instruction-text"><p> "Tap someone to add to your tree!"!</p></div>
 )} */}
 {sceneState.childFamily.length > 0 && (
 <div className="tray-hint-text">Tap a member to remove</div>
 )}

 <button
 type="button"
 className="family-tray-toggle"
 data-family-tray-ui="true"
 aria-label={familyTrayOpen ? 'Close family choices' : 'Open family choices'}
 aria-expanded={familyTrayOpen}
 onClick={() => setFamilyTrayOpen(open => !open)}
 >
 <span className="family-tray-toggle__visual" aria-hidden="true">
 <img src={familyIconImg} alt="" />
 </span>
 </button>

 {/* Tree Display */}
 <div className="child-family-tree" onClick={() => sceneActions.updateState({ selectedMemberIndex: null })}>
 {[1, 2, 3].map(rowNum => (
 <div key={rowNum} className={`family-row row-${rowNum}`}>
 {getFamilyByRow(rowNum).map((member, idx) => {
 const actualIdx = sceneState.childFamily.findIndex(m => m === member);
 const isSelected = sceneState.selectedMemberIndex === actualIdx;
 return (
 <div key={idx} className="tree-member-small">
 <div
 className={`member-avatar-small ${isSelected? 'selected-mode': ''}`}
 data-gmb-press=""
 style={{ background: member.color, position: 'relative', cursor: 'pointer', overflow: 'hidden', ...(SHOW_HIT_ZONES ? { outline: '3px dashed #E91E63' } : null) }}
 onClick={(e) => {
 e.stopPropagation();
 // Dismiss resume popup on any member interaction
 if (showResumePopup) {
 setShowResumePopup(false);
 cancelTimer(resumePopupTimeoutRef);
 }
 sceneActions.updateState({ selectedMemberIndex: isSelected? null: actualIdx });
 }}
 >
 <img src={member.image} alt={member.label} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1px' }} />
 </div>
 <div className="member-name-small">{member.callName}</div>
 </div>
 );
 })}
 </div>
 ))}
 </div>

 {sceneState.selectedMemberIndex !== null && sceneState.selectedMemberIndex !== undefined && sceneState.childFamily[sceneState.selectedMemberIndex] && (
 <button
 type="button"
 className="remove-member-pill"
 style={SHOW_HIT_ZONES ? { outline: '3px dashed #1565C0', background: 'rgba(21, 101, 192, 0.2)' } : undefined}
 onClick={(e) => {
 e.stopPropagation();
 playTap();
 handleDeleteMember(sceneState.selectedMemberIndex);
 }}
 >
 Remove {sceneState.childFamily[sceneState.selectedMemberIndex].callName}
 </button>
 )}

 {undoRemoval && (
 <div className="removed-undo-toast" role="status">
 <span>Removed {undoRemoval.member.callName}</span>
 <button type="button" className="removed-undo-btn" onClick={handleUndoRemoval}>Undo</button>
 </div>
 )}

 {/* BOTTOM TRAY (Centered & Padded) */}
 <div
 className={[
 'bottom-member-tray',
 sceneState.showBottomTray ? 'tray-visible' : '',
 familyTrayOpen ? 'phone-tray-open' : ''
 ].filter(Boolean).join(' ')}
 data-family-tray-ui="true"
 style={{
 justifyContent: 'center',
 paddingLeft: '20px',
 paddingRight: '20px'
 }}
 >
 {/* DONE BUTTON — attached to tray, centered above the family choices */}
 {sceneState.childFamily.length >= 1 && (
 <button
 className={`tray-done-btn profile-cta-btn-unified ${sceneState.childFamily.length >= 21? 'tray-done-btn-attention': ''}`}
 style={getProfilePillBtnStyle('about-me-hut')}
 onClick={() => {
 // Dismiss resume popup on any action
 if (showResumePopup) {
 setShowResumePopup(false);
 cancelTimer(resumePopupTimeoutRef);
 }
 playGlow();
 setCompleteSparkleKey(k => k + 1); // visual only: big gold shower on Done!
 sceneActions.updateState({ gamePhase: 'sideBySide' });
 }}
 >
 <span className="profile-cta-btn-text">
 <span className="tray-done-main">Done!</span>
 </span>
 </button>
 )}

 {familyMemberTypes.map(type => {
 // Count members in this type's row
 const rowCount = sceneState.childFamily.filter(m => m.row === type.row).length;
 const isRowFull = rowCount >= 7;

 return (
 <button
 key={type.id}
 className="member-card"
 onClick={() => {
 // Dismiss resume popup on any member selection
 if (showResumePopup) {
 setShowResumePopup(false);
 cancelTimer(resumePopupTimeoutRef);
 }
!isRowFull && handleSelectFamilyType(type);
 }}
 disabled={isRowFull}
 style={{
 borderColor: type.color,
 opacity: isRowFull? 0.4: 1,
 cursor: isRowFull? 'not-allowed': 'pointer',
 ...HIT_ZONE_OVERLAY
 }}
 >
 <div className="member-card-icon-wrap">
 <img src={type.image} alt={type.label} className="member-card-icon" />
 </div>
 <div className="member-card-label">{type.label}</div>
 </button>
 );
 })}
 </div>

 {/* Name Input Modal */}
 {sceneState.showNameModal && sceneState.currentFamilyType && (
 <div className="modal-overlay">
 <div className="name-input-modal" style={kbStyle}>
<CloseButton className="modal-close-btn" onClose={() => {
// Dismiss resume popup on any action
if (showResumePopup) {
setShowResumePopup(false);
cancelTimer(resumePopupTimeoutRef);
}
stopVoice(); // Stop VO when modal closes
sceneActions.updateState({ showNameModal: false });
// Phone: hand the child back to the family choices they just left.
if (window.matchMedia(PHONE_LANDSCAPE_QUERY).matches) setFamilyTrayOpen(true);
}} />
 <div className="modal-emoji-large" style={{ width: '100px', height: '100px', margin: '0 auto 15px' }}>
 <img src={sceneState.currentFamilyType.image} alt={sceneState.currentFamilyType.label} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
 </div>
 <h2 className="modal-question">
 {getNamePromptQuestion(sceneState.currentFamilyType.id, sceneState.currentFamilyType.label)}
 </h2>
 <div className="input-with-voice">
 <input
 type="text"
 className="name-input"
 placeholder={getNamePromptPlaceholder(sceneState.currentFamilyType.id)}
 value={sceneState.callName}
 onChange={(e) => {
 sceneActions.updateState({ callName: e.target.value });
 }}
 onKeyDown={(e) => {
 if (e.key === 'Enter' && sceneState.callName.trim()) {
 e.preventDefault();
 handleAddFamilyMember();
 }
 }}
 autoFocus={!window.matchMedia(PHONE_LANDSCAPE_QUERY).matches}
 />
 </div>
 <button className="submit-name-btn" onClick={handleAddFamilyMember} disabled={!sceneState.callName.trim()}>
 Add to Tree!
 </button>
 </div>
 </div>
 )}
 </>
 )}

 {/* SIDE BY SIDE (Magical Reveal) */}
 {sceneState.gamePhase === 'sideBySide' &&!sceneState.showingCompletionScreen && (
 <div className="side-by-side-screen">
 <AboutMeSparkle persist />

 <h1 className="reveal-title">Our Families!</h1>
 <p className="reveal-subtitle">Every family has its own story.</p>

 <div className="two-trees-container">
 {/* LEFT CARD: Ganesha */}
              <div className="tree-column slide-in-left">
                <div className="tree-card-header">
                  <div className="tree-card-avatar tree-card-avatar--ganesha">
                    <img
                      src={babyGaneshaImg}
                      alt="Ganesha icon"
                    />
                  </div>
                  <h3 className="tree-heading">Ganesha's Family</h3>
                </div>
                <p className="tree-location">Mount Kailash</p>
                <div className="tree-visual">
 <img src={familyTree} alt="Tree" className="reveal-tree-img" />
 {ganeshaFamily.map(member => {
 const deity = getPlacedDeityImage(member.id);
 return (
 <div key={member.id} className={`tree-member-mini ganesha-comparison-icon family-tree-member--${member.id}`}>
 <div className="mini-image ganesha-comparison-img">
 <img src={deity.image} alt={deity.name} className="ganesha-comparison-photo" />
 </div>
 <p className="mini-name ganesha-comparison-label">{deity.name}</p>
 </div>
 );
 })}
 </div>
 </div>

 {/* RIGHT CARD: Your Family */}
 <div className="tree-column slide-in-right">
 <div className="tree-card-header">
 <div className={[
 'tree-card-avatar',
 'tree-card-avatar--profile',
 (activeProfile?.icon || activeProfile?.profileIcon || profileAvatarImage) ? 'has-profile-image' : ''
 ].filter(Boolean).join(' ')}>
 {activeProfile?.icon? (
 <img src={activeProfile.icon} alt="Profile" />
 ): activeProfile?.profileIcon? (
 <img src={activeProfile.profileIcon} alt="Profile" />
 ): profileAvatarImage? (
 <img src={profileAvatarImage} alt={profileDisplayName} />
 ): (
 profileAvatar
 )}
 </div>
 <h3 className="tree-heading">{profileDisplayName}'s Family</h3>
 </div>
 <p className="tree-location">Your Home</p>

 <div className="tree-visual" data-member-count={sceneState.childFamily.length}>
 <img src={familyTree} alt="Tree" className="reveal-tree-img" />
 {[1, 2, 3].map(rowNum => (
 <div key={rowNum} className={`reveal-row reveal-row-${rowNum}`}>
 {getFamilyByRow(rowNum).map((member, idx) => (
 <div key={idx} className="reveal-member">
 <div className="reveal-avatar" style={{ background: member.color, padding: '5px' }}>
 <img src={member.image} alt={member.label} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
 </div>
 <div className="reveal-name">{member.callName}</div>
 </div>
 ))}
 </div>
 ))}
 </div>
 </div>
 </div>

 <div className="action-buttons">
 <ProfilePillBtn
 label="Continue"
 className="family-tree-end-game-btn"
 style={getProfilePillBtnStyle('about-me-hut')}
 fullWidth={false}
 onClick={() => {
   playTap();
   SimpleSceneManager.clearCurrentScene();
   sceneActions.updateState({ showingCompletionScreen: true, completed: true, stars: 3 });
   const profileId = GameStateManager.getCurrentProfile()?.id;
   if (profileId) {
     ProgressManager.updateSceneCompletion(profileId, 'about-me-hut', 'family-tree', { completed: true, stars: 3 });
   }
 }}
 />
 </div>
 </div>
 )}

 {/* Resume pill: only when the voice is off, ~2 s, no counters (the voice line + the tree show progress) */}
 {showResumePill && (
 <div style={{
 position: 'fixed',
 top: '14px',
 left: '50%',
 transform: 'translateX(-50%)',
 background: 'rgba(255, 248, 231, 0.96)',
 color: '#795548',
 padding: '8px 18px',
 borderRadius: '999px',
 boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
 zIndex: 9999,
 fontSize: '14px',
 fontWeight: 'bold',
 fontFamily: "'Nunito', sans-serif",
 textAlign: 'center',
 maxWidth: '80%',
 pointerEvents: 'none'
 }}>
 Welcome back — keep building your tree.
 </div>
 )}

 {/* Completion Modal */}
 {sceneState.showingCompletionScreen && (
 <SceneCompletionCelebration
 sharedShell
 show={sceneState.showingCompletionScreen}
 zoneId="about-me-hut"
 sceneName="Our Families"
 completionTitle={completionModalContent?.title}
 completionSubtitle={completionModalContent?.subtitle}
 childName="Family Star"
 sceneId="family-tree"
 isFinalScene={false}
 discoveredSymbols={completionIcons}
 symbolImages={{
 home: homeIconImg,
 heart: heartIconImg,
 family: familyIconImg
 }}
 nextSceneName="Our Favorite Things"
 completionData={{
 completed: true,
 stars: 3,
 childFamily: sceneState.childFamily || []
 }}
 onContinue={() => {
 stopVoice();
 stopSpokenVoice();
 if (playTap) playTap();
 SimpleSceneManager.setCurrentScene('about-me-hut', 'favorite-food', false, false);
 if (onNavigate) onNavigate('favorite-food');
 else if (onComplete) onComplete();
 }}
 onReplay={() => {
 resumeSpeechTokenRef.current += 1;
 if (playTap) playTap();
 SimpleSceneManager.setCurrentScene('about-me-hut', 'family-tree', false, false);
 stopVoice();
 stopSpokenVoice();
 sceneActions.updateState({
 gamePhase: 'intro',
 placedGaneshaMembers: [],
 ganeshaDoneTapped: false,
 pendingMemberLine: null,
 tappedMembers: [],
 childFamily: [],
 showBottomTray: false,
 stars: 0,
 completed: false,
 justPlacedId: null,
 showFunFactModal: null,
 flippedMember: null,
 showTreeSparkles: false,
 showCelebration: null,
 isSequencePlaying: false,
 showNameModal: false,
 currentFamilyType: null,
 callName: '',
 selectedMemberIndex: null,
 showingCompletionScreen: false
 });
 ganeshaTreeDoneClickedRef.current = false;
 allPlacedSequenceStartedRef.current = false;
 setTransitionButtonVisible(false);
 setFinalRevealPlayed(false);
 }}
 onExploreZones={() => {
 if (playTap) playTap();
 SimpleSceneManager.clearCurrentScene();
 if (onNavigate) onNavigate('zone-welcome');
 else if (onBack) onBack();
 }}
 onHome={() => {
 if (playTap) playTap();
 SimpleSceneManager.clearCurrentScene();
 if (onNavigate) onNavigate('home');
 }}
 />
 )}
 </div>
 );
};

export default FamilyTreeGame;
