import React, { useState, useEffect, useRef } from 'react';
import OpeningModal from '../../shared/components/OpeningModal.jsx';
import './MandapDecorationGame.css';
import { getZoneTheme } from '../../../lib/config/ZoneThemes';
import { getOpeningModal } from '../../../lib/config/content/openingModals';
import { getCompletionModal } from '../../../lib/config/content';

import FreeDraggableItem from '../../../lib/components/interactive/FreeDraggableItem';
import SceneCompletionCelebration from "../../../lib/components/celebration/SceneCompletionCelebration";
import GamePauseMenu from '../components/GamePauseMenu';
import ZoneBadgeButton from '../../../lib/components/navigation/ZoneBadgeButton';
import useAudioPreference from '../../../lib/hooks/useAudioPreference';
import useVoiceGuidance from '../../../lib/hooks/useVoiceGuidance';
import useResumeCountdown from '../../../lib/hooks/useResumeCountdown';
import ResumeCountdown from '../../../lib/components/feedback/ResumeCountdown';
import SceneManager from '../../../lib/components/scenes/SceneManager';
import GameStateManager from '../../../lib/services/GameStateManager';
import ProgressManager from '../../../lib/services/ProgressManager';
import SimpleSceneManager from '../../../lib/services/SimpleSceneManager';
import useSceneReset from '../../../lib/hooks/useSceneReset';
import { getSceneResetConfig } from '../../../lib/config/SceneResetConfigs';

import PujaSidebar from './components/sidebars/PujaSidebar';
import FixSidebar from './components/sidebars/FixSidebar';
import MandapItem from './components/MandapItem';
import AartiMoment from './AartiMoment';
import { sfx } from '../../../lib/audio/sfx';
import coconutIcon from '../assets/images/icons/mandap-coconut-icon.png';
import diyaIcon from '../assets/images/icons/mandap-diya-icon.png';
import flowerIcon from '../assets/images/icons/mandap-flower-icon.png';

// Mission Completion Overlay Component
const MissionCompletionOverlay = ({
  show,
  missionName,
  starsEarned,
  totalTime,
  onPlayAgain,
  onTryAnother
}) => {
  if (!show) return null;

  return (
    <div className="mission-completion-overlay">
      <div className="completion-sparkles">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="completion-sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`
            }}
          >
            ⭐
          </div>
        ))}
      </div>

      <div className="decor-completion-card">
        <div
          className="completion-ganesha"
          style={{ backgroundImage: `url(${ganeshaImage})` }}
        />

        <div className="completion-message">
          <h1 className="completion-title">Mission Complete!</h1>
          <p className="completion-subtitle">{missionName}</p>

          <div className="completion-stars">
            {Array.from({ length: starsEarned }).map((_, i) => (
              <span key={i} className="star-earned">⭐</span>
            ))}
          </div>

          <p className="completion-blessing">
            "Well done, little decorator! Your devotion shines bright!"
          </p>

          {totalTime && (
            <p className="completion-time">⏱️ Time: {totalTime}s</p>
          )}

        </div>

        <div className="completion-buttons">
          {/* NEW CLASS NAMES HERE */}
          <button className="decor-btn-green" onClick={onTryAnother}>
            <span className="btn-icon">🔄</span>
            <span className="btn-text">Try Another!</span>
          </button>

          <button className="decor-btn-orange" onClick={onPlayAgain}>
            <span className="btn-icon">🎯</span>
            <span className="btn-text">Play Again!</span>
          </button>
        </div>
      </div>
    </div>
  );
};


import ganeshaImage from './assets/images/ganesha_happy_sitting.png';

// Import all decoration images - CORRECTED 24 ASSETS
import flowerMarigoldBunch from './assets/images/flower_marigold_bunch.png';
import flowerRosePetals from './assets/images/flower_rose_petals.png';
import flowerLotusSingle from './assets/images/flower_lotus_single.png';
import flowerPetals from './assets/images/flower_petals.png';

import garlandFlowerLeafMix from './assets/images/garland_flower_leaf_mix.png';
import garlandJasmine from './assets/images/garland_jasmine.png';
import toranFabricFlowers from './assets/images/toran_fabric_flowers.png';
import garlandMixedChain from './assets/images/garland_mixed_chain.png';

import diyaClayTraditional from './assets/images/diya_clay_traditional.png';
import diyaPaintedDecorative from './assets/images/diya_painted_decorative.png';
import diyaGoldenOrnate from './assets/images/diya_golden_ornate.png';
import lightsStringFestival from './assets/images/lights_string_festival.png';
import lightsPaperLanterns from './assets/images/lights_paper_lanterns.png';

import offeringCoconut from './assets/images/offering_coconut.png';
import offeringFruitsPlate from './assets/images/offering_fruits_plate.png';
import offeringSweetsModak from './assets/images/offering_sweets_modak.png';
import offeringIncenseSticks from './assets/images/offering_incense_sticks.png';

import funBuntingColorful from './assets/images/fun_bunting_colorful.png';
import funBalloonsCluster from './assets/images/fun_balloons_cluster.png';
import funStreamersFlowing from './assets/images/fun_streamers_flowing.png';
import funConfettiScatter from './assets/images/fun_confetti_scatter.png';

import specialFabricDraping from './assets/images/special_fabric_draping.png';
import specialPeacockFeathers from './assets/images/special_peacock_feathers.png';
import specialKalashPot from './assets/images/special_kalash_pot.png';
import specialRangoliBase from './assets/images/special_rangoli_base.png';

import mandapImage from './assets/images/mandap.png';
import mandapBgImage from './assets/images/mandap-bg.png';
import decorationBadge from './assets/images/decoration-badge.png';

// Helper function to get mission-specific data
export function getMissionData(selectedMission, currentStep, progressCount = 0) {
  if (!selectedMission) return null;

  // Fix Mandap Mission
  if (selectedMission.type === 'fix') {
    return {
      type: 'fix',
      currentProgress: progressCount,
      totalSteps: selectedMission.wrongPlacements?.length || 5,
      instruction: 'Tap RED decorations, then GREEN spots!'
    };
  }

  // Puja Prep Mission
  const currentStepData = selectedMission.steps?.[currentStep - 1];
  return {
    type: 'steps',
    currentStepData,
    currentProgress: progressCount,  // ✅ Use progressCount parameter
    totalSteps: selectedMission.steps?.length || 5,
    instruction: currentStepData?.instruction || ''
  };
}

// Game modes
const GAME_MODES = {
  INTRO: 'intro',
  SELECTION: 'selection',
  FREE_PLAY: 'freePlay',
  CHALLENGE: 'challenge'
};


const MISSIONS = [
  {
    id: 'puja-prep',
    name: 'Get Ready for Puja',
    icon: '🙏',
    description: 'Get ready for Ganesha\'s blessing ceremony!',
    difficulty: 1,
    unlocked: true,
    steps: [
      {
        step: 1,
        item: 'marigold_bunch',
        category: 'FLOWERS',
        zone: 'altar-left-flowers',  // ✅ NEW ZONE
        instruction: "Place flowers on the left altar",
        successMessage: '"So pretty! Ganesha loves these flowers!"',
        culturalNote: "Marigolds are sacred flowers in Hindu pujas",
        emoji: '🌸'
      },
      {
        step: 2,
        item: 'coconut',
        category: 'OFFERINGS',
        zone: 'altar-left-coconut',  // ✅ NEW ZONE (below flowers)
        instruction: "Add coconut to the left altar",
        successMessage: '"Yay! The coconut is ready for puja!"',
        culturalNote: "Breaking coconut removes obstacles",
        emoji: '🥥'
      },
      {
        step: 3,
        item: 'golden_ornate',
        category: 'LIGHTS',
        zone: 'altar-center-diya',  // ✅ NEW ZONE (next to Ganesha)
        instruction: "Light the diya next to Ganesha",
        successMessage: '"Lovely! The diya is shining bright!"',
        culturalNote: "Diyas guide the gods to our prayers",
        emoji: '🪔'
      },
      {
        step: 4,
        item: 'sweets_modak',
        category: 'OFFERINGS',
        zone: 'altar-center-modak',  // ✅ NEW ZONE (next to diya)
        instruction: "Place modaks in the center",
        successMessage: "Yummy! Ganesha loves modaks!",
        culturalNote: "Modak is Ganesha's favorite food",
        emoji: '🍬'
      },
      {
        step: 5,
        item: 'rangoli_base',
        category: 'SPECIAL',
        zone: 'base-floor',  // ✅ Floor zone
        instruction: "Create rangoli on the floor",
        successMessage: "Amazing! Everything is ready for Ganesha!",
        culturalNote: "Rangoli welcomes guests with colors",
        emoji: '🌈'
      }
    ]
  },
  // Keep your other missions the same
  {
    id: 'fix-mandap',
    name: 'Fix the Mandap',
    icon: '🔧',
    description: 'Wind blew decorations everywhere!',
    difficulty: 2,
    unlocked: true,  // ✅ CHANGE FROM false TO true
    type: 'fix',
    wrongPlacements: [
      { id: 'string_festival', wrongZone: 'base-floor', correctZone: 'pillar-left' },
      { id: 'painted_decorative', wrongZone: 'roof-center', correctZone: 'altar-center-diya' },
      { id: 'fruits_plate', wrongZone: 'pillar-right', correctZone: 'altar-left-coconut' },
      { id: 'jasmine_garland', wrongZone: 'altar-right', correctZone: 'entrance-arch' },
      { id: 'rose_petals', wrongZone: 'roof-left', correctZone: 'pillar-right' }
    ]
  }
];


