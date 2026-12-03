import { useCallback, useEffect, useRef, useState } from 'react';
import lotusIcon from '../navigation/parent-icons/lotus_icon.webp';
import tryIcon from '../navigation/parent-icons/try_icon.webp';
import noticeIcon from '../navigation/parent-icons/notice_icon.webp';
import reflectIcon from '../navigation/parent-icons/reflect_icon.webp';
import FreshAnimImg from '../animation/FreshAnimImg';

const DARE_META = {
  try: { label: 'TRY', icon: tryIcon },
  notice: { label: 'NOTICE', icon: noticeIcon },
  reflect: { label: 'REFLECT', icon: reflectIcon },
};
import { useGaneshaVoice } from '../../hooks/useGaneshaVoice';
import { playUiTap } from '../../services/AudioService';
import { acquireVoiceAudio, getVoClipUrl, normalizeVoText } from '../../audio/voClip';
import { VO_CLIP_BY_TEXT } from '../../config/content/voClipMap.generated';
import { READ_ALONG_TIMES, READ_ALONG_LEAD_S } from '../../config/content/readAlongTimings';
import './AffirmationCard.css';

// The "Say with me" line the card speaks for an affirmation.
const sayWithMe = (text) => `Say with me, ${(text || '').trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '')}.`;

// Recording and word times for a spoken line, or null (then it is spoken without highlighting).
export function getReadAlong(line) {
  const clip = VO_CLIP_BY_TEXT[normalizeVoText(line)];
  const times = READ_ALONG_TIMES[clip];
  return times ? { times, audioUrl: getVoClipUrl(line) || `/audio/${clip}.mp3` } : null;
}

/**
 * The one child-facing affirmation card used when a child REVIEWS something they earned:
 * Mandala petal tap, Symbol Mountain sidebar, Shloka River sidebar.
 * No progress is written here. The line is spoken only when the child taps the speaker.
 *
 * Props
 *   name         string   - "Mooshika"
 *   image        string   - icon src
 *   affirmation  string   - canonical text from learningCatalog
 *   backLabel    string   - no longer shown (no Back button); kept so existing callers still work
 *   onClose      function - a tap anywhere on the card or backdrop (also Escape)
 *   onChant      function - optional; shows a "Chant Now" button (Shloka River words only)
 */
