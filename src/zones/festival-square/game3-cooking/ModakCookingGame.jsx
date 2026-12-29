import React, { useState, useEffect, useRef } from 'react';
import OpeningModal from '../../shared/components/OpeningModal.jsx';
import './ModakCookingGame.css';
import { getZoneTheme } from '../../../lib/config/ZoneThemes';
import { getOpeningModal } from '../../../lib/config/content/openingModals';
import { getCompletionModal } from '../../../lib/config/content';

// Import scene management components
import SceneManager from '../../../lib/components/scenes/SceneManager';
import useSceneReset from '../../../lib/hooks/useSceneReset';
import { getSceneResetConfig } from '../../../lib/config/SceneResetConfigs';

// Import completion component
import SceneCompletionCelebration from "../../../lib/components/celebration/SceneCompletionCelebration";
import ZoneBadgeButton from '../../../lib/components/navigation/ZoneBadgeButton';
import useVoiceGuidance from '../../../lib/hooks/useVoiceGuidance';
import useResumeCountdown from '../../../lib/hooks/useResumeCountdown';
import ResumeCountdown from '../../../lib/components/feedback/ResumeCountdown';
import ProgressManager from '../../../lib/services/ProgressManager';
import GameStateManager from '../../../lib/services/GameStateManager';

// Import assets
import cookingBg from './assets/images/pastel-cooking-bg.webp';
// Cooking pictures
import ganeshaImg from './assets/images/v2/ganesha.webp';
import ganeshaHappyImg from './assets/images/v2/ganeshaHappy.webp';
import mouseImg from './assets/images/v2/mouse.webp';
import arrowCircleImg from './assets/images/v2/arrowCircle.webp';
import arrowSideImg from './assets/images/v2/arrowSide.webp';
import bowlEmptyImg from './assets/images/v2/bowlEmpty.webp';
import bowlCoconutImg from './assets/images/v2/bowlCoconut.webp';
import bowlCoconutJaggeryImg from './assets/images/v2/bowlCoconutJaggery.webp';
import bowlFillingImg from './assets/images/v2/bowlFilling.webp';
import bowlFlourImg from './assets/images/v2/bowlFlour.webp';
import bowlBatterImg from './assets/images/v2/bowlBatter.webp';
import bowlDoughImg from './assets/images/v2/bowlDough.webp';
import doughBallImg from './assets/images/v2/doughBall.webp';
import mouldOpenImg from './assets/images/v2/mouldOpen.webp';
import mouldDoughImg from './assets/images/v2/mouldDough.webp';
import mouldFilledImg from './assets/images/v2/mouldFilled.webp';
import mouldClosedImg from './assets/images/v2/mouldClosed.webp';
import modakImg from './assets/images/v2/modak.webp';
import steamerImg from './assets/images/v2/steamer.webp';
import steamerFullImg from './assets/images/v2/steamerFull.webp';
import steamerLidImg from './assets/images/v2/steamerLid.webp';
import jaggeryBowl from './assets/images/jaggery-bowl.png';
import graterImg from './assets/images/v2/grater.webp';
import coconutHalfImg from './assets/images/v2/coconutHalf.webp';
import useCookingGesture from './useCookingGesture';
import { sfx } from '../../../lib/audio/sfx';

import ganeshaChef from './assets/images/ganesha-chef.png';
import spoon from './assets/images/spoon.png';
import cookingBadge from './assets/images/cooking-badge.png';
import recipeIcon from '../assets/images/icons/recipe-icon.png';
import cookIcon from '../assets/images/icons/cook-icon.png';
import serveIcon from '../assets/images/icons/serve-icon.png';

import stepIconMix from './assets/images/step-icon-mix.png';
import stepIconDough from './assets/images/step-icon-dough.png';
import stepIconShape from './assets/images/step-icon-shape.png';
import stepIconSteam from './assets/images/step-icon-steam.png';
import waterPot from './assets/images/water-pot.png';
import steamEffect from './assets/images/steam-effect.png';

// Game steps
const STEPS = {
  INTRODUCTION: 'introduction',
  MIX_FILLING: 'mix_filling',
  MAKE_DOUGH: 'make_dough',
  SHAPE_DOUGH: 'shape_dough',
  STEAM_MODAKS: 'steam_modaks',
  COMPLETE: 'complete'
};

// Step configuration
const STEP_CONFIG = [
  {
    id: STEPS.MIX_FILLING,
    icon: stepIconMix,
    title: 'Mix Filling',
    actions: ['Grate Coconut', 'Add Jaggery', 'Stir Mixture']
  },
  {
    id: STEPS.MAKE_DOUGH,
    icon: stepIconDough,
    title: 'Make Dough',
    actions: ['Add Rice Flour', 'Pour Water', 'Stir Dough', 'Make a Ball']
  },
  {
    id: STEPS.SHAPE_DOUGH,
    icon: stepIconShape,
    title: 'Use the Mould',
    actions: ['Add Dough', 'Add Filling', 'Close Mould', 'Open Mould']
  },
  {
    id: STEPS.STEAM_MODAKS,
    icon: stepIconSteam,
    title: 'Steam Cook',
    actions: ['Add to Steamer', 'Close Lid', 'Wait for Steam']
  }
];



