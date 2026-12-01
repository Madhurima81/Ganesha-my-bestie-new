// CloudSync.js
// Async cloud persistence layer on top of localStorage.
// All methods are fire-and-forget — they never block the game.
// If Supabase is not configured or offline, everything silently falls back to localStorage.

import { getSupabaseClient, isSupabaseEnabled, isCloudSyncAvailable } from './supabase';

// ── Parent consent record (release gate, 2026-12-01) ─────────────────────────
// Sync stays BLOCKED after sign-in until the parent has read the notice and
// agreed. The record lives on the parent's Supabase auth record
// (user_metadata.gmb_consent) so it follows the account:
//   { version, at, method, scope, withdrawnAt? }
// NOTICE_VERSION must change whenever the notice wording changes; a record for
// an older version does not count, so the parent is asked again.
// METHOD is a plain parent attestation (checkbox). It is NOT verified parental
// consent under COPPA / DPDP r.10 — the verification step plugs in here after
// the legal review (docs/COMPLIANCE.md step 8).
export const NOTICE_VERSION = 'draft-2026-12-01';
const CONSENT_METHOD = 'parent-attestation-checkbox';
const CONSENT_SCOPE = 'cloud-sync';
export const hasValidConsent = (user) => {
  const c = user?.user_metadata?.gmb_consent;
  return !!(c && c.version === NOTICE_VERSION && c.scope === CONSENT_SCOPE && !c.withdrawnAt);
};

// Parent's cloud-sync switch (Parent Dashboard → Parent account). Default ON
// once a parent has signed in; '0' = off. Stored on the device only.
const SYNC_PREF_KEY = 'gmb_cloud_sync';
// One parent account → at most 4 child profiles (also enforced by a Supabase
// trigger — see docs/COMPLIANCE.md).
export const MAX_PROFILES = 4;
export const isSyncEnabled = () => {
  try { return localStorage.getItem(SYNC_PREF_KEY) !== '0'; } catch { return true; }
};

class CloudSync {
  constructor() {
    this._userId = null;
    this._ready = false;
    this._supabase = null;
    this._saveTimers = {}; // debounce timers per profileId
    this._initPromise = null; // memoised init(), so repeat calls are no-ops
  }

  // ── Init ──────────────────────────────────────────────────────────────────

  init() {
    if (!this._initPromise) this._initPromise = this._doInit();
    return this._initPromise;
  }

  async _doInit() {
    this._needsConsent = false;
    if (!isCloudSyncAvailable()) return; // production switch off → local-only

    try {
      this._supabase = await getSupabaseClient();
      if (!this._supabase) return;

      // LOCAL-ONLY until a parent signs in (data policy 2026-12-01): no
      // anonymous cloud account is created at app start, and nothing about the
      // child leaves the device. Sync starts only for a real (non-anonymous)
      // parent session — Google or email sign-in through Supabase Auth.
      // Leftover anonymous sessions from older builds are ignored, not synced.
      const { data: { session } } = await this._supabase.auth.getSession();
      if (!session?.user || session.user.is_anonymous) return;
      await this._clearGoogleProfileExtras(session.user);
      // Parent turned cloud sync off in the Parent Dashboard: stay signed in,
      // but nothing is pulled or pushed.
      if (!isSyncEnabled()) return;
      // No current consent record → signed in, but nothing is pulled or
      // pushed. The parent consent prompt asks (parent screens only).
      if (!hasValidConsent(session.user)) {
        this._needsConsent = true;
        this._emit();
        return;
      }

      this._userId = session.user.id;
      this._ready = true;

      // On first load pull cloud data into localStorage (won't overwrite newer local data)
      const cloudIds = await this._pullAll();
      // Every profile already in the account is linked to it on this device.
      this._addLinked(cloudIds || []);
      // Upload ONLY account-linked profiles. Profiles that were made on this
      // device before signing in are NOT uploaded until the parent confirms
      // (merge prompt: getMergeCandidates / linkProfiles / keepOnDevice).
      await this._pushAllLocal();
      this._emit();
    } catch (err) {
      console.warn('[CloudSync] init failed, offline mode:', err.message);
    }
  }

  // ── Pull (cloud → localStorage on app start) ──────────────────────────────

