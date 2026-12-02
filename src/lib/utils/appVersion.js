// appVersion.js - which build is running. Values are injected at build time (vite.config.js `define`);
// in tests or a plain dev server they are missing, so fall back to 'dev'.
/* global __GMB_VERSION__, __GMB_BUILT_AT__ */
export const APP_VERSION = typeof __GMB_VERSION__ !== 'undefined' ? __GMB_VERSION__ : 'dev';
export const APP_BUILT_AT = typeof __GMB_BUILT_AT__ !== 'undefined' ? __GMB_BUILT_AT__ : '';

// "6602d29d · built 2 Dec 2026, 12:10" (device's own time zone)
export const appVersionLabel = () => {
  let built = '';
  try {
    if (APP_BUILT_AT) {
      built = ' · built ' + new Date(APP_BUILT_AT).toLocaleString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
      });
    }
  } catch { /* leave it out */ }
  return `Version ${APP_VERSION}${built}`;
};
