import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { UpdateManager } from './lib/components/offline/UpdateManager.jsx'
import { installChunkErrorHandlers } from './lib/components/offline/updateGuard.js'
import { recorderWanted } from './lib/offline/assetRecorderCore'
import { APP_VERSION, APP_BUILT_AT } from './lib/utils/appVersion'
import { installPressFeel } from './lib/utils/pressFeel'
// Type `__gmbBuild` in a browser console to see which build is running.
if (typeof window !== 'undefined') window.__gmbBuild = { version: APP_VERSION, builtAt: APP_BUILT_AT }

// AppV1/V2/V3 removed — dead code whose static imports pulled old scene
// versions (and NewModakSceneV7) into the main bundle.
const GaneshaExpressionTest = React.lazy(() => import('./lib/components/character/GaneshaExpressionTest.jsx'))

// Self-hosted fonts (audit F8, 2026-12-01): no request to Google Fonts, so no
// IP/user agent goes to Google on load, and fonts work offline from the PWA cache.
// Same weights the old Google Fonts link loaded.
import '@fontsource/baloo-2/400.css'
import '@fontsource/baloo-2/500.css'
import '@fontsource/baloo-2/600.css'
import '@fontsource/baloo-2/700.css'
import '@fontsource/baloo-2/800.css'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/500.css'
import '@fontsource/nunito/600.css'
import '@fontsource/nunito/700.css'
import '@fontsource/nunito/800.css'
import '@fontsource/nunito/400-italic.css'
import '@fontsource/nunito/500-italic.css'
import './index.css'
import { cloudSync } from './lib/services/CloudSync'
import { initAnalytics } from './lib/services/analytics'
import { initErrorMonitoring } from './lib/services/errorMonitoring'
import { initAudioService } from './lib/services/AudioService'
import { resetVoiceMuteOnce } from './lib/utils/voiceMute'
import { primeVoClips, installAudioUnlock } from './lib/audio/voClip'
// Side-effect import: attaches the app-wide `beforeinstallprompt` listener immediately,
// independent of the onboarding sequence, so return visits (not just first-run
// onboarding) can still trigger the PWA install nudge.
import './lib/services/PwaInstallManager'

// initAudioService() stays eager - MainWelcomeScreen needs it for its own
// sound toggle on the very first screen, so it can't be deferred.
resetVoiceMuteOnce();    // voice mute UI is gone: switch any stored "voice off" back on, once, before render
initAudioService();      // Preload Howler SFX instances
installAudioUnlock() // unlock the shared voice players inside the first tap (iPad/iOS only lets unlocked players start later)
installPressFeel() // tap squish + drag lift for iPad (no vibration there); see src/lib/utils/pressFeel.js
primeVoClips() // reads /audio/vo-manifest.json once; no manifest = no recorded clips = nothing changes

// Sentry/PostHog/Supabase (~310KB gzip combined) were previously initialised
// here too, before React even rendered - meaning the welcome screen's first
// paint waited on fetching, parsing, and executing all three SDKs. None of
// them are needed for that first paint (error monitoring, analytics, and
// cloud sync all matter for what happens after a child starts playing, not
// for the screen itself), so they're deferred until the browser is idle
// after the initial render instead of blocking it.
const deferredInit = () => {
  initErrorMonitoring();   // Sentry
  // initAnalytics();      // PostHog OFF for launch (data policy 2026-12-01, pending legal review)
  cloudSync.init();        // Supabase cloud sync
};
// Dev safety: prevent stale UI from old PWA service-worker caches on localhost.
if (typeof window !== 'undefined' && 'serviceWorker' in navigator && (
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
)) {
  navigator.serviceWorker.getRegistrations()
    .then((regs) => Promise.all(regs.map((r) => r.unregister())))
    .then(() => (window.caches ? caches.keys() : Promise.resolve([])))
    .then((keys) => Promise.all((keys || []).map((k) => caches.delete(k))))
    .catch(() => {});
}

// ?recordassets=1: record which files each scene really loads (for the offline download list). Test builds only in
// practice: families never use the flag, and the recorder is a separate chunk loaded only here.
if (typeof window !== 'undefined' && recorderWanted(window.location.search)) {
  import('./lib/offline/assetRecorder').then((m) => m.startAssetRecorder()).catch(() => {});
}

// Failed lazy chunk after a deploy: reload once on a safe view, otherwise show the Tap-to-refresh card.
installChunkErrorHandlers();

const isExpressionPreview = new URLSearchParams(window.location.search).get('preview') === 'ganesha';

// Dev-only floating test checklist over the REAL app (for Continue / Zone Welcome checks, which the
// game-test harness can't reach). Open http://localhost:5173/?checklist=1. Stripped from production
// builds: `import.meta.env.DEV` is statically false there, so the lazy import is never emitted.
// ?checklist=1 opens the panel; ?unlockall=1 (dev unlock of every zone/scene) opens it too, so one link does both.
const showDevChecklist = import.meta.env.DEV && (() => {
  const q = new URLSearchParams(window.location.search);
  return q.has('checklist') || (q.has('unlockall') && q.get('unlockall') !== '0');
})();
const DevChecklistPanel = import.meta.env.DEV ? React.lazy(() => import('./dev/TestChecklistPanel.jsx')) : null;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isExpressionPreview
      ? <React.Suspense fallback={null}><GaneshaExpressionTest /></React.Suspense>
      : <UpdateManager><App/></UpdateManager>}
    {showDevChecklist && DevChecklistPanel && (
      <React.Suspense fallback={null}><DevChecklistPanel gameKey="continue-modak" /></React.Suspense>
    )}
  </React.StrictMode>,
)

if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
  window.requestIdleCallback(deferredInit, { timeout: 2000 });
} else {
  setTimeout(deferredInit, 0);
}
