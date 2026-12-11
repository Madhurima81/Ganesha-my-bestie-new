import React, { useCallback, useEffect, useRef, useState } from 'react';
import './OpeningModal.css';
import FreshAnimImg from '../../../lib/components/animation/FreshAnimImg';
import { getOpeningModal } from '../../../lib/config/content';
import { getProfilePillBtnStyle } from '../../../lib/config/ZoneThemes';
import { GANESHA_POSE_ASSETS } from '../../../lib/config/ganeshaUsageSystem';
import useAppVisibility from '../../../lib/hooks/useAppVisibility';
import { createSpeechStartWatcher } from '../../../lib/utils/speechStartWatch';
import { getVoClipUrl, playVoClip, shouldSilenceTts } from '../../../lib/audio/voClip';
import { getGaneshaVoice, applyGaneshaVoice, prepareGaneshaText } from '../../../lib/audio/ganeshaVoiceProfile';
import ProfilePillBtn from '../../../lib/components/shared/ProfilePillBtn';
import ModalShell, { getModalThemeVars } from './ModalShell';
import { sfx } from '../../../lib/audio/sfx';

const CTA_POST_VO_GAP_MS = 5000;
const CTA_FALLBACK_TOTAL_MS = 8000;
const CTA_VO_POLL_INTERVAL_MS = 250;
const AUDIO_PREF_KEY = 'ganesha_audio_enabled';
const FALLBACK_SPARKLE = '\u2728';

import { SYMBOL_MOUNTAIN_STILLS } from '../../symbol-mountain/shared/symbolGifs';
import { SHLOKA_SYMBOL_STILLS } from '../../shloka-river/shared/shlokaSymbolGifs';

// Symbol pictures here are the LAST frame of each symbol's GIF, so they match the animated card.
const PUBLIC_ICON_MAP = {
  mooshika: SYMBOL_MOUNTAIN_STILLS.mooshika,
  modak: SYMBOL_MOUNTAIN_STILLS.modak,
  belly: SYMBOL_MOUNTAIN_STILLS.belly,
  lotus: SYMBOL_MOUNTAIN_STILLS.lotus,
  trunk: SYMBOL_MOUNTAIN_STILLS.trunk,
  eyes: SYMBOL_MOUNTAIN_STILLS.eyes,
  ears: SYMBOL_MOUNTAIN_STILLS.ears,
  tusk: SYMBOL_MOUNTAIN_STILLS.tusk,
  vakratunda: SHLOKA_SYMBOL_STILLS.vakratunda,
  mahakaya: SHLOKA_SYMBOL_STILLS.mahakaya,
  suryakoti: SHLOKA_SYMBOL_STILLS.suryakoti,
  samaprabha: SHLOKA_SYMBOL_STILLS.samaprabha,
  nirvighnam: SHLOKA_SYMBOL_STILLS.nirvighnam,
  kurumedeva: SHLOKA_SYMBOL_STILLS.kurumedeva,
  sarvakaryeshu: SHLOKA_SYMBOL_STILLS.sarvakaryeshu,
  sarvada: SHLOKA_SYMBOL_STILLS.sarvada,
  meaning: '/images/icons/meanings-icon.png',
  'story-home': '\u{1F3E0}',
  'story-language': '\u{1F5E3}\uFE0F',
  'story-festival': '\u{1F389}',
  home: '\u{1F3E0}',
  heart: '\u{1F49B}',
  family: '/images/zones/about-me-hut/family-tree-icon-opt.webp',
  food: '\u{1F34E}',
  color: '\u{1F3A8}',
  activity: '\u26BD',
  'wish-heart': '\u{1F49B}',
  'wish-star': '\u2B50',
  'wish-world': '\u{1F30D}',
  'listen-icon': '\u{1F3A7}',
  'play-icon': '\u{1F3B9}',
  'create-icon': '\u2728',
  'learn-icon': '\u{1F4DA}',
  'draw-icon': '\u{1F3A8}',
  'design-icon': '\u{1FAA1}',
  'recipe-icon': '\u{1F4D6}',
  'cook-icon': '\u{1F372}',
  'serve-icon': '\u{1F37D}\uFE0F',
  'mandap-learn-icon': '\u{1F4DA}',
  'mandap-build-icon': '\u{1F528}',
  'mandap-decorate-icon': '\u2728',
};