// CORRECTED Image mapping for 24 assets
export const DECORATION_IMAGES = {
  'flower_marigold_bunch.png': flowerMarigoldBunch,
  'flower_rose_petals.png': flowerRosePetals,
  'flower_lotus_single.png': flowerLotusSingle,
  'flower_petals.png': flowerPetals,
  'garland_flower_leaf_mix.png': garlandFlowerLeafMix,
  'garland_jasmine.png': garlandJasmine,
  'toran_fabric_flowers.png': toranFabricFlowers,
  'garland_mixed_chain.png': garlandMixedChain,
  'diya_clay_traditional.png': diyaClayTraditional,
  'diya_painted_decorative.png': diyaPaintedDecorative,
  'diya_golden_ornate.png': diyaGoldenOrnate,
  'lights_string_festival.png': lightsStringFestival,
  'lights_paper_lanterns.png': lightsPaperLanterns,
  'offering_coconut.png': offeringCoconut,
  'offering_fruits_plate.png': offeringFruitsPlate,
  'offering_sweets_modak.png': offeringSweetsModak,
  'offering_incense_sticks.png': offeringIncenseSticks,
  'fun_bunting_colorful.png': funBuntingColorful,
  'fun_balloons_cluster.png': funBalloonsCluster,
  'fun_streamers_flowing.png': funStreamersFlowing,
  'fun_confetti_scatter.png': funConfettiScatter,
  'special_fabric_draping.png': specialFabricDraping,
  'special_peacock_feathers.png': specialPeacockFeathers,
  'special_kalash_pot.png': specialKalashPot,
  'special_rangoli_base.png': specialRangoliBase
};

// Save game state to localStorage
const saveGameState = (state) => {
  try {
    const saveData = {
      ...state,
      placedDecorations: Array.from(state.placedDecorations.entries()),
      decorationPositions: Array.from(state.decorationPositions.entries()),
      timestamp: Date.now()
    };
    localStorage.setItem('mandapGame', JSON.stringify(saveData));
  } catch (error) {
    console.warn('Failed to save game state:', error);
  }
};

// Load game state from localStorage
const loadGameState = () => {
  try {
    const saved = localStorage.getItem('mandapGame');
    if (!saved) return null;

    const saveData = JSON.parse(saved);
    return {
      ...saveData,
      placedDecorations: new Map(saveData.placedDecorations || []),
      decorationPositions: new Map(saveData.decorationPositions || [])
    };
  } catch (error) {
    console.warn('Failed to load game state:', error);
    return null;
  }
};

// Game phases
const PHASES = {
  DISCOVERY: 'discovery',
  DECORATION: 'decoration',
  GANESHA_ARRIVAL: 'ganesha_arrival',
  COMPLETE: 'complete'
};

// CORRECTED 6 Categories with 24 total items
export const DECORATION_CATEGORIES = {
  FLOWERS: {
    id: 'flowers',
    name: 'Flowers',
    icon: '🌸',
    items: [
      {
        id: 'marigold_bunch',
        name: 'Marigold Flowers',
        image: 'flower_marigold_bunch.png',
        culturalNote: 'Marigolds bring prosperity and joy!',
        childFriendly: 'Sunshine flowers!',
        validZones: ['pillar-left', 'pillar-right', 'altar-left', 'altar-right', 'roof-left', 'roof-right']
      },
      {
        id: 'rose_petals',
        name: 'Rose Petals',
        image: 'flower_rose_petals.png',
        culturalNote: 'Rose petals show love and devotion!',
        childFriendly: 'Princess petals!',
        validZones: ['altar-left', 'altar-center', 'altar-right', 'base-floor']
      },
      {
        id: 'lotus_single',
        name: 'Lotus Flower',
        image: 'flower_lotus_single.png',
        culturalNote: 'Lotus represents purity and enlightenment!',
        childFriendly: 'Magic water flower!',
        validZones: ['altar-center', 'altar-left', 'altar-right']
      },
      {
        id: 'flower_petals',
        name: 'Colorful Petals',
        image: 'flower_petals.png',
        culturalNote: 'Beautiful mixed petals create rainbow colors!',
        childFriendly: 'Rainbow petals!',
        validZones: ['base-floor', 'altar-left', 'altar-right']
      }
    ]
  },

  GARLANDS_TORANS: {
    id: 'garlands_torans',
    name: 'Garlands & Torans',
    icon: '🌿',
    items: [
      {
        id: 'flower_leaf_mix',
        name: 'Flower & Leaf Garland',
        image: 'garland_flower_leaf_mix.png',
        culturalNote: 'Nature\'s beautiful combination of flowers and leaves!',
        childFriendly: 'Garden party chains!',
        validZones: ['pillar-left', 'pillar-right', 'roof-center', 'entrance-arch']
      },
      {
        id: 'jasmine_garland',
        name: 'Jasmine Garland',
        image: 'garland_jasmine.png',
        culturalNote: 'Jasmine represents purity and peace!',
        childFriendly: 'Sweet-smelling necklace!',
        validZones: ['pillar-left', 'pillar-right', 'entrance-arch', 'altar-center']
      },
      {
        id: 'fabric_flowers_toran',
        name: 'Festive Toran',
        image: 'toran_fabric_flowers.png',
        culturalNote: 'Colorful decorations mark joyous celebrations!',
        childFriendly: 'Party streamers!',
        validZones: ['entrance-arch', 'roof-center']
      },
      {
        id: 'mixed_chain',
        name: 'Rainbow Flower Garland',
        image: 'garland_mixed_chain.png',
        culturalNote: 'Mixed flowers celebrate all of nature!',
        childFriendly: 'Rainbow flowers!',
        validZones: ['entrance-arch', 'roof-center', 'pillar-left', 'pillar-right']
      }
    ]
  },

  LIGHTS_DIYAS: {
    id: 'lights_diyas',
    name: 'Lights & Diyas',
    icon: '🪔',
    items: [
      {
        id: 'clay_traditional',
        name: 'Clay Diya',
        image: 'diya_clay_traditional.png',
        culturalNote: 'Ancient tradition of light defeating darkness!',
        childFriendly: 'Magic lamp!',
        validZones: ['altar-left', 'altar-center', 'altar-right', 'base-floor'],
        hasLightEffect: true
      },
      {
        id: 'painted_decorative',
        name: 'Painted Diya',
        image: 'diya_painted_decorative.png',
        culturalNote: 'Beautiful art shows our devotion!',
        childFriendly: 'Pretty painted light!',
        validZones: ['altar-left', 'altar-center', 'altar-right'],
        hasLightEffect: true
      },
      {
        id: 'golden_ornate',
        name: 'Golden Diya',
        image: 'diya_golden_ornate.png',
        culturalNote: 'Special golden light for celebrations!',
        childFriendly: 'Treasure lamp!',
        validZones: ['altar-center'],
        hasLightEffect: true
      },
      {
        id: 'string_festival',
        name: 'String Lights',
        image: 'lights_string_festival.png',
        culturalNote: 'Modern lights spread joy throughout celebrations!',
        childFriendly: 'Twinkle lights!',
        validZones: ['roof-left', 'roof-center', 'roof-right', 'pillar-left', 'pillar-right'],
        hasLightEffect: true
      },
      {
        id: 'paper_lanterns',
        name: 'Paper Lanterns',
        image: 'lights_paper_lanterns.png',
        culturalNote: 'Lanterns create magical festive atmosphere!',
        childFriendly: 'Party balloons that glow!',
        validZones: ['roof-left', 'roof-right', 'entrance-arch'],
        hasLightEffect: true
      }
    ]
  },

  OFFERINGS: {
    id: 'offerings',
    name: 'Puja Items',
    icon: '🥥',
    items: [
      {
        id: 'coconut',
        name: 'Coconut',
        image: 'offering_coconut.png',
        culturalNote: 'Coconut represents purity and prosperity!',
        childFriendly: 'Special treasure nut!',
        validZones: ['altar-left', 'altar-center', 'altar-right']
      },
      {
        id: 'fruits_plate',
        name: 'Fruits Plate',
        image: 'offering_fruits_plate.png',
        culturalNote: 'Fresh fruits show gratitude to the divine!',
        childFriendly: 'Yummy fruit platter!',
        validZones: ['altar-left', 'altar-center', 'altar-right']
      },
      {
        id: 'sweets_modak',
        name: 'Sweet Modaks',
        image: 'offering_sweets_modak.png',
        culturalNote: 'Modaks are Ganesha\'s favorite sweets!',
        childFriendly: 'Special festival treats!',
        validZones: ['altar-center', 'altar-left', 'altar-right']
      },
      {
        id: 'incense_sticks',
        name: 'Incense Sticks',
        image: 'offering_incense_sticks.png',
        culturalNote: 'Incense carries our prayers to heaven!',
        childFriendly: 'Magic smoke sticks!',
        validZones: ['altar-left', 'altar-center', 'altar-right']
      }
    ]
  },

  FUN_CELEBRATION: {
    id: 'fun_celebration',
    name: 'Fun Party Decor',
    icon: '🎉',
    items: [
      {
        id: 'bunting_colorful',
        name: 'Party Flags',
        image: 'fun_bunting_colorful.png',
        culturalNote: 'Bright decorations spread joy everywhere!',
        childFriendly: 'Party flags!',
        validZones: ['roof-left', 'roof-right', 'entrance-arch', 'pillar-left', 'pillar-right']
      },
      {
        id: 'balloons_cluster',
        name: 'Balloons',
        image: 'fun_balloons_cluster.png',
        culturalNote: 'Balloons lift our spirits to celebrate!',
        childFriendly: 'Happy balloons!',
        validZones: ['pillar-left', 'pillar-right', 'roof-left', 'roof-right']
      },
      {
        id: 'streamers_flowing',
        name: 'Party Streamers',
        image: 'fun_streamers_flowing.png',
        culturalNote: 'Flowing decorations dance with joy!',
        childFriendly: 'Dancing ribbons!',
        validZones: ['roof-center', 'entrance-arch', 'pillar-left', 'pillar-right']
      },
      {
        id: 'confetti_scatter',
        name: 'Confetti',
        image: 'fun_confetti_scatter.png',
        culturalNote: 'Confetti celebrates special moments!',
        childFriendly: 'Party sparkles!',
        validZones: ['base-floor', 'altar-left', 'altar-right']
      }
    ]
  },

  SPECIAL: {
    id: 'special',
    name: 'Special Decor',
    icon: '🎨',
    items: [
      {
        id: 'fabric_draping',
        name: 'Decorative Cloth',
        image: 'special_fabric_draping.png',
        culturalNote: 'Beautiful cloth shows respect for our divine guest!',
        childFriendly: 'Princess curtains!',
        validZones: ['pillar-left', 'pillar-right', 'roof-center']
      },
      {
        id: 'peacock_feathers',
        name: 'Peacock Feathers',
        image: 'special_peacock_feathers.png',
        culturalNote: 'Peacock feathers represent divine beauty and grace!',
        childFriendly: 'Royal bird feathers!',
        validZones: ['altar-center', 'roof-center']
      },
      {
        id: 'kalash_pot',
        name: 'Kalash Pot',
        image: 'special_kalash_pot.png',
        culturalNote: 'Kalash represents abundance and prosperity!',
        childFriendly: 'Treasure pot!',
        validZones: ['altar-left', 'altar-right']
      },
      {
        id: 'rangoli_base',
        name: 'Rangoli Design',
        image: 'special_rangoli_base.png',
        culturalNote: 'Rangoli patterns welcome good fortune!',
        childFriendly: 'Magic floor drawing!',
        validZones: ['base-floor']
      }
    ]
  }
};

