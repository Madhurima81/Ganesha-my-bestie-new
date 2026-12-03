// ParentDashboard.jsx — "For Parents" area for Ganesha My Bestie
// Design register: calm, adult, still clearly GMB — not an analytics/LMS dashboard.
// Fonts: Baloo 2 (headings) · Nunito (body) — NO EXCEPTIONS
//
// Role: help the parent continue the learning without becoming the teacher.
// Content is driven entirely by learningCatalog.js + LearningProgress.js —
// no hardcoded symbol meanings, no CASEL/DESSA/zone analytics, no streaks,
// no rewards. See GMB — Build Shared Learning Layer prompt for the full brief.

import React, { useState, useEffect } from 'react'
import './ParentDashboard.css'
import ParentGate    from '../onboarding/ParentGate'
import PrivacyPolicy from '../onboarding/PrivacyPolicy'
import GameStateManager from '../../services/GameStateManager'
import { getUnlockedLearnings, unlockedKey } from '../../services/LearningProgress'
import ParentDiscoveries from './ParentDiscoveries'
import { setSoundPref, subscribeSoundPrefs } from '../../utils/soundPrefs'
import { isVoiceMuted, setVoiceMuted, subscribeVoiceMute, migrateLegacyVoicePref } from '../../utils/voiceMute'
import pwaInstallManager, { isStandalone, getInstallGuide } from '../../services/PwaInstallManager'
import ExplorerManager from './ExplorerManager'
import { cloudSync } from '../../services/CloudSync'
import SignInScreen from '../onboarding/SignInScreen'
import { isCloudSyncAvailable } from '../../services/supabase'
import { appVersionLabel } from '../../utils/appVersion'
import VoiceLog from './VoiceLog'

const SOUND_PREF_KEYS = {
  ambience: 'gmb_parent_sound_ambience',
  voice: 'gmb_parent_sound_voice',
  sfx: 'gmb_parent_sound_sfx',
}

// Sound settings are ON/OFF, not volume — the repo's existing
// gmb_parent_sound_* keys still store a number, so ON/OFF is encoded as 1/0.
// Migration: any existing value > 0 (including old slider values like 0.35)
// counts as ON; only an explicit 0 counts as OFF. No new storage key.
const DEFAULT_SOUND_SETTINGS = {
  ambience: true,
  voice: true,
  sfx: true,
}

const readSoundSettings = () => {
  if (typeof window === 'undefined') return DEFAULT_SOUND_SETTINGS

  const next = { ...DEFAULT_SOUND_SETTINGS }
  Object.entries(SOUND_PREF_KEYS).forEach(([key, storageKey]) => {
    const raw = localStorage.getItem(storageKey)
    if (raw == null) return
    const parsed = Number(raw)
    if (!Number.isNaN(parsed)) next[key] = parsed > 0
  })
  // Voice is the shared mute flag (same one the Home hold-to-mute button uses).
  migrateLegacyVoicePref()
  next.voice = !isVoiceMuted()
  return next
}

// ─── Color tokens (GMB adult-facing palette) ────────────────────
const CV = {
  cream:      '#FFF8E7',
  ivory:      '#FFFDF8',
  lavender:   '#8E7BD8',
  lavenderBg: '#EFEAFB',
  peach:      '#FFB088',
  gold:       '#FFD700',
  brown:      '#5D2E0F',
  softBrown:  '#8B4513',
  red:        '#C62828',
}

