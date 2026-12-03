// Hint pilot "two reminders" (docs/HINT_PILOT_PLAN.md). Off unless the address has ?hints=two.
// The choice is kept for the browser tab (the app drops the query while navigating); ?hints=off clears it.
const KEY = 'gmb_hint_pilot';

const readPilot = () => {
  try {
    const asked = new URLSearchParams(window.location.search).get('hints');
    if (asked === 'two') sessionStorage.setItem(KEY, 'two');
    else if (asked) sessionStorage.removeItem(KEY);
    return sessionStorage.getItem(KEY) === 'two';
  } catch {
    return false;
  }
};

export const HINT_PILOT = readPilot();
export const PILOT_REMINDER_MS = 7000;

// The scene CSS keys off this to cap looping hint pulses and leave a quiet static glow.
if (HINT_PILOT) document.documentElement.dataset.hintPilot = 'two';