// Fixed positions for Puja Prep items
const PUJA_PREP_POSITIONS = {
  'marigold_bunch': { left: '38%', top: '72%' },      // Left side near pillar
  'coconut': { left: '58%', top: '72%' },             // Center altar left
  'golden_ornate': { left: '42%', top: '69%' },    // Center altar middle
  'sweets_modak': { left: '62%', top: '63%' },        // Center altar right
  'rangoli_base': { left: '50%', top: '78%' }         // Floor center
};

const MANDAP_ZONES = {
  'roof-left': { x: 15, y: 8, width: 15, height: 12 },
  'roof-center': { x: 35, y: 8, width: 30, height: 12 },
  'roof-right': { x: 70, y: 8, width: 15, height: 12 },

  'entrance-arch': { x: 30, y: 18, width: 40, height: 8 },

  'pillar-left': { x: 20, y: 25, width: 12, height: 35 },
  'pillar-right': { x: 68, y: 25, width: 12, height: 35 },

  // Glow positions match item placement positions
  'altar-left-flowers': { x: 40, y: 72, width: 10, height: 10 },      // Left pillar
  'altar-left-coconut': { x: 62, y: 72, width: 10, height: 10 },      // Center left
  'altar-center-diya': { x: 47, y: 58, width: 10, height: 10 },       // Center middle
  'altar-center-modak': { x: 57, y: 58, width: 10, height: 10 },      // Center right
  'altar-right': { x: 66, y: 50, width: 14, height: 15 },
  'base-floor': { x: 55, y: 73, width: 10, height: 10 }               // Floor
};

