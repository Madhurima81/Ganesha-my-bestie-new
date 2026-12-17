import React, { useEffect, useRef, useState } from 'react';
import './SceneCompletionCelebration.css';
import FreshAnimImg from '../animation/FreshAnimImg';
import GameStateManager from "../../services/GameStateManager";
import SanskritVoiceRecorder from '../audio/SanskritVoiceRecorder';
import { applyCompletionScreenTheme } from "../../theme/CompletionScreenThemeAdapter";
import { applyRecorderTheme } from "../../theme/RecorderThemeAdapter";
import { GANESHA_POSE_ASSETS } from '../../config/ganeshaUsageSystem';
import { preparePose, usePreloadPoses } from '../animation/PoseImage';
import ProfilePillBtn from '../shared/ProfilePillBtn';
import { getProfilePillBtnStyle } from '../../config/ZoneThemes';
import { sfx } from '../../audio/sfx';
import { unfinishedScenesInZone } from '../../utils/zoneRemaining';
import { markHomeFromCompletion } from '../../utils/zoneNavigationState';
import { SYMBOL_MOUNTAIN_STILLS } from '../../../zones/symbol-mountain/shared/symbolGifs';
import { SHLOKA_SYMBOL_STILLS } from '../../../zones/shloka-river/shared/shlokaSymbolGifs';

// Small tiles show the LAST frame of the symbol's GIF (so they match it); tapping a tile opens the GIF itself.
const stillFor = (id, fallback) => SYMBOL_MOUNTAIN_STILLS[id] || SHLOKA_SYMBOL_STILLS[id] || fallback;
import ModalShell, { ModalGhostLinks, getModalThemeVars } from '../../../zones/shared/components/ModalShell';

