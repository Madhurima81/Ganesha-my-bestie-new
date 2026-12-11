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
import GamePauseMenu from '../components/GamePauseMenu';
import ZoneBadgeButton from '../../../lib/components/navigation/ZoneBadgeButton';
import useAudioPreference from '../../../lib/hooks/useAudioPreference';
import useVoiceGuidance from '../../../lib/hooks/useVoiceGuidance';
import useResumeCountdown from '../../../lib/hooks/useResumeCountdown';
import ResumeCountdown from '../../../lib/components/feedback/ResumeCountdown';
import ProgressManager from '../../../lib/services/ProgressManager';
import GameStateManager from '../../../lib/services/GameStateManager';

// Import assets
import cookingBg from './assets/images/cooking-bg.png';
import brassMixingBowlEmpty from './assets/images/brass-mixing-bowl-empty.png';
import brassMixingBowlCoconut from './assets/images/brass-mixing-bowl-coconut.png';
import brassMixingBowlCoconutJaggery from './assets/images/brass-mixing-bowl-coconut-jaggery.png';
import brassMixingBowlAllIngredients from './assets/images/brass-mixing-bowl-all-ingredients.png';
import coconutBowl from './assets/images/coconut-bowl.png';
import jaggeryBowl from './assets/images/jaggery-bowl.png';
import riceBowl from './assets/images/rice-bowl.png';
import perfectModakDough from './assets/images/perfect-modak-dough.png';
import woodenMold from './assets/images/wooden-mold.png';
import doughPortion from './assets/images/dough-portion.png';
import shapedModak from './assets/images/shaped-modak.png';
import perfectModak from './assets/images/perfect-modak.png';
import steamerLid from './assets/images/steamer-lid.png';
import cookedModak from './assets/images/cooked-modak.png';
import useCookingGesture from './useCookingGesture';
import plainModak from '../../symbol-mountain/scenes/modak/assets/images/modak-1.png';
import { sfx } from '../../../lib/audio/sfx';

import ganeshaChef from './assets/images/ganesha-chef.png';
import spoon from './assets/images/spoon.png';
import cookingBadge from './assets/images/cooking-badge.png';
import recipeIcon from '../assets/images/icons/recipe-icon.png';
import cookIcon from '../assets/images/icons/cook-icon.png';
import serveIcon from '../assets/images/icons/serve-icon.png';

// Import additional new assets for enhanced progressions
import brassBowlWithFlour from './assets/images/brass-bowl-with-flour.png';
import brassBowlFlourWater from './assets/images/brass-bowl-flour-water.png';
import doughBall from './assets/images/dough-ball.png';
import flatDough from './assets/images/flat-dough.png';
import doughCup from './assets/images/dough-cup.png';
import coconutJaggeryFilling from './assets/images/coconut-jaggery-filling.png';
import cupWithFilling from './assets/images/cup-with-filling.png';
import sealedModak from './assets/images/sealed-modak.png';
import emptyBrassSteamer from './assets/images/empty-brass-steamer.png';
import steamerWithModak from './assets/images/steamer-with-modak.png';
import steamEffect from './assets/images/steam-effect.png';
import mouseWithModak from './assets/images/mouse-with-modak.png';
import modaksOnPlate from './assets/images/modaks-on-plate.png';
import stepIconMix from './assets/images/step-icon-mix.png';
import stepIconDough from './assets/images/step-icon-dough.png';
import stepIconShape from './assets/images/step-icon-shape.png';
import stepIconFill from './assets/images/step-icon-fill.png';
import stepIconSteam from './assets/images/step-icon-steam.png';
import waterPot from './assets/images/water-pot.png';
import rollingMat from './assets/images/rolling-mat.png';
import helperMouse from './assets/images/helper-mouse.png';

// Game steps
const STEPS = {
  INTRODUCTION: 'introduction',
  MIX_FILLING: 'mix_filling',
  MAKE_DOUGH: 'make_dough',
  SHAPE_DOUGH: 'shape_dough',
  FILL_CLOSE: 'fill_close',
  STEAM_MODAKS: 'steam_modaks',
  COMPLETE: 'complete'
};