// initialUnlocked / initialTab: coming BACK from a screen the parent opened from here (Settings > Child profile):
// they already passed the grown-up check a moment ago, so reopen straight on that tab. App only passes them on that return path.
export default function ParentDashboard({ onBack, onOpenChildProfile, initialUnlocked = false, initialTab = 'forParents' }) {
  const [unlocked, setUnlocked] = useState(!!initialUnlocked)
  const [activeTab, setActiveTab] = useState(initialTab || 'forParents')

  const [childName, setChildName] = useState('')
  const [childAge, setChildAge] = useState(null)
  const [profileId, setProfileId] = useState(null)
  const [unlockedLearnings, setUnlockedLearnings] = useState([])
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [showAbout, setShowAbout] = useState(false)
  const [showLegal, setShowLegal] = useState(null) // 'terms' | 'copyright'
  const [soundSettings, setSoundSettings] = useState(readSoundSettings)
  const [showSignIn, setShowSignIn] = useState(false)
  const [signInEmailSent, setSignInEmailSent] = useState(false)

  // Home mute button flips the same flag: keep the Voice switch in step.
  useEffect(() => subscribeVoiceMute((muted) => {
    setSoundSettings((prev) => ({ ...prev, voice: !muted }))
  }), [])
  useEffect(() => subscribeSoundPrefs((kind, on) => {
    const key = kind === 'ambience' ? 'ambience' : kind
    setSoundSettings((prev) => ({ ...prev, [key]: on }))
  }), [])
  const [appInstalled, setAppInstalled] = useState(isStandalone())
  const [showInstallSteps, setShowInstallSteps] = useState(false)

  useEffect(() => {
    const activeId = localStorage.getItem('activeProfileId')
    setProfileId(activeId)

    const stored = localStorage.getItem('childName') || ''
    let profile = null
    if (activeId) {
      try {
        profile = GameStateManager.getProfiles?.()?.profiles?.[activeId] || null
      } catch (_) {}
    }

    if (stored) {
      setChildName(stored)
    } else if (profile?.name) {
      setChildName(profile.name)
    }
    if (profile?.age) setChildAge(profile.age)

    if (activeId) {
      setUnlockedLearnings(getUnlockedLearnings(activeId))
    }
  }, [])

  useEffect(() => {
    return pwaInstallManager.subscribe(() => setAppInstalled(isStandalone()))
  }, [])

  // The Explorers card edited or deleted a profile: re-read who is active so the rest of the dashboard follows.
  const refreshActiveChild = () => {
    const activeId = localStorage.getItem('activeProfileId')
    setProfileId(activeId)
    let profile = null
    try { profile = GameStateManager.getProfiles?.()?.profiles?.[activeId] || null } catch (_) {}
    setChildName(profile?.name || localStorage.getItem('childName') || '')
    setChildAge(profile?.age || null)
    setUnlockedLearnings(activeId ? getUnlockedLearnings(activeId) : [])
  }

  const handleInstallClick = async () => {
    if (pwaInstallManager.isAvailable()) {
      await pwaInstallManager.promptInstall()
      setAppInstalled(isStandalone())
    } else {
      setShowInstallSteps((v) => !v)
    }
  }

  // Start the current child over: wipes their game progress, keeps their profile (name, age, avatar).
  // Lives here (behind the grown-up check) so a child can never hit it by accident. Was "Start Over" in the welcome popup.
  const handleResetProgress = () => {
    if (!profileId) return
    const who = childName || 'this child'
    const confirmed = window.confirm(
      `Reset all of ${who}'s progress? Their stars, petals and finished scenes will be erased. Their profile stays. This cannot be undone.`
    )
    if (!confirmed) return

    try {
      GameStateManager.setActiveProfile?.(profileId)
      GameStateManager.resetGame()
      localStorage.removeItem(unlockedKey(profileId)) // a fresh start also clears the remembered learnings
      window.alert(`${who}'s progress has been reset. They can begin again from the start.`)
    } catch (error) {
      console.error('Failed to reset progress:', error)
      window.alert('Something went wrong while resetting progress.')
    }
  }

  const handleDeleteAllData = async () => {
    const confirmed = window.confirm(
      isCloudSyncAvailable()
        ? 'Delete all saved child profiles, progress, parent consent, and dashboard data from this device and from your GMB account? This cannot be undone.'
        : 'Delete all saved child profiles, progress, and dashboard data from this device? This cannot be undone.'
    )
    if (!confirmed) return

    // Cloud first: if the cloud copy stayed, the next app start would pull the
    // deleted profiles back onto this device.
    const cloud = await cloudSync.deleteAllForUser()
    if (!cloud.ok) {
      window.alert('We could not reach your GMB account to delete the saved copy. Please check your internet connection and try again. Nothing has been deleted.')
      return
    }

    try {
      const profilesStore = GameStateManager.getProfiles?.()
      const profileIds = Object.keys(profilesStore?.profiles || {})

      profileIds.forEach((id) => {
        localStorage.removeItem(`${id}_gameProgress`)
        localStorage.removeItem(unlockedKey(id))
      })

      Object.keys(localStorage).forEach((key) => {
        if (
          key.startsWith('temp_session_') ||
          key.startsWith('replay_session_') ||
          key.endsWith('_state') ||
          key === 'gameProfiles' ||
          key === 'activeProfileId' ||
          key === 'parentConsent' ||
          key === 'childName' ||
          key === 'childBirthday' ||
          key === 'gmb_parent_pin' ||
          key === 'gmb_pin_set' ||
          key.startsWith('gmb_') ||
          key.startsWith('parent_')
        ) {
          localStorage.removeItem(key)
        }
      })

      window.location.reload()
    } catch (error) {
      console.error('Failed to delete local data:', error)
      window.alert('Something went wrong while deleting local data.')
    }
  }

  const toggleSoundSetting = (key) => {
    const nextValue = !soundSettings[key]
    localStorage.setItem(SOUND_PREF_KEYS[key], nextValue ? '1' : '0')
    setSoundSettings((prev) => ({ ...prev, [key]: nextValue }))
    if (key === 'voice') setVoiceMuted(!nextValue)
    else setSoundPref(key, nextValue)
  }

  // ── Grown-up check ────────────────────────────────────────────
  // Same random-digits check as onboarding / Add Friend: 4 digits spelled out, typed back on a keypad.
  // Nothing to remember and nothing stored (replaced the 4-digit PIN, 2026-11-04). Back leaves the dashboard.
  if (!unlocked) {
    return <ParentGate onComplete={() => setUnlocked(true)} onBackToWelcome={onBack} />
  }

  if (showPrivacyPolicy) {
    return <PrivacyPolicy onBack={() => setShowPrivacyPolicy(false)} />
  }

  if (showHelp) {
    return <HelpScreen onBack={() => setShowHelp(false)} />
  }

  if (showAbout) {
    return <AboutScreen onBack={() => setShowAbout(false)} />
  }

  if (showLegal) {
    return <LegalScreen kind={showLegal} onBack={() => setShowLegal(null)} />
  }

  // Parent signs in later, from here (not during the child's onboarding).
  // Google leaves the page and comes back to the app; email shows the
  // "check your inbox" note on the account card.
  if (showSignIn) {
    return (
      <SignInScreen
        onContinue={() => { setShowSignIn(false); setSignInEmailSent(true) }}
        onSkip={() => setShowSignIn(false)}
        skipLabel="Not now"
        returnTo="dashboard"
      />
    )
  }

  const name = childName || 'Your child'

  const tabs = [
    { id: 'forParents', label: 'For Parents' },
    { id: 'settings',   label: 'Settings' },
  ]

  return (
    <div className="pd-root">
      {/* ── Header ──────────────────────────────────────────────── */}
      <div
        className="pd-header"
        style={{
          background: CV.ivory,
          borderBottom: `1.5px solid ${CV.lavenderBg}`,
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky', top: 0, zIndex: 50,
        }}
      >
        <div>
          <h1 style={{
            fontFamily: 'Baloo 2, cursive',
            fontSize: '1.15rem', color: CV.brown,
            margin: 0, fontWeight: 800,
          }}>
            {name}'s GMB Journey
          </h1>
          <p className="pd-header-subtitle" style={{
            color: CV.softBrown,
            fontSize: '0.8rem', margin: 0, opacity: 0.75,
            fontFamily: 'Nunito, sans-serif',
          }}>
            Continue what they discovered
          </p>
        </div>
        <button
          className="pd-close-btn"
          onClick={onBack}
          aria-label="Close"
          style={{
            background: CV.lavenderBg,
            border: 'none', borderRadius: '50%',
            cursor: 'pointer',
            color: CV.lavender, fontSize: '1.1rem',
            position: 'relative',
          }}
        >
          ✕
        </button>
      </div>

      {/* ── Tab bar ─────────────────────────────────────────────── */}
      <div
        className="pd-tabs"
        style={{
          display: 'flex',
          background: CV.ivory,
          borderBottom: `1.5px solid ${CV.lavenderBg}`,
          position: 'sticky', zIndex: 40,
        }}
      >
        {tabs.map(t => (
          <button
            key={t.id}
            className="pd-tab"
            onClick={() => setActiveTab(t.id)}
            style={{
              background: 'none', border: 'none',
              fontFamily: 'Baloo 2, cursive',
              fontWeight: 700, fontSize: '0.88rem',
              cursor: 'pointer',
              color: activeTab === t.id ? CV.lavender : CV.softBrown,
              borderBottom: activeTab === t.id
                ? `2.5px solid ${CV.lavender}` : '2.5px solid transparent',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="pd-scroll" style={{ paddingTop: 0 }}>

        {/* ── FOR PARENTS TAB ─────────────────────────────────── */}
        {activeTab === 'forParents' && (
          <div className="pd-panel">

            <ParentDiscoveries
              key={profileId}
              unlockedIds={unlockedLearnings.map((u) => u.learningId)}
              latestId={unlockedLearnings[0]?.learningId}
            />
          </div>
        )}

        {/* ── SETTINGS TAB ─────────────────────────────────────── */}
        {activeTab === 'settings' && (
          <div className="pd-panel">

            <SettingsSectionLabel>Parent account</SettingsSectionLabel>
            <ParentAccountCard onSignIn={() => setShowSignIn(true)} emailSent={signInEmailSent} />

            <SettingsSectionLabel>Sound</SettingsSectionLabel>
            <div style={{
              background: CV.ivory,
              border: `1.5px solid ${CV.lavenderBg}`,
              borderRadius: 16,
              padding: '1rem',
              marginBottom: '1.2rem',
            }}>
              <SoundToggleRow
                label="Sound effects"
                sublabel="Taps, movement & feedback"
                checked={soundSettings.sfx}
                onChange={() => toggleSoundSetting('sfx')}
              />
              <SoundToggleRow
                label="Ambience"
                sublabel="Background sounds & music"
                checked={soundSettings.ambience}
                onChange={() => toggleSoundSetting('ambience')}
                last
              />
            </div>

            <SettingsSectionLabel>Explorers</SettingsSectionLabel>
            <ExplorerManager onChanged={refreshActiveChild} onAddExplorer={onOpenChildProfile} />

            <SettingsSectionLabel>App</SettingsSectionLabel>
            <div style={{ marginBottom: '1.2rem' }}>
              {!appInstalled && (
                <>
                  <SettingRow
                    label="Install GMB"
                    sublabel="Add GMB to this device"
                    action={handleInstallClick}
                    actionLabel="Install"
                  />
                  {showInstallSteps && <InstallStepsCard />}
                </>
              )}
              <SettingRow
                label="Help"
                sublabel="Audio, gameplay, or installation trouble"
                action={() => setShowHelp(true)}
                actionLabel="Open"
              />
              <SettingRow
                label="About GMB"
                sublabel="What Ganesha My Bestie is, and why"
                action={() => setShowAbout(true)}
                actionLabel="Open"
              />
            </div>

            <SettingsSectionLabel>Danger zone</SettingsSectionLabel>
            <div style={{ marginBottom: '1.4rem' }}>
              <SettingRow
                label="Reset progress"
                sublabel={`Start ${name} over from the beginning. The profile stays.`}
                action={handleResetProgress}
                actionLabel="Reset"
                danger
              />
              <SettingRow
                label="Delete all data"
                sublabel={isCloudSyncAvailable()
                  ? 'Remove all explorers, progress and settings from this device and your account'
                  : 'Remove all explorers, progress and settings from this device'}
                action={handleDeleteAllData}
                actionLabel="Delete"
                danger
              />
            </div>

            <p className="pd-legal-footer" style={{
              fontFamily: 'Nunito, sans-serif', fontSize: '0.8rem',
              color: '#6B6B6B', textAlign: 'center', margin: '0 0 1rem',
            }}>
              <button type="button" className="pd-legal-link" onClick={() => setShowLegal('terms')}>Terms and conditions</button>
              {', '}
              <button type="button" className="pd-legal-link" onClick={() => setShowPrivacyPolicy(true)}>Privacy policy</button>
              {' and '}
              <button type="button" className="pd-legal-link" onClick={() => setShowLegal('copyright')}>Copyright</button>
            </p>
            {/* Which build this device is really running (helps when a device holds an old stored copy). */}
            <p style={{
              fontFamily: 'Nunito, sans-serif', fontSize: '0.75rem',
              color: '#8B8B8B', textAlign: 'center', margin: '0 0 1.2rem',
            }}>
              {appVersionLabel()}
            </p>
            <VoiceLog />
          </div>
        )}

      </div>{/* /scroll */}
    </div>
  )
}

// ─── Parent account (sign in / sync / sign out / updates) ──────
// Login is a parent feature. Nothing here touches local progress: signing out
// or turning sync off keeps the child playing on this device. "Delete all
// data" (Danger zone) is the full delete, cloud copy included.
function ParentAccountCard({ onSignIn, emailSent }) {
  const [account, setAccount] = useState(null) // null = loading
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')

  const reload = () => cloudSync.getAccount().then(setAccount)
  useEffect(() => { reload() }, [])
  // Consent given / declined in the notice prompt → refresh this card.
  useEffect(() => cloudSync.subscribe(() => { reload() }), [])

  const run = async (fn, doneNote) => {
    if (busy) return
    setBusy(true)
    setNote('')
    try {
      // fn returns false when it failed and already told the parent why.
      const result = await fn()
      if (doneNote && result !== false) setNote(doneNote)
    } finally {
      await reload()
      setBusy(false)
    }
  }

  const handleSignOut = () => {
    const ok = window.confirm(
      'Sign out on this device? Your child keeps playing here and their progress stays on this device. It just stops saving to your account.'
    )
    if (ok) run(() => cloudSync.signOut(), 'Signed out. Progress is now saved on this device only.')
  }

  const handleWithdraw = () => {
    const ok = window.confirm(
      'Delete the copy saved in your GMB account and sign out? Profiles and progress stay on this device. This cannot be undone.'
    )
    if (!ok) return
    run(async () => {
      const res = await cloudSync.deleteAllForUser()
      if (!res.ok) {
        window.alert('We could not reach your GMB account. Please check your internet connection and try again. Nothing has been deleted.')
        return false
      }
      await cloudSync.withdrawConsent() // so signing in again asks first
      await cloudSync.signOut()
    }, 'Your account copy was deleted and you are signed out. Everything is still on this device.')
  }

  const card = {
    background: CV.ivory,
    border: `1.5px solid ${CV.lavenderBg}`,
    borderRadius: 16,
    padding: '1rem',
    marginBottom: '1.2rem',
  }
  const text = { fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem', color: CV.softBrown, margin: '0 0 0.6rem' }

  if (!account) {
    return <div style={card}><p style={{ ...text, margin: 0 }}>Checking your account…</p></div>
  }

  // Production switch off (release gate): no accounts yet, everything local.
  if (!account.available) {
    return (
      <div style={card}>
        <p style={{ ...text, color: CV.brown, fontWeight: 700 }}>Saved on this device</p>
        <p style={{ ...text, margin: 0 }}>
          Your child&apos;s progress is saved on this device only. Saving to a parent account is coming soon.
        </p>
      </div>
    )
  }

  // Distinct from "Delete account copy": this closes the parent account itself
  // (sign-in email, Google details, consent record, beta signup) as well as
  // every child's cloud copy. This device's profiles stay unless the parent
  // also uses "Delete all data".
  const handleDeleteParentAccount = () => {
    const ok = window.confirm(
      `Delete your parent account${account.email ? ` (${account.email})` : ''}? This deletes your account and every child's saved copy in it. Profiles on this device stay until you delete them here. This cannot be undone.`
    )
    if (!ok) return
    run(async () => {
      const res = await cloudSync.deleteParentAccount()
      if (!res.ok) { window.alert(`${res.error} Nothing else has changed.`); return false }
      return true
    },'Your parent account has been deleted. Progress on this device is still here.')
  }

  const handleWithdrawConsent = () => {
    const ok = window.confirm(
      'Withdraw your agreement? Saving to your account stops. What is already saved stays in your account until you delete it. Your child keeps playing on this device.'
    )
    if (ok) run(() => cloudSync.withdrawConsent(), 'Agreement withdrawn. Progress is now saved on this device only.')
  }

  if (!account.signedIn) {
    return (
      <div style={{ marginBottom: '1.2rem' }}>
        <SettingRow
          label="Not signed in"
          sublabel="Progress is saved on this device only. Sign in to continue on your other devices."
          action={onSignIn}
          actionLabel="Sign in"
        />
        {emailSent && (
          <p style={{ ...text, marginTop: '0.5rem' }} role="status">
            Check your email for a sign-in link. Open it on this device to start saving progress to your account.
          </p>
        )}
      </div>
    )
  }

  return (
    <div style={card}>
      <p style={{ ...text, color: CV.brown, fontWeight: 700 }}>
        Signed in{account.email ? ` as ${account.email}` : ''}
      </p>
      {!account.hasConsent && (
        <p style={{ ...text }}>
          Nothing is saved to your account until you read and agree to how we use it.
        </p>
      )}
      <SoundToggleRow
        label="Save progress to my account"
        sublabel={account.syncOn && account.hasConsent
          ? 'Nickname, avatar and progress follow your child to your other devices'
          : 'Off: progress is saved on this device only'}
        checked={account.syncOn && account.hasConsent}
        // Turning it on without a current agreement opens the notice first.
        onChange={() => run(() => cloudSync.setSyncEnabled(!(account.syncOn && account.hasConsent)))}
      />
      <SoundToggleRow
        label="GMB updates by email"
        sublabel="Optional news about new adventures. Never required."
        checked={account.updatesOptIn}
        onChange={() => run(async () => {
          const ok = await cloudSync.setUpdatesOptIn(!account.updatesOptIn)
          if (!ok) window.alert('We could not save that choice. Please try again.')
        })}
        last
      />
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.8rem' }}>
        <button type="button" className="pd-setting-action" onClick={handleSignOut} disabled={busy} style={{
          background: CV.lavenderBg, border: 'none', borderRadius: 999, padding: '0.4rem 0.9rem',
          fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.82rem', color: CV.lavender, cursor: 'pointer',
        }}>
          Sign out
        </button>
        {account.hasConsent && (
          <button type="button" className="pd-setting-action" onClick={handleWithdrawConsent} disabled={busy} style={{
            background: CV.lavenderBg, border: 'none', borderRadius: 999, padding: '0.4rem 0.9rem',
            fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.82rem', color: CV.lavender, cursor: 'pointer',
          }}>
            Withdraw agreement
          </button>
        )}
        <button type="button" className="pd-setting-action" onClick={handleWithdraw} disabled={busy} style={{
          background: '#FDECEA', border: 'none', borderRadius: 999, padding: '0.4rem 0.9rem',
          fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.82rem', color: CV.red, cursor: 'pointer',
        }}>
          Delete account copy
        </button>
        <button type="button" className="pd-setting-action" onClick={handleDeleteParentAccount} disabled={busy} style={{
          background: '#FDECEA', border: 'none', borderRadius: 999, padding: '0.4rem 0.9rem',
          fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.82rem', color: CV.red, cursor: 'pointer',
        }}>
          Delete parent account
        </button>
      </div>
      {note && <p style={{ ...text, margin: '0.6rem 0 0' }} role="status">{note}</p>}
    </div>
  )
}

// ─── Small reusable components ─────────────────────────────────

function GuidanceSection({ label, children, last }) {
  return (
    <div style={{ marginBottom: last ? 0 : '0.9rem' }}>
      <p style={{
        fontFamily: 'Baloo 2, cursive',
        fontSize: '0.78rem', color: CV.softBrown,
        margin: '0 0 0.25rem', fontWeight: 700,
        opacity: 0.75,
      }}>
        {label}
      </p>
      <p style={{
        fontFamily: 'Nunito, sans-serif',
        fontSize: '0.92rem', color: CV.brown,
        margin: 0, lineHeight: 1.6,
      }}>
        {children}
      </p>
    </div>
  )
}

function SettingRow({ label, sublabel, action, actionLabel, danger }) {
  return (
    <div
      className="pd-setting-row"
      style={{
        background: CV.ivory,
        border: `1.5px solid ${CV.lavenderBg}`,
        borderRadius: 14,
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>
        <p style={{
          fontFamily: 'Nunito, sans-serif',
          fontSize: '0.9rem', color: CV.brown,
          margin: 0, fontWeight: 700,
        }}>
          {label}
        </p>
        <p style={{
          fontFamily: 'Nunito, sans-serif',
          fontSize: '0.78rem', color: CV.softBrown,
          margin: 0,
        }}>
          {sublabel}
        </p>
      </div>
      <button className="pd-setting-action" onClick={action} style={{
        background: danger ? '#FDECEA' : CV.lavenderBg,
        border: 'none',
        borderRadius: 999, padding: '0.4rem 0.9rem',
        fontFamily: 'Nunito, sans-serif', fontWeight: 700,
        fontSize: '0.82rem',
        color: danger ? CV.red : CV.lavender,
        cursor: 'pointer',
      }}>
        {actionLabel}
      </button>
    </div>
  )
}

function SoundToggleRow({ label, sublabel, checked, onChange, last }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '0.9rem',
      paddingBottom: last ? 0 : '0.85rem',
      marginBottom: last ? 0 : '0.85rem',
      borderBottom: last ? 'none' : `1px solid ${CV.lavenderBg}`,
    }}>
      <div>
        <p style={{
          fontFamily: 'Baloo 2, cursive',
          fontSize: '0.88rem',
          color: CV.brown,
          fontWeight: 700,
          margin: 0,
        }}>
          {label}
        </p>
        <p style={{
          fontFamily: 'Nunito, sans-serif',
          fontSize: '0.76rem',
          color: CV.softBrown,
          margin: '0.15rem 0 0',
        }}>
          {sublabel}
        </p>
      </div>
      <button
        type="button"
        className="pd-sound-toggle"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onChange}
        style={{
          flexShrink: 0,
          width: 46, height: 26,
          borderRadius: 999,
          border: 'none',
          background: checked ? CV.lavender : '#D9D4DF',
          position: 'relative',
          cursor: 'pointer',
          transition: 'background-color 180ms ease',
        }}
      >
        <span style={{
          position: 'absolute',
          top: 3, left: checked ? 23 : 3,
          width: 20, height: 20,
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 2px 5px rgba(40, 20, 80, 0.18)',
          transition: 'left 180ms ease',
        }} />
      </button>
    </div>
  )
}

function SettingsSectionLabel({ children }) {
  return (
    <p style={{
      fontFamily: 'Baloo 2, cursive',
      fontSize: '0.74rem',
      fontWeight: 800,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: CV.lavender,
      margin: '0 0 0.5rem 0.2rem',
    }}>
      {children}
    </p>
  )
}

function InstallStepsCard() {
  const guide = getInstallGuide()
  return (
    <div style={{
      background: CV.lavenderBg,
      borderRadius: 14,
      padding: '0.9rem 1rem',
      margin: '0 0 0.6rem',
    }}>
      <p style={{
        fontFamily: 'Baloo 2, cursive',
        fontSize: '0.85rem', color: CV.brown,
        margin: '0 0 0.5rem', fontWeight: 700,
      }}>
        {guide.title}
      </p>
      {guide.steps.map((step, i) => (
        <p key={i} style={{
          fontFamily: 'Nunito, sans-serif',
          fontSize: '0.84rem', color: CV.softBrown,
          margin: '0 0 0.3rem', lineHeight: 1.5,
        }}>
          {step.icon} {step.text}
        </p>
      ))}
    </div>
  )
}

// ─── Help & About — simple full-page overlays, same pattern as PrivacyPolicy ──

function SimplePage({ title, subtitle, onBack, children }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 60,
      background: '#FFFDF8', overflowY: 'auto',
      fontFamily: 'Nunito, sans-serif',
    }}>
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '1.2rem' }}>
        <button
          type="button"
          className="pd-simple-back"
          onClick={onBack}
          style={{
            background: CV.lavenderBg, border: 'none', borderRadius: 999,
            padding: '0.4rem 1rem', marginBottom: '1rem',
            fontFamily: 'Nunito, sans-serif', fontWeight: 700, fontSize: '0.82rem',
            color: CV.lavender, cursor: 'pointer',
          }}
        >
          ‹ Back
        </button>
        <h1 style={{
          fontFamily: 'Baloo 2, cursive', fontSize: '1.3rem',
          color: CV.brown, margin: '0 0 0.3rem', fontWeight: 800,
        }}>
          {title}
        </h1>
        {subtitle && (
          <p style={{
            fontSize: '0.85rem', color: CV.softBrown, opacity: 0.75,
            margin: '0 0 1.2rem',
          }}>
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </div>
  )
}

// Copy finalized 2026-10-07 (Madhurima). The only open item is SUPPORT_EMAIL.
// TODO(release): replace with the real support address before shipping.
const SUPPORT_EMAIL = '[SUPPORT EMAIL]'

const HELP_ITEMS = [
  {
    title: 'Audio not working',
    body: "Open Settings → Sound and make sure Sound effects and Ambience are turned on. Also check that your device isn't muted or in silent mode.",
  },
  {
    title: 'Game not responding',
    body: 'Return to the zone and open the scene again. If it still does not respond, close and reopen GMB.',
  },
  {
    title: 'Installation trouble',
    body: 'Open Settings → App → Install GMB for steps for this device and browser.',
  },
  {
    title: 'Something else?',
    body: `If the problem continues, contact us at ${SUPPORT_EMAIL} and tell us what happened.`,
  },
]

function HelpScreen({ onBack }) {
  return (
    <SimplePage title="Help" subtitle="Quick help when something isn't working." onBack={onBack}>
      {HELP_ITEMS.map((item) => (
        <div key={item.title} style={{
          background: CV.ivory, border: `1.5px solid ${CV.lavenderBg}`,
          borderRadius: 14, padding: '0.9rem 1rem', marginBottom: '0.7rem',
        }}>
          <p style={{
            fontFamily: 'Baloo 2, cursive', fontSize: '0.9rem',
            color: CV.brown, margin: '0 0 0.3rem', fontWeight: 700,
          }}>
            {item.title}
          </p>
          <p style={{
            fontSize: '0.86rem', color: CV.softBrown, margin: 0, lineHeight: 1.55,
          }}>
            {item.body}
          </p>
        </div>
      ))}
    </SimplePage>
  )
}

// DRAFT copy (2026-11-04) — plain-language placeholder, to be reviewed by Madhurima / legal before release.
function LegalScreen({ kind, onBack }) {
  const isTerms = kind === 'terms'
  const body = isTerms
    ? [
        'Ganesha My Bestie is made for children to enjoy with a grown-up nearby.',
        'You may use the app for your own family, at home. Please do not copy, resell or share the app, its stories, pictures or recordings.',
        'This beta version stores your explorers and progress only on this device. You can delete everything any time in Settings > Danger zone.',
        'We may improve or change the app as we go. Questions? Contact us at ' + SUPPORT_EMAIL + '.',
      ]
    : [
        '\u00A9 2026 Ganesha My Bestie. All rights reserved.',
        'The stories, artwork, music, voice recordings and Sanskrit pronunciations in this app belong to Ganesha My Bestie and may not be copied or reused without permission.',
      ]
  return (
    <SimplePage title={isTerms ? 'Terms and conditions' : 'Copyright'} onBack={onBack}>
      {body.map((t) => (
        <p key={t} style={{ fontSize: '0.92rem', color: CV.brown, lineHeight: 1.7, margin: '0 0 0.9rem' }}>{t}</p>
      ))}
    </SimplePage>
  )
}

function AboutScreen({ onBack }) {
  return (
    <SimplePage
      title="About GMB"
      subtitle="Wisdom children can understand and use."
      onBack={onBack}
    >
      <p style={{ fontSize: '0.92rem', color: CV.brown, lineHeight: 1.7, margin: '0 0 1.1rem' }}>
        Ganesha My Bestie helps children experience the wisdom behind
        Ganesha through stories, play and simple real-life moments.
      </p>

      {[
        ['Explore', "Discover Ganesha's symbols and the words of a shloka, one at a time."],
        ['Play', 'Experience the meaning through something to do — not just something to hear.'],
        ['Remember', 'A simple affirmation helps bring the idea back when it matters.'],
        ['Use it', 'Small real-life prompts help the wisdom travel beyond the screen.'],
      ].map(([step, body]) => (
        <div key={step} style={{ display: 'flex', gap: '0.7rem', marginBottom: '0.7rem' }}>
          <span style={{
            fontFamily: 'Baloo 2, cursive', fontSize: '0.86rem', fontWeight: 800,
            color: CV.lavender, minWidth: 98,
          }}>
            {step}
          </span>
          <span style={{ fontSize: '0.86rem', color: CV.softBrown, lineHeight: 1.55 }}>
            {body}
          </span>
        </div>
      ))}

      <p style={{ fontSize: '0.88rem', color: CV.brown, lineHeight: 1.6, margin: '1.1rem 0 0' }}>
        Let your child discover first. You can use the parent prompts later
        to continue the conversation.
      </p>

      <p style={{
        fontSize: '0.78rem', color: CV.softBrown, opacity: 0.6,
        margin: '1.2rem 0 0', lineHeight: 1.6,
      }}>
        Your child's profiles and progress are stored on this device. See
        Privacy for details. Version 1.0 (beta).
      </p>
    </SimplePage>
  )
}