// Puffs rise while the modaks steam. Popping them is just for fun; the timer runs either way.
const SteamPuffs = () => {
  const [popped, setPopped] = useState({});
  const pop = (i) => {
    sfx.play('tap');
    setPopped(p => ({ ...p, [i]: (p[i] || 0) + 1 }));
  };
  return (
    <div className="cook-puffs">
      {[0, 1, 2, 3].map(i => (
        <button key={`${i}-${popped[i] || 0}`} type="button" aria-label="Pop the steam"
          className={`cook-puff cook-puff-${i}`} onPointerDown={() => pop(i)}>
          <span />
        </button>
      ))}
    </div>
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

const OFFERINGS = 3;
const TOTAL_STARS = 12;
const GRATES = 4;
const POUR_TAP = 34; // a single tap still pours a third
const STEAM_SECONDS = 8;

const INITIAL_STATE = {
  // Main phase
  currentStep: STEPS.INTRODUCTION,
  currentAction: 0,
  completedSteps: [],
  stars: 0,
  gameStartTime: Date.now(),
  completed: false,
  showDoneButton: false,
  offeredCount: 0,
  welcomeShown: false,

  // Sub-states for each phase
  mixingState: {
    coconutAdded: false,
    grateCount: 0,
    jaggeryAdded: false,
    stirred: false,
    stirCount: 0
  },
  doughState: {
    flourAdded: false,
    waterAdded: false,
    waterLevel: 0,
    mixed: false,
    mixCount: 0,
    rubCount: 0,
    balled: false
  },
  shapingState: {
    doughPlaced: false,
    filled: false,
    closed: false,
    shaped: false
  },
  steamingState: {
    inSteamer: false,
    lidClosed: false,
    steamed: false,
    timeLeft: STEAM_SECONDS,
    steamingStartedAt: null
  },

  // UI states
  showStepComplete: false,
  completedStepInfo: null
};

const ModakCookingGame = ({ onComplete, onNavigate, zoneId = 'festival-square', sceneId = 'game3' }) => {
  return (
    <ErrorBoundary>
      <SceneManager
        zoneId={zoneId}
        sceneId={sceneId}
        initialState={INITIAL_STATE}
      >
        {({ sceneState, sceneActions, isReload }) => (!sceneState || !sceneActions) ? (
          <div className="loading">Loading...</div>
        ) : (
          <ModakCookingGameContent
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

const ModakCookingGameContent = ({ sceneState, sceneActions, isReload, onComplete, onNavigate, zoneId, sceneId }) => {
  // ── T08/T09: visibility + idle timer infrastructure ──────────────────────────
  const { startIdleTimer, stopIdleTimer, setCurrentPhase } = useVoiceGuidance(
    zoneId, sceneId, { enableMusic: false, idleTimeout: 20 }
  );
  useEffect(() => { startIdleTimer(); return () => stopIdleTimer(); }, [startIdleTimer, stopIdleTimer]);
  useEffect(() => { setCurrentPhase(sceneState?.phase ?? null); }, [sceneState?.phase, setCurrentPhase]);

  const { resetScene: resetSharedScene } = useSceneReset(sceneActions, 'festival-square', 'game3', getSceneResetConfig('game3'));
  const completionModalContent = getCompletionModal('festival-square', 'game3');
  const completionIcons = ['recipe-icon', 'cook-icon', 'serve-icon'];

  // Local UI state (non-persisted)
  const [activeElement, setActiveElement] = useState(null);
  // Spam-tap guard: refs update synchronously, so rapid double-taps in the
  // same frame are blocked even before React state commits.
  const inputLockRef = useRef(false);
  const lockInput = (ms) => {
    inputLockRef.current = true;
    setTimeout(() => { inputLockRef.current = false; }, ms);
  };
  const [showSparkles, setShowSparkles] = useState(false);
  const [showSceneCompletion, setShowSceneCompletion] = useState(false);
  const [showMouseCelebration, setShowMouseCelebration] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const { countdownValue } = useResumeCountdown(3);
  const gesture = useCookingGesture();
  const [showResumePopup, setShowResumePopup] = useState(false);
  const [resumeMessage, setResumeMessage] = useState('');

  // Local mirrors of sceneState (for UI reactivity)
  const [mixingState, setMixingState] = useState(sceneState.mixingState);
  const [doughState, setDoughState] = useState(sceneState.doughState);
  const [shapingState, setShapingState] = useState(sceneState.shapingState);
  const [steamingState, setSteamingState] = useState(sceneState.steamingState);

  // Helper mouse state
  const [helperState, setHelperState] = useState({
    visible: false,
    position: { x: 0, y: 0 },
    message: '',
    celebrating: false
  });

  const timeoutsRef = useRef([]);
  const reloadHandledRef = useRef(false);

  // Safe timeout function
  const safeSetTimeout = (callback, delay) => {
    const id = setTimeout(callback, delay);
    timeoutsRef.current.push(id);
    return id;
  };

  // NEW: Update helper mouse position and message
  const updateHelper = (elementId, message, celebrate = false) => {
    const element = document.getElementById(elementId);
    if (element) {
      const rect = element.getBoundingClientRect();
      setHelperState({
        visible: true,
        position: {
          x: rect.left + rect.width / 2,
          y: rect.top - 60
        },
        message: message,
        celebrating: celebrate
      });
    }
  };

  const hideHelper = () => {
    setHelperState({
      visible: false,
      position: { x: 0, y: 0 },
      message: '',
      celebrating: false
    });
  };

  const showStepCompletion = (stepId) => {
    const stepIndex = STEP_CONFIG.findIndex(s => s.id === stepId);
    if (stepIndex !== -1) {
      const stepInfo = STEP_CONFIG[stepIndex];
      sceneActions.updateState({
        showStepComplete: true,
        completedStepInfo: {
          number: stepIndex + 1,
          title: stepInfo.title,
          icon: stepInfo.icon
        }
      });
      hideHelper();

      safeSetTimeout(() => {
        sceneActions.updateState({
          showStepComplete: false,
          completedStepInfo: null
        });
      }, 3000);
    }
  };

  // ==================== RELOAD HANDLING ====================
  useEffect(() => {
    if (!isReload || reloadHandledRef.current) return;

    console.log('🔄 RELOAD DETECTED - Resuming from phase:', sceneState.currentStep);
    reloadHandledRef.current = true;

    const phase = sceneState.currentStep;

    // INTRODUCTION: Show modal (auto-displays)
    if (phase === STEPS.INTRODUCTION) {
      return;
    }

    // COMPLETION: Show completion screen
    if (phase === STEPS.COMPLETE && sceneState.completed) {
      setShowSceneCompletion(true);
      return;
    }

    // Restore step completion overlay if it was showing
    if (sceneState.showStepComplete && sceneState.completedStepInfo) {
      // Skip overlay, move to next phase
      const currentIndex = STEP_CONFIG.findIndex(s => s.id === phase);
      if (currentIndex < STEP_CONFIG.length - 1) {
        sceneActions.updateState({
          currentStep: STEP_CONFIG[currentIndex + 1].id,
          showStepComplete: false
        });
      }
      return;
    }

    // Restore local state from sceneState
    setMixingState(sceneState.mixingState);
    setDoughState(sceneState.doughState);
    setShapingState(sceneState.shapingState);
    setSteamingState(sceneState.steamingState);

    // Phase-specific resume logic
    let message = "";

    switch (phase) {
      case STEPS.MIX_FILLING:
        if (!sceneState.mixingState.stirred) {
          if (!sceneState.mixingState.coconutAdded) {
            message = "🥥 Grate up and down!";
          } else if (!sceneState.mixingState.jaggeryAdded) {
            message = "🍯 Add jaggery next!";
          } else {
            message = `🔄 Stir in circles ${sceneState.mixingState.stirCount}/3`;
          }
        }
        break;

      case STEPS.MAKE_DOUGH:
        if (!sceneState.doughState.mixed) {
          if (!sceneState.doughState.flourAdded) {
            message = "🌾 Add rice flour!";
          } else if (!sceneState.doughState.waterAdded) {
            message = "💧 Press and hold to pour!";
          } else {
            message = `🔄 Mix in circles ${sceneState.doughState.mixCount}/3`;
          }
        } else if (!sceneState.doughState.balled) {
          message = "↔️ Rub side to side!";
        }
        break;

      case STEPS.SHAPE_DOUGH:
        if (!sceneState.shapingState.shaped) {
          if (!sceneState.shapingState.doughPlaced) {
            message = "👆 Put dough in the mould!";
          } else if (!sceneState.shapingState.filled) {
            message = "🥥 Add the filling!";
          } else if (!sceneState.shapingState.closed) {
            message = "👆 Swipe to close!";
          } else {
            message = "✨ Pull it open!";
          }
        }
        break;

      case STEPS.STEAM_MODAKS:
        if (!sceneState.steamingState.steamed) {
          if (!sceneState.steamingState.inSteamer) {
            message = "👆 Place in steamer!";
          } else if (!sceneState.steamingState.lidClosed) {
            message = "🎩 Close the lid!";
          } else {
            message = "♨️ Pop the steam!";
          }
        }
        break;

      case STEPS.COMPLETE:
        if (sceneState.showDoneButton) {
          message = "🙏 Offer the modaks to Ganesha!";
        }
        break;
    }

    // Show resume popup
    if (message) {
      setResumeMessage(message);
      setShowResumePopup(true);
      safeSetTimeout(() => setShowResumePopup(false), 5000);
    }

    // Mark welcome as shown after first interaction
    if (!sceneState.welcomeShown && phase !== STEPS.INTRODUCTION) {
      sceneActions.updateState({ welcomeShown: true });
    }

  }, [isReload, sceneState.currentStep]);

  // Update helper based on game state
  useEffect(() => {
    if (sceneState.currentStep === STEPS.INTRODUCTION) {
      hideHelper();
      return;
    }

    switch (sceneState.currentStep) {
      case STEPS.MIX_FILLING:
        if (!mixingState.coconutAdded) {
          updateHelper('coconut-bowl', '🥥 Grate up and down!');
        } else if (!mixingState.jaggeryAdded) {
          updateHelper('jaggery-bowl', '🍯 Add jaggery!');
        } else if (!mixingState.stirred) {
          updateHelper('spoon-tool', `🔄 Stir in circles ${mixingState.stirCount}/3`);
        } else {
          hideHelper();
        }
        break;

      case STEPS.MAKE_DOUGH:
        if (!doughState.flourAdded) {
          updateHelper('rice-bowl', '🌾 Add flour!');
        } else if (!doughState.waterAdded) {
          updateHelper('water-pot', '💧 Press and hold to pour!');
        } else if (!doughState.mixed) {
          updateHelper('spoon-tool', `🔄 Mix in circles ${doughState.mixCount}/3`);
        } else if (!doughState.balled) {
          updateHelper('dough-bowl', '↔️ Rub side to side!');
        } else {
          hideHelper();
        }
        break;

      case STEPS.SHAPE_DOUGH:
        if (!shapingState.doughPlaced) {
          updateHelper('dough-ball', '👆 Dough in the mould!');
        } else if (!shapingState.filled) {
          updateHelper('coconut-jaggery-filling', '🥥 Add filling!');
        } else if (!shapingState.closed) {
          updateHelper('modak-mould', '👆 Swipe to close!');
        } else if (!shapingState.shaped) {
          updateHelper('modak-mould', '✨ Pull it open!');
        } else {
          hideHelper();
        }
        break;

      case STEPS.STEAM_MODAKS:
        if (!steamingState.inSteamer) {
          updateHelper('sealed-modak', '👆 Into steamer!');
        } else if (!steamingState.lidClosed) {
          updateHelper('steamer-lid', '🎩 Close lid!');
        } else {
          hideHelper();
        }
        break;

      default:
        hideHelper();
    }
  }, [sceneState.currentStep, mixingState, doughState, shapingState, steamingState]);

  // Handle interactions with celebration
  const handleGrate = () => {
    if (inputLockRef.current) return;
    if (!mixingState.coconutAdded) {
      const grateCount = (mixingState.grateCount || 0) + 1;
      lockInput(grateCount >= GRATES ? 500 : 150);
      sfx.play('tap');
      if (grateCount < GRATES) {
        const next = { ...mixingState, grateCount };
        setMixingState(next);
        sceneActions.updateState({ mixingState: next });
        return;
      }
      const newMixingState = { ...mixingState, grateCount, coconutAdded: true };
      setMixingState(newMixingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      // ✅ SYNC TO SCENEMANAGER
      sceneActions.updateState({
        mixingState: newMixingState,
        stars: sceneState.stars + 1
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);
    }
  };

  const handleJaggeryClick = () => {
    if (inputLockRef.current) return;
    if (mixingState.coconutAdded && !mixingState.jaggeryAdded) {
      lockInput(400);
      const newMixingState = { ...mixingState, jaggeryAdded: true };
      setMixingState(newMixingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      sceneActions.updateState({
        mixingState: newMixingState,
        stars: sceneState.stars + 1
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);
    }
  };

  const handleStirClick = () => {
    if (inputLockRef.current) return;
    if (mixingState.coconutAdded && mixingState.jaggeryAdded && !mixingState.stirred) {
      const newStirCount = mixingState.stirCount + 1;
      lockInput(newStirCount >= 3 ? 3500 : 350);
      const newMixingState = { ...mixingState, stirCount: newStirCount };
      setMixingState(newMixingState);

      sceneActions.updateState({
        mixingState: newMixingState
      });

      if (newStirCount >= 3) {
        const finalMixingState = { ...newMixingState, stirred: true };
        setMixingState(finalMixingState);
        setHelperState(prev => ({ ...prev, celebrating: true }));

        safeSetTimeout(() => {
          setHelperState(prev => ({ ...prev, celebrating: false }));

          sceneActions.updateState({
            mixingState: finalMixingState,
            stars: sceneState.stars + 1,
            completedSteps: [...sceneState.completedSteps, STEPS.MIX_FILLING]
          });

          // Show step completion
          showStepCompletion(STEPS.MIX_FILLING);

          // Move to next step after celebration
          safeSetTimeout(() => {
            sceneActions.updateState({ currentStep: STEPS.MAKE_DOUGH });
          }, 3000);
        }, 500);
      } else {
        setHelperState(prev => ({ ...prev, celebrating: true }));
        safeSetTimeout(() => {
          setHelperState(prev => ({ ...prev, celebrating: false }));
        }, 300);
      }
    }
  };

  const handleFlourClick = () => {
    if (inputLockRef.current) return;
    if (!doughState.flourAdded) {
      lockInput(400);
      const newDoughState = { ...doughState, flourAdded: true };
      setDoughState(newDoughState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      sceneActions.updateState({
        doughState: newDoughState,
        stars: sceneState.stars + 1
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);
    }
  };

  // Press and hold to pour. Letting go keeps what is in the bowl; it stops at the line.
  const pourRef = useRef({ timer: null, level: doughState.waterLevel || 0, start: 0 });
  const [waterLevel, setWaterLevel] = useState(doughState.waterLevel || 0);
  const canPour = doughState.flourAdded && !doughState.waterAdded;
  const stopTimer = () => { clearInterval(pourRef.current.timer); pourRef.current.timer = null; };
  useEffect(() => stopTimer, [sceneState.currentStep]);
  const addWater = (amount) => {
    const level = Math.min(100, pourRef.current.level + amount);
    pourRef.current.level = level;
    setWaterLevel(level);
    if (level >= 100) { stopTimer(); finishPour(); }
  };
  const startPour = (e) => {
    if (!canPour || inputLockRef.current || pourRef.current.timer) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) { /* synthetic pointer */ }
    sfx.play('tap');
    pourRef.current.start = pourRef.current.level;
    pourRef.current.timer = setInterval(() => addWater(5), 80);
  };
  const stopPour = () => {
    if (!pourRef.current.timer) return;
    stopTimer();
    const poured = pourRef.current.level - pourRef.current.start;
    if (poured < POUR_TAP) addWater(POUR_TAP - poured);
    if (pourRef.current.level < 100) {
      const next = { ...doughState, waterLevel: pourRef.current.level };
      setDoughState(next);
      sceneActions.updateState({ doughState: next });
    }
  };

  const finishPour = () => {
    if (canPour) {
      lockInput(400);
      sfx.play('tap');
      const newDoughState = { ...doughState, waterAdded: true, waterLevel: 100 };
      setDoughState(newDoughState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      sceneActions.updateState({
        doughState: newDoughState,
        stars: sceneState.stars + 1
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);
    }
  };

  const handleDoughMixClick = () => {
    if (inputLockRef.current) return;
    if (doughState.flourAdded && doughState.waterAdded && !doughState.mixed) {
      const newMixCount = doughState.mixCount + 1;
      lockInput(newMixCount >= 3 ? 3500 : 350);
      const newDoughState = { ...doughState, mixCount: newMixCount };
      setDoughState(newDoughState);

      sceneActions.updateState({
        doughState: newDoughState
      });

      if (newMixCount >= 3) {
        const finalDoughState = { ...newDoughState, mixed: true };
        setDoughState(finalDoughState);
        sfx.play('tap');
        sceneActions.updateState({ doughState: finalDoughState, stars: sceneState.stars + 1 });
        lockInput(500);
      } else {
        setHelperState(prev => ({ ...prev, celebrating: true }));
        safeSetTimeout(() => {
          setHelperState(prev => ({ ...prev, celebrating: false }));
        }, 300);
      }
    }
  };

  const finishStep = (stepId, nextStep, patch) => {
    setHelperState(prev => ({ ...prev, celebrating: true }));
    safeSetTimeout(() => {
      setHelperState(prev => ({ ...prev, celebrating: false }));
      sceneActions.updateState({
        ...patch,
        stars: sceneState.stars + 1,
        completedSteps: [...sceneState.completedSteps, stepId]
      });
      showStepCompletion(stepId);
      safeSetTimeout(() => sceneActions.updateState({ currentStep: nextStep }), 3000);
    }, 500);
  };

  const handleRub = () => {
    if (inputLockRef.current) return;
    if (!doughState.mixed || doughState.balled) return;
    const rubCount = (doughState.rubCount || 0) + 1;
    lockInput(rubCount >= 3 ? 3500 : 200);
    sfx.play('tap');
    const next = { ...doughState, rubCount, balled: rubCount >= 3 };
    setDoughState(next);
    sceneActions.updateState({ doughState: next });
    if (next.balled) finishStep(STEPS.MAKE_DOUGH, STEPS.SHAPE_DOUGH, { doughState: next });
  };

  const updateMould = (change) => {
    const next = { ...shapingState, ...change };
    setShapingState(next);
    sfx.play('tap');
    return next;
  };

  const handleDoughPlaceClick = () => {
    if (inputLockRef.current || shapingState.doughPlaced) return;
    lockInput(500);
    sceneActions.updateState({ shapingState: updateMould({ doughPlaced: true }), stars: sceneState.stars + 1 });
  };

  const handleFillingClick = () => {
    if (inputLockRef.current || !shapingState.doughPlaced || shapingState.filled) return;
    lockInput(500);
    sceneActions.updateState({ shapingState: updateMould({ filled: true }), stars: sceneState.stars + 1 });
  };

  const handleCloseMould = () => {
    if (inputLockRef.current || !shapingState.filled || shapingState.closed) return;
    lockInput(800);
    sceneActions.updateState({ shapingState: updateMould({ closed: true }) });
  };

  const handleOpenMould = () => {
    if (inputLockRef.current || !shapingState.closed || shapingState.shaped) return;
    lockInput(4500);
    const next = updateMould({ shaped: true });
    sceneActions.updateState({ shapingState: next });
    finishStep(STEPS.SHAPE_DOUGH, STEPS.STEAM_MODAKS, { shapingState: next });
  };

  const handleSteamerPlaceClick = () => {
    if (inputLockRef.current) return;
    if (!steamingState.inSteamer) {
      lockInput(400);
      const newSteamingState = { ...steamingState, inSteamer: true };
      setSteamingState(newSteamingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      sceneActions.updateState({
        steamingState: newSteamingState,
        stars: sceneState.stars + 1
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);
    }
  };

  const handleLidClick = () => {
    if (inputLockRef.current) return;
    if (steamingState.inSteamer && !steamingState.lidClosed) {
      lockInput(1000);
      const newSteamingState = { ...steamingState, lidClosed: true, steamingStartedAt: Date.now() };
      setSteamingState(newSteamingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      sceneActions.updateState({
        steamingState: newSteamingState
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);

    }
  };

  // Steaming: the only timer. Time left comes from the saved start time, so a
  // reload carries on where it was (or finishes at once if the time has passed).
  const { lidClosed, steamed, steamingStartedAt } = sceneState.steamingState;
  useEffect(() => {
    if (sceneState.currentStep !== STEPS.STEAM_MODAKS || !lidClosed || steamed) return;
    const startedAt = steamingStartedAt || Date.now();
    let interval = null;
    const tick = () => {
      const timeLeft = Math.max(0, Math.ceil(STEAM_SECONDS - (Date.now() - startedAt) / 1000));
      if (timeLeft > 0) {
        setSteamingState(prev => ({ ...prev, inSteamer: true, lidClosed: true, timeLeft }));
        return;
      }
      clearInterval(interval);
      const done = { ...sceneState.steamingState, steamed: true, timeLeft: 0 };
      setSteamingState(done);
      sceneActions.updateState({
        stars: sceneState.stars + 1,
        completedSteps: [...sceneState.completedSteps, STEPS.STEAM_MODAKS],
        currentStep: STEPS.COMPLETE,
        showDoneButton: true,
        steamingState: done
      });
    };
    interval = setInterval(tick, 250);
    tick();
    return () => clearInterval(interval);
  }, [sceneState.currentStep, lidClosed, steamed, steamingStartedAt]);

  // Start Over / Play Again: the shared reset only clears common flags, not the cooking steps.
  const resetScene = () => {
    stopTimer();
    pourRef.current.level = 0;
    setWaterLevel(0);
    timeoutsRef.current.forEach(id => clearTimeout(id));
    timeoutsRef.current = [];
    inputLockRef.current = false;
    gesture.reset();
    hideHelper();
    setShowSparkles(false);
    setShowMouseCelebration(false);
    setIsShaking(false);
    setActiveElement(null);
    resetSharedScene();
    sceneActions.updateState(INITIAL_STATE);
    setMixingState(INITIAL_STATE.mixingState);
    setDoughState(INITIAL_STATE.doughState);
    setShapingState(INITIAL_STATE.shapingState);
    setSteamingState(INITIAL_STATE.steamingState);
    setShowSceneCompletion(false);
    setShowResumePopup(false);
  };

  const offeredCount = sceneState.offeredCount || 0;
  const offerModak = () => {
    if (inputLockRef.current || offeredCount >= OFFERINGS) return;
    lockInput(500);
    sfx.play(offeredCount + 1 === OFFERINGS ? 'celebration' : 'tap');
    sceneActions.updateState({ offeredCount: offeredCount + 1 });
  };

  const completeGame = () => {
    sceneActions.updateState({ completed: true });
    const profileId = localStorage.getItem('activeProfileId');
    if (profileId) {
      const result = { completed: true, stars: sceneState.stars || TOTAL_STARS };
      ProgressManager.updateSceneCompletion(profileId, 'festival-square', 'game3', result);
      GameStateManager.saveGameState('festival-square', 'game3', result);
    }
    setShowSceneCompletion(true);
  };

  const beginCooking = () => {
    sceneActions.updateState({
      currentStep: STEPS.MIX_FILLING,
      welcomeShown: true
    });
  };

  // A game saved in the old five-step flow restarts the mould step
  useEffect(() => {
    if (sceneState.currentStep !== 'fill_close') return;
    setShapingState(INITIAL_STATE.shapingState);
    sceneActions.updateState({ currentStep: STEPS.SHAPE_DOUGH, shapingState: INITIAL_STATE.shapingState });
  }, [sceneState.currentStep]);

  // Taps and drags from one step never carry into the next
  useEffect(() => { gesture.reset(); }, [sceneState.currentStep]);

  // Cleanup
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(id => clearTimeout(id));
      reloadHandledRef.current = false;
    };
  }, []);

  return (
    <div className="modak-cooking-container">
      {/* Background */}
      <div className="cooking-background" style={{ backgroundImage: `url(${cookingBg})` }} />

      <ZoneBadgeButton variant="gameplay" zoneId="festival-square" onBack={() => onNavigate?.('zone-welcome')} />

      {/* Progress Board - ICONS ONLY */}
      <div className="progress-board">
        <div className="steps-container">
          {STEP_CONFIG.map((step, index) => (
            <div
              key={step.id}
              className={`step-icon ${sceneState.currentStep === step.id ? 'active' : ''
                } ${sceneState.completedSteps.includes(step.id) ? 'completed' : ''
                }`}
            >
              <img src={step.icon} alt={step.title} />
              <div className="step-number">{index + 1}</div>
            </div>
          ))}
        </div>
      </div>

      {/* HELPER MOUSE - Single guide */}
      {helperState.visible && (
        <div
          className={`floating-helper ${helperState.celebrating ? 'celebrating' : ''}`}
          style={{
            position: 'fixed',
            left: `${helperState.position.x}px`,
            top: `${helperState.position.y}px`,
            transform: 'translate(-50%, -100%)',
            zIndex: 150
          }}
        >
          <div className="helper-bubble">
            {helperState.message}
          </div>
          <img src={mouseImg} alt="Helper" className="helper-mouse-img" />
        </div>
      )}

      {/* STEP COMPLETION CELEBRATION */}
      {sceneState.showStepComplete && sceneState.completedStepInfo && (
        <div className="step-completion-overlay">
          <div className="step-completion-card">
            <div className="step-complete-icon">
              <img src={sceneState.completedStepInfo.icon} alt={sceneState.completedStepInfo.title} />
            </div>
            <div className="step-complete-text">
              Step {sceneState.completedStepInfo.number} - Completed
            </div>
            <div className="step-complete-message">Great Job!</div>
          </div>
        </div>
      )}

      {/* RESUME POPUP */}
      {showResumePopup && (
        <div style={{
          position: 'fixed', top: '20%', left: '50%', transform: 'translateX(-50%)',
          background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
          padding: '30px 50px', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
          zIndex: 9999, fontFamily: 'Baloo 2, cursive', fontSize: '28px', fontWeight: 'bold',
          color: '#5D2E0F', textAlign: 'center', maxWidth: '80%', border: '4px solid #FF8C00'
        }}>
          {resumeMessage}
        </div>
      )}


      {/* Opening Modal - Replaces Introduction Scene */}
      {sceneState.currentStep === STEPS.INTRODUCTION && (
        <OpeningModal
          zoneId={zoneId}
          sceneId={sceneId}
          onStart={beginCooking}
          characterImg={ganeshaChef}
          showButton={true}
        />
      )}

      {/* STEP 1: MIX FILLING */}
      {sceneState.currentStep === STEPS.MIX_FILLING && (
        <div className="step-area mixing-area">
          <div className="work-surface">
            {/* Coconut Bowl */}
            <button
              type="button"
              aria-label="Grate coconut"
              id="coconut-bowl"
              className={`clickable-item cook-grate ${!mixingState.coconutAdded ? 'available' : 'used'}`}
              {...gesture('grate', handleGrate)}
            >
              <div className="golden-circle" />
              <img src={graterImg} alt="Grater" draggable="false" />
              <img src={coconutHalfImg} alt="Coconut" draggable="false" className="cook-coconut" />
              {!mixingState.coconutAdded && (
                <span className="cook-dots">
                  {Array.from({ length: GRATES }, (_, n) => <i key={n} className={n < (mixingState.grateCount || 0) ? 'on' : ''} />)}
                </span>
              )}
            </button>

            {/* Mixing Bowl */}
            <div className="main-mixing-bowl">
              <img
                src={
                  mixingState.stirred ? bowlFillingImg :
                    mixingState.jaggeryAdded ? bowlCoconutJaggeryImg :
                      mixingState.coconutAdded ? bowlCoconutImg :
                        bowlEmptyImg
                }
                alt="Mixing Bowl"
              />
            </div>

            {/* Jaggery Bowl */}
            <button
              type="button"
              aria-label="Jaggery"
              id="jaggery-bowl"
              className={`clickable-item ${mixingState.coconutAdded && !mixingState.jaggeryAdded ? 'available' : mixingState.jaggeryAdded ? 'used' : 'inactive'}`}
              onClick={handleJaggeryClick}
            >
              <div className="golden-circle" />
              <img src={jaggeryBowl} alt="Jaggery" />
            </button>

            {/* Spoon */}
            <button
              type="button"
              aria-label="Spoon"
              id="spoon-tool"
              className={`clickable-item spoon-item ${mixingState.coconutAdded && mixingState.jaggeryAdded && !mixingState.stirred ? 'available' : 'inactive'}`}
              {...gesture('circle', handleStirClick)}
            >
              <div className="golden-circle" />
              <img src={spoon} alt="Spoon" />
              {mixingState.coconutAdded && mixingState.jaggeryAdded && !mixingState.stirred && <img src={arrowCircleImg} alt="" className="cook-hint spin" />}
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: MAKE DOUGH */}
      {sceneState.currentStep === STEPS.MAKE_DOUGH && (
        <div className="step-area dough-area">
          <div className="work-surface">
            {/* Rice Bowl */}
            <button
              type="button"
              aria-label="Rice Flour"
              id="rice-bowl"
              className={`clickable-item ${!doughState.flourAdded ? 'available' : 'used'}`}
              onClick={handleFlourClick}
            >
              <div className="golden-circle" />
              <img src={bowlFlourImg} alt="Rice Flour" />
            </button>

            {/* Dough Bowl: rub side to side to make the ball */}
            <div
              id="dough-bowl"
              className={`dough-bowl-area ${doughState.mixed && !doughState.balled ? 'available clickable-item' : ''}`}
              {...gesture('rub', handleRub)}
              role="button"
              tabIndex={0}
              aria-label="Dough Bowl"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleRub(); }}
            >
              <img
                src={
                  doughState.balled ? bowlDoughImg :
                    doughState.waterAdded ? bowlBatterImg :
                      doughState.flourAdded ? bowlFlourImg :
                        bowlEmptyImg
                }
                alt="Dough Bowl"
              />
              {doughState.mixed && !doughState.balled && <img src={arrowSideImg} alt="" className="cook-hint slide" />}
            </div>

            {/* Water Pot */}
            <button
              type="button"
              aria-label="Water"
              id="water-pot"
              className={`clickable-item ${doughState.flourAdded && !doughState.waterAdded ? 'available' : doughState.waterAdded ? 'used' : 'inactive'}`}
              onPointerDown={startPour}
              onPointerUp={stopPour}
              onPointerCancel={stopPour}
              onLostPointerCapture={stopPour}
              onContextMenu={(e) => e.preventDefault()}
              onClick={(e) => { if (e.detail === 0 && canPour) addWater(100); }}
            >
              <div className="golden-circle" />
              <img src={waterPot} alt="Water" draggable="false" className={waterLevel > 0 && canPour ? 'cook-tilt' : ''} />
              {canPour && (
                <span className="cook-meter" aria-hidden="true"><i style={{ height: `${waterLevel}%` }} /></span>
              )}
            </button>

            {/* Spoon */}
            <button
              type="button"
              aria-label="Spoon"
              id="spoon-tool"
              className={`clickable-item spoon-item ${doughState.flourAdded && doughState.waterAdded && !doughState.mixed ? 'available' : 'inactive'}`}
              {...gesture('circle', handleDoughMixClick)}
            >
              <div className="golden-circle" />
              <img src={spoon} alt="Spoon" />
              {doughState.flourAdded && doughState.waterAdded && !doughState.mixed && <img src={arrowCircleImg} alt="" className="cook-hint spin" />}
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: MOULD */}
      {sceneState.currentStep === STEPS.SHAPE_DOUGH && (
        <div className="step-area shaping-area">
          <div className="work-surface">
            {!shapingState.doughPlaced && (
            <button type="button" aria-label="Dough Ball" id="dough-ball" className={`clickable-item available`} onClick={handleDoughPlaceClick}>
              <div className="golden-circle" />
              <img src={doughBallImg} alt="Dough Ball" />
            </button>
            )}

            <div
              id="modak-mould"
              className={`cook-mould ${shapingState.filled && !shapingState.shaped ? 'available clickable-item' : ''}`}
              role="button"
              tabIndex={0}
              aria-label="Mould"
              {...gesture('swipe', shapingState.closed ? handleOpenMould : handleCloseMould)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') (shapingState.closed ? handleOpenMould : handleCloseMould)(); }}
            >
              {shapingState.shaped ? (
                <>
                  <img src={modakImg} alt="Modak" className="cook-pop" draggable="false" />
                  <img src={mouldClosedImg} alt="" className="cook-half left" draggable="false" />
                  <img src={mouldClosedImg} alt="" className="cook-half right" draggable="false" />
                </>
              ) : (
                <img
                  draggable="false"
                  src={
                    shapingState.closed ? mouldClosedImg :
                      shapingState.filled ? mouldFilledImg :
                        shapingState.doughPlaced ? mouldDoughImg :
                          mouldOpenImg
                  }
                  alt="Mould"
                />
              )}
            </div>

            {shapingState.doughPlaced && !shapingState.filled && (
            <button type="button" aria-label="Filling" id="coconut-jaggery-filling" className={`clickable-item available`} onClick={handleFillingClick}>
              <div className="golden-circle" />
              <img src={bowlFillingImg} alt="Filling" />
            </button>
            )}
          </div>
        </div>
      )}

      {/* STEP 5: STEAM */}
      {sceneState.currentStep === STEPS.STEAM_MODAKS && (
        <div className="step-area steaming-area">
          <div className="work-surface">
            {/* Sealed Modak */}
            {!steamingState.inSteamer && (
              <button
                type="button"
                aria-label="Modak"
                id="sealed-modak"
                className="clickable-item available"
                onClick={handleSteamerPlaceClick}
              >
                <div className="golden-circle" />
                <img src={modakImg} alt="Modak" />
              </button>
            )}

            {steamingState.lidClosed && !steamingState.steamed && <SteamPuffs />}

            {/* Steamer */}
            <div className="steamer-setup">
              <img
                src={steamingState.lidClosed ? steamerLidImg : steamingState.inSteamer ? steamerFullImg : steamerImg}
                alt="Steamer"
              />

              {steamingState.lidClosed && (
                <>
                  {!steamingState.steamed && (
                    <div className="steam-timer">
                      ⏱️ {steamingState.timeLeft}s
                    </div>
                  )}
                  {steamingState.steamed && (
                    <img src={steamEffect} alt="Steam" className="steam-animation" />
                  )}
                </>
              )}
            </div>

            {/* Lid */}
            {steamingState.inSteamer && !steamingState.lidClosed && (
              <button
                type="button"
                aria-label="Lid"
                id="steamer-lid"
                className="clickable-item available"
                onClick={handleLidClick}
              >
                <div className="golden-circle" />
                <img src={steamerLidImg} alt="Lid" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* COMPLETE */}
      {sceneState.currentStep === STEPS.COMPLETE && (
        <div className="completion-area">
          <div className="cook-offer">
            <img src={offeredCount ? ganeshaHappyImg : ganeshaImg} alt="Ganesha" className={`cook-offer-ganesha ${offeredCount ? 'happy' : ''}`} key={offeredCount} />
            <p className="cook-offer-text" aria-live="polite">
              {offeredCount >= OFFERINGS ? 'Ganesha loves your modaks!'
                : offeredCount ? `${offeredCount} ${offeredCount === 1 ? 'modak' : 'modaks'} for Ganesha`
                : 'Tap each modak to offer it to Ganesha'}
            </p>
            <div className="cook-offer-plate">
              {Array.from({ length: OFFERINGS }, (_, n) => (
                <button key={n} type="button" className="cook-offer-modak" aria-label="Offer a modak"
                  style={{ visibility: n < offeredCount ? 'hidden' : 'visible' }} onClick={offerModak}>
                  <img src={modakImg} alt="" />
                </button>
              ))}
            </div>
          </div>

          {sceneState.showDoneButton && offeredCount >= OFFERINGS && (
            <button className="done-cooking-button" onClick={completeGame}>
              🎉 All Done!
            </button>
          )}
        </div>
      )}

      {/* Start Over Button */}
      <button type="button" className="start-over-button" onClick={() => resetScene()}>
        <span>🔄</span>
        <span>Start Over</span>
      </button>


      <ResumeCountdown value={countdownValue} />

      {/* Festival Square Completion */}
      {showSceneCompletion && (
        <SceneCompletionCelebration
          show={showSceneCompletion}
          zoneId="festival-square"
          sceneId="game3"
          sceneName="Modak Mastery"
          completionTitle={completionModalContent?.title}
          completionSubtitle={completionModalContent?.subtitle}
          discoveredSymbols={completionIcons}
          symbolImages={{
            'recipe-icon': recipeIcon,
            'cook-icon': cookIcon,
            'serve-icon': serveIcon
          }}
          starsEarned={sceneState.stars}
          totalStars={TOTAL_STARS}
          nextSceneName="Mandap Decoration"
          childName="little chef"
          completionData={{
            completed: true,
            stars: sceneState.stars || TOTAL_STARS
          }}
          onContinue={() => {
            console.log('MODAK CONTINUE: Going to next game');
            setTimeout(() => {
              onNavigate?.('scene-complete-continue');
            }, 100);
          }}
          onReplay={() => {
            console.log('MODAK REPLAY: Play Again');
            resetScene();
            setShowSceneCompletion(false);
          }}
          onBackToMap={() => {
            console.log('MODAK MAP: Back to Festival Square');
            if (onNavigate) {
              onNavigate('zone-welcome');
            }
          }}
          onHome={() => {
            if (onNavigate) {
              onNavigate('home');
            }
          }}
        />
      )}

    </div>
  );
};

export default ModakCookingGame;
