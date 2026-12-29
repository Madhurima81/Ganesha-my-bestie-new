import { useRef, useState, useEffect } from 'react';

// Cooking actions: draw a circle to stir, press and hold to flatten, rub side to side, swipe to close.
// A small child who only taps still gets there: the third tap does the action.
const HOLD_MS = 900;
const SWIPE_PX = 50;
const RUB_PX = 40;
const CIRCLE_RAD = Math.PI * 1.8; // a slightly open circle counts
const LOOP_PX = 40; // a loop is at least this wide and tall, so a scribble on one line is not stirring
const SHARP_TURN = 2.4; // doubling back restarts the loop
const HOLD_SLIP_PX = 40; // sliding further than this cancels a hold
const TAP_GAP_MS = 1500;

export default function useCookingGesture() {
  const g = useRef(null);
  const taps = useRef({});
  const [holding, setHolding] = useState(false);

  const end = () => {
    if (!g.current) return;
    clearTimeout(g.current.timer);
    g.current.el.style.translate = '';
    g.current = null;
    setHolding(false);
  };
  useEffect(() => end, []);

  const freshLoop = (x, y) => ({ turned: 0, minX: x, maxX: x, minY: y, maxY: y });

  const bind = (kind, action) => ({
    style: { touchAction: 'none', ...(kind === 'press' && holding ? { scale: '1.15 0.8', transition: 'scale 0.9s' } : {}) },
    onPointerDown: (e) => {
      end();
      const el = e.currentTarget;
      try { el.setPointerCapture(e.pointerId); } catch (_) { /* synthetic pointer */ }
      g.current = { el, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, heading: null, anchor: kind === 'grate' ? e.clientY : e.clientX, dir: 0, moved: 0, done: false, ...freshLoop(e.clientX, e.clientY) };
      if (kind === 'press') {
        setHolding(true);
        g.current.timer = setTimeout(() => { if (g.current) { g.current.done = true; setHolding(false); action(); } }, HOLD_MS);
      }
    },
    onPointerMove: (e) => {
      const s = g.current;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      const step = Math.hypot(dx, dy);
      if (step < 6) return;
      s.x = e.clientX; s.y = e.clientY; s.moved += step;
      if (kind === 'press' && !s.done && Math.hypot(e.clientX - s.x0, e.clientY - s.y0) > HOLD_SLIP_PX) { end(); return; }
      if (kind !== 'press') s.el.style.translate = `${e.clientX - s.x0}px ${e.clientY - s.y0}px`;
      if (kind === 'circle') {
        const heading = Math.atan2(dy, dx);
        if (s.heading !== null) {
          let turn = heading - s.heading;
          if (turn > Math.PI) turn -= 2 * Math.PI;
          if (turn < -Math.PI) turn += 2 * Math.PI;
          if (Math.abs(turn) > SHARP_TURN) Object.assign(s, freshLoop(s.x, s.y));
          else s.turned += turn;
        }
        s.heading = heading;
        s.minX = Math.min(s.minX, s.x); s.maxX = Math.max(s.maxX, s.x);
        s.minY = Math.min(s.minY, s.y); s.maxY = Math.max(s.maxY, s.y);
        // each full loop is one stir
        if (Math.abs(s.turned) >= CIRCLE_RAD && s.maxX - s.minX >= LOOP_PX && s.maxY - s.minY >= LOOP_PX) {
          Object.assign(s, freshLoop(s.x, s.y));
          s.done = true;
          action();
        }
      }
      if (kind === 'swipe' && !s.done && Math.hypot(e.clientX - s.x0, e.clientY - s.y0) >= SWIPE_PX) { s.done = true; action(); }
      if (kind === 'rub' || kind === 'grate') {
        // each sideways stroke counts once: it must turn back before the next one
        // 'grate' is the same stroke, up and down
        const pos = kind === 'grate' ? e.clientY : e.clientX;
        const run = pos - s.anchor;
        if (Math.sign(run) === s.dir) s.anchor = pos;
        else if (Math.abs(run) >= RUB_PX) { s.dir = Math.sign(run); s.anchor = pos; s.done = true; action(); }
      }
    },
    onPointerUp: (e) => {
      const s = g.current;
      const key = e.currentTarget.id || e.currentTarget.parentElement?.id || kind;
      if (s && !s.done && s.moved < 12) {
        const now = Date.now();
        const last = taps.current[key];
        const count = last && now - last.at < TAP_GAP_MS ? last.count + 1 : 1;
        taps.current[key] = { count: count % 3, at: now };
        if (count >= 3) action();
      }
      end();
    },
    onPointerCancel: end,
    onLostPointerCapture: end,
    // keyboard: Enter or Space does the action
    onClick: (e) => { if (e.detail === 0) action(); },
  });

  bind.reset = () => { end(); taps.current = {}; };
  return bind;
}