export default function AffirmationCard({
  name,
  image,
  affirmation,
  // eslint-disable-next-line no-unused-vars
  backLabel,
  onClose,
  onChant,
  intro,
  dare,
}) {
  const { speak, stop } = useGaneshaVoice();
  const [readAlongWordIndex, setReadAlongWordIndex] = useState(-1);
  const readAlongAudioRef = useRef(null);
  const readAlongFrameRef = useRef(null);
  // A cancelled / replaced line still fires onEnd; only the latest tap on a
  // still-open card may chain intro -> dare (KNOWN_PITFALLS 1).
  const seqRef = useRef(0);

  const stopReadAlong = useCallback((clearHighlight = true) => {
    const audio = readAlongAudioRef.current;
    readAlongAudioRef.current = null;
    if (readAlongFrameRef.current !== null) {
      cancelAnimationFrame(readAlongFrameRef.current);
      readAlongFrameRef.current = null;
    }
    if (audio) {
      audio.pause();
      audio.onended = null;
      audio.onerror = null;
      audio.onplaying = null;
      try { audio.currentTime = 0; } catch { /* player may already be released */ }
    }
    if (clearHighlight) setReadAlongWordIndex(-1);
  }, []);

  useEffect(() => () => {
    seqRef.current += 1;
    stop();
    stopReadAlong(false);
  }, [stop, stopReadAlong]);

  const speakAffirmation = useCallback((line, options = {}) => {
    const readAlong = getReadAlong(line);
    const clipUrl = readAlong?.audioUrl;
    let audioIsOff = false;
    try { audioIsOff = localStorage.getItem('ganesha_audio_enabled') === 'false'; } catch { /* use voice hook fallback */ }
    if (!clipUrl || audioIsOff) {
      speak(line, options);
      return;
    }

    stop();
    stopReadAlong();
    const audio = acquireVoiceAudio(clipUrl);
    if (!audio) {
      speak(line, options);
      return;
    }
    readAlongAudioRef.current = audio;
    const finish = (completed) => {
      if (readAlongAudioRef.current !== audio) return;
      readAlongAudioRef.current = null;
      audio.onended = null;
      audio.onerror = null;
      audio.onplaying = null;
      if (readAlongFrameRef.current !== null) {
        cancelAnimationFrame(readAlongFrameRef.current);
        readAlongFrameRef.current = null;
      }
      setReadAlongWordIndex(-1);
      if (completed) options.onEnd?.();
    };
    let lastWordIndex = -2;
    const updateHighlight = () => {
      if (readAlongAudioRef.current !== audio || audio.paused || audio.ended) return;
      let currentIndex = -1;
      readAlong.times.forEach((t, index) => {
        if (audio.currentTime + READ_ALONG_LEAD_S >= t) currentIndex = index;
      });
      if (currentIndex !== lastWordIndex) {
        lastWordIndex = currentIndex;
        setReadAlongWordIndex(currentIndex);
      }
      readAlongFrameRef.current = requestAnimationFrame(updateHighlight);
    };
    audio.onplaying = updateHighlight;
    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);
    audio.play().catch((error) => {
      if (error?.name !== 'AbortError') finish(false);
    });
  }, [speak, stop, stopReadAlong]);

  const handleReplay = useCallback(() => {
    playUiTap();
    stopReadAlong();
    if (dare?.text) {
      // intro -> affirmation -> dare; each step only if this tap is still the latest
      const seq = ++seqRef.current;
      const live = () => seqRef.current === seq;
      const clean = (affirmation || '').trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
      const playDare = () => { if (live()) speak(dare.text); };
      const playAffirm = () => {
        if (!live()) return;
        if (clean) speakAffirmation(`Say with me, ${clean}.`, { age: 6, style: 'child', moment: 'encouragement', onEnd: playDare });
        else playDare();
      };
      if (intro) speak(intro, { onEnd: playAffirm });
      else playAffirm();
      return;
    }
    const clean = (affirmation || '').trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
    stopReadAlong();
    speakAffirmation(clean ? `Say with me, ${clean}.` : `Say with me, ${name}.`, {
      age: 6,
      style: 'child',
      moment: 'encouragement',
    });
  }, [affirmation, name, speak, speakAffirmation, stopReadAlong, intro, dare]);

  const handleClose = useCallback(() => {
    seqRef.current += 1;
    stopReadAlong();
    stop();
    onClose?.();
  }, [onClose, stop, stopReadAlong]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleClose]);

  const readAlongTimes = affirmation ? getReadAlong(sayWithMe(affirmation))?.times : null;
  const currentTime = readAlongTimes?.[readAlongWordIndex];
  let visibleWordIndex = -1;
  const affirmationContent = readAlongTimes
    ? affirmation.split(/(\s+)/).map((token, index) => {
        if (/^\s+$/.test(token)) return token;
        visibleWordIndex += 1;
        const isCurrent = currentTime !== undefined && readAlongTimes[visibleWordIndex] === currentTime;
        return (
          <span
            key={`${index}-${token}`}
            className={`affCard-read-along-word${isCurrent ? ' affCard-read-along-word--current' : ''}`}
          >
            {token}
          </span>
        );
      })
    : affirmation;

  return (
    <div className="affCard-backdrop" onClick={handleClose}>
      <div
        className={`affCard${dare?.text ? ' affCard--dare' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${name} affirmation`}
        onClick={handleClose}
      >
        <button
          type="button"
          className="affCard-speaker"
          onClick={(e) => { e.stopPropagation(); handleReplay(); }}
          aria-label={`Hear ${name} again`}
        >
          <span aria-hidden="true">&#128266;</span>
        </button>

        {image && <FreshAnimImg src={image} alt="" className="affCard-icon" />}
        <h2 className="affCard-name">{name}</h2>
        {dare?.text ? (
          <>
            {intro && <p className="affCard-intro">{intro}</p>}
            <p className="affCard-affirm">
              <img src={lotusIcon} alt="" aria-hidden="true" className="affCard-lotus" />
              <span>{affirmationContent}</span>
            </p>
            <div className="affCard-dare">
              <h3 className="affCard-dareTitle"><span>Today's Daily Dare</span></h3>
              <div className="affCard-dareBox">
                <div className="affCard-dareHead">
                  <img src={(DARE_META[dare.kind] || DARE_META.try).icon} alt="" aria-hidden="true" />
                  <span className={`affCard-darePill is-${dare.kind}`}>{(DARE_META[dare.kind] || DARE_META.try).label}</span>
                </div>
                <p>{dare.text}</p>
              </div>
            </div>
          </>
        ) : (
          <p className="affCard-text">{affirmationContent}</p>
        )}

        {onChant && (
          <div className="affCard-actions">
            <button
              type="button"
              className="affCard-btn affCard-btn--chant"
              onClick={(e) => { e.stopPropagation(); onChant(); }}
            >
              Chant Now
            </button>
          </div>
        )}

        <p className="affCard-hint" aria-hidden="true">Tap anywhere to close</p>
      </div>
    </div>
  );
}
