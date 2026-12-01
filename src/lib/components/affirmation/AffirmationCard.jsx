import { useCallback, useEffect, useRef } from 'react';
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
import './AffirmationCard.css';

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
  // A cancelled / replaced line still fires onEnd; only the latest tap on a
  // still-open card may chain intro -> dare (KNOWN_PITFALLS 1).
  const seqRef = useRef(0);

  useEffect(() => () => { seqRef.current += 1; stop(); }, [stop]);

  const handleReplay = useCallback(() => {
    playUiTap();
    if (dare?.text) {
      // intro -> affirmation -> dare; each step only if this tap is still the latest
      const seq = ++seqRef.current;
      const live = () => seqRef.current === seq;
      const clean = (affirmation || '').trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
      const playDare = () => { if (live()) speak(dare.text); };
      const playAffirm = () => {
        if (!live()) return;
        if (clean) speak(`Say with me, ${clean}.`, { age: 6, style: 'child', moment: 'encouragement', onEnd: playDare });
        else playDare();
      };
      if (intro) speak(intro, { onEnd: playAffirm });
      else playAffirm();
      return;
    }
    const clean = (affirmation || '').trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
    speak(clean ? `Say with me, ${clean}.` : `Say with me, ${name}.`, {
      age: 6,
      style: 'child',
      moment: 'encouragement',
    });
  }, [affirmation, name, speak, intro, dare]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="affCard-backdrop" onClick={onClose}>
      <div
        className={`affCard${dare?.text ? ' affCard--dare' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${name} affirmation`}
        onClick={onClose}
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
              <span>{affirmation}</span>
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
          <p className="affCard-text">{affirmation}</p>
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
