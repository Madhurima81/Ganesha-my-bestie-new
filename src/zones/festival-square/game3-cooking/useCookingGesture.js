import { useRef, useState, useEffect } from 'react';

// Cooking actions: draw a circle to stir, press and hold to flatten, swipe up to shape.
// A small child who only taps still gets there: the third tap does the action.
const HOLD_MS = 900;
const SWIPE_PX = 50;
const CIRCLE_RAD = Math.PI * 1.8; // a slightly open circle counts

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

  return (kind, action) => ({
    style: { touchAction: 'none', ...(kind === 'press' && holding ? { scale: '1.15 0.8', transition: 'scale 0.9s' } : {}) },
    onPointerDown: (e) => {
      end();
      const el = e.currentTarget;
      try { el.setPointerCapture(e.pointerId); } catch (_) { /* synthetic pointer */ }
      g.current = { el, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, heading: null, turned: 0, moved: 0, done: false };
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
      if (kind !== 'press') s.el.style.translate = `${e.clientX - s.x0}px ${e.clientY - s.y0}px`;
      if (kind === 'circle') {
        const heading = Math.atan2(dy, dx);
        if (s.heading !== null) {
          let turn = heading - s.heading;
          if (turn > Math.PI) turn -= 2 * Math.PI;
          if (turn < -Math.PI) turn += 2 * Math.PI;
          s.turned += turn;
        }
        s.heading = heading;
        if (Math.abs(s.turned) >= CIRCLE_RAD) { s.turned = 0; s.done = true; action(); }
      }
      if (kind === 'swipe' && !s.done && s.y0 - e.clientY >= SWIPE_PX) { s.done = true; action(); }
    },
    onPointerUp: () => {
      const s = g.current;
      if (s && !s.done && s.moved < 12) {
        taps.current[kind] = (taps.current[kind] || 0) + 1;
        if (taps.current[kind] >= 3) { taps.current[kind] = 0; action(); }
      }
      end();
    },
    onPointerCancel: end,
  });
}