  // Returns the ids of the profiles that exist in the account (null on error).
  async _pullAll() {
    if (!this._ready) return null;

    try {
      // Pull profiles
      const { data: profileRows, error: profileErr } = await this._supabase
        .from('profiles')
        .select('id, data, updated_at')
        .eq('user_id', this._userId);
      if (profileErr) throw profileErr;

      if (profileRows?.length) {
        const local = this._getLocal('gameProfiles') || { profiles: {}, lastUpdated: 0 };

        profileRows.forEach(row => {
          const cloudTs = new Date(row.updated_at).getTime();
          const localProfile = local.profiles[row.id];
          // Only overwrite if cloud is newer
          if (!localProfile || cloudTs > (localProfile.lastPlayed || 0)) {
            local.profiles[row.id] = row.data;
          }
        });

        this._setLocal('gameProfiles', local);
      }

      // Pull progress for each profile
      const { data: progressRows } = await this._supabase
        .from('progress')
        .select('profile_id, data, updated_at')
        .eq('user_id', this._userId);

      if (progressRows?.length) {
        progressRows.forEach(row => {
          const key = `${row.profile_id}_gameProgress`;
          const localData = this._getLocal(key);
          const cloudTs = new Date(row.updated_at).getTime();
          const localTs = localData?.lastSaved || 0;

          if (!localData || cloudTs > localTs) {
            this._setLocal(key, row.data);
          }
        });
      }
      return (profileRows || []).map((r) => r.id);
    } catch (err) {
      console.warn('[CloudSync] pull failed:', err.message);
      return null;
    }
  }

  // ── Account-linked profiles (merge rule, 2026-12-01) ─────────────────────
  // A parent account holds at most MAX_PROFILES children. On each device we
  // remember which local profile ids belong to the signed-in account
  // ("linked"), and which the parent chose to keep on this device only
  // ("kept"). Only linked profiles are ever uploaded. Matching is by stable
  // profile id, never by name. Nothing is deleted by the merge.

  _linkedKey() { return `gmb_account_linked_${this._userId}`; }
  _keptKey() { return `gmb_account_kept_local_${this._userId}`; }
  _getIdList(key) { const v = this._getLocal(key); return Array.isArray(v) ? v : []; }
  _getLinked() { return this._userId ? this._getIdList(this._linkedKey()) : []; }
  _addLinked(ids) {
    if (!this._userId || !ids.length) return;
    this._setLocal(this._linkedKey(), [...new Set([...this._getLinked(), ...ids])]);
  }
  isLinked(profileId) { return this._ready && this._getLinked().includes(profileId); }

  // null when not signed in / sync off. Otherwise { room, accountCount,
  // candidates: [{id, name, avatar}] } — local profiles not yet in the
  // account and not kept-local, which need the parent's decision.
  getMergeCandidates() {
    if (!this._ready) return null;
    const store = this._getLocal('gameProfiles');
    const local = Object.values(store?.profiles || {});
    const linked = new Set(this._getLinked());
    const kept = new Set(this._getIdList(this._keptKey()));
    const accountCount = linked.size;
    const candidates = local
      .filter((p) => p?.id && !linked.has(p.id) && !kept.has(p.id))
      .map((p) => ({ id: p.id, name: p.name, avatar: p.avatar }));
    return { accountCount, room: Math.max(0, MAX_PROFILES - accountCount), candidates };
  }

  // Parent confirmed: add these local profiles to the account (up to the room
  // left), then upload them. The rest of the candidates stay on this device.
  async linkProfiles(ids) {
    const info = this.getMergeCandidates();
    if (!info) return;
    const allowed = ids.filter((id) => info.candidates.some((c) => c.id === id)).slice(0, info.room);
    this._addLinked(allowed);
    this.keepOnDevice(info.candidates.map((c) => c.id).filter((id) => !allowed.includes(id)));
    await this.pushProfiles();
    for (const id of allowed) await this._doPushProgress(id);
    this._emit();
  }

  // Parent chose: keep these on this device only (never uploaded, not asked again).
  keepOnDevice(ids) {
    if (!this._userId || !ids.length) return;
    this._setLocal(this._keptKey(), [...new Set([...this._getIdList(this._keptKey()), ...ids])]);
    this._emit();
  }

  // A child created on this device while the parent is signed in joins the
  // account automatically if there is room; otherwise it stays on the device.
  linkNewProfile(profileId) {
    if (!this._ready || !profileId) return;
    if (this._getLinked().length < MAX_PROFILES) {
      this._addLinked([profileId]);
      this.pushProfiles();
    } else {
      this.keepOnDevice([profileId]);
    }
  }

