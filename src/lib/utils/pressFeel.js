// pressFeel.js - one app-wide "it felt my finger" effect, for iPad/iPhone where there is no vibration.
//
//  TAP PRESS   buttons ([role=button], <button>, <a href>) and anything marked data-gmb-press
//              squish to ~93% while the finger is down, then spring back with a tiny overshoot.
//  DRAG LIFT   anything marked data-gmb-drag lifts (grows ~10%, soft shadow, slight tilt along the
//              drag direction) while held, then settles with a small bounce when let go.
//  OPT OUT     data-gmb-no-press on an element (or any parent) switches both off for it.
//
// Why it is built this way (so scenes keep working):
//  - Uses the Web Animations API on the individual `scale` / `filter` properties and `style.rotate`,
//    NOT `transform` / `transition` / `animation`, so it stacks on top of a scene's own movement
//    (drag code that sets transform every frame, idle bobbing, etc.) instead of fighting it.
//  - One capture-phase listener on document: scenes that call stopPropagation() on pointerdown
//    cannot hide the touch from it, and it never calls preventDefault, so it never changes how a
//    scene handles the touch.
//  - Every end event (up, cancel, tab hidden, blur) cleans up (KNOWN_PITFALLS #29).
//  - Skipped for people who ask for reduced motion.

const PRESS_SELECTOR = 'button, [role="button"], a[href], [data-gmb-press]';
const DRAG_SELECTOR = '[data-gmb-drag]';
const HOLD_SELECTOR = '[data-gmb-hold]';
const SWIPE_SELECTOR = '[data-gmb-swipe]';
const POP_SELECTOR = '[data-gmb-pop]';
const LIVELY_SELECTOR = '[data-gmb-lively]';
const OPT_OUT_SELECTOR = '[data-gmb-no-press], :disabled, [aria-disabled="true"]';

const PRESS_SCALE = 0.93;
const HELD_SCALE = 1.1;
const HELD_SHADOW = 'drop-shadow(0 10px 14px rgba(0,0,0,0.30))';
const MAX_TILT_DEG = 6;

const active = new Map(); // pointerId -> state

function reducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {
    return false;
  }
}

// Ignore giant "click anywhere" layers - squishing the whole screen would look broken.
function isHugeLayer(el) {
  const r = el.getBoundingClientRect();
  return r.width > window.innerWidth * 0.7 && r.height > window.innerHeight * 0.7;
}

function safeAnimate(el, keyframes, options) {
  if (!el || typeof el.animate !== 'function') return null;
  try {
    return el.animate(keyframes, options);
  } catch (e) {
    return null;
  }
}

// Some scenes already use the CSS `scale` property (e.g. `scale: -1 1` to mirror a picture). Our
// squish/lift must multiply onto that, not replace it, or a mirrored item would flip back on touch.
function baseScale(el) {
  let sx = 1;
  let sy = 1;
  try {
    const v = getComputedStyle(el).scale;
    if (v && v !== 'none') {
      const p = v.split(/\s+/).map(parseFloat);
      if (Number.isFinite(p[0])) { sx = p[0]; sy = Number.isFinite(p[1]) ? p[1] : p[0]; }
    }
  } catch (e) { /* use 1 */ }
  return { sx, sy };
}
const scaled = (b, f) => `${b.sx * f} ${b.sy * f}`;

function startPress(el, state) {
  state.kind = 'press';
  state.base = baseScale(el);
  state.anim = safeAnimate(el, [{ scale: scaled(state.base, 1) }, { scale: scaled(state.base, PRESS_SCALE) }], {
    duration: 90, easing: 'ease-out', fill: 'forwards',
  });
}

// HOLD: sink in a little, then a slow soft throb with a warm glow, until the finger lifts.
const HOLD_GLOW_A = 'drop-shadow(0 0 6px rgba(255,216,107,0.55))';
const HOLD_GLOW_B = 'drop-shadow(0 0 14px rgba(255,216,107,0.85))';
function startHold(el, state) {
  state.kind = 'hold';
  state.base = baseScale(el);
  state.anim = safeAnimate(
    el,
    [
      { scale: scaled(state.base, 1), filter: 'drop-shadow(0 0 0 rgba(255,216,107,0))', offset: 0 },
      { scale: scaled(state.base, 0.94), filter: HOLD_GLOW_A, offset: 0.15 },
      { scale: scaled(state.base, 0.965), filter: HOLD_GLOW_B, offset: 0.575 },
      { scale: scaled(state.base, 0.94), filter: HOLD_GLOW_A, offset: 1 },
    ],
    { duration: 1100, easing: 'ease-in-out', iterations: Infinity }
  );
}

// Some hit areas are invisible boxes with the picture beside them. data-gmb-feel-target="<css selector>"
// on the hit area points the effect at the real picture instead of the empty box.
function resolveFx(hitEl) {
  const sel = hitEl.getAttribute && hitEl.getAttribute('data-gmb-feel-target');
  if (!sel) return hitEl;
  try {
    return document.querySelector(sel) || hitEl;
  } catch (err) {
    return hitEl;
  }
}