const SceneCompletionCelebration = ({
  show = false,
  sceneName = "Adventure",
  completionTitle = null,
  completionSubtitle = null,
  discoveredSymbols = [],
  symbolImages = {},
  badgeImage = null,
  symbolData = {}, // { symbolId: { title, description } }
  nextSceneName = "Next Adventure",
  primaryLabel = null,
  primaryAction = null, // NEW: { text, icon, onClick, subtext }
  onContinue,
  onReplay,
  onExploreZones,
  onBackToMap,
  onHome,
  sceneId = 'pond',
  completionData = null,
  onComplete = null,
  childName = "Little Explorer",
  isFinalScene = false,
  zoneId = null,
  containerType = "backpack",
  appImages = {},
  // App trophy row props (containerType="apps")
  appData = {}, // { appId: { title, description, syllables, color } }
  savedRecordings = {},
  // Closing modal drawn with the SAME card as the opening modal (title, subtitle, trophy icons, one button, 2 ghost links).
  // Opt-in per scene while it is proven (Modak first); other layouts fall back to the classic card.
  sharedShell = false
}) => {
  const [symbolsInContainer, setSymbolsInContainer] = useState([]);
  const [selectedSymbol, setSelectedSymbol] = useState(null); // for symbol popup
  const [selectedApp, setSelectedApp] = useState(null); // for app recorder popup
  const [isExiting, setIsExiting] = useState(false);
  const symbolTimeoutsRef = useRef([]);
  const resolvedZoneId = zoneId || GameStateManager.currentZone || 'symbol-mountain';
  const isZoneFinalCompletionBadge =
    isFinalScene &&
    ['symbol-mountain', 'shloka-river', 'cave-of-secrets'].includes(resolvedZoneId);
  const finalBadgeConfig = {
    'symbol-mountain': {
      icon: '/images/icons/symbols-icon-opt.webp',
      alt: 'Symbol',
      glowClass: 'symbol-final-icon-glow',
    },
    'shloka-river': {
      icon: '/images/icons/chant-icon.png',
      alt: 'Chant',
      glowClass: 'symbol-final-icon-glow-blue',
    },
    'cave-of-secrets': {
      icon: '/images/icons/meanings-icon.png',
      alt: 'Meaning',
      glowClass: 'symbol-final-icon-glow-purple',
    },
  };

  // Warm closing artwork while the scene is still being played.
  usePreloadPoses([
    GANESHA_POSE_ASSETS.sitModakBlink, badgeImage,
    ...Object.values(symbolImages), ...Object.values(appImages),
    ...(isZoneFinalCompletionBadge ? [finalBadgeConfig[resolvedZoneId]?.icon] : []),
  ].filter(Boolean));
  // Value-based dependencies keep parent rerenders from restarting the reveal.
  const trophySources = JSON.stringify([...new Set(discoveredSymbols)].map(symbol => [
    symbol, containerType === 'apps' ? appImages[symbol] : symbolImages[symbol],
  ]));

  useEffect(() => {
    if (!show) return;
    applyCompletionScreenTheme(resolvedZoneId);
  }, [show, resolvedZoneId]);

  useEffect(() => {
    if (selectedApp) {
      applyRecorderTheme(resolvedZoneId);
    }
  }, [selectedApp, resolvedZoneId]);

  // Double-tap guard (mirrors HomeButton's isNavigating flag). Once any action
  // button fires, further taps are ignored until the celebration is hidden
  // again — otherwise a fast second tap on the next-scene pill during the
  // 700ms exit animation queued a second onComplete + navigation.
  const actionLockRef = useRef(false);
  const acquireActionLock = () => {
    if (actionLockRef.current) return false;
    actionLockRef.current = true;
    return true;
  };

  useEffect(() => {
    if (show) {
      setIsExiting(false);
      actionLockRef.current = false;
    }
  }, [show]);

  useEffect(() => {
    if (!show) {
      symbolTimeoutsRef.current.forEach(clearTimeout);
      symbolTimeoutsRef.current = [];
      setSymbolsInContainer([]);
      return;
    }

    symbolTimeoutsRef.current.forEach(clearTimeout);
    symbolTimeoutsRef.current = [];
    let cancelled = false;
    JSON.parse(trophySources).forEach(([symbol, src], index) => {
      const ready = src ? preparePose(src).catch(() => {}) : Promise.resolve();
      const timeoutId = setTimeout(() => {
        ready.then(() => {
          if (!cancelled) setSymbolsInContainer(prev => prev.includes(symbol) ? prev : [...prev, symbol]);
        });
      }, 500 + (index * 400));
      symbolTimeoutsRef.current.push(timeoutId);
    });

    return () => {
      cancelled = true;
      symbolTimeoutsRef.current.forEach(clearTimeout);
      symbolTimeoutsRef.current = [];
    };
  }, [show, trophySources]);

  // One shared completion sound for every scene: plays once each time the modal appears.
  useEffect(() => {
    if (show) sfx.play('transition');
  }, [show]);

  // Stamp temp session as completed when celebration shows.
  // This ensures "Continue Journey" navigates to zone-welcome (not back into the scene).
  // Also saves to permanent storage (GameStateManager) so replay doesn't erase completion.
  // Most scenes pass `completionData` as an inline object literal, so its identity
  // changes on every parent re-render (fireworks, timers) while this modal is open.
  // Dedupe on the serialised value instead, so the temp-session stamp and the
  // permanent save run once per distinct payload, not once per render.
  const completionSignature = JSON.stringify(completionData ?? null);
  const lastSavedSignatureRef = useRef(null);
  useEffect(() => {
    if (!show) lastSavedSignatureRef.current = null;
  }, [show]);

  useEffect(() => {
    if (!show || !sceneId || !resolvedZoneId) return;
    if (lastSavedSignatureRef.current === completionSignature) return;
    lastSavedSignatureRef.current = completionSignature;
    const profileId = localStorage.getItem('activeProfileId');
    if (!profileId) return;
    const tempKey = `temp_session_${profileId}_${resolvedZoneId}_${sceneId}`;
    try {
      const existing = JSON.parse(localStorage.getItem(tempKey) || '{}');
      localStorage.setItem(tempKey, JSON.stringify({
        ...existing,
        showingCompletionScreen: true,
        completed: true,
        phase: 'complete',
        timestamp: Date.now(),
      }));
    } catch (e) {}

    // The permanent "finished once" mark first, on its own: even if the save below is skipped or later
    // cleared, a replay can never un-finish this scene (GameStateManager.getGameProgress heals from it).
    try { GameStateManager.markCompletedOnce(resolvedZoneId, sceneId, completionData?.stars ?? 3); } catch (e) {}

    // Persist completion to permanent storage so it survives replay/refresh
    try {
      const saveData = {
        completed: true,
        stars: completionData?.stars ?? 3,
        ...(completionData || {}),
        phase: 'complete',
      };
      GameStateManager.saveGameState(resolvedZoneId, sceneId, saveData);
    } catch (e) {}
  }, [show, sceneId, resolvedZoneId, completionSignature]); // eslint-disable-line react-hooks/exhaustive-deps

  // `alreadyLocked` is passed by handleContinueWithAnimation, which takes the
  // lock itself before its 700ms delay so the deferred handleAction still runs.
  const handleAction = (callback, skipComplete = false, alreadyLocked = false) => {
    if (!alreadyLocked && !acquireActionLock()) return;
    if (!alreadyLocked) sfx.play('tap'); // locked callers (primary button) tapped on click already
    if (!skipComplete && onComplete && completionData) {
      onComplete(sceneId, completionData);
    }
    callback?.();
  };

  const handleContinueWithAnimation = (callback) => {
    if (!acquireActionLock()) return;
    setIsExiting(true);
    setTimeout(() => {
      setIsExiting(false);
      callback?.();
    }, 700);
  };
  const handleExplore = onExploreZones || onBackToMap;

  // Home on the completion card means "on to what is next". Zone Welcome would otherwise show this finished
  // scene again with Play Again (the one-visit return focus meant for the zone badge). App reads this mark
  // when it lands on Zone Welcome. DECISIONS 2026-11-04.
  const goHome = () => {
    markHomeFromCompletion();
    handleAction(handleExplore);
  };

  // The primary button: next adventure (or Home on a final scene). Shared by the classic and the shared-card layout.
  const handlePrimaryClick = () => {
    sfx.play('tap');
    if (isFinalScene) {
      handleContinueWithAnimation(() => handleAction((primaryLabel && onContinue) || onHome || onContinue || handleExplore, false, true));
      return;
    }
    const currentZone = resolvedZoneId || GameStateManager.currentZone || 'symbol-mountain';
    const nextSceneInfo = GameStateManager.getNextScene(currentZone, sceneId);
    if (nextSceneInfo) {
      GameStateManager.clearSceneState(nextSceneInfo.zone, nextSceneInfo.scene);
    }
    handleContinueWithAnimation(() => handleAction(onContinue, false, true));
  };
  const cleanedSubtitle = (completionSubtitle || `${sceneName} is glowing because of you!`)
    .replace(/\s*Wonderful work, little friend\.?/i, '')
    .trim();

  // Symbol popup - when tapping a trophy symbol (shared by both layouts)
  const symbolPopup = selectedSymbol && symbolData[selectedSymbol] && (
        <div className="ganesha-popup-overlay" onClick={() => setSelectedSymbol(null)} style={{ zIndex: 9999 }}>
          <div className="ganesha-popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="ganesha-popup-close-btn" onClick={() => setSelectedSymbol(null)}>×</button>
            <div className="ganesha-popup-img-container">
              {symbolImages[selectedSymbol] && (
                <FreshAnimImg key={selectedSymbol} src={symbolImages[selectedSymbol]} alt={selectedSymbol} className="ganesha-popup-custom-img" />
              )}
            </div>
            <h2 className="ganesha-popup-title">{symbolData[selectedSymbol].title}</h2>
            <p className="ganesha-popup-description">{symbolData[selectedSymbol].description}</p>
            <button className="ganesha-popup-continue-btn" onClick={() => setSelectedSymbol(null)}>Got it!</button>
          </div>
        </div>);

  if (!show) return null;

  // The shared card covers two layouts: trophy icons (symbols found) or the zone-final badge picture.
  // Anything else (badgeImage, a custom primary action, recorder trophies) keeps the classic card.
  const sharedHasTrophies = containerType === 'backpack' && discoveredSymbols.length > 0;
  const sharedHasZoneBadge = isZoneFinalCompletionBadge && !sharedHasTrophies;
  const useSharedShell =
    sharedShell && !badgeImage && !primaryAction && (sharedHasTrophies || sharedHasZoneBadge);

  // Symbol Mountain's ending is presented as the zone reward (glow, sparkles, "Zone Mastered").
  // Only when every other scene is finished; otherwise say how many are left (the next zone stays locked until then).
  const scenesLeft = sharedHasZoneBadge && resolvedZoneId === 'symbol-mountain'
    ? unfinishedScenesInZone(resolvedZoneId, sceneId)
    : 0;
  const isMasteryReward = sharedHasZoneBadge && resolvedZoneId === 'symbol-mountain' && scenesLeft === 0;

  if (useSharedShell) {
    return (
      <div className={`celebration-backdrop${isExiting ? ' exiting' : ''}`}>
        <ModalShell
          withOverlay={false}
          style={getModalThemeVars(resolvedZoneId)}
          cardClassName={`game-modal-card--closing${isMasteryReward ? ' game-modal-card--mastery' : ''}${isExiting ? ' exiting' : ''}`}
          fitTitle
          character={{ src: GANESHA_POSE_ASSETS.sitModakBlink, alt: 'Ganesha' }}
          title={completionTitle || '\u{1F31F} You Did It!'}
          subtitle={cleanedSubtitle}
          iconsLabel={sharedHasTrophies ? 'You earned' : null}
          icons={sharedHasZoneBadge ? (
            <div className={`game-modal-badge-holder${scenesLeft > 0 ? ' game-modal-badge-holder--pending' : ''}`}>
              <div className="symbol-complete-badge-wrap">
                <div
                  className={`symbol-complete-glow ${finalBadgeConfig[resolvedZoneId]?.glowClass || 'symbol-final-icon-glow'}`}
                  aria-hidden="true"
                />
                <span className="symbol-sparkle sparkle-1" aria-hidden="true" />
                <span className="symbol-sparkle sparkle-2" aria-hidden="true" />
                <span className="symbol-sparkle sparkle-3" aria-hidden="true" />
                <span className="symbol-sparkle sparkle-4" aria-hidden="true" />
                <img
                  src={finalBadgeConfig[resolvedZoneId]?.icon || '/images/icons/symbols-icon-opt.webp'}
                  alt={finalBadgeConfig[resolvedZoneId]?.alt || 'Symbol'}
                  className="symbol-complete-badge symbol-final-icon"
                />
                {isMasteryReward && [1, 2, 3, 4, 5, 6].map((n) => (
                  <span key={n} className={`mastery-star mastery-star-${n}`} aria-hidden="true">{'✦'}</span>
                ))}
              </div>
              {isMasteryReward && <p className="mastery-ribbon">Zone Mastered</p>}
              {scenesLeft > 0 && (
                <p className="game-modal-subtext">
                  {scenesLeft === 1 ? '1 more adventure' : `${scenesLeft} more adventures`} to finish Modak Mountain
                </p>
              )}
            </div>
          ) : (
          symbolsInContainer.map((symbol, index) => {
            const tappable = !!symbolData[symbol];
            return (
              <div
                key={symbol}
                className={`game-modal-icon-item game-modal-icon-item--pop${tappable ? ' game-modal-icon-item--tappable' : ''}`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={tappable ? () => setSelectedSymbol(symbol) : undefined}
                role={tappable ? 'button' : undefined}
                tabIndex={tappable ? 0 : undefined}
              >
                <div className="game-modal-icon-circle">
                  {symbolImages[symbol]
                    ? <img src={stillFor(symbol, symbolImages[symbol])} alt={symbol} />
                    : <span>{'\u2B50'}</span>}
                </div>
                {/* a name only when the symbol has info to show (as in the classic card): keys like "wish-heart" are not names */}
                {tappable && <span className="game-modal-icon-label">{symbol.charAt(0).toUpperCase() + symbol.slice(1)}</span>}
              </div>
            );
          })
          )}
        >
          <ProfilePillBtn
            onClick={handlePrimaryClick}
            label={primaryLabel || (isFinalScene ? 'Home' : 'Next Adventure')}
            size="lg"
            fullWidth={false}
            style={getProfilePillBtnStyle(resolvedZoneId)}
          />
          {!isFinalScene && nextSceneName && <p className="game-modal-subtext">{nextSceneName}</p>}
          <ModalGhostLinks
            links={[
              // a final scene's big button already leaves the scene (Home, or "See My Journey" in My Indian Story):
              // a second "Home" link would repeat it or lead somewhere else under the same name
              ...(isFinalScene ? [] : [{ label: 'Home', onClick: goHome }]),
              { label: 'Play Again', onClick: () => handleAction(onReplay, true) },
            ]}
          />
        </ModalShell>
        {symbolPopup}
      </div>
    );
  }

  return (
    <div className={`celebration-backdrop${isExiting ? ' exiting' : ''}`}>

      {/* Main Container added to match OpeningModal layout */}
      <div className="scene-completion-content" data-gmb-lively="">
        <div className="completion-ganesha-left" aria-hidden="true">
          <img
            className="completion-ganesha"
            src={GANESHA_POSE_ASSETS.sitModakBlink}
            alt="Ganesha"
            style={{
              width: 'min(470px, 100%)',
              height: 'auto',
              aspectRatio: '1 / 1',
              flexShrink: 1,
            }}
          />
        </div>

        {/* Main Card */}
        <div className={`celebration-card${isExiting ? ' exiting' : ''}`}>
          <div className="celebration-soft-sparkles" aria-hidden="true">
            <span className="soft-sparkle soft-sparkle-1" />
            <span className="soft-sparkle soft-sparkle-2" />
            <span className="soft-sparkle soft-sparkle-3" />
            <span className="soft-sparkle soft-sparkle-4" />
            <span className="soft-sparkle soft-sparkle-5" />
            <span className="soft-sparkle soft-sparkle-6" />
          </div>

          {/* Text Header */}
          <div className="celebration-header">
            <span className="celebration-lotus-top" aria-hidden="true" />
            <div className="title-text">{completionTitle || '🌟 You Did It!'}</div>
            <div className="subtitle-text">{cleanedSubtitle}</div>
          </div>

          <div className="celebration-body">

            {/* Symbol/App Trophy Row */}
            <div className="celebration-image-section">
              {badgeImage ? (
                <div className="completion-badge-holder">
                  <img
                    src={badgeImage}
                    alt={`${sceneName} badge`}
                    className="completion-badge completion-badge-img"
                  />
                </div>
              ) : containerType === 'backpack' && discoveredSymbols.length > 0 ? (
                <>
                  <div className="trophy-symbols-row">
                    {symbolsInContainer.map((symbol, index) => (
                      <div
                        key={symbol}
                        className={`trophy-symbol ${symbolData[symbol] ? 'trophy-symbol-tappable' : ''}`}
                        onClick={() => symbolData[symbol] && setSelectedSymbol(symbol)}
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        <div className="trophy-symbol-glow">
                          {symbolImages[symbol] ?
                            <img src={stillFor(symbol, symbolImages[symbol])} alt={symbol} className="trophy-symbol-img" /> :
                            <span>⭐</span>
                          }
                        </div>
                        {symbolData[symbol] && (
                          <p className="trophy-symbol-name">{symbol.charAt(0).toUpperCase() + symbol.slice(1)}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              ) : containerType === 'apps' && discoveredSymbols.length > 0 ? (
                /* App Trophy Row — tapping opens the voice recorder */
                <>
                  <div className="trophy-symbols-row">
                    {symbolsInContainer.map((appId, index) => (
                      <div
                        key={appId}
                        className="trophy-symbol trophy-symbol-tappable"
                        onClick={() => {
                          applyRecorderTheme(resolvedZoneId);
                          setSelectedApp(appId);
                        }}
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        <div className="trophy-symbol-glow">
                          {appImages[appId] ?
                            <img src={stillFor(appId, appImages[appId])} alt={appId} className="trophy-symbol-img" /> :
                            <span>🎵</span>
                          }
                        </div>
                        <p className="trophy-symbol-name">
                          {appId.charAt(0).toUpperCase() + appId.slice(1)}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              ) : containerType === 'smartwatch' ? (
                <div className="container-holder">
                  <img src="/images/smartwatch-screen.png" alt="Smartwatch" className="backpack-image" />
                </div>
              ) : isZoneFinalCompletionBadge ? (
                <div className="symbol-complete-badge-wrap">
                  <div
                    className={`symbol-complete-glow ${finalBadgeConfig[resolvedZoneId]?.glowClass || 'symbol-final-icon-glow'}`}
                    aria-hidden="true"
                  />
                  <span className="symbol-sparkle sparkle-1" aria-hidden="true" />
                  <span className="symbol-sparkle sparkle-2" aria-hidden="true" />
                  <span className="symbol-sparkle sparkle-3" aria-hidden="true" />
                  <span className="symbol-sparkle sparkle-4" aria-hidden="true" />
                  <img
                    src={finalBadgeConfig[resolvedZoneId]?.icon || '/images/icons/symbols-icon-opt.webp'}
                    alt={finalBadgeConfig[resolvedZoneId]?.alt || 'Symbol'}
                    className="symbol-complete-badge symbol-final-icon"
                  />
                </div>
              ) : (
                <div className="container-holder">
                  <img src="/images/meaning-journal.png" alt="Journal" className="backpack-image" />
                </div>
              )}
            </div>
            {/* Action Buttons */}
            <div className="celebration-actions-section">

              <>
                {/* PRIMARY ACTION (if provided) */}
                {primaryAction && (
                  <div className="primary-action-container">
                    <ProfilePillBtn
                      onClick={() => handleAction(primaryAction.onClick)}
                      label={primaryAction.icon ? `${primaryAction.icon} ${primaryAction.text}` : primaryAction.text}
                      size="md"
                      fullWidth={true}
                      style={getProfilePillBtnStyle(resolvedZoneId)}
                    />
                    {primaryAction.subtext && (
                      <p className="primary-action-subtext">{primaryAction.subtext}</p>
                    )}
                  </div>
                )}

                {/* Primary CTA */}
                {!primaryAction && (
                  <div className="primary-action-container">
                    <ProfilePillBtn
                      onClick={handlePrimaryClick}
                      label={primaryLabel || (isFinalScene ? 'Home' : 'Next Adventure')}
                      size="md"
                      fullWidth={true}
                      style={getProfilePillBtnStyle(resolvedZoneId)}
                    />
                    {!isFinalScene && nextSceneName && (
                      <p className="next-adventure-subtext">{nextSceneName}</p>
                    )}
                  </div>
                )}

                {/* Secondary / Tertiary actions */}
                {!primaryAction ? (
                  <div className="celebration-secondary-row">
                    <button
                      type="button"
                      onClick={goHome}
                      className="celebration-btn-teal"
                    >
                      Home
                    </button>
                    <span className="celebration-secondary-sep" aria-hidden="true">•</span>
                    <button
                      type="button"
                      onClick={() => handleAction(onReplay, true)}
                      className="celebration-btn-replay"
                    >
                      Play Again
                    </button>
                  </div>
                ) : (
                  <div className="celebration-actions-row">
                    <ProfilePillBtn
                      onClick={() => handleAction(onReplay, true)}
                      label="Play Again"
                      size="sm"
                      fullWidth={false}
                      style={getProfilePillBtnStyle(resolvedZoneId, {
                        top: '#E8E1D7',
                        base: '#D6CDC0',
                        shadow: '#AA9F90',
                        glow: 'rgba(170, 159, 144, 0.16)'
                      })}
                    />
                    <ProfilePillBtn
                      onClick={() => handleAction(isFinalScene ? (onHome || onContinue || handleExplore) : onContinue)}
                      label={isFinalScene ? 'Home' : nextSceneName}
                      size="sm"
                      fullWidth={false}
                      style={getProfilePillBtnStyle(resolvedZoneId, {
                        top: '#CFE9E6',
                        base: '#A7D4CE',
                        shadow: '#6EA69E',
                        glow: 'rgba(110, 166, 158, 0.18)'
                      })}
                    />
                    <ProfilePillBtn
                      onClick={() => handleAction(handleExplore)}
                      label="Back to Zone"
                      size="sm"
                      fullWidth={false}
                      style={getProfilePillBtnStyle(resolvedZoneId, {
                        top: '#E8E1D7',
                        base: '#D6CDC0',
                        shadow: '#AA9F90',
                        glow: 'rgba(170, 159, 144, 0.16)'
                      })}
                    />
                  </div>
                )}
              </>

            </div>
          </div>
        </div>

      </div>
      {/* End Main Container */}

      {symbolPopup}

      {/* App recorder popup - when tapping app icons (containerType="apps") */}
      {selectedApp && appData[selectedApp] && (
        <SanskritVoiceRecorder
          chantResult={null}
          word={selectedApp}
          syllables={appData[selectedApp].syllables}
          appIcon={appImages[selectedApp]}
          appColor={appData[selectedApp].color || '#FF6B35'}
          savedRecordings={savedRecordings}
          allowSkip={true}
          stopAudio={() => {
            document.querySelectorAll('audio').forEach((audio) => {
              audio.pause();
              audio.currentTime = 0;
            });
          }}
          title="Practice Chanting"
          prompt={`Try saying ${selectedApp.toUpperCase()}`}
          onComplete={() => setSelectedApp(null)}
          onSkip={() => setSelectedApp(null)}
        />
      )}
    </div>
  );
};

export default SceneCompletionCelebration;