  subscribe(fn) {
    this._listeners = this._listeners || new Set();
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }
  _emit() { (this._listeners || []).forEach((fn) => { try { fn(); } catch { /* ignore */ } }); }

  // ── Push profiles ─────────────────────────────────────────────────────────

  async pushProfiles() {
    if (!this._ready) return;

    try {
      const store = this._getLocal('gameProfiles');
      if (!store?.profiles) return;

      const linked = new Set(this._getLinked());
      const rows = Object.entries(store.profiles).filter(([id]) => linked.has(id)).map(([id, data]) => ({
        id,
        user_id: this._userId,
        // age is not collected (audit F5): older profiles may still hold one,
        // so it is stripped from every upload.
        data: (({ age, ...rest }) => rest)(data || {}),
        updated_at: new Date().toISOString()
      }));

      if (!rows.length) return;
      const { error } = await this._supabase.from('profiles').upsert(rows, { onConflict: 'id' });
      if (error) throw error;
    } catch (err) {
      console.warn('[CloudSync] pushProfiles failed:', err.message);
    }
  }

  // After sign-in: upload every local profile and its progress once, so play
  // from before the parent signed in follows them to other devices. Runs
  // after _pullAll, which already took any newer cloud copy.
  async _pushAllLocal() {
    try {
      await this.pushProfiles();
      const store = this._getLocal('gameProfiles');
      const linked = new Set(this._getLinked());
      const ids = Object.keys(store?.profiles || {}).filter((id) => linked.has(id));
      for (const id of ids) {
        await this._doPushProgress(id);
      }
    } catch (err) {
      console.warn('[CloudSync] pushAllLocal failed:', err.message);
    }
  }

  // ── Push progress (debounced per profile, 3 s) ───────────────────────────

  pushProgress(profileId) {
    if (!this._ready || !this._getLinked().includes(profileId)) return; // kept-local child: never uploaded

    clearTimeout(this._saveTimers[profileId]);
    this._saveTimers[profileId] = setTimeout(() => {
      this._doPushProgress(profileId);
    }, 3000);
  }

  async _doPushProgress(profileId) {
    try {
      const key = `${profileId}_gameProgress`;
      const data = this._getLocal(key);
      if (!data) return;

      // Stamp a save time so pull can compare
      data.lastSaved = Date.now();
      this._setLocal(key, data);

      await this._supabase.from('progress').upsert([{
        profile_id: profileId,
        user_id: this._userId,
        data,
        updated_at: new Date().toISOString()
      }], { onConflict: 'profile_id' });
    } catch (err) {
      console.warn('[CloudSync] pushProgress failed:', err.message);
    }
  }

  // ── Delete profile from cloud ─────────────────────────────────────────────

  // One child only: their profile, progress and play counts. Uses the signed-in
  // parent session directly, so it also works when sync is turned off. Other
  // children's rows are never touched (every delete is filtered by this id).
  async deleteProfile(profileId) {
    if (!profileId || !isSupabaseEnabled()) return;
    clearTimeout(this._saveTimers[profileId]);
    delete this._saveTimers[profileId];
    if (this._userId) {
      // frees an account slot for a new child
      this._setLocal(this._linkedKey(), this._getLinked().filter((id) => id !== profileId));
      this._setLocal(this._keptKey(), this._getIdList(this._keptKey()).filter((id) => id !== profileId));
    }

    try {
      const supabase = this._supabase || await getSupabaseClient();
      if (!supabase) return;
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user && !session.user.is_anonymous ? session.user.id : null;
      if (!userId) return;
      const results = await Promise.all([
        supabase.from('profiles').delete().eq('id', profileId).eq('user_id', userId),
        supabase.from('progress').delete().eq('profile_id', profileId).eq('user_id', userId),
        supabase.from('scene_plays').delete().eq('child_id', profileId).eq('user_id', userId)
      ]);
      results.forEach((r) => {
        if (r?.error && !['42P01', 'PGRST205'].includes(r.error.code)) {
          console.warn('[CloudSync] deleteProfile row delete failed:', r.error.message);
        }
      });
    } catch (err) {
      console.warn('[CloudSync] deleteProfile failed:', err.message);
    }
  }