// SWIPE: the item leans a little with the finger (no shadow, small grow), then settles. data-gmb-swipe.
const SWIPE_SCALE = 1.04;
// POP (livelier taps for the map, avatars, Zone Welcome and modals): a deeper squish, a springy bounce on
// release and a soft gold ring spreading from the fingertip. data-gmb-pop on an element, or any button /
// role=button / data-gmb-press inside a data-gmb-lively container.
const POP_DOWN = 0.9;
function spawnRing(x, y) {
  if (typeof document === 'undefined' || typeof document.body.animate !== 'function') return;
  const ring = document.createElement('div');
  ring.setAttribute('aria-hidden', 'true');
  ring.style.cssText =
    'position:fixed;left:' + (x - 30) + 'px;top:' + (y - 30) + 'px;width:60px;height:60px;border-radius:50%;' +
    'border:4px solid rgba(255,200,40,0.95);box-shadow:0 0 14px rgba(255,216,107,0.8);pointer-events:none;z-index:2147482000;';
  document.body.appendChild(ring);
  const a = safeAnimate(
    ring,
    [{ scale: '0.3', opacity: 0.95 }, { scale: '2.3', opacity: 0 }],
    { duration: 480, easing: 'ease-out', fill: 'forwards' }
  );
  const done = () => { if (ring.parentNode) ring.parentNode.removeChild(ring); };
  if (a) a.onfinish = done; else done();
}
function startPop(el, state, e) {
  state.kind = 'pop';
  state.base = baseScale(el);
  state.anim = safeAnimate(el, [{ scale: scaled(state.base, 1) }, { scale: scaled(state.base, POP_DOWN) }], {
    duration: 80, easing: 'ease-out', fill: 'forwards',
  });
  if (e) spawnRing(e.clientX, e.clientY);
}

function startLift(el, state, e, mode) {
  const swipe = mode === 'swipe';
  state.kind = swipe ? 'swipe' : 'drag';
  state.lastX = e ? e.clientX : 0;
  state.tilt = 0;
  state.targetTilt = 0;
  state.base = baseScale(el);
  state.anim = swipe
    ? safeAnimate(
      el,
      [{ scale: scaled(state.base, 1) }, { scale: scaled(state.base, SWIPE_SCALE) }],
      { duration: 100, easing: 'ease-out', fill: 'forwards' }
    )
    : safeAnimate(
      el,
      [{ scale: scaled(state.base, 1), filter: 'drop-shadow(0 0 0 rgba(0,0,0,0))' }, { scale: scaled(state.base, HELD_SCALE), filter: HELD_SHADOW }],
      { duration: 120, easing: 'cubic-bezier(.2,.9,.3,1.3)', fill: 'forwards' }
    );
  const tick = () => {
    if (!state.live) return;
    state.tilt += (state.targetTilt - state.tilt) * 0.25;
    state.targetTilt *= 0.82; // eases back to upright when the finger pauses
    el.style.rotate = state.tilt.toFixed(2) + 'deg';
    state.raf = requestAnimationFrame(tick);
  };
  state.raf = requestAnimationFrame(tick);
}

function endState(pointerId) {
  const state = active.get(pointerId);
  if (!state) return;
  active.delete(pointerId);
  state.live = false;
  if (state.raf) cancelAnimationFrame(state.raf);
  const el = state.el;
  if (state.anim) {
    try { state.anim.cancel(); } catch (e) { /* ignore */ }
  }
  if (state.kind === 'drag') {
    el.style.rotate = '';
    safeAnimate(
      el,
      [
        { scale: scaled(state.base, HELD_SCALE), filter: HELD_SHADOW, offset: 0 },
        { scale: scaled(state.base, 0.96), filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))', offset: 0.55 },
        { scale: scaled(state.base, 1), filter: 'drop-shadow(0 0 0 rgba(0,0,0,0))', offset: 1 },
      ],
      { duration: 260, easing: 'ease-out' }
    );
  } else if (state.kind === 'pop') {
    safeAnimate(
      el,
      [
        { scale: scaled(state.base, POP_DOWN), offset: 0 },
        { scale: scaled(state.base, 1.12), offset: 0.45 },
        { scale: scaled(state.base, 0.97), offset: 0.75 },
        { scale: scaled(state.base, 1), offset: 1 },
      ],
      { duration: 380, easing: 'ease-out' }
    );
  } else if (state.kind === 'swipe') {
    el.style.rotate = '';
    safeAnimate(
      el,
      [
        { scale: scaled(state.base, SWIPE_SCALE), offset: 0 },
        { scale: scaled(state.base, 0.98), offset: 0.6 },
        { scale: scaled(state.base, 1), offset: 1 },
      ],
      { duration: 220, easing: 'ease-out' }
    );
  } else if (state.kind === 'hold') {
    // Let go: spring back with a small pop (if the hold finished, the scene's own bloom/move takes over).
    safeAnimate(
      el,
      [
        { scale: scaled(state.base, 0.94), filter: HOLD_GLOW_B, offset: 0 },
        { scale: scaled(state.base, 1.07), filter: HOLD_GLOW_A, offset: 0.5 },
        { scale: scaled(state.base, 1), filter: 'drop-shadow(0 0 0 rgba(255,216,107,0))', offset: 1 },
      ],
      { duration: 260, easing: 'ease-out' }
    );
  } else if (state.kind === 'press') {
    safeAnimate(
      el,
      [
        { scale: scaled(state.base, PRESS_SCALE), offset: 0 },
        { scale: scaled(state.base, 1.05), offset: 0.6 },
        { scale: scaled(state.base, 1), offset: 1 },
      ],
      { duration: 200, easing: 'ease-out' }
    );
  }
}