const MandapDecorationContent = ({ sceneState, sceneActions, isReload, onComplete, onNavigate, zoneId, sceneId }) => {
  // Game state
  const { isAudioOn, toggleAudio } = useAudioPreference();
  // ── T08/T09: visibility + idle timer infrastructure ──────────────────────────
  const { startIdleTimer, stopIdleTimer, setCurrentPhase } = useVoiceGuidance(
    zoneId, sceneId, { enableMusic: false, idleTimeout: 20 }
  );
  useEffect(() => { startIdleTimer(); return () => stopIdleTimer(); }, [startIdleTimer, stopIdleTimer]);

  const [gameState, setGameState] = useState(() => {
    const savedState = loadGameState();
    if (savedState) {
      return savedState;
    }

    // Default state if no save exists
    return {
      phase: PHASES.DISCOVERY,
      selectedCategory: null,
      selectedDecoration: null,
      placedDecorations: new Map(),
      decorationPositions: new Map(),
      decorationCount: 0,
      stars: 0,
      gameStartTime: Date.now(),
      completed: false,
      showDoneButton: false
    };
  });
  useEffect(() => { setCurrentPhase(gameState.phase); }, [gameState.phase, setCurrentPhase]);

  // UI state
  const [highlightedZones, setHighlightedZones] = useState(new Set());
  const [showSparkle, setShowSparkle] = useState(null);
  const [showCulturalNote, setShowCulturalNote] = useState(null);
  const [milestoneSparkle, setMilestoneSparkle] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showSceneCompletion, setShowSceneCompletion] = useState(false);
  const completionModalContent = getCompletionModal('festival-square', 'game4');
  const completionIcons = ['mandap-learn-icon', 'mandap-build-icon', 'mandap-decorate-icon'];
  const [nearDeleteZone, setNearDeleteZone] = useState(false);

  const [currentMode, setCurrentMode] = useState(GAME_MODES.INTRO);
  const [selectedMission, setSelectedMission] = useState(null);
  const [completedMissions, setCompletedMissions] = useState({});
  const [unlockedMissions, setUnlockedMissions] = useState({ 'puja-prep': true });
  const [missionStars, setMissionStars] = useState(0);

  // Mission step-tracking states
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [showMissionIntro, setShowMissionIntro] = useState(false);
  const [guidanceMessage, setGuidanceMessage] = useState('');
  const [showStepSuccess, setShowStepSuccess] = useState(false);

  const [lastCompletedStep, setLastCompletedStep] = useState(null);

  // Fix mission states
  const [wrongItemsMap, setWrongItemsMap] = useState(new Map());
  const [selectedWrongItem, setSelectedWrongItem] = useState(null);
  const [fixedCount, setFixedCount] = useState(0);

  const [showPauseMenu, setShowPauseMenu] = useState(false);
  const { countdownValue } = useResumeCountdown(3);
  const { resetScene } = useSceneReset(sceneActions, 'festival-square', 'game4', getSceneResetConfig('game4'));
  const [showMissionComplete, setShowMissionComplete] = useState(false);
  const [showAarti, setShowAarti] = useState(false);
  // Puja Prep is the guided first path; the other missions open once it is done.
  const pujaKey = `gmb_mandap_puja_done_${localStorage.getItem('activeProfileId') || 'guest'}`;
  const [pujaDone, setPujaDone] = useState(() => localStorage.getItem(pujaKey) === 'true');
  const [lockedTip, setLockedTip] = useState(false);
  const [completedMissionData, setCompletedMissionData] = useState(null);

  const [isTrayCollapsed, setIsTrayCollapsed] = useState(false);
  const [showStartSpot, setShowStartSpot] = useState(true);
  const [headerTip, setHeaderTip] = useState(null); // stores temporary message
  const [sparklePositions, setSparklePositions] = useState(new Map()); // Track sparkles

  // Get decoration size function
  const getDecorationSize = (imageName) => {
    const sizes = {
      // Garlands - Make these bigger since they're long
      'garland_jasmine.png': '90px',
      'garland_flower_leaf_mix.png': '100px',
      'toran_fabric_flowers.png': '85px',
      'garland_mixed_chain.png': '95px',

      // Flowers - Keep moderate size
      'flower_marigold_bunch.png': '70px',
      'flower_rose_petals.png': '55px',
      'flower_lotus_single.png': '65px',
      'flower_petals.png': '50px',

      // Lights & Diyas - Vary by importance
      'diya_golden_ornate.png': '75px',        // Special diya bigger
      'diya_clay_traditional.png': '60px',
      'diya_painted_decorative.png': '65px',
      'lights_string_festival.png': '100px',
      'lights_paper_lanterns.png': '105px',

      // Offerings - Medium sizes
      'offering_coconut.png': '65px',
      'offering_fruits_plate.png': '70px',
      'offering_sweets_modak.png': '68px',
      'offering_incense_sticks.png': '60px',

      // Fun items - Playful sizes
      'fun_bunting_colorful.png': '80px',
      'fun_balloons_cluster.png': '85px',
      'fun_streamers_flowing.png': '90px',
      'fun_confetti_scatter.png': '45px',      // Smaller for confetti

      // Special items - Make these stand out
      'special_fabric_draping.png': '110px',   // Biggest
      'special_peacock_feathers.png': '105px', // Very big
      'special_kalash_pot.png': '80px',
      'special_rangoli_base.png': '95px'
    };

    return sizes[imageName] ? `${parseInt(sizes[imageName]) + 25}px` : '85px';
  };

  // Audio management
  const audioContextRef = useRef(null);
  const timeoutsRef = useRef([]);

  // Initialize
  useEffect(() => {
    const initAudio = async () => {
      try {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      } catch (error) {
        console.warn('Web Audio API not supported:', error);
      }
    };

    initAudio();
    return () => {
      timeoutsRef.current.forEach(id => clearTimeout(id));
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Auto-save game state whenever it changes
  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  const safeSetTimeout = (callback, delay) => {
    const id = setTimeout(callback, delay);
    timeoutsRef.current.push(id);
    return id;
  };

  // Initialize Fix Mandap mission - place items in wrong zones
  useEffect(() => {
    if (selectedMission?.type === 'fix' && !showMissionIntro) {
      console.log('🔧 Initializing Fix Mandap mission');

      // Create map of wrong placements
      const wrongMap = new Map();
      const placements = new Map();

      selectedMission.wrongPlacements.forEach((item, index) => {
        // Get decoration data
        const decorationData = Object.values(DECORATION_CATEGORIES)
          .flatMap(cat => cat.items)
          .find(i => i.id === item.id);

        if (decorationData) {
          const wrongItem = {
            ...decorationData,
            wrongZone: item.wrongZone,
            correctZone: item.correctZone,
            isWrong: true,
            fixId: `fix-${index}`
          };

          wrongMap.set(`fix-${index}`, wrongItem);

          // Place in wrong zone
          const zoneItems = placements.get(item.wrongZone) || [];
          zoneItems.push(wrongItem);
          placements.set(item.wrongZone, zoneItems);
        }
      });

      setWrongItemsMap(wrongMap);
      setGameState(prev => ({
        ...prev,
        placedDecorations: placements
      }));
      setFixedCount(0);
      setGuidanceMessage('Tap the RED glowing decorations to fix them!');
    }
  }, [selectedMission, showMissionIntro]);

  // Set while a step is animating or a challenge is finishing, so taps cannot skip or repeat
  const busyRef = useRef(false);
  const fixedIdsRef = useRef(new Set());

  const resetMissionState = () => {
    timeoutsRef.current.forEach(id => clearTimeout(id));
    timeoutsRef.current = [];
    busyRef.current = false;
    fixedIdsRef.current = new Set();
    setShowMissionComplete(false);
    setIsDragging(false);
    setNearDeleteZone(false);
    setHeaderTip(null);
    setGameState({
      stars: 0,
      decorationCount: 0,
      selectedCategory: null,
      selectedDecoration: null,
      placedDecorations: new Map(),
      decorationPositions: new Map(),
      phase: PHASES.DISCOVERY
    });

    setCurrentStep(1);
    setCompletedSteps([]);
    setFixedCount(0);
    setWrongItemsMap(new Map());
    setSelectedWrongItem(null);
    setHighlightedZones(new Set());
    setGuidanceMessage('');
    setShowStepSuccess(false);
    setLastCompletedStep(null);
    setShowSparkle(null);
    setShowAarti(false);
  };

  // Auto-expand tray when entering a new category
  useEffect(() => {
    if (gameState.selectedCategory) {
      setIsTrayCollapsed(false);
    }
  }, [gameState.selectedCategory]);


  // Play placement sound
  const playPlacementSound = (decoration) => {
    if (!audioContextRef.current) return;
    const ctx = audioContextRef.current;
    const now = ctx.currentTime;

    const frequencies = [523, 659, 784]; // Pleasant chime
    frequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.frequency.setValueAtTime(freq, now);
      osc.type = 'sine';

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      osc.start(now + index * 0.1);
      osc.stop(now + 0.5 + index * 0.1);
    });
  };

  // Handle clicking wrong decoration in Fix mode
  const handleWrongItemClick = (decoration) => {
    if (busyRef.current || fixedIdsRef.current.has(decoration.fixId)) return;
    console.log('🔧 Clicked wrong item:', decoration.id);
    setSelectedWrongItem(decoration);
    setGuidanceMessage(`Good! Now tap the GREEN glowing spot to fix it!`);

    // Highlight correct zone
    setHighlightedZones(new Set([decoration.correctZone]));
  };


  // Handle category selection
  const handleCategorySelect = (categoryId) => {
    if (gameState.phase === PHASES.COMPLETE) return;

    const category = DECORATION_CATEGORIES[categoryId.toUpperCase()];
    if (!category) return;

    setGameState(prev => ({
      ...prev,
      selectedCategory: categoryId,
      selectedDecoration: null,
      phase: PHASES.DECORATION
    }));

    clearHighlights();
  };

  const handleDecorationSelect = (decoration) => {
    if (busyRef.current || gameState.phase === PHASES.COMPLETE) return;

    setGameState(prev => ({
      ...prev,
      selectedDecoration: decoration
    }));

    setHighlightedZones(new Set(decoration.validZones));
  };

  const handleZoneClick = (zoneId, event) => {
    if (busyRef.current) return;

    // ===============================================
    // 1. FIX THE MANDAP MISSION LOGIC
    // ===============================================
    if (selectedMission?.type === 'fix' && selectedWrongItem) {
      if (zoneId !== selectedWrongItem.correctZone) {
        setGuidanceMessage(`Not there! Tap the glowing spot!`);
        return;
      }

      // Fix the item (once)
      if (fixedIdsRef.current.has(selectedWrongItem.fixId)) return;
      fixedIdsRef.current.add(selectedWrongItem.fixId);
      const totalToFix = selectedMission.wrongPlacements.length;
      if (fixedIdsRef.current.size >= totalToFix) busyRef.current = true;
      const newPlacements = new Map(gameState.placedDecorations);

      // Remove from wrong zone
      const wrongZoneItems = newPlacements.get(selectedWrongItem.wrongZone) || [];
      const filteredWrong = wrongZoneItems.filter(d => d.fixId !== selectedWrongItem.fixId);
      if (filteredWrong.length > 0) {
        newPlacements.set(selectedWrongItem.wrongZone, filteredWrong);
      } else {
        newPlacements.delete(selectedWrongItem.wrongZone);
      }

      // Add to correct zone
      const correctZoneItems = newPlacements.get(zoneId) || [];
      correctZoneItems.push({ ...selectedWrongItem, isFixed: true, isWrong: false });
      newPlacements.set(zoneId, correctZoneItems);

      setGameState(prev => {
        // Forget any dragged position, so the item lands in its correct place
        const positions = new Map(prev.decorationPositions);
        positions.delete(selectedWrongItem.fixId);
        return { ...prev, placedDecorations: newPlacements, decorationPositions: positions };
      });

      const newFixedCount = fixedCount + 1;
      setFixedCount(newFixedCount);

      // Update Wrong Map
      const updatedWrongMap = new Map(wrongItemsMap);
      const itemToUpdate = updatedWrongMap.get(selectedWrongItem.fixId);
      if (itemToUpdate) {
        updatedWrongMap.set(selectedWrongItem.fixId, { ...itemToUpdate, isFixed: true });
        setWrongItemsMap(updatedWrongMap);
      }

      // Success Feedback
      setShowStepSuccess(true);
      setLastCompletedStep({
        emoji: '🔧',
        successMessage: `Perfect! ${newFixedCount}/${totalToFix} decorations fixed!`
      });
      setShowSparkle(zoneId);

      safeSetTimeout(() => { setShowSparkle(null); setShowStepSuccess(false); }, 2000);
      setSelectedWrongItem(null);
      clearHighlights();

      // Check Completion
      if (newFixedCount >= totalToFix) {
        safeSetTimeout(() => {
          setMissionStars(prev => prev + 5);
          setCompletedMissions(prev => ({ ...prev, [selectedMission.id]: true }));
          setCompletedMissionData({ name: selectedMission.name, starsEarned: 5 });
          setShowMissionComplete(true);
        }, 2000);
      }
      return;
    }

    // ===============================================
    // 2. STANDARD VALIDATION (Free Play / Puja)
    // ===============================================
    if (!gameState.selectedDecoration) return;

    // Zone Validation (Skip for Free Play)
    if (currentMode === GAME_MODES.CHALLENGE && selectedMission && !highlightedZones.has(zoneId)) {
      return;
    }

    // ===============================================
    // 3. PLACEMENT LOGIC (TIMED SEQUENCE)
    // ===============================================
    const newPlacements = new Map(gameState.placedDecorations);
    const existingInZone = newPlacements.get(zoneId) || [];
    const decoration = gameState.selectedDecoration;

    // --- A. PUJA PREP (Animation Sequence) ---
    if (selectedMission?.id === 'puja-prep' && decoration.id) {
      busyRef.current = true;
      const fixedPosition = PUJA_PREP_POSITIONS[decoration.id];
      const uniqueKey = `${decoration.id}-${Date.now()}`;

      const decorationWithPosition = {
        ...decoration,
        customPosition: fixedPosition || { left: '50%', top: '50%' },
        uniqueKey: uniqueKey,
        justPlaced: true,      // Triggers Poof
        hasLightEffect: !!decoration.hasLightEffect, // the diya lights as it lands
      };

      existingInZone.push(decorationWithPosition);
      newPlacements.set(zoneId, existingInZone);

      setGameState(prev => ({
        ...prev,
        placedDecorations: newPlacements,
        selectedDecoration: null,
        selectedCategory: null
      }));

      clearHighlights();
      playPlacementSound(decoration);

      // 0.6s: Sticker Effect
      safeSetTimeout(() => {
        setGameState(prev => {
          const updatedMap = new Map(prev.placedDecorations);
          const items = updatedMap.get(zoneId);
          if (items) {
            const finalItems = items.map(i => i.uniqueKey === uniqueKey ? { ...i, justPlaced: false } : i);
            updatedMap.set(zoneId, finalItems);
            return { ...prev, placedDecorations: updatedMap };
          }
          return prev;
        });
      }, 600);

      // 1.0s: Success Popup
      safeSetTimeout(() => {
        const currentStepData = selectedMission.steps[currentStep - 1];
        setLastCompletedStep(currentStepData);
        setShowStepSuccess(true);
        setShowSparkle(zoneId);
        setCompletedSteps(prev => [...prev, currentStep]);
      }, 1000);

      // 4.0s: Cleanup & Next Step
      safeSetTimeout(() => {
        setShowSparkle(null);
        setShowStepSuccess(false);

        if (currentStep < selectedMission.steps.length) {
          setCurrentStep(currentStep + 1);
          setGuidanceMessage(selectedMission.steps[currentStep].instruction);
          busyRef.current = false;
        } else {
          setMissionStars(prev => prev + 5);
          setCompletedMissions(prev => ({ ...prev, [selectedMission.id]: true }));
          setCompletedMissionData({ name: selectedMission.name, starsEarned: 5 });
          setShowAarti(true);
        }
      }, 6000);
      return;
    }

    // --- B. FREE PLAY & OTHERS (Instant Placement) ---
    let decorationWithPosition = { ...decoration, uniqueKey: `${decoration.id}-${Date.now()}` };

    // Exact Position for Free Play
    if (currentMode === GAME_MODES.FREE_PLAY && event) {
      const rect = event.currentTarget.getBoundingClientRect();
      const clickX = ((event.clientX - rect.left) / rect.width) * 100;
      const clickY = ((event.clientY - rect.top) / rect.height) * 100;
      decorationWithPosition = { ...decorationWithPosition, customPosition: { left: `${clickX}%`, top: `${clickY}%` } };
    }

    existingInZone.push(decorationWithPosition);
    newPlacements.set(zoneId, existingInZone);

    setGameState(prev => ({
      ...prev,
      placedDecorations: newPlacements,
      selectedDecoration: null
    }));

    playPlacementSound(decoration);
    clearHighlights();

    // Simple Feedback
    setShowSparkle(zoneId);
    setTimeout(() => setShowSparkle(null), 1000);

    if (currentMode === GAME_MODES.FREE_PLAY) {
      setHeaderTip("✨ Drag items to move them! ✨");
      setTimeout(() => setHeaderTip(null), 2500);
    }
  };

  const isOutsideMandapArea = (position) => {
    const left = parseFloat(position.left);
    return left > 80; // Increase from 75 to 80 for smaller delete area
  };

  const clearHighlights = () => {
    setHighlightedZones(new Set());
  };

  // Position update handler
  const updateDecorationPosition = (decorationKey, newPosition) => {
    setGameState(prev => {
      const newPositions = new Map(prev.decorationPositions);
      newPositions.set(decorationKey, newPosition);
      return {
        ...prev,
        decorationPositions: newPositions
      };
    });
    // Check if near delete zone (right side)
    const left = parseFloat(newPosition.left);
    setNearDeleteZone(left > 75); // Trigger when 75% from left
  };

  // --- DYNAMIC HEADER LOGIC ---
  // --- SMART HEADER LOGIC ---
  // --- SMART HEADER LOGIC ---
  // --- SMART HEADER LOGIC ---
  const getHeaderContent = () => {

    // --- 1. FIX THE MANDAP MISSION ---
    if (selectedMission?.type === 'fix') {
      if (selectedWrongItem) {
        return (
          <div className="header-content-row">
            <span>Tap the </span>
            <span style={{ color: '#FFA000', fontWeight: 'bold', margin: '0 5px' }}>glowing spot</span>
            <span>! ✨</span>
          </div>
        );
      }
      return (
        <div className="header-content-row">
          <span>"Tap items to put them in the right place"</span>
        </div>
      );
    }

    // --- 2. PUJA PREP MISSION (UPDATED WITH IMAGE & COLOR) ---
    if (selectedMission?.id === 'puja-prep' && selectedMission.steps) {
      const currentStepData = selectedMission.steps[currentStep - 1];

      // Step A: Item is selected (in hand) -> Guide to Mandap
      if (gameState.selectedDecoration) {
        return (
          <div className="header-content-row">
            <span>Tap the glowing spot! ⭐</span>
          </div>
        );
      }

      // Step B: Item NOT selected -> Guide to Menu (Color + Image)

      // 1. Find the item details to get the image
      const allItems = Object.values(DECORATION_CATEGORIES).flatMap(cat => cat.items);
      const targetItem = allItems.find(i => i.id === currentStepData.item);
      const itemName = targetItem ? targetItem.name : 'item'; // Use full name

      // 2. Define colors for visual linking
      const ITEM_COLORS = {
        'marigold_bunch': '#EF6C00',   // Bright Orange
        'coconut': '#558B2F',          // Natural Green
        'clay_traditional': '#FFD700', // Gold
        'sweets_modak': '#D84315',     // Deep Orange
        'rangoli_base': '#9C27B0'      // Purple
      };

      const targetColor = ITEM_COLORS[currentStepData.item] || '#D84315'; // Default fallback

      return (
        <div className="header-content-row">
          <span>Tap the </span>

          {/* COLOR-CODED TEXT WITH PULSE */}
          <span className="header-target-word" style={{ color: targetColor }}>
            {itemName}
          </span>

          {/* ACTUAL ITEM IMAGE */}
          {targetItem && (
            <img
              src={DECORATION_IMAGES[targetItem.image]}
              alt="icon"
              className="header-mini-icon"
            />
          )}

        </div>
      );
    }

    // --- 3. FREE PLAY MODE ---
    if (isDragging) {
      return (
        <div className="header-content-row">
          <span>Drag to decorate! ✨</span>
        </div>
      );
    }

    if (gameState.selectedDecoration) {
      return (
        <div className="header-content-row">
          <span>Tap to place</span>
          <span style={{ color: '#D84315', fontWeight: 'bold', marginLeft: '6px' }}>
            {gameState.selectedDecoration.name.split(' ')[0]}
          </span>
          <img
            src={DECORATION_IMAGES[gameState.selectedDecoration.image]}
            alt="icon"
            className="header-mini-icon"
          />
        </div>
      );
    }

    if (gameState.selectedCategory) {
      const catName = DECORATION_CATEGORIES[gameState.selectedCategory.toUpperCase()]?.name;
      return (
        <div className="header-content-row">
          <span>Choose your {catName} 🎨</span>
        </div>
      );
    }

    // Default
    return (
      <div className="header-content-row">
        <span>Let's decorate the Mandap! 🌸</span>
      </div>
    );
  };

  // Show intro screen first with OpeningModal
  const startMission = (missionId) => {
    resetMissionState();
    setSelectedMission(MISSIONS.find(m => m.id === missionId));
    setCurrentMode(GAME_MODES.CHALLENGE);
    setShowMissionIntro(true);
  };

  const backToModes = () => {
    resetMissionState();
    setShowMissionIntro(false);
    setSelectedMission(null);
    setCurrentMode(GAME_MODES.SELECTION);
  };

  if (currentMode === GAME_MODES.INTRO) {
    return (
      <>
        <OpeningModal
          zoneId={zoneId}
          sceneId={sceneId}
          onStart={() => setCurrentMode(GAME_MODES.SELECTION)}
          characterImg={ganeshaImage}
          showButton={true}
        />
      </>
    );
  }
  // Show mode selection screen
  // Show mode selection screen
  if (currentMode === GAME_MODES.SELECTION) {
    return (
      <div className="mandap-game-container">

        {/* New Container for the specific Mandap Look */}
        <div className="mandap-selection-popup">

          {/* Title with decorative flowers */}
          <h1 className="mandap-popup-title">
            <span className="title-deco">✿</span> Decorate the Mandap! <span className="title-deco">✿</span>
          </h1>

          <div className="mandap-mode-options">
            <div
              className={`mandap-option-card card-challenge ${pujaDone ? '' : 'mandap-locked'}`}
              aria-disabled={!pujaDone}
              onClick={() => {
                if (!pujaDone) { setLockedTip(true); sfx.play('softWrong'); return; }
                startMission('fix-mandap');
              }}
            >
              <div className="option-icon-circle">
                <span className="option-icon">{pujaDone ? '🔧' : '🔒'}</span>
              </div>
              <h2>Fix the Mandap</h2>
              <p aria-live="polite">{!pujaDone && lockedTip ? 'Get ready for puja first, then this one opens!' : 'Find and fix the misplaced decorations.'}</p>
              <button className="mandap-action-btn btn-challenge">Fix It</button>
            </div>

            <div className="mandap-option-card card-puja" onClick={() => startMission('puja-prep')}>
              <div className="option-icon-circle">
                <span className="option-icon">🪔</span>
              </div>
              <h2>Get Ready for Puja</h2>
              <p>Help prepare the mandap for puja.</p>
              <button className="mandap-action-btn btn-puja">Get Ready</button>
            </div>

            <div
              className="mandap-option-card card-free"
              onClick={() => {
                resetMissionState();
                setSelectedMission(null);
                setCurrentMode(GAME_MODES.FREE_PLAY);
              }}
            >
              <div className="option-icon-circle">
                <span className="option-icon">🎨</span>
              </div>
              <h2>Free Play</h2>
              <p>Create your own beautiful mandap.</p>
              <button className="mandap-action-btn btn-free">Decorate Freely</button>
            </div>
          </div>

        </div>
      </div>
    );
  }


  // Show Mission Intro Overlay
  if (showMissionIntro && selectedMission) {
    return (
      <div className="mandap-game-container">
        <div className="mission-intro-overlay">
          <div className="mission-intro-content">
            <div
              className="mission-intro-ganesha"
              style={{ backgroundImage: `url(${ganeshaImage})` }}
            />
            <div className="mission-intro-speech">
              {selectedMission.type === 'fix'
                ? "Oh! Something feels messy…Can you help me fix it?"
                : "Let's prepare for my puja together! Follow my steps carefully!"}
            </div>
            <button
              className="mission-start-button"
              onClick={() => {
                setShowMissionIntro(false);

                // Set guidance message based on mission type
                if (selectedMission.type === 'fix') {
                  setGuidanceMessage('Tap the RED glowing decorations to fix them!');
                } else {
                  const firstStep = selectedMission.steps?.[0];
                  setGuidanceMessage(firstStep?.instruction || 'Let\'s begin!');
                }
              }}
            >

              🌸 Let's Begin!
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show the actual game (FREE_PLAY or CHALLENGE with selected mission)
  if (currentMode === GAME_MODES.FREE_PLAY || (currentMode === GAME_MODES.CHALLENGE && selectedMission && !showMissionIntro)) {
    const isInMission = currentMode === GAME_MODES.CHALLENGE && selectedMission;
    const currentStepData = (isInMission && selectedMission.type !== 'fix' && selectedMission.steps)
      ? selectedMission.steps[currentStep - 1]
      : null;
    const diyaLit = selectedMission?.id === 'puja-prep' && Array.from(gameState.placedDecorations.values())
      .flat().some(d => d.id === 'golden_ornate');

    return (

      <div className={`mandap-decoration-container ${isDragging ? 'dragging-active' : ''} ${diyaLit ? 'mandap-lit' : ''}`}>
        <div className="mandap-exit">
          <button type="button" onClick={backToModes} aria-label="Back to the three choices">← Back</button>
          {!isInMission && (
            <button type="button" onClick={resetMissionState} aria-label="Start the mandap again">Start Over</button>
          )}
        </div>
        {/* Background with mandap-bg image */}
        <div
          className="mandap-background"
          style={{
            backgroundImage: `url(${mandapBgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />

        {/* --- DYNAMIC HEADER PILL --- */}
        {/* Show in Free Play OR Puja Prep OR Fix Mode */}
        {!showAarti && (currentMode === GAME_MODES.FREE_PLAY || selectedMission?.id === 'puja-prep' || selectedMission?.type === 'fix') && (
          <div className="game-header-container">
            <div className="dynamic-header-pill header-bounce">

              <div className="header-text">
                {headerTip ? (
                  <div className="header-content-row" style={{ color: '#E65100' }}>
                    {headerTip}
                  </div>
                ) : (
                  getHeaderContent()
                )}
              </div>

              <div className="header-decoration">
                ✿ ✿ ✿
              </div>
            </div>
          </div>
        )}

        <ZoneBadgeButton variant="gameplay" zoneId="festival-square" onBack={() => onNavigate?.('zone-welcome')} />
        <ResumeCountdown value={countdownValue} />



        {/* Minimal Mission Header */}
        {/* Simple Mission Progress 
{isInMission && selectedMission && selectedMission.id === 'puja-prep' && (  <div className="simple-mission-panel">
    <div className="mission-icon">{selectedMission.icon}</div>
    <div className="mission-info">
      <div className="mission-name">{selectedMission.name}</div>
      <div className="mission-progress">
        {completedSteps.length}/{selectedMission.steps?.length || 5}
      </div>
    </div>
  </div>
)}


{/* Bottom Instruction Bar 
{isInMission && guidanceMessage && (
  <div className="mission-bottom-bar">
    <div className="mission-instruction-text">{guidanceMessage}</div>
    {currentStepData && (
      <div 
        className={`mission-item-button ${gameState.selectedDecoration?.id === currentStepData.item ? 'selected' : ''}`}
        onClick={() => {
          const decorationData = Object.values(DECORATION_CATEGORIES)
            .flatMap(cat => cat.items)
            .find(item => item.id === currentStepData.item);
          if (decorationData) {
            handleDecorationSelect(decorationData);
          }
        }}
      >
        <span className="mission-item-emoji">{currentStepData.emoji}</span>
        <span className="mission-item-name">Tap to Select</span>
      </div>
    )}
  </div>
)}*/}

        {showStepSuccess && lastCompletedStep && (
          <div className="step-success-overlay" onClick={() => setShowStepSuccess(false)}>

            {/* 1. CONFETTI LAYER (New) */}
            <div className="confetti-container">
              {/* Create 30 pieces of confetti */}
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="confetti-piece"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 1.5}s`,
                    animationDuration: `${2 + Math.random() * 2}s`
                  }}
                />
              ))}
            </div>

            {/* 2. SUCCESS CARD */}
            <div className="step-success-message">
              {/* Success Icon/Image */}
              {lastCompletedStep.item ? (
                <img
                  src={DECORATION_IMAGES[
                    Object.values(DECORATION_CATEGORIES)
                      .flatMap(cat => cat.items)
                      .find(i => i.id === lastCompletedStep.item)?.image
                  ]}
                  alt="Success"
                  className="success-popup-img"
                />
              ) : (
                <div style={{ fontSize: '60px' }}>✨</div>
              )}

              <h2>{Object.values(DECORATION_CATEGORIES).flatMap(cat => cat.items)
                .find(i => i.id === lastCompletedStep.item)?.name || 'Perfect!'}</h2>
              <p>{lastCompletedStep.culturalNote || lastCompletedStep.successMessage}</p>
            </div>
          </div>
        )}

        {showAarti && (
          <AartiMoment onDone={() => {
            localStorage.setItem(pujaKey, 'true');
            setPujaDone(true);
            setShowAarti(false);
            setShowMissionComplete(true);
          }} />
        )}

        {/* Main Mandap Structure */}
        <div className="mandap-structure">
          <img
            src={mandapImage}
            alt="Mandap Structure"
            className="mandap-base-image"
          />

          {/* Clickable zones & Ghosts */}
          {/* Clickable zones & Ghosts (Unified Logic) */}
          {Object.entries(MANDAP_ZONES).map(([zoneId, zone]) => {
            const isInMission = currentMode === GAME_MODES.CHALLENGE && selectedMission;

            // 1. FREE PLAY - Create one big clickable area
            if (currentMode === GAME_MODES.FREE_PLAY) {
              if (zoneId !== 'roof-left') return null; // Only render one zone that acts as the screen
              zone = { x: 0, y: 0, width: 100, height: 100 };
            }

            // 2. SETUP VARIABLES
            const isFixMode = selectedMission?.type === 'fix';
            const isPujaPrep = selectedMission?.id === 'puja-prep';

            // Check if this zone should be highlighted
            const isFixTarget = isFixMode && selectedWrongItem?.correctZone === zoneId;
            const isPujaTarget = isPujaPrep && highlightedZones.has(zoneId);
            const isGenericHighlight = !isPujaTarget && !isFixTarget && highlightedZones.has(zoneId);

            // 3. GHOST ITEM LOGIC
            let ghostImage = null;

            // Show ghost for Puja Prep
            if (isPujaTarget) {
              const currentStepData = selectedMission.steps[currentStep - 1];
              if (currentStepData && currentStepData.zone === zoneId) {
                const allItems = Object.values(DECORATION_CATEGORIES).flatMap(c => c.items);
                const targetItem = allItems.find(i => i.id === currentStepData.item);
                if (targetItem) ghostImage = DECORATION_IMAGES[targetItem.image];
              }
            }

            // Show ghost for Fix Mode (Show the item you are holding!)
            if (isFixTarget && selectedWrongItem) {
              ghostImage = DECORATION_IMAGES[selectedWrongItem.image];
            }

            // 4. CLASS LOGIC (Use 'highlighted' for the ring effect)
            let zoneClass = 'mandap-zone';

            if (isFixTarget || isPujaTarget) {
              zoneClass += ' highlighted'; // Triggers Ring + Sparkles
            } else if (isGenericHighlight) {
              zoneClass += ' highlighted';
            }

            // Hide irrelevant zones in missions
            if (isInMission && !isFixMode && !isPujaTarget && !isFixTarget && !isGenericHighlight) {
              return null;
            }

            return (
              <div
                key={zoneId}
                className={zoneClass}
                onClick={(event) => handleZoneClick(zoneId, event)}
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  width: `${zone.width}%`,
                  height: `${zone.height}%`,
                  pointerEvents: 'auto'
                }}
              >
                {/* 👻 RENDER THE GHOST HERE */}
                {ghostImage && (
                  <img src={ghostImage} alt="ghost" className="ghost-item" />
                )}
              </div>
            );
          })}
          {/* Placed Decorations - WITH DRAGGING */}
          {/* Placed Decorations - WITH DRAGGING */}
          {/* Placed Decorations - CLEAN COMPONENT */}
          {Array.from(gameState.placedDecorations.entries()).map(([zoneId, decorations]) => {
            const decorationsArray = Array.isArray(decorations) ? decorations : [decorations];

            return decorationsArray.map((decoration, index) => {
              const itemKey = decoration.uniqueKey || decoration.fixId || `${zoneId}-${index}`;
              return (
              <MandapItem
                key={itemKey}
                itemKey={itemKey}
                savedPosition={gameState.decorationPositions.get(itemKey)}
                decoration={decoration}
                zoneId={zoneId}
                index={index}
                zoneData={MANDAP_ZONES[zoneId]}

                // Pass the state needed for logic
                isFixMode={selectedMission?.type === 'fix'}
                selectedWrongId={selectedWrongItem?.fixId}

                // Pass the functions to handle events
                onUpdatePosition={updateDecorationPosition}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={() => setIsDragging(false)}
                onWrongClick={handleWrongItemClick}
              />
              );
            });
          })}

          {/* Sparkle Effects */}
          {showSparkle && (
            <div className="sparkle-effects">
              {MANDAP_ZONES[showSparkle] && (
                <div
                  className="zone-sparkles"
                  style={{
                    left: `${MANDAP_ZONES[showSparkle].x + MANDAP_ZONES[showSparkle].width / 2}%`,
                    top: `${MANDAP_ZONES[showSparkle].y + MANDAP_ZONES[showSparkle].height / 2}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="sparkle"
                      style={{
                        animationDelay: `${Math.random() * 0.5}s`
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Milestone Sparkles */}
          {milestoneSparkle && (
            <div className="milestone-sparkle-effects">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="celebration-sparkle"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Sparkle Burst Effects on Item Placement */}
        {sparklePositions.size > 0 && (
          <>
            {Array.from(sparklePositions.entries()).map(([key, pos]) => (
              <div
                key={key}
                className="sparkle-effect"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  position: 'absolute',
                  pointerEvents: 'none',
                  zIndex: 30
                }}
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="sparkle-star" />
                ))}
              </div>
            ))}
          </>
        )}

        {/* Simple Ganesha Character - Peaceful Observer */}
        <div className="ganesha-simple">
          <div
            className="ganesha-simple-image"
            style={{ backgroundImage: `url(${ganeshaImage})` }}
          />
        </div>

        {/* Cultural Note Display */}
        {showCulturalNote && (
          <div
            className="cultural-note-display"
            style={{
              left: `${showCulturalNote.zone.x + showCulturalNote.zone.width / 2}%`,
              top: `${showCulturalNote.zone.y - 5}%`,
              transform: 'translate(-50%, -100%)'
            }}
          >
            {showCulturalNote.message}
          </div>
        )}
        {/* --- MISSION SIDEBARS (Modular) --- */}
        {isInMission && (selectedMission?.id === 'puja-prep' || selectedMission?.type === 'fix') ? (
          <>
            {/* 1. FIX MODE SIDEBAR */}
            {selectedMission?.type === 'fix' && (
              <FixSidebar
                wrongPlacements={selectedMission.wrongPlacements}
                wrongItemsMap={wrongItemsMap}
                selectedWrongItem={selectedWrongItem}
                onSelectWrongItem={(item) => handleWrongItemClick(item)}
              />
            )}

            {/* 2. PUJA PREP SIDEBAR */}
            {selectedMission?.id === 'puja-prep' && (
              <PujaSidebar
                steps={selectedMission.steps}
                completedSteps={completedSteps}
                currentStep={currentStep}
                onSelectStep={(decoration, zone) => {
                  handleDecorationSelect(decoration);
                  setHighlightedZones(new Set([zone]));
                }}
              />
            )}
          </>
        ) : (

          /* FREE PLAY MODE - Show Categories */
          !isInMission && !gameState.selectedCategory && gameState.phase !== PHASES.COMPLETE && (
            <div className="inventory-tray">
              <div className="categories-title">Choose Decorations:</div>
              <div className="category-buttons">
                {Object.entries(DECORATION_CATEGORIES).map(([key, category]) => (
                  <div
                    key={key}
                    className="category-button"
                    onClick={() => handleCategorySelect(key.toLowerCase())}
                  >
                    <span className="category-icon">{category.icon}</span>
                    <span className="category-name">{category.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        )}

        {/* Inventory Tray - Items (for Free Play) 
{gameState.selectedCategory && gameState.phase !== PHASES.COMPLETE && !isInMission && (
  <div 
    className={`inventory-tray ${isDragging ? 'dragging-active' : ''}`}
  >
    <div className="items-header">
      <button 
        className="back-button"
        onClick={() => {
          setGameState(prev => ({
            ...prev,
            selectedCategory: null,
            selectedDecoration: null
          }));
          clearHighlights();
        }}
      >
        ← Back
      </button>
      <div className="items-title">
        {DECORATION_CATEGORIES[gameState.selectedCategory.toUpperCase()]?.name}
      </div>
    </div>
    <div className="item-buttons">
      {DECORATION_CATEGORIES[gameState.selectedCategory.toUpperCase()]?.items.map((item) => (
        <div
          key={item.id}
          className={`item-button ${gameState.selectedDecoration?.id === item.id ? 'selected' : ''}`}
          onClick={() => handleDecorationSelect(item)}
        >
          <img 
            src={DECORATION_IMAGES[item.image]} 
            alt={item.name}
            className="item-image"
          />
          <span className="item-name">{item.name.split(' ')[0]}</span>
        </div>
      ))}
    </div>
  </div>
)}*/}

        {/* Inventory Tray - Items (for Free Play) */}
        {gameState.selectedCategory && gameState.phase !== PHASES.COMPLETE && !isInMission && (
          <div
            className={`inventory-tray items-mode ${isTrayCollapsed ? 'collapsed' : ''} ${isDragging ? 'dragging-active' : ''}`}
          >

            {/* 1. TOGGLE HANDLE (The Tab on the side) */}
            <div
              className="tray-toggle"
              onClick={() => setIsTrayCollapsed(!isTrayCollapsed)}
            >
              {isTrayCollapsed ? '◀' : '▶'}
            </div>

            {/* 2. HEADER */}
            <div className="items-header">
              <button
                className="back-button"
                onClick={() => {
                  setGameState(prev => ({
                    ...prev,
                    selectedCategory: null,
                    selectedDecoration: null
                  }));
                  clearHighlights();
                  setIsTrayCollapsed(false); // Reset to full width
                }}
              >
                ←
              </button>

              {/* Title - Fades out when collapsed */}
              <div className={`items-title ${isTrayCollapsed ? 'fade-out' : ''}`}>
                {DECORATION_CATEGORIES[gameState.selectedCategory.toUpperCase()]?.name}
              </div>
            </div>

            {/* 3. ITEM LIST */}
            <div className="item-buttons">
              {DECORATION_CATEGORIES[gameState.selectedCategory.toUpperCase()]?.items.map((item) => (
                <div
                  key={item.id}
                  className={`item-button ${gameState.selectedDecoration?.id === item.id ? 'selected' : ''}`}
                  onClick={() => handleDecorationSelect(item)}
                >
                  <img
                    src={DECORATION_IMAGES[item.image]}
                    alt={item.name}
                    className="item-image"
                  />

                  {/* Hide text when collapsed */}
                  {!isTrayCollapsed && (
                    <span className="item-name">
                      {item.name} {/* <--- NOW IT SHOWS FULL NAME */}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}


        {/* Delete Zone */}
        {isDragging && nearDeleteZone && (
          <div className="delete-zone-boundaries">
            <div className="delete-zone-right">
              <span className="delete-zone-text">Drag here to delete</span>
            </div>
          </div>
        )}

        {/* Progress Display */}
        <div className="progress-display">
          <div className="progress-item">
            <span className="progress-icon">⭐</span>
            <span className="progress-value">{gameState.stars}</span>
          </div>
          <div className="progress-item">
            <span className="progress-icon">🎎</span>
            <span className="progress-value">{gameState.decorationCount}</span>
          </div>
        </div>

        {/* Start Over Button 
      <div className="start-over-button" onClick={() => {
        // Clear saved game
        localStorage.removeItem('mandapGame');
        
        // Reset everything
        setGameState({
          phase: PHASES.DISCOVERY,
          selectedCategory: null,
          selectedDecoration: null,
          placedDecorations: new Map(),
          decorationPositions: new Map(),
          decorationCount: 0,
          stars: 0,
          gameStartTime: Date.now(),
          completed: false,
          showDoneButton: false
        });
        setHighlightedZones(new Set());
        setShowSparkle(null);
        setShowCulturalNote(null);
        setMilestoneSparkle(false);
        setIsDragging(false);
      }}>
        <span>🔄</span>
        <span>Start Over</span>
      </div>

      {/* Done Decorating Button 
      {gameState.showDoneButton && !gameState.completed && (
        <div className="done-decorating-button" onClick={() => {
          setGameState(prev => ({ ...prev, completed: true }));
          
          // Show completion after shorter delay
          safeSetTimeout(() => {
            setShowSceneCompletion(true);
          }, 1500);
        }}>
          <span>🛕</span>
          <span>My Mandap is Ready!</span>
        </div>
      )}

      {/* Done Decorating Button 
{gameState.showDoneButton && !gameState.completed && (
  <div className="done-decorating-button" onClick={() => {
    setGameState(prev => ({ ...prev, completed: true }));
    
    // Show completion after shorter delay
    safeSetTimeout(() => {
      setShowSceneCompletion(true);
    }, 1500);
  }}>
    <span>🛕</span>
    <span>My Mandap is Ready!</span>
  </div>
)}

{/* Mission Completion Overlay */}
        <MissionCompletionOverlay
          show={showMissionComplete}
          missionName={completedMissionData?.name}
          starsEarned={completedMissionData?.starsEarned}
          totalTime={completedMissionData?.totalTime}

          onPlayAgain={() => {
            setShowMissionComplete(false);
            resetMissionState();
            setShowMissionIntro(true); // Restart same mission
          }}

          onTryAnother={() => {
            setShowMissionComplete(false);
            resetMissionState();
            setSelectedMission(null);
            setCurrentMode(GAME_MODES.SELECTION);
          }}
        />




        {/* Game Pause Menu */}
        <GamePauseMenu
          show={showPauseMenu}
          gameName="Mandap Decoration"
          currentStars={gameState.stars}
          hasDesignOption={false}
          onResume={() => setShowPauseMenu(false)}
          onRestart={() => {
            setShowPauseMenu(false);
            if (selectedMission) {
              resetMissionState();
              setShowMissionIntro(true);
            } else {
              localStorage.removeItem('mandapGame');
              setGameState({ phase: PHASES.DISCOVERY, selectedCategory: null, selectedDecoration: null, placedDecorations: new Map(), decorationPositions: new Map(), decorationCount: 0, stars: 0, gameStartTime: Date.now(), completed: false, showDoneButton: false });
              resetMissionState();
              setHighlightedZones(new Set());
              setShowSparkle(null);
              setShowCulturalNote(null);
              setMilestoneSparkle(false);
              setShowSceneCompletion(false);
              setNearDeleteZone(false);
              setGuidanceMessage('Start fresh! Choose decorations to begin! 🎨');
            }
          }}
          onBackToModes={() => {
            setShowPauseMenu(false);
            resetMissionState();
            setSelectedMission(null);
            setCurrentMode(GAME_MODES.SELECTION);
          }}
          onComplete={() => {
            setShowPauseMenu(false);
            setGameState(prev => ({ ...prev, completed: true }));
            safeSetTimeout(() => { setShowSceneCompletion(true); }, 1500);
          }}
        />

        {/* Festival Square Completion */}
        {showSceneCompletion && (
          <SceneCompletionCelebration
            show={showSceneCompletion}
            zoneId="festival-square"
            sceneId="game4"
            sceneName="Mandap Decoration"
            completionTitle={completionModalContent?.title}
            completionSubtitle={completionModalContent?.subtitle}
            discoveredSymbols={completionIcons}
            symbolImages={{
              'mandap-learn-icon': coconutIcon,
              'mandap-build-icon': diyaIcon,
              'mandap-decorate-icon': flowerIcon
            }}
            starsEarned={gameState.stars}
            totalStars={8}
            nextSceneName="Modak Cooking"
            childName="little decorator"
            completionData={{
              completed: true,
              stars: gameState.stars || 8,
              badges: { decoration: true }
            }}
            onContinue={() => {
              console.log('🏛️ MANDAP CONTINUE: Completed all Festival games!');

              const profileId = localStorage.getItem('activeProfileId');
              if (profileId) {
                ProgressManager.updateSceneCompletion(profileId, 'festival-square', 'game4', {
                  completed: true,
                  stars: gameState.stars,
                  badges: { decoration: true }
                });

                GameStateManager.saveGameState('festival-square', 'game4', {
                  completed: true,
                  stars: gameState.stars,
                  badges: { decoration: true }
                });

                console.log('✅ MANDAP CONTINUE: Completion data saved');
                console.log('🎉 ALL FESTIVAL SQUARE GAMES COMPLETED!');
              }

              // Loop back to first scene (festival-square is circular)
              setTimeout(() => {
                console.log('🔄 MANDAP: Looping back to Festival Beats (game1)');

                // Navigate to next scene (circular — loops to game1)
                onNavigate?.('scene-complete-continue');
              }, 100);
            }}

            onReplay={() => {
              console.log('🎮 MANDAP REPLAY: Play Again');

              const profileId = localStorage.getItem('activeProfileId');
              if (profileId) {
                // Clear ALL storage
                localStorage.removeItem(`temp_session_${profileId}_festival-square_game4`);
                localStorage.removeItem(`replay_session_${profileId}_festival-square_game4`);
                localStorage.removeItem(`play_again_${profileId}_festival-square_game4`);
                localStorage.removeItem('mandapGame');

                SimpleSceneManager.setCurrentScene('festival-square', 'game4', false, false);
                console.log('🗑️ MANDAP: All storage cleared');
              }

              // RESET ALL GAME STATE - fresh start
              resetScene();
              setGameState({
                phase: 'intro',
                placedDecorations: new Map(),
                decorationPositions: new Map(),
                stars: 0,
                showDoneButton: false,
                completed: false
              });
              setHighlightedZones(new Set());
              setShowSparkle(null);
              setShowCulturalNote(null);
              setMilestoneSparkle(false);
              setShowSceneCompletion(false);
              setNearDeleteZone(false);

              console.log('🔄 MANDAP: Game reset complete');
            }}

            onBackToMap={() => {
              console.log('🗺️ MANDAP MAP: Back to Festival Square');

              // Clear current scene tracking
              SimpleSceneManager.clearCurrentScene();

              if (onNavigate) {
                onNavigate('zone-welcome'); // Goes to Festival Square zone welcome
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
  }

  // If somehow no mode matches, show loading
  return <div>Loading...</div>;
};

const MandapDecorationGame = ({ onComplete, onNavigate, zoneId = 'festival-square', sceneId = 'game4' }) => (
  <SceneManager zoneId={zoneId} sceneId={sceneId} initialState={{ phase: 'intro' }}>
    {({ sceneState, sceneActions, isReload }) => (
      <MandapDecorationContent
        sceneState={sceneState} sceneActions={sceneActions} isReload={isReload}
        onComplete={onComplete} onNavigate={onNavigate} zoneId={zoneId} sceneId={sceneId}
      />
    )}
  </SceneManager>
);

export default MandapDecorationGame;
