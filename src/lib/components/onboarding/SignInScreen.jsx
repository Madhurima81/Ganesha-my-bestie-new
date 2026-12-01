import React, { useState } from 'react';
import PrivacyPolicy from './PrivacyPolicy';
import OnboardingCard from './OnboardingCard';
import { getSupabaseClient } from '../../services/supabase';
import './SignInScreen.css';

// Google + email go through Supabase Auth as a plain PARENT sign-in. CloudSync
// is local-only until then (no anonymous account), and uploads this device's
// profiles + progress once a parent session exists.
// Apple is still a "coming soon" stub. Skipping proceeds with no account — the
// child plays fully on-device via ProgressManager / localStorage.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SignInScreen = ({ onContinue, onSkip }) => {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  if (showPrivacy) {
    return <PrivacyPolicy onBack={() => setShowPrivacy(false)} />;
  }

  const handleGoogle = async () => {
    if (busy) return;
    setMsg('');
    setBusy(true);
    try {
      const supabase = await getSupabaseClient();
      if (!supabase) {
        setMsg("Sign-in isn't available right now. You can skip and sign in later.");
        return;
      }
      const options = { redirectTo: window.location.origin };
      try { sessionStorage.setItem('gmb_signin_return', '1'); } catch { /* ignore */ }
      // Plain parent sign-in. No anonymous session exists any more (CloudSync is
      // local-only until a parent signs in); local play is uploaded after sign-in.
      const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options });
      if (error) throw error;
      // Browser is now redirecting to Google — nothing else to do.
    } catch (err) {
      try { sessionStorage.removeItem('gmb_signin_return'); } catch { /* ignore */ }
      console.warn('Google sign-in failed:', err);
      setMsg("Couldn't reach Google. Please try again, or skip for now.");
    } finally {
      setBusy(false);
    }
  };

  const handleEmailContinue = async () => {
    if (busy) return;
    const clean = email.trim();
    if (!clean) { setMsg('Please enter your email, or tap Skip for now.'); return; }
    if (!EMAIL_RE.test(clean)) { setMsg("That email doesn't look right. Please check it."); return; }
    setMsg('');
    setBusy(true);
    try { localStorage.setItem('parentEmail', clean); } catch { /* ignore */ }
    try {
      const supabase = await getSupabaseClient();
      if (supabase) {
        // Passwordless magic link; opening it signs the parent in and sync
        // starts on that device. Failure never blocks the child.
        await supabase.auth.signInWithOtp({ email: clean, options: { emailRedirectTo: window.location.origin } });
      }
    } catch (err) {
      console.warn('Email sign-in failed (continuing offline):', err);
    } finally {
      setBusy(false);
    }
    onContinue();
  };

  return (
    <OnboardingCard
      heading="Save your child's progress"
      subheading="Create a parent account to continue their adventure across devices."
    >
      <button type="button" className="onb-btn onb-btn--ghost si-oauth" onClick={handleGoogle} disabled={busy}>
        <img className="si-oauth-icon" src="/images/onboarding/google.svg" alt="" aria-hidden="true" />
        Continue with Google
      </button>
      <button type="button" className="onb-btn onb-btn--ghost si-oauth" onClick={() => setMsg('Apple sign-in is coming soon. Please use Google or email.')}>
        <img className="si-oauth-icon" src="/images/onboarding/apple.svg" alt="" aria-hidden="true" />
        Continue with Apple
      </button>

      <div className="onb-divider">or</div>

      <input
        className="onb-input"
        type="email"
        value={email}
        onChange={(e) => { setEmail(e.target.value); if (msg) setMsg(''); }}
        placeholder="Enter your email"
        autoComplete="email"
        inputMode="email"
      />

      {msg && <p className="si-msg" role="alert">{msg}</p>}

      <button type="button" className="onb-btn" onClick={handleEmailContinue} disabled={busy}>
        {busy ? 'One moment…' : 'Continue'}
      </button>

      <button type="button" className="onb-link" onClick={onSkip}>
        Skip for now
      </button>

      <p className="si-legal">
        With an account, we save your child&apos;s nickname, avatar and game progress
        so it follows them to your other devices. Skip, and everything stays on this device only.
        {' '}By creating an account, you agree to our{' '}
        <button type="button" className="si-legal-link" onClick={() => setShowPrivacy(true)}>
          Terms and Privacy Policy
        </button>
        .
      </p>
    </OnboardingCard>
  );
};

export default SignInScreen;
