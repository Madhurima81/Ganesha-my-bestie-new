// ParentConsentPrompt.jsx
// ---------------------------------------------------------------------------
// Standalone parent notice + consent, shown after a parent signs in and BEFORE
// anything about a child is uploaded (checklist B3, B6, C8). Sync stays
// blocked until the parent ticks the box and agrees; the record (notice
// version, time, method, scope) is stored by CloudSync.recordConsent().
//
// DRAFT wording (NOTICE_VERSION 'draft-2026-12-01') — pending Madhurima's
// approval and the legal review. The checkbox is a parent attestation, not
// verified parental consent; the verification step is added after review.
// Rendered by App only on parent screens.
// ---------------------------------------------------------------------------

import React, { useEffect, useState } from 'react';
import OnboardingCard from './OnboardingCard';
import { cloudSync } from '../../services/CloudSync';

const ITEMS = [
  ['What we save', "Each child's nickname, avatar, and game progress (scenes finished, stars, symbols found), plus how often each scene is played. Your email address for your parent account."],
  ['Why', 'So your child can continue their adventure on your other devices, and so you can manage their profiles.'],
  ['What stays on this device', 'About Me answers, drawings, settings and unfinished scenes are never uploaded.'],
  ['Who handles it', 'Supabase stores the account data for us. Google, only if you sign in with Google. Sentry receives technical crash reports without your child’s name or progress.'],
  ['How long', 'Until you delete a child or your account copy in the Parent Dashboard.'],
  ['Your choices', 'You can turn saving off, withdraw your agreement, or delete a child’s data at any time in the Parent Dashboard. No ads. We never sell data.'],
];

export default function ParentConsentPrompt() {
  const [needed, setNeeded] = useState(() => cloudSync.needsConsent());
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => cloudSync.subscribe(() => setNeeded(cloudSync.needsConsent())), []);

  if (!needed) return null;

  const agree = async () => {
    setBusy(true);
    setError('');
    try {
      await cloudSync.recordConsent();
    } catch {
      setError('We could not save your choice. Please check your internet connection and try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 3100, overflowY: 'auto' }} role="dialog" aria-modal="true" aria-label="Before we save progress to your account">
      <OnboardingCard
        heading="Before we save progress to your account"
        subheading="Please read this. Nothing about your child leaves this device until you agree."
      >
        <div style={{ textAlign: 'left', fontFamily: 'Nunito, sans-serif', color: '#52306B', fontSize: '0.9rem', lineHeight: 1.45, margin: '0 0 12px' }}>
          {ITEMS.map(([label, text]) => (
            <p key={label} style={{ margin: '0 0 8px' }}>
              <strong>{label}:</strong> {text}
            </p>
          ))}
        </div>

        <label style={{
          display: 'flex', gap: 10, alignItems: 'flex-start', textAlign: 'left', cursor: 'pointer',
          fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: '#52306B', fontSize: '0.9rem',
          minHeight: 48, margin: '0 0 12px',
        }}>
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            style={{ width: 24, height: 24, flex: 'none', marginTop: 2 }}
          />
          I am this child&apos;s parent or guardian, and I agree to GMB saving the information above to my account.
        </label>

        {error && <p className="si-msg" role="alert">{error}</p>}

        <button type="button" className="onb-btn" onClick={agree} disabled={!agreed || busy}>
          {busy ? 'One moment…' : 'Agree and save to my account'}
        </button>
        <button type="button" className="onb-link" onClick={() => cloudSync.declineConsent()} disabled={busy}>
          Not now — keep everything on this device
        </button>
      </OnboardingCard>
    </div>
  );
}