const OPENING_BG_MAP = {
  'symbol-mountain': ['/images/modakmtn-bg.webp', '/images/modakmtn-bg.png'],
  'shloka-river': ['/images/shloka-river-bg.webp', '/images/shloka-river-bg.png'],
  'about-me-hut': ['/images/hut-bg.webp', '/images/hut-bg.png'],
  'festival-square': ['/images/festivalsquare-bg.webp', '/images/festivalsquare-bg.png'],
  'cave-of-secrets': ['/images/cave-of-secrets-background.webp', '/images/cave-of-secrets-background.png'],
};

// Load the live zones' opening backgrounds ahead of time, so the screen never shows plain cream first.
const loadedOpeningBg = {};
if (typeof window !== 'undefined' && window.Image) {
  ['symbol-mountain', 'shloka-river', 'about-me-hut'].forEach((zone) => {
    const src = OPENING_BG_MAP[zone][0];
    const img = new window.Image();
    img.onload = () => { loadedOpeningBg[zone] = src; };
    img.src = src;
  });
}

const isGlobalAudioEnabled = () => {
  try {
    const saved = localStorage.getItem(AUDIO_PREF_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
};

const canUseTimedSpeechHint = () => {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator?.userAgent || '';
  return !/iPad|iPhone|iPod/i.test(ua);
};

// Opening line goes through the start-watchdog: a wedged engine (common right after Play Again cancels the
// previous line) drops the first utterance silently; the watcher retries once. KNOWN_PITFALLS 57.
const openingSpeechWatcher =
  typeof window !== 'undefined' && window.speechSynthesis
    ? createSpeechStartWatcher({ speechSynthesis: window.speechSynthesis })
    : null;

// Recorded opening line (voiceover/script.csv), if one exists. Module-level so close/unmount can stop it.
let openingClip = null;
const stopOpeningClip = () => {
  const clip = openingClip;
  openingClip = null;
  clip?.stop(false);
};

const speakOpeningVoiceover = (text, isStillCurrent) => {
  if (typeof window === 'undefined') return false;
  if (!isGlobalAudioEnabled()) return false;
  // A recording wins over TTS (and, unlike TTS, is not blocked on iOS).
  const clipUrl = getVoClipUrl(text);
  if (clipUrl) {
    if (!isStillCurrent()) return false;
    stopOpeningClip();
    const clip = playVoClip(clipUrl, { onEnd: () => { if (openingClip === clip) openingClip = null; } });
    openingClip = clip;
    return true;
  }
  if (shouldSilenceTts(text)) return false; // Sanskrit with no recording: stay silent, never TTS
  if (!canUseTimedSpeechHint()) return false;
  if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance === 'undefined') return false;
  if (!text || !openingSpeechWatcher) return false;

  try {
    openingSpeechWatcher.speak({
      isStillCurrent,
      buildUtterance: () => {
        // Same Ganesha voice as the scenes (see ganeshaVoiceProfile.js).
        const ganeshaVoice = getGaneshaVoice();
        const utterance = new window.SpeechSynthesisUtterance(prepareGaneshaText(text, ganeshaVoice));
        applyGaneshaVoice(utterance, ganeshaVoice);
        utterance.volume = 1;
        return utterance;
      },
    });
    return true;
  } catch {
    return false;
  }
};

const isOpeningVoActive = () => {
  if (typeof window === 'undefined') return false;

  const webSpeechSpeaking = Boolean(window.speechSynthesis?.speaking);
  const activeAudioElements =
    typeof document !== 'undefined'
      ? Array.from(document.querySelectorAll('audio')).filter(
          (audioEl) =>
            !audioEl.paused &&
            !audioEl.ended &&
            !audioEl.loop &&
            !audioEl.muted &&
            audioEl.volume > 0
        )
      : [];

  return webSpeechSpeaking || activeAudioElements.length > 0;
};

const stopAllOpeningVoAudio = () => {
  stopOpeningClip();
  if (typeof document !== 'undefined') {
    document.querySelectorAll('audio').forEach((audioEl) => {
      if (audioEl.loop) return;
      try {
        audioEl.pause();
        audioEl.currentTime = 0;
      } catch {}
    });
  }

  if (typeof window !== 'undefined' && window.speechSynthesis?.cancel) {
    window.speechSynthesis.cancel();
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('ganesha:stop-all-audio', {
        detail: { source: 'OpeningModal', reason: 'lets-explore-click' },
      })
    );
  }
};

