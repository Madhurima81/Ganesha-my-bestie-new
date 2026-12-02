// PortraitLockOverlay.jsx
// ---------------------------------------------------------------------------
// TEMPORARY ALL-SCREENS LANDSCAPE LOCK — beta testing only.
//
// During this testing phase EVERY screen is locked to landscape with no
// exemptions: onboarding (Splash, Parent Gate, Sign-in, Child Name,
// Age + Avatar, PWA install nudge), the map, all zones, and all gameplay.
// Proper portrait support for the onboarding flow may be revisited
// post-launch (see DECISIONS.md — full portrait support is a later phase).
//
// Design notes:
//  - Visibility is decided by `isPortraitNow()` and stored in React state
//    (initialised synchronously, so no frame of the app shows in portrait).
//    It was CSS-only (`@media (orientation: portrait)`) until 2026-12-02: on
//    phones that media query can be stale after returning from another tab /
//    app (iOS Safari keeps the old viewport until the next resize), so a child
//    could come back, hold the phone upright and play without the "turn me
//    sideways" screen. Now it is re-checked on resize, orientationchange,
//    visibilitychange, pageshow and focus, plus a few short follow-up checks
//    after a return (the viewport settles late on iOS).
//  - Single self-contained file: markup + styles live here, no CSS import,
//    no external animation library. Styles are injected once via a <style>
//    tag with a stable id so multiple mounts can't duplicate it.
//  - Palette: lavender / purple, matched to the marketing landing page.
//  - Fonts: Baloo 2 for the heading, Nunito for the body (loaded in
//    index.html — project font rule, no exceptions).
// ---------------------------------------------------------------------------

import React, { useEffect, useState } from 'react';

// True when the device / window is being held upright (portrait).
// Order matters: on phones, `window.orientation` (iOS) and
// `screen.orientation` (others) follow the PHYSICAL orientation and are not
// stale after resuming the app, whereas the viewport size / CSS media query
// can be. If any of them says portrait we show the screen. Desktop windows
// have no `window.orientation` and a landscape `screen.orientation`, so they
// fall back to the same width-vs-height rule the old CSS used.
export function isPortraitNow() {
  if (typeof window === 'undefined') return false;
  try {
    if (typeof window.orientation === 'number') {
      return Math.abs(window.orientation) !== 90; // 0 / 180 = upright
    }
    const type = window.screen?.orientation?.type;
    // Phones/tablets only (finger as the main input, no hover). A desktop or laptop with a touch screen
    // can report its panel as "portrait" while the window is wide; trusting that stranded desktop users
    // on this screen (seen 2026-12-02), so those fall through to the window-size rule below.
    const phoneLike = !!window.matchMedia?.('(hover: none) and (pointer: coarse)').matches;
    if (phoneLike && typeof type === 'string' && type.startsWith('portrait')) return true;
    if (window.matchMedia?.('(orientation: portrait)').matches) return true;
    return window.innerHeight > window.innerWidth;
  } catch {
    return false;
  }
}

const STYLE_ID = 'portrait-lock-overlay-styles';

