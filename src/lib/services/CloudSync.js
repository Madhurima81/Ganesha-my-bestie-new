// CloudSync.js
// Async cloud persistence layer on top of localStorage.
// All methods are fire-and-forget — they never block the game.
// If Supabase is not configured or offline, everything silently falls back to localStorage.

import { getSupabaseClient, isSupabaseEnabled } from './supabase';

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
    if (!isSupabaseEnabled()) return;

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

      this._userId = session.user.id;
      this._ready = true;

      // On first load pull cloud data into localStorage (won't overwrite newer local data)
      await this._pullAll();
      // Then upload what was played on this device before signing in.
      await this._pushAllLocal();
    } catch (err) {
      console.warn('[CloudSync] init failed, offline mode:', err.message);
    }
  }

  // ── Pull (cloud → localStorage on app start) ──────────────────────────────

  async _pullAll() {
    if (!this._ready) return;

    try {
      // Pull profiles
      const { data: profileRows } = await this._supabase
        .from('profiles')
        .select('id, data, updated_at')
        .eq('user_id', this._userId);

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
    } catch (err) {
      console.warn('[CloudSync] pull failed:', err.message);
    }
  }

  // ── Push profiles ─────────────────────────────────────────────────────────

  async pushProfiles() {
    if (!this._ready) return;

    try {
      const store = this._getLocal('gameProfiles');
      if (!store?.profiles) return;

      const rows = Object.entries(store.profiles).map(([id, data]) => ({
        id,
        user_id: this._userId,
        data,
        updated_at: new Date().toISOString()
      }));

      await this._supabase.from('profiles').upsert(rows, { onConflict: 'id' });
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
      const ids = Object.keys(store?.profiles || {});
      for (const id of ids) {
        await this._doPushProgress(id);
      }
    } catch (err) {
      console.warn('[CloudSync] pushAllLocal failed:', err.message);
    }
  }

  // ── Push progress (debounced per profile, 3 s) ───────────────────────────

  pushProgress(profileId) {
    if (!this._ready) return;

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

  async deleteProfile(profileId) {
    if (!this._ready) return;

    try {
      await Promise.all([
        this._supabase.from('profiles').delete().eq('id', profileId).eq('user_id', this._userId),
        this._supabase.from('progress').delete().eq('profile_id', profileId).eq('user_id', this._userId)
      ]);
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

    const ready = await this.whenReady();
    if (!ready || !this._userId) return { ok: true, skipped: true };

    try {
      const [profilesRes, progressRes, playsRes] = await Promise.all([
        this._supabase.from('profiles').delete().eq('user_id', this._userId),
        this._supabase.from('progress').delete().eq('user_id', this._userId),
        // per-child play counts written by sceneAnalytics.js
        this._supabase.from('scene_plays').delete().eq('user_id', this._userId)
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