const OpeningModal = ({
  zoneId,
  sceneId,
  onStart,
  showButton = true,
  isOpen,
  title: titleProp,
  description: descriptionProp,
  icons: iconsProp,
  iconLabels: iconLabelsProp,
  buttonText: buttonTextProp,
}) => {
  const [internalOpen, setInternalOpen] = useState(true);
  const [showIdleCtaHint, setShowIdleCtaHint] = useState(false);
  const [overlayBgImage, setOverlayBgImage] = useState(() => loadedOpeningBg[zoneId] || '');
  const voMonitorTimerRef = useRef(null);
  const hintTriggeredRef = useRef(false);
  const sawOpeningVoRef = useRef(false);
  const lastVoActiveAtRef = useRef(0);
  const monitorStartedAtRef = useRef(0);
  const visibleRef = useRef(false);
  const voiceoverPlayedRef = useRef(false);
  const configContent = zoneId && sceneId ? getOpeningModal(zoneId, sceneId) : null;

  const content = {
    title: titleProp ?? configContent?.title,
    description: descriptionProp ?? configContent?.description,
    icons: iconsProp ?? configContent?.icons,
    iconLabels: iconLabelsProp ?? configContent?.iconLabels,
    buttonText: buttonTextProp ?? configContent?.buttonText,
    voiceover: configContent?.voiceover,
    // Optional pilot field: { words: ['Suryakoti', ...] } shows tap-to-hear word chips (recorded clips only).
    preview: configContent?.preview,
  };
  const hasContent = Boolean(content.title || content.description);
  const visible = typeof isOpen === 'boolean' ? isOpen : internalOpen;
  visibleRef.current = visible;

  const clearCtaHintTimers = useCallback(() => {
    if (voMonitorTimerRef.current) {
      clearInterval(voMonitorTimerRef.current);
      voMonitorTimerRef.current = null;
    }
  }, []);

  const triggerHint = useCallback(() => {
    if (hintTriggeredRef.current || !visibleRef.current) return;
    hintTriggeredRef.current = true;
    setShowIdleCtaHint(true);
    clearCtaHintTimers();
  }, [clearCtaHintTimers]);

  const startVoMonitor = useCallback(() => {
    if (!hasContent || !visibleRef.current || !showButton || hintTriggeredRef.current) return;
    clearCtaHintTimers();

    sawOpeningVoRef.current = false;
    monitorStartedAtRef.current = Date.now();
    lastVoActiveAtRef.current = monitorStartedAtRef.current;

    voMonitorTimerRef.current = setInterval(() => {
      if (hintTriggeredRef.current) return;

      const now = Date.now();
      const voActive = isOpeningVoActive();

      if (voActive) {
        sawOpeningVoRef.current = true;
        lastVoActiveAtRef.current = now;
        return;
      }

      if (sawOpeningVoRef.current && now - lastVoActiveAtRef.current >= CTA_POST_VO_GAP_MS) {
        triggerHint();
        return;
      }

      if (!sawOpeningVoRef.current && now - monitorStartedAtRef.current >= CTA_FALLBACK_TOTAL_MS) {
        triggerHint();
      }
    }, CTA_VO_POLL_INTERVAL_MS);
  }, [clearCtaHintTimers, hasContent, showButton, triggerHint]);

  useEffect(() => {
    if (!visible) return undefined;

    if (loadedOpeningBg[zoneId]) {
      setOverlayBgImage(loadedOpeningBg[zoneId]);
      return undefined;
    }

    const candidates = (zoneId && OPENING_BG_MAP[zoneId]) || [];
    if (!candidates.length) {
      setOverlayBgImage('');
      return undefined;
    }

    let cancelled = false;
    let idx = 0;

    const tryLoad = () => {
      if (cancelled || idx >= candidates.length) return;
      const img = new Image();
      const src = candidates[idx];
      img.onload = () => {
        if (!cancelled) setOverlayBgImage(src);
      };
      img.onerror = () => {
        idx += 1;
        tryLoad();
      };
      img.src = src;
    };

    setOverlayBgImage('');
    tryLoad();

    return () => {
      cancelled = true;
    };
  }, [visible, zoneId]);

  useAppVisibility(
    () => {
      clearCtaHintTimers();
      setShowIdleCtaHint(false);
    },
    () => {
      if (hasContent && visible && showButton && !hintTriggeredRef.current) {
        startVoMonitor();
      }
    }
  );

  useEffect(() => {
    if (!visible) {
      clearCtaHintTimers();
      setShowIdleCtaHint(false);
      hintTriggeredRef.current = true;
      voiceoverPlayedRef.current = false;
      return undefined;
    }

    setShowIdleCtaHint(false);
    hintTriggeredRef.current = false;

    if (!hasContent || !showButton) return undefined;

    startVoMonitor();
    return () => {
      clearCtaHintTimers();
    };
  }, [clearCtaHintTimers, hasContent, showButton, startVoMonitor, visible]);

  useEffect(() => {
    if (!visible || !hasContent || !content.voiceover || voiceoverPlayedRef.current) return;

    // Mark as played only when the timer actually fires. Setting it before the
    // timer broke React StrictMode's mount/cleanup/mount: the cleanup cleared the
    // timer and the second run saw the flag and never spoke.
    const timer = setTimeout(() => {
      if (voiceoverPlayedRef.current) return;
      voiceoverPlayedRef.current = true;
      // Right after Play Again the engine still reports "speaking" for a moment (the cancelled line). Wait for it
      // to go quiet instead of dropping the opening line for good; give up after ~1.5 s (another VO really is playing).
      let waited = 0;
      const trySpeak = () => {
        if (!visibleRef.current) return;
        if (isOpeningVoActive() && waited < 1500) {
          waited += 150;
          pollTimer = setTimeout(trySpeak, 150);
          return;
        }
        if (isOpeningVoActive()) return;
        speakOpeningVoiceover(content.voiceover, () => visibleRef.current);
      };
      trySpeak();
    }, 300);
    let pollTimer = null;

    return () => { clearTimeout(timer); clearTimeout(pollTimer); stopOpeningClip(); };
  }, [content.voiceover, hasContent, visible]);

  if (!hasContent || !visible) return null;

  // Same standing Ganesha in every zone's opening modal.
  const openingGaneshaAsset = GANESHA_POSE_ASSETS.standPointRightBlink;

  return (
    <ModalShell
      style={getModalThemeVars(zoneId, overlayBgImage)}
      character={{ src: openingGaneshaAsset, alt: 'Ganesha' }}
      title={content.title}
      subtitle={content.description}
      showIcons={false}
      icons={content.icons?.map((iconKey, index) => {
        const iconValue = PUBLIC_ICON_MAP[iconKey] || iconKey;
        const label = content.iconLabels?.[index] || iconKey;

        return (
          <div className="game-modal-icon-item" key={`${iconKey}-${index}`}>
            <div className="game-modal-icon-circle">
              {typeof iconValue === 'string' && iconValue.length < 4 ? (
                <span>{iconValue}</span>
              ) : typeof iconValue === 'string' &&
                (iconValue.startsWith('http') || iconValue.startsWith('/')) ? (
                <FreshAnimImg src={iconValue} alt={label} />
              ) : (
                <span>{FALLBACK_SPARKLE}</span>
              )}
            </div>
            <span className="game-modal-icon-label">{label}</span>
          </div>
        );
      })}
    >
      {content.preview?.words?.length > 0 && (
        <div className="open-preview-words" aria-label="Words you will learn">
          {content.preview.words.map((word) => {
            const clipUrl = getVoClipUrl(word);
            return (
              <button
                key={word}
                type="button"
                className={`open-preview-word${clipUrl ? '' : ' open-preview-word--silent'}`}
                disabled={!clipUrl}
                onClick={() => {
                  if (!clipUrl || !isGlobalAudioEnabled()) return;
                  stopAllOpeningVoAudio();
                  playVoClip(clipUrl);
                }}
              >
                {clipUrl && <span className="open-preview-word__ear" aria-hidden="true">🔊</span>}
                <span className="open-preview-word__text">{word}</span>
              </button>
            );
          })}
        </div>
      )}
      {showButton && (
        <>
          <ProfilePillBtn
            label={content.buttonText || "Let's Explore"}
            onClick={() => {
              sfx.play('tap'); // every scene; a scene's own tap in onStart is throttled
              hintTriggeredRef.current = true;
              clearCtaHintTimers();
              setShowIdleCtaHint(false);
              stopAllOpeningVoAudio();
              if (typeof isOpen !== 'boolean') setInternalOpen(false);
              onStart?.();
            }}
            size="lg"
            fullWidth={false}
            className={`reveal opening-modal-cta ${showIdleCtaHint ? 'cta-idle-prompt' : ''}`}
            style={getProfilePillBtnStyle(zoneId)}
          />
        </>
      )}
    </ModalShell>
  );
};

export default OpeningModal;