const CSS = `
.portrait-lock-overlay {
  /* Hidden by default (landscape / desktop). Shown only while the component
     marks it data-portrait="true" (see isPortraitNow). */
  display: none;
}

.portrait-lock-overlay[data-portrait="true"] {
  display: flex;
  position: fixed;
  inset: 0;
  z-index: 2147483000; /* above every app / onboarding layer, incl. the 3-2-1 countdown (100050) */
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px 24px;
  box-sizing: border-box;
  /* block ALL interaction with whatever is underneath */
  pointer-events: auto;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  background: linear-gradient(160deg, #EFE7F8 0%, #CDC1E3 60%, #B7A6D6 100%);
  color: #5e49a8;
  font-family: 'Nunito', sans-serif;
}

/* Friendly phone/tablet shape that rocks from upright to sideways */
.portrait-lock-device {
  width: 92px;
  height: 150px;
  border-radius: 20px;
  background: #ffffff;
  border: 6px solid #7E6BB8;
  box-shadow: 0 10px 26px rgba(94, 73, 168, 0.35);
  position: relative;
  margin-bottom: 34px;
  animation: portrait-lock-rock 2.4s ease-in-out infinite;
  transform-origin: 50% 50%;
}

/* camera dot + home pill so it reads as a device, not a card */
.portrait-lock-device::before {
  content: '';
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #CDC1E3;
}
.portrait-lock-device::after {
  content: '';
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 34px;
  height: 5px;
  border-radius: 3px;
  background: #CDC1E3;
}

@keyframes portrait-lock-rock {
  0%   { transform: rotate(0deg); }
  45%  { transform: rotate(0deg); }
  70%  { transform: rotate(-90deg); }
  100% { transform: rotate(-90deg); }
}

.portrait-lock-title {
  font-family: 'Baloo 2', cursive;
  font-size: clamp(22px, 6vw, 30px);
  font-weight: 700;
  margin: 0 0 10px;
  color: #4a3a90;
}

.portrait-lock-body {
  font-family: 'Nunito', sans-serif;
  font-size: clamp(15px, 4vw, 18px);
  line-height: 1.45;
  margin: 0;
  max-width: 320px;
  color: #6b5f8e;
}

/* Respect users who ask for less motion — freeze the rock, keep the shape. */
@media (prefers-reduced-motion: reduce) {
  .portrait-lock-device {
    animation: none;
    transform: rotate(-90deg);
  }
}
`;

function ensureStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) return;
  const tag = document.createElement('style');
  tag.id = STYLE_ID;
  tag.textContent = CSS;
  document.head.appendChild(tag);
}

export default function PortraitLockOverlay() {
  // Inject once, synchronously on first render, so there is no frame where
  // the markup exists without its styles.
  ensureStyles();

  const [portrait, setPortrait] = useState(isPortraitNow);

  useEffect(() => {
    let timers = [];
    const check = () => setPortrait(isPortraitNow());
    // iPad/iPhone browsers can keep the OLD layout width after a rotation or a
    // return from another tab/app (seen 2026-12-02 in Chrome on iPad: landscape,
    // but the page laid out at the narrow portrait width with a white strip).
    // Re-apply the viewport tag and fire a resize so the page re-measures.
    const nudgeViewport = () => {
      try {
        const meta = document.querySelector('meta[name="viewport"]');
        if (meta) {
          const original = meta.getAttribute('content');
          meta.setAttribute('content', 'width=device-width, initial-scale=1.0');
          requestAnimationFrame(() => {
            meta.setAttribute('content', original);
            window.dispatchEvent(new Event('resize'));
          });
        } else {
          window.dispatchEvent(new Event('resize'));
        }
      } catch { /* best effort */ }
    };
    // After a return, the viewport can settle late (iOS): check again a few
    // times over the next moments, not just once; nudge the layout twice.
    const checkSoon = () => {
      check();
      timers.forEach(clearTimeout);
      timers = [100, 350, 800, 1500].map((ms) => setTimeout(check, ms));
      timers.push(setTimeout(nudgeViewport, 150), setTimeout(nudgeViewport, 700));
    };
    const onVisibility = () => { if (!document.hidden) checkSoon(); };

    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', checkSoon);
    window.addEventListener('pageshow', checkSoon);
    window.addEventListener('focus', checkSoon);
    document.addEventListener('visibilitychange', onVisibility);
    const mq = window.matchMedia?.('(orientation: portrait)');
    mq?.addEventListener?.('change', check);
    window.screen?.orientation?.addEventListener?.('change', checkSoon);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', checkSoon);
      window.removeEventListener('pageshow', checkSoon);
      window.removeEventListener('focus', checkSoon);
      document.removeEventListener('visibilitychange', onVisibility);
      mq?.removeEventListener?.('change', check);
      window.screen?.orientation?.removeEventListener?.('change', checkSoon);
    };
  }, []);

  return (
    <div
      className="portrait-lock-overlay"
      data-portrait={portrait ? 'true' : 'false'}
      role="alertdialog"
      aria-label="Please turn your device sideways to play"
    >
      <div className="portrait-lock-device" aria-hidden="true" />
      <h2 className="portrait-lock-title">Turn me sideways to play!</h2>
      <p className="portrait-lock-body">
        Ganesha and Mooshika need a little more room. Hold your device the long
        way and the fun pops right back!
      </p>
    </div>
  );
}
