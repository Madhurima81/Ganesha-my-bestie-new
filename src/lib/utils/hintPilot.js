// Hint pilot "two reminders" (docs/HINT_PILOT_PLAN.md).
// Local dev server: ON by default, ?hints=off shows the old hints. Built sites (Netlify): OFF unless ?hints=two.
// A choice made in the address is kept for the browser tab.
const KEY = 'gmb_hint_pilot';

const readPilot = () => {
  try {
    const asked = new URLSearchParams(window.location.search).get('hints');
    if (asked) sessionStorage.setItem(KEY, asked === 'two' ? 'two' : 'off');
    const choice = sessionStorage.getItem(KEY);
    // Not in tests: they check the standard hint timings.
    return choice ? choice === 'two' : import.meta.env.DEV && import.meta.env.MODE !== 'test';
  } catch {
    return false;
  }
};

export const HINT_PILOT = readPilot();
export const PILOT_FIRST_MS = 10000; // instruction ends -> reminder 1
export const PILOT_GAP_MS = 8000;    // reminder 1 ends -> reminder 2

// The scene CSS keys off this to cap looping hint pulses and leave a quiet static glow.
if (HINT_PILOT) document.documentElement.dataset.hintPilot = 'two';
