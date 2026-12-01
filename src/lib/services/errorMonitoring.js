// errorMonitoring.js — Sentry wrapper
// Silently disabled if VITE_SENTRY_DSN is not set.
//
// @sentry/react (~112KB gzip) is dynamic-imported here, not at module top —
// neither SentryErrorBoundary nor reportError has any caller in the app
// (verified), so the only real entry point is initErrorMonitoring(), and
// deferring the import means Sentry's weight no longer blocks first paint.

const DSN = import.meta.env.VITE_SENTRY_DSN;

export async function initErrorMonitoring() {
  if (!DSN || DSN.startsWith('your_')) return;

  const Sentry = await import('@sentry/react');

  Sentry.init({
    dsn: DSN,
    environment: import.meta.env.MODE,   // 'development' or 'production'
    // Only send errors in production — keeps dev noise out of dashboard
    enabled: import.meta.env.PROD,
    // CHILDREN'S PRIVACY (checklist C6/E7, 2026-12-01): crash reports only.
    sendDefaultPii: false,       // no IP, cookies or user info from the SDK
    tracesSampleRate: 0,         // no performance traces (they carry URLs + timing per session)
    maxBreadcrumbs: 0,           // no trail of clicks / console lines / page changes
    beforeBreadcrumb: () => null,
    attachStacktrace: true,
    // No session replay, profiling or feedback integrations are added — keep it that way.
    beforeSend: scrubEvent,
    beforeSendTransaction: () => null,
  });
}

// Child profile ids look like `profile_<timestamp>`; emails and the sign-in
// return markers can also end up in URLs or error messages.
const PROFILE_ID = /profile_\d+/g;
const EMAIL = /[^\s@"'<>]+@[^\s@"'<>]+\.[^\s@"'<>]+/g;
// Audit F7: child-entered text (nicknames, About Me answers such as a
// friend's or family member's name, favourite food) must not reach Sentry
// even if it ends up inside an error message. Collected fresh at send time
// from this device's storage; matched case-insensitively as whole words.
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function childTextTerms() {
  const terms = new Set();
  const add = (v) => {
    if (typeof v !== 'string') return;
    const t = v.trim();
    if (t.length >= 3 && t.length <= 40 && !t.startsWith('data:') && !t.includes('/')) terms.add(t);
  };
  const walk = (v, depth = 0) => {
    if (depth > 6 || v == null) return;
    if (typeof v === 'string') add(v);
    else if (Array.isArray(v)) v.forEach((x) => walk(x, depth + 1));
    else if (typeof v === 'object') Object.values(v).forEach((x) => walk(x, depth + 1));
  };
  try {
    const profiles = JSON.parse(localStorage.getItem('gameProfiles') || '{}')?.profiles || {};
    Object.values(profiles).forEach((p) => add(p?.name));
    ['childName', 'gmb_onboarding_name', 'parentEmail'].forEach((k) => add(localStorage.getItem(k)));
    walk(JSON.parse(localStorage.getItem('childFavorites') || 'null'));
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      // About Me scenes hold the child's own words (names, foods, dreams).
      if (key && key.includes('about-me-hut')) {
        try { walk(JSON.parse(localStorage.getItem(key))); } catch { /* not JSON */ }
      }
    }
  } catch { /* storage blocked */ }
  return [...terms].sort((a, b) => b.length - a.length);
}
let CHILD_TERMS = [];
const scrubChildText = (s) => CHILD_TERMS.reduce(
  // Unicode-aware word edges, so names in any script (e.g. Devanagari) match.
  (out, term) => out.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(term)}(?![\\p{L}\\p{N}])`, 'giu'), '[child-text]'),
  s
);
const scrubText = (s) => (typeof s === 'string'
  ? scrubChildText(s.replace(PROFILE_ID, 'profile_[id]').replace(EMAIL, '[email]'))
  : s);
const stripUrl = (u) => {
  if (typeof u !== 'string') return u;
  try { const url = new URL(u); return url.origin + url.pathname; } catch { return scrubText(u.split(/[?#]/)[0]); }
};

// Keep only what is needed to find the bug: error type, message, stack,
// browser/OS. Drop who, where-from and what-was-typed.
export function scrubEvent(event) {
  CHILD_TERMS = childTextTerms();
  delete event.user;
  delete event.extra;
  delete event.breadcrumbs;
  delete event.server_name;
  if (event.request) {
    event.request = { url: stripUrl(event.request.url) }; // no query/hash, headers, cookies or body
  }
  if (event.tags) {
    Object.keys(event.tags).forEach((k) => { event.tags[k] = scrubText(event.tags[k]); });
    if (event.tags.url) event.tags.url = stripUrl(event.tags.url);
  }
  if (event.contexts) {
    delete event.contexts.state; // never attach app/redux state
  }
  event.message = scrubText(event.message);
  if (event.transaction) event.transaction = stripUrl(scrubText(event.transaction));
  (event.exception?.values || []).forEach((ex) => {
    ex.value = scrubText(ex.value);
    (ex.stacktrace?.frames || []).forEach((f) => {
      delete f.vars; // local variable values
      if (f.abs_path) f.abs_path = stripUrl(f.abs_path);
    });
  });
  return event;
}

// Manual error reporting (use sparingly — Sentry auto-catches unhandled errors)
export async function reportError(error, context = {}) {
  if (!DSN || DSN.startsWith('your_')) {
    console.error('[Error]', error, context);
    return;
  }
  const Sentry = await import('@sentry/react');
  // `context` is NOT sent (scrubEvent drops extras) — it could carry child data.
  // Log it locally only; Sentry gets the error itself.
  console.error('[Error]', error, context);
  Sentry.captureException(error);
}
