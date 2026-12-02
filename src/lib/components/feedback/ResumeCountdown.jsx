import React from 'react';
import { createPortal } from 'react-dom';
import './ResumeCountdown.css';

/**
 * ResumeCountdown
 *
 * Fullscreen overlay shown while the 3-2-1 resume buffer runs.
 * Rendered by any scene that uses useResumeCountdown().
 *
 * Drawn through a portal into <body> (2026-12-02): it used to sit inside each
 * scene at z-index 5000, so any popup / mini-game / modal on a higher layer
 * (10000 to 100000: opening + closing modals, discovery cards, the Tusk rhythm
 * game, Shloka games, the Pond) was drawn ON TOP of it and the child saw no
 * 3-2-1 while the scene was silently paused. In <body> at z-index 100050 it is
 * above every scene layer; only the "turn me sideways" screen is higher.
 *
 * @param {number|null} value - Current countdown number (3, 2, 1) or null (hidden)
 */
const ResumeCountdown = ({ value }) => {
  if (value === null) return null;
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="resumeCd-overlay">
      <p className="resumeCd-status">Getting ready…</p>
      {/* key re-mounts on each tick: CSS animation restarts */}
      <div key={value} className="resumeCd-number">
        {value}
      </div>
    </div>,
    document.body
  );
};

export default ResumeCountdown;
