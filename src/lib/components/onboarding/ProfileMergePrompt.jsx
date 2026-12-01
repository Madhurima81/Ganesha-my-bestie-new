// ProfileMergePrompt.jsx
// ---------------------------------------------------------------------------
// Parent-only merge step (decision 2026-12-01). Shown when a parent is signed
// in and this device has explorers that are not in their account yet.
//   • Fits (account + these ≤ 4): "Add these explorers to your account?"
//   • Too many: the parent picks up to the room left; the rest stay on this
//     device only.
// Nothing is uploaded until the parent confirms, nothing is deleted, and
// progress is never overwritten (CloudSync keeps the newer copy).
// Rendered by App only on parent screens (Parent Dashboard, profile picker).
// ---------------------------------------------------------------------------

import React, { useEffect, useState } from 'react';
import OnboardingCard from './OnboardingCard';
import { cloudSync, MAX_PROFILES } from '../../services/CloudSync';

const avatarSrc = (avatar) => `/images/new-explorer-${String(avatar || '').replace(/[^a-z-]/gi, '') || 'owl'}.webp`;

export default function ProfileMergePrompt() {
  const [info, setInfo] = useState(() => cloudSync.getMergeCandidates());
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => cloudSync.subscribe(() => setInfo(cloudSync.getMergeCandidates())), []);

  const candidates = info?.candidates || [];
  const room = info?.room ?? 0;
  const fits = candidates.length <= room;

  // Pre-select everything when it all fits; otherwise the parent chooses.
  useEffect(() => {
    setSelected(fits ? candidates.map((c) => c.id) : []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [candidates.map((c) => c.id).join(','), fits]);

  if (!info || candidates.length === 0) return null;

  const toggle = (id) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= room) return prev; // cannot pick more than the room left
      return [...prev, id];
    });
  };

  const confirm = async () => {
    setBusy(true);
    try { await cloudSync.linkProfiles(selected); } finally { setBusy(false); }
  };
  const keepAll = () => cloudSync.keepOnDevice(candidates.map((c) => c.id));

  const heading = room === 0
    ? 'Your account is full'
    : fits ? 'Add these explorers to your account?' : 'Choose explorers for your account';
  const sub = room === 0
    ? `Your account already has ${MAX_PROFILES} explorers. The explorers below stay on this device only. Nothing is deleted.`
    : fits
      ? 'They will be saved to your account so they can continue on your other devices.'
      : `Your account has ${info.accountCount} of ${MAX_PROFILES} explorers. Choose up to ${room}. The others stay on this device only. Nothing is deleted.`;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 3000 }} role="dialog" aria-modal="true" aria-label={heading}>
      <OnboardingCard heading={heading} subheading={sub}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', margin: '4px 0 12px' }}>
          {candidates.map((c) => {
            const on = selected.includes(c.id);
            const disabled = room === 0 || (!on && selected.length >= room);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => toggle(c.id)}
                disabled={disabled}
                aria-pressed={on}
                style={{
                  minWidth: 96, minHeight: 96, padding: 8, borderRadius: 18, cursor: disabled ? 'default' : 'pointer',
                  border: on ? '3px solid #7A5AD9' : '2px solid #E6DCF7',
                  background: on ? '#F3ECFF' : '#FFFFFF', opacity: disabled ? 0.55 : 1,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                  fontFamily: 'Nunito, sans-serif', fontWeight: 700, color: '#52306B',
                }}
              >
                <img src={avatarSrc(c.avatar)} alt="" style={{ width: 56, height: 56, objectFit: 'contain' }} />
                <span>{c.name || 'Explorer'}</span>
                {room > 0 && <span aria-hidden="true" style={{ fontSize: 12 }}>{on ? '✓ Add' : 'Keep here'}</span>}
              </button>
            );
          })}
        </div>

        {room > 0 && (
          <button type="button" className="onb-btn" onClick={confirm} disabled={busy || selected.length === 0}>
            {busy ? 'One moment…' : selected.length === 1 ? 'Add 1 explorer' : `Add ${selected.length} explorers`}
          </button>
        )}
        <button type="button" className="onb-link" onClick={keepAll} disabled={busy}>
          {room === 0 ? 'OK' : 'Keep them on this device only'}
        </button>
      </OnboardingCard>
    </div>
  );
}