function endAll() {
  Array.from(active.keys()).forEach(endState);
}

function onPointerDown(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const target = e.target;
  if (!target || !target.closest) return;
  if (target.closest(OPT_OUT_SELECTOR)) return;

  const dragEl = target.closest(DRAG_SELECTOR);
  const holdEl = dragEl ? null : target.closest(HOLD_SELECTOR);
  const swipeEl = dragEl || holdEl ? null : target.closest(SWIPE_SELECTOR);
  const popEl = dragEl || holdEl || swipeEl ? null : target.closest(POP_SELECTOR);
  const pressEl = dragEl || holdEl || swipeEl || popEl ? null : target.closest(PRESS_SELECTOR);
  let isPop = !!popEl;
  if (pressEl && target.closest(LIVELY_SELECTOR)) isPop = true; // buttons inside a "lively" screen pop
  const hitEl = dragEl || holdEl || swipeEl || popEl || pressEl;
  if (!hitEl) return;
  if (!dragEl && !swipeEl && isHugeLayer(hitEl)) return;

  endState(e.pointerId); // a new touch on the same pointer id replaces the old one
  const el = resolveFx(hitEl);
  const state = { el, hitEl, live: true, kind: null, anim: null, raf: 0 };
  active.set(e.pointerId, state);
  if (dragEl) startLift(el, state, e);
  else if (swipeEl) startLift(el, state, e, 'swipe');
  else if (holdEl) startHold(el, state);
  else if (isPop) startPop(el, state, e);
  else startPress(el, state);
}

function onPointerMove(e) {
  const state = active.get(e.pointerId);
  if (!state) return;
  if (state.kind === 'hold') {
    // Finger slid off the hold area: scenes cancel their hold on pointerleave, so stop the throb too.
    const under = document.elementFromPoint(e.clientX, e.clientY);
    if (!under || !state.hitEl.contains(under)) endState(e.pointerId);
    return;
  }
  if (state.kind !== 'drag' && state.kind !== 'swipe') return;
  const dx = e.clientX - state.lastX;
  state.lastX = e.clientX;
  const t = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, dx * 0.9));
  if (Math.abs(t) > Math.abs(state.targetTilt)) state.targetTilt = t;
}

function onPointerEnd(e) {
  endState(e.pointerId);
}

// For scenes that find their draggable by geometry (the stage gets the touch, not the item), so there is
// nothing to mark with data-gmb-drag: call liftWhile(element) when the drag starts and the returned
// function when it ends (e.g. from a useEffect cleanup). Does nothing for reduced-motion users.
let manualId = 0;
export function liftWhile(el) {
  if (!el || typeof window === 'undefined' || reducedMotion()) return () => {};
  const key = `manual-${manualId += 1}`;
  const state = { el, hitEl: el, live: true, kind: null, anim: null, raf: 0 };
  active.set(key, state);
  startLift(el, state, null);
  return () => endState(key);
}

// Same idea for press-and-hold: call holdWhile(element) when the hold starts, the returned function
// when it ends. The element sinks in, throbs softly with a warm glow, and pops back on release.
export function holdWhile(el) {
  if (!el || typeof window === 'undefined' || reducedMotion()) return () => {};
  const key = `manual-${manualId += 1}`;
  const state = { el, hitEl: el, live: true, kind: null, anim: null, raf: 0 };
  active.set(key, state);
  startHold(el, state);
  return () => endState(key);
}

export function installPressFeel() {
  if (typeof window === 'undefined' || window.__gmbPressFeel) return;
  if (reducedMotion()) return;
  window.__gmbPressFeel = true;
  const opts = { capture: true, passive: true };
  document.addEventListener('pointerdown', onPointerDown, opts);
  document.addEventListener('pointermove', onPointerMove, opts);
  document.addEventListener('pointerup', onPointerEnd, opts);
  document.addEventListener('pointercancel', onPointerEnd, opts);
  document.addEventListener('visibilitychange', () => { if (document.hidden) endAll(); });
  window.addEventListener('blur', endAll);
}