  // ── Delete EVERYTHING this user has in the cloud (Parent Dashboard delete) ──
  // Awaited (not fire-and-forget): the caller reloads right after, and the
  // next start pulls cloud → localStorage, so rows left behind would bring the
  // deleted profiles straight back. Pending debounced progress pushes are
  // cancelled first so they can't re-upload after the delete.
  // Returns { ok: true } when there was nothing to delete or both deletes
  // succeeded; { ok: false } if Supabase reported an error.

  async deleteAllForUser() {
    Object.values(this._saveTimers).forEach(clearTimeout);
    this._saveTimers = {};

    // Works from the signed-in parent session itself, not the sync state, so
    // the cloud copy is deleted even when the parent has turned sync off.
    let supabase;
    let userId;
    try {
      if (!isSupabaseEnabled()) return { ok: true, skipped: true };
      supabase = this._supabase || await getSupabaseClient();
      if (!supabase) return { ok: true, skipped: true };
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user || session.user.is_anonymous) return { ok: true, skipped: true };
      userId = session.user.id;
    } catch (err) {
      console.warn('[CloudSync] deleteAllForUser could not read the session:', err.message);
      return { ok: false };
    }

    try {
      const [profilesRes, progressRes, playsRes] = await Promise.all([
        supabase.from('profiles').delete().eq('user_id', userId),
        supabase.from('progress').delete().eq('user_id', userId),
        // per-child play counts written by sceneAnalytics.js
        supabase.from('scene_plays').delete().eq('user_id', userId)
      ]);
      // scene_plays is created by a manual SQL step (see sceneAnalytics.js); if
      // it was never created there is nothing to delete, so a missing-table
      // error must not block the parent's delete.
      const playsMissing = ['42P01', 'PGRST205'].includes(playsRes?.error?.code);
      const error = profilesRes?.error || progressRes?.error || (playsMissing ? null : playsRes?.error);
      if (error) throw error;
      return { ok: true };
    } catch (err) {
      console.warn('[CloudSync] deleteAllForUser failed:', err.message);
      return { ok: false };
    }
  }

  // ── Parent account controls (Parent Dashboard) ───────────────────────────
  // None of these touch local progress: the child keeps playing on this device.

  // { signedIn, email, syncOn, updatesOptIn } — signedIn is false for no
  // session and for leftover anonymous sessions from older builds.
  // Audit F4: Supabase copies the Google profile (name, photo) into the
  // parent's user_metadata on every Google sign-in. GMB only needs the email,
  // so clear those fields each time. NOTE: Supabase also keeps them in
  // auth.identities.identity_data (server side) — removing that needs a
  // server-side step; see docs/DATA_FLOW_AUDIT.md.
  async _clearGoogleProfileExtras(user) {
    const extras = ['avatar_url', 'picture', 'full_name', 'name'];
    const m = user?.user_metadata || {};
    if (!extras.some((k) => m[k])) return;
    try {
      await this._supabase.auth.updateUser({ data: Object.fromEntries(extras.map((k) => [k, null])) });
    } catch (err) {
      console.warn('[CloudSync] could not clear Google profile extras:', err.message);
    }
  }

  needsConsent() { return !!this._needsConsent; }

  // Parent ticked the notice checkbox and agreed: store the consent record on
  // their account, then start sync (pull, merge prompt, upload).
  async recordConsent() {
    const supabase = this._supabase || await getSupabaseClient();
    const { error } = await supabase.auth.updateUser({
      data: { gmb_consent: { version: NOTICE_VERSION, at: new Date().toISOString(), method: CONSENT_METHOD, scope: CONSENT_SCOPE } },
    });
    if (error) throw error;
    try { localStorage.setItem(SYNC_PREF_KEY, '1'); } catch { /* ignore */ }
    this._initPromise = null;
    await this.init();
    this._emit();
  }

  // Parent chose "Not now" at the consent prompt: keep everything on this
  // device (sync switch off) and stop asking until they turn sync on again.
  async declineConsent() {
    await this.setSyncEnabled(false);
    this._needsConsent = false;
    this._emit();
  }

  // Withdraw consent: future sync stops; the record keeps when it was given
  // and when it was withdrawn. Deleting the account copy is a separate step.
  async withdrawConsent() {
    try {
      const supabase = this._supabase || await getSupabaseClient();
      const { data: { session } } = await supabase.auth.getSession();
      const prev = session?.user?.user_metadata?.gmb_consent || {};
      await supabase.auth.updateUser({ data: { gmb_consent: { ...prev, withdrawnAt: new Date().toISOString() } } });
    } catch (err) {
      console.warn('[CloudSync] withdrawConsent failed:', err.message);
    }
    await this.setSyncEnabled(false);
  }

  async getAccount() {
    const empty = { available: isCloudSyncAvailable(), signedIn: false, email: null, syncOn: isSyncEnabled(), updatesOptIn: false, hasConsent: false };
    if (!isCloudSyncAvailable()) return empty;
    try {
      const supabase = this._supabase || await getSupabaseClient();
      if (!supabase) return empty;
      const { data: { session } } = await supabase.auth.getSession();
      const user = session?.user;
      if (!user || user.is_anonymous) return empty;
      return {
        available: true,
        hasConsent: hasValidConsent(user),
        signedIn: true,
        email: user.email || null,
        syncOn: isSyncEnabled(),
        updatesOptIn: user.user_metadata?.gmb_updates_opt_in === true,
      };
    } catch {
      return empty;
    }
  }

  // Turn sync off: stop pulling/pushing right away (pending pushes cancelled).
  // Turn it on: start again, which pulls the cloud copy then uploads local play.
  async setSyncEnabled(on) {
    try { localStorage.setItem(SYNC_PREF_KEY, on ? '1' : '0'); } catch { /* ignore */ }
    if (!on) {
      Object.values(this._saveTimers).forEach(clearTimeout);
      this._saveTimers = {};
      this._ready = false;
      this._userId = null;
      this._initPromise = null;
      return;
    }
    this._initPromise = null;
    await this.init();
  }

  // Sign out on this device. Local profiles and progress stay; sync stops.
  async signOut() {
    Object.values(this._saveTimers).forEach(clearTimeout);
    this._saveTimers = {};
    this._ready = false;
    this._userId = null;
    this._initPromise = null;
    try {
      const supabase = this._supabase || await getSupabaseClient();
      await supabase?.auth.signOut();
    } catch (err) {
      console.warn('[CloudSync] signOut failed:', err.message);
    }
  }

  // Delete the whole PARENT ACCOUNT (audit F9): server function removes the
  // children's cloud rows, the parent's beta signup and the Auth user. Local
  // data on this device is NOT touched here (the dashboard says so).
  async deleteParentAccount() {
    const supabase = this._supabase || await getSupabaseClient();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) return { ok: false, error: 'Not signed in' };
    Object.values(this._saveTimers).forEach(clearTimeout);
    this._saveTimers = {};
    let body = {};
    try {
      const res = await fetch('/.netlify/functions/delete-account', {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) return { ok: false, error: body.error || 'Could not delete the account.' };
    } catch {
      return { ok: false, error: 'Could not reach GMB. Please check your internet connection.' };
    }
    // The account no longer exists: drop the local session and sync state.
    try { await supabase.auth.signOut({ scope: 'local' }); } catch { /* already gone */ }
    if (this._userId) {
      try {
        localStorage.removeItem(this._linkedKey());
        localStorage.removeItem(this._keptKey());
      } catch { /* ignore */ }
    }
    this._ready = false;
    this._userId = null;
    this._initPromise = null;
    this._emit();
    return { ok: true };
  }

  // Optional GMB updates (marketing) — a separate choice, never required.
  // Stored on the parent's auth record so it follows the account.
  async setUpdatesOptIn(optIn) {
    try {
      const supabase = this._supabase || await getSupabaseClient();
      const { error } = await supabase.auth.updateUser({ data: { gmb_updates_opt_in: !!optIn } });
      if (error) throw error;
      return true;
    } catch (err) {
      console.warn('[CloudSync] setUpdatesOptIn failed:', err.message);
      return false;
    }
  }

  // ── Read-only accessors for sibling services (e.g. sceneAnalytics) ────────
  // These expose the already-initialised client identity so other best-effort
  // cloud writers can reuse the same anonymous auth session instead of opening
  // a second one. They never mutate CloudSync state.

  // Resolves true once anonymous auth + first pull are done, false if cloud
  // sync is disabled or init failed. Safe to call before init().
  async whenReady() {
    if (this._ready) return true;
    if (!isSupabaseEnabled()) return false;
    if (!this._initPromise) return false;
    try {
      await this._initPromise;
    } catch {
      return false;
    }
    return this._ready;
  }

  getUserId() {
    return this._userId;
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  _getLocal(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }

  _setLocal(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }
}

export const cloudSync = new CloudSync();