// Step configuration
const STEP_CONFIG = [
  {
    id: STEPS.MIX_FILLING,
    icon: stepIconMix,
    title: 'Mix Filling',
    actions: ['Add Coconut', 'Add Jaggery', 'Stir Mixture']
  },
  {
    id: STEPS.MAKE_DOUGH,
    icon: stepIconDough,
    title: 'Make Dough',
    actions: ['Add Rice Flour', 'Add Water', 'Mix Dough']
  },
  {
    id: STEPS.SHAPE_DOUGH,
    icon: stepIconShape,
    title: 'Shape Dough',
    actions: ['Place Dough', 'Flatten Dough', 'Shape Cup']
  },
  {
    id: STEPS.FILL_CLOSE,
    icon: stepIconFill,
    title: 'Fill & Close',
    actions: ['Add Filling', 'Seal Edges']
  },
  {
    id: STEPS.STEAM_MODAKS,
    icon: stepIconSteam,
    title: 'Steam Cook',
    actions: ['Add to Steamer', 'Close Lid', 'Wait for Steam']
  }
];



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

const OFFERINGS = 5;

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
    jaggeryAdded: false,
    stirred: false,
    stirCount: 0
  },
  doughState: {
    flourAdded: false,
    waterAdded: false,
    mixed: false,
    mixCount: 0
  },
  shapingState: {
    doughPlaced: false,
    flattened: false,
    shaped: false
  },
  fillingState: {
    filled: false,
    sealed: false
  },
  steamingState: {
    inSteamer: false,
    lidClosed: false,
    steamed: false,
    timeLeft: 8,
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
        {({ sceneState, sceneActions, isReload }) => (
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
  if (!sceneState || !sceneActions) return <div className="loading">Loading...</div>;

  const { isAudioOn, toggleAudio } = useAudioPreference();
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
  const [showPauseMenu, setShowPauseMenu] = useState(false);
  const { countdownValue } = useResumeCountdown(3);
  const gesture = useCookingGesture();
  const [showResumePopup, setShowResumePopup] = useState(false);
  const [resumeMessage, setResumeMessage] = useState('');

  // Local mirrors of sceneState (for UI reactivity)
  const [mixingState, setMixingState] = useState(sceneState.mixingState);
  const [doughState, setDoughState] = useState(sceneState.doughState);
  const [shapingState, setShapingState] = useState(sceneState.shapingState);
  const [fillingState, setFillingState] = useState(sceneState.fillingState);
  const [steamingState, setSteamingState] = useState(sceneState.steamingState);

  // Helper mouse state
  const [helperState, setHelperState] = useState({
    visible: false,
    position: { x: 0, y: 0 },
    message: '',
    celebrating: false
  });

  const timeoutsRef = useRef([]);
  const steamTimerRef = useRef(null);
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
    setFillingState(sceneState.fillingState);
    setSteamingState(sceneState.steamingState);

    // Phase-specific resume logic
    let message = "";

    switch (phase) {
      case STEPS.MIX_FILLING:
        if (!sceneState.mixingState.stirred) {
          if (!sceneState.mixingState.coconutAdded) {
            message = "🥥 Tap coconut to start!";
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
            message = "💧 Add water next!";
          } else {
            message = `🔄 Mix in circles ${sceneState.doughState.mixCount}/3`;
          }
        }
        break;

      case STEPS.SHAPE_DOUGH:
        if (!sceneState.shapingState.shaped) {
          if (!sceneState.shapingState.doughPlaced) {
            message = "👆 Place dough on mat!";
          } else if (!sceneState.shapingState.flattened) {
            message = "🙌 Press and hold the dough!";
          } else {
            message = "👆 Swipe up on the mould!";
          }
        }
        break;

      case STEPS.FILL_CLOSE:
        if (!sceneState.fillingState.sealed) {
          if (!sceneState.fillingState.filled) {
            message = "🥥 Add the filling!";
          } else {
            message = "🤏 Seal the edges!";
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
            // ⚠️ CRITICAL: Resume timer
            const timeLeft = sceneState.steamingState.timeLeft;
            message = `♨️ Steaming! ${timeLeft}s left`;

            // Resume countdown
            const interval = setInterval(() => {
              setSteamingState(prev => {
                const newTime = prev.timeLeft - 1;
                if (newTime <= 0) {
                  clearInterval(interval);
                  return { ...prev, timeLeft: 0, steamed: true };
                }
                return { ...prev, timeLeft: newTime };
              });

              sceneActions.updateState({
                steamingState: {
                  ...sceneState.steamingState,
                  timeLeft: sceneState.steamingState.timeLeft - 1
                }
              });
            }, 1000);
            steamTimerRef.current = interval;

            // Auto-complete after remaining time
            safeSetTimeout(() => {
              sceneActions.updateState({
                completedSteps: [...sceneState.completedSteps, STEPS.STEAM_MODAKS],
                currentStep: STEPS.COMPLETE,
                showDoneButton: true,
                steamingState: { ...sceneState.steamingState, steamed: true, timeLeft: 0 }
              });
            }, timeLeft * 1000);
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
          updateHelper('coconut-bowl', '🥥 Tap coconut!');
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
          updateHelper('water-pot', '💧 Add water!');
        } else if (!doughState.mixed) {
          updateHelper('spoon-tool', `🔄 Mix in circles ${doughState.mixCount}/3`);
        } else {
          hideHelper();
        }
        break;

      case STEPS.SHAPE_DOUGH:
        if (!shapingState.doughPlaced) {
          updateHelper('dough-ball', '👆 Place dough!');
        } else if (!shapingState.flattened) {
          updateHelper('rolling-mat', '🙌 Press and hold!');
        } else if (!shapingState.shaped) {
          updateHelper('wooden-mold', '👆 Swipe up to shape!');
        } else {
          hideHelper();
        }
        break;

      case STEPS.FILL_CLOSE:
        if (!fillingState.filled) {
          updateHelper('coconut-jaggery-filling', '🥥 Add filling!');
        } else if (!fillingState.sealed) {
          updateHelper('cup-with-filling', '🤏 Seal edges!');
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
  }, [sceneState.currentStep, mixingState, doughState, shapingState, fillingState, steamingState]);

  // Handle interactions with celebration
  const handleCoconutClick = () => {
    if (inputLockRef.current) return;
    if (!mixingState.coconutAdded) {
      lockInput(400);
      const newMixingState = { ...mixingState, coconutAdded: true };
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

  const handleWaterClick = () => {
    if (inputLockRef.current) return;
    if (doughState.flourAdded && !doughState.waterAdded) {
      lockInput(400);
      const newDoughState = { ...doughState, waterAdded: true };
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
        setHelperState(prev => ({ ...prev, celebrating: true }));

        safeSetTimeout(() => {
          setHelperState(prev => ({ ...prev, celebrating: false }));

          sceneActions.updateState({
            doughState: finalDoughState,
            stars: sceneState.stars + 1,
            completedSteps: [...sceneState.completedSteps, STEPS.MAKE_DOUGH]
          });

          // Show step completion
          showStepCompletion(STEPS.MAKE_DOUGH);

          // Move to next step after celebration
          safeSetTimeout(() => {
            sceneActions.updateState({ currentStep: STEPS.SHAPE_DOUGH });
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

  const handleDoughPlaceClick = () => {
    if (inputLockRef.current) return;
    if (!shapingState.doughPlaced) {
      lockInput(400);
      const newShapingState = { ...shapingState, doughPlaced: true };
      setShapingState(newShapingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      sceneActions.updateState({
        shapingState: newShapingState,
        stars: sceneState.stars + 1
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);
    }
  };

  const handleFlattenClick = () => {
    if (inputLockRef.current) return;
    if (shapingState.doughPlaced && !shapingState.flattened) {
      lockInput(400);
      const newShapingState = { ...shapingState, flattened: true };
      setShapingState(newShapingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      sceneActions.updateState({
        shapingState: newShapingState,
        stars: sceneState.stars + 1
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);
    }
  };

  const handleShapeClick = () => {
    if (inputLockRef.current) return;
    if (shapingState.flattened && !shapingState.shaped) {
      lockInput(3500);
      const finalShapingState = { ...shapingState, shaped: true };
      setShapingState(finalShapingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));

        sceneActions.updateState({
          shapingState: finalShapingState,
          stars: sceneState.stars + 1,
          completedSteps: [...sceneState.completedSteps, STEPS.SHAPE_DOUGH]
        });

        // Show step completion
        showStepCompletion(STEPS.SHAPE_DOUGH);

        // Move to next step after celebration
        safeSetTimeout(() => {
          sceneActions.updateState({ currentStep: STEPS.FILL_CLOSE });
        }, 3000);
      }, 500);
    }
  };

  const handleFillingClick = () => {
    if (inputLockRef.current) return;
    if (!fillingState.filled) {
      lockInput(400);
      const newFillingState = { ...fillingState, filled: true };
      setFillingState(newFillingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      sceneActions.updateState({
        fillingState: newFillingState,
        stars: sceneState.stars + 1
      });

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));
      }, 500);
    }
  };

  const handleSealClick = () => {
    if (inputLockRef.current) return;
    if (fillingState.filled && !fillingState.sealed) {
      lockInput(3500);
      const finalFillingState = { ...fillingState, sealed: true };
      setFillingState(finalFillingState);
      setHelperState(prev => ({ ...prev, celebrating: true }));

      safeSetTimeout(() => {
        setHelperState(prev => ({ ...prev, celebrating: false }));

        sceneActions.updateState({
          fillingState: finalFillingState,
          stars: sceneState.stars + 1,
          completedSteps: [...sceneState.completedSteps, STEPS.FILL_CLOSE]
        });

        // Show step completion
        showStepCompletion(STEPS.FILL_CLOSE);

        // Move to next step after celebration
        safeSetTimeout(() => {
          sceneActions.updateState({ currentStep: STEPS.STEAM_MODAKS });
        }, 3000);
      }, 500);
    }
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

      // Start timer
      const interval = setInterval(() => {
        setSteamingState(prev => {
          const newTime = prev.timeLeft - 1;
          if (newTime <= 0) {
            clearInterval(interval);
            return { ...prev, timeLeft: 0, steamed: true };
          }

          // Update SceneManager state each second
          sceneActions.updateState({
            steamingState: { ...prev, timeLeft: newTime }
          });

          return { ...prev, timeLeft: newTime };
        });
      }, 1000);
      steamTimerRef.current = interval;

      safeSetTimeout(() => {
        sceneActions.updateState({
          stars: sceneState.stars + 1,
          completedSteps: [...sceneState.completedSteps, STEPS.STEAM_MODAKS],
          currentStep: STEPS.COMPLETE,
          showDoneButton: true,
          steamingState: { ...newSteamingState, steamed: true, timeLeft: 0 }
        });
      }, 8000);
    }
  };

  // Start Over / Play Again: the shared reset only clears common flags, not the cooking steps.
  const resetScene = () => {
    timeoutsRef.current.forEach(id => clearTimeout(id));
    clearInterval(steamTimerRef.current);
    inputLockRef.current = false;
    resetSharedScene();
    sceneActions.updateState(INITIAL_STATE);
    setMixingState(INITIAL_STATE.mixingState);
    setDoughState(INITIAL_STATE.doughState);
    setShapingState(INITIAL_STATE.shapingState);
    setFillingState(INITIAL_STATE.fillingState);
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
      const result = { completed: true, stars: sceneState.stars || 13 };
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

  // Cleanup
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(id => clearTimeout(id));
      if (steamTimerRef.current) clearInterval(steamTimerRef.current);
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
          <img src={helperMouse} alt="Helper" className="helper-mouse-img" />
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
            <div
              id="coconut-bowl"
              className={`clickable-item ${!mixingState.coconutAdded ? 'available' : 'used'}`}
              onClick={handleCoconutClick}
            >
              <div className="golden-circle" />
              <img src={coconutBowl} alt="Coconut" />
            </div>

            {/* Mixing Bowl */}
            <div className="main-mixing-bowl">
              <img
                src={
                  mixingState.stirred ? brassMixingBowlAllIngredients :
                    mixingState.jaggeryAdded ? brassMixingBowlCoconutJaggery :
                      mixingState.coconutAdded ? brassMixingBowlCoconut :
                        brassMixingBowlEmpty
                }
                alt="Mixing Bowl"
              />
            </div>

            {/* Jaggery Bowl */}
            <div
              id="jaggery-bowl"
              className={`clickable-item ${mixingState.coconutAdded && !mixingState.jaggeryAdded ? 'available' : mixingState.jaggeryAdded ? 'used' : 'inactive'}`}
              onClick={handleJaggeryClick}
            >
              <div className="golden-circle" />
              <img src={jaggeryBowl} alt="Jaggery" />
            </div>

            {/* Spoon */}
            <div
              id="spoon-tool"
              className={`clickable-item spoon-item ${mixingState.coconutAdded && mixingState.jaggeryAdded && !mixingState.stirred ? 'available' : 'inactive'}`}
              {...gesture('circle', handleStirClick)}
            >
              <div className="golden-circle" />
              <img src={spoon} alt="Spoon" />
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: MAKE DOUGH */}
      {sceneState.currentStep === STEPS.MAKE_DOUGH && (
        <div className="step-area dough-area">
          <div className="work-surface">
            {/* Rice Bowl */}
            <div
              id="rice-bowl"
              className={`clickable-item ${!doughState.flourAdded ? 'available' : 'used'}`}
              onClick={handleFlourClick}
            >
              <div className="golden-circle" />
              <img src={riceBowl} alt="Rice Flour" />
            </div>

            {/* Dough Bowl */}
            <div className="dough-bowl-area">
              <img
                src={
                  doughState.mixed ? perfectModakDough :
                    doughState.waterAdded ? brassBowlFlourWater :
                      doughState.flourAdded ? brassBowlWithFlour :
                        brassMixingBowlEmpty
                }
                alt="Dough Bowl"
              />
            </div>

            {/* Water Pot */}
            <div
              id="water-pot"
              className={`clickable-item ${doughState.flourAdded && !doughState.waterAdded ? 'available' : doughState.waterAdded ? 'used' : 'inactive'}`}
              onClick={handleWaterClick}
            >
              <div className="golden-circle" />
              <img src={waterPot} alt="Water" />
            </div>

            {/* Spoon */}
            <div
              id="spoon-tool"
              className={`clickable-item spoon-item ${doughState.flourAdded && doughState.waterAdded && !doughState.mixed ? 'available' : 'inactive'}`}
              {...gesture('circle', handleDoughMixClick)}
            >
              <div className="golden-circle" />
              <img src={spoon} alt="Spoon" />
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: SHAPE DOUGH */}
      {sceneState.currentStep === STEPS.SHAPE_DOUGH && (
        <div className="step-area shaping-area">
          <div className="work-surface">
            {/* Dough Ball */}
            <div
              id="dough-ball"
              className={`clickable-item ${!shapingState.doughPlaced ? 'available' : 'used'}`}
              onClick={handleDoughPlaceClick}
            >
              <div className="golden-circle" />
              <img src={doughBall} alt="Dough Ball" />
            </div>

            {/* Rolling Mat */}
            <div
              id="rolling-mat"
              className="shaping-surface"
            >
              <img
                src={
                  shapingState.shaped ? doughCup :
                    shapingState.flattened ? flatDough :
                      shapingState.doughPlaced ? doughPortion :
                        rollingMat
                }
                alt="Shaping Surface"
                className={`${shapingState.doughPlaced && !shapingState.flattened ? 'available clickable-item' : ''}`}
                {...gesture('press', handleFlattenClick)}
              />
              {shapingState.doughPlaced && !shapingState.flattened && <div className="golden-circle large" />}
            </div>

            {/* Wooden Mold */}
            <div
              id="wooden-mold"
              className={`clickable-item ${shapingState.flattened && !shapingState.shaped ? 'available' : 'inactive'}`}
              {...gesture('swipe', handleShapeClick)}
            >
              <div className="golden-circle" />
              <img src={woodenMold} alt="Mold" />
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: FILL & CLOSE */}
      {sceneState.currentStep === STEPS.FILL_CLOSE && (
        <div className="step-area filling-area">
          <div className="work-surface">
            {/* Coconut-Jaggery Filling */}
            <div
              id="coconut-jaggery-filling"
              className={`clickable-item ${!fillingState.filled ? 'available' : 'used'}`}
              onClick={handleFillingClick}
            >
              <div className="golden-circle" />
              <img src={coconutJaggeryFilling} alt="Filling" />
            </div>

            {/* Dough Cup */}
            <div className="dough-cup-area">
              <img
                src={
                  fillingState.sealed ? sealedModak :
                    fillingState.filled ? cupWithFilling :
                      doughCup
                }
                alt="Modak"
                id="cup-with-filling"
                className={`${fillingState.filled && !fillingState.sealed ? 'available clickable-item' : ''}`}
                onClick={handleSealClick}
              />
              {fillingState.filled && !fillingState.sealed && <div className="golden-circle large" />}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: STEAM */}
      {sceneState.currentStep === STEPS.STEAM_MODAKS && (
        <div className="step-area steaming-area">
          <div className="work-surface">
            {/* Sealed Modak */}
            {!steamingState.inSteamer && (
              <div
                id="sealed-modak"
                className="clickable-item available"
                onClick={handleSteamerPlaceClick}
              >
                <div className="golden-circle" />
                <img src={sealedModak} alt="Modak" />
              </div>
            )}

            {/* Steamer */}
            <div className="steamer-setup">
              <img
                src={steamingState.inSteamer ? steamerWithModak : emptyBrassSteamer}
                alt="Steamer"
              />

              {steamingState.lidClosed && (
                <>
                  <img src={steamerLid} alt="Lid" className="steamer-lid-placed" />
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
              <div
                id="steamer-lid"
                className="clickable-item available"
                onClick={handleLidClick}
              >
                <div className="golden-circle" />
                <img src={steamerLid} alt="Lid" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* COMPLETE */}
      {sceneState.currentStep === STEPS.COMPLETE && (
        <div className="completion-area">
          <div className="cook-offer">
            <img src={ganeshaChef} alt="Ganesha" className={`cook-offer-ganesha ${offeredCount ? 'happy' : ''}`} key={offeredCount} />
            <p className="cook-offer-text" aria-live="polite">
              {offeredCount >= OFFERINGS ? 'Ganesha loves your modaks!'
                : offeredCount ? `${offeredCount} ${offeredCount === 1 ? 'modak' : 'modaks'} for Ganesha`
                : 'Tap each modak to offer it to Ganesha'}
            </p>
            <div className="cook-offer-plate">
              {Array.from({ length: OFFERINGS }, (_, n) => (
                <button key={n} type="button" className="cook-offer-modak" aria-label="Offer a modak"
                  style={{ visibility: n < offeredCount ? 'hidden' : 'visible' }} onClick={offerModak}>
                  <img src={plainModak} alt="" />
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
      <div className="start-over-button" onClick={() => resetScene()}>
        <span>🔄</span>
        <span>Start Over</span>
      </div>


      <ResumeCountdown value={countdownValue} />

      {/* Game Pause Menu */}
      <GamePauseMenu
        show={showPauseMenu}
        gameName="Modak Mastery"
        currentStars={sceneState.stars}
        hasDesignOption={false}
        onResume={() => setShowPauseMenu(false)}
        onRestart={() => { setShowPauseMenu(false); resetScene(); }}
        onComplete={() => { setShowPauseMenu(false); completeGame(); }}
      />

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
          totalStars={13}
          nextSceneName="Mandap Decoration"
          childName="little chef"
          completionData={{
            completed: true,
            stars: sceneState.stars || 13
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
