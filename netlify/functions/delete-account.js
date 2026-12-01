// delete-account.js — full parent-account deletion (data-flow audit F9, 2026-12-01).
//
// Called by the Parent Dashboard "Delete parent account" action with the
// signed-in parent's access token. Deletes, for THAT parent only:
//   • profiles, progress, scene_plays rows (user_id = parent)
//   • beta_signups rows with the parent's email
//   • the Supabase Auth user itself (email, identities incl. Google
//     name/photo, consent record, opt-in)
// The caller can only ever delete their own account: the user id and email
// come from Supabase verifying the token, never from the request body.
//
// Required Netlify env vars (server only — never VITE_ prefixed):
//   SUPABASE_URL
//   SUPABASE_SERVICE_ROLE_KEY (service-role key — bypasses RLS)

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false, error: 'Method not allowed' });

  const supabaseUrl = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;
  if (!supabaseUrl || !serviceKey) {
    console.error('delete-account: missing SUPABASE_URL or service key');
    return json(500, { ok: false, error: 'Not configured' });
  }

  const auth = event.headers?.authorization || event.headers?.Authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token) return json(401, { ok: false, error: 'Not signed in' });

  const admin = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` };

  // 1. Who is asking? Supabase verifies the parent's own token.
  const who = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: { apikey: serviceKey, Authorization: `Bearer ${token}` },
  });
  if (!who.ok) return json(401, { ok: false, error: 'Session not valid' });
  const user = await who.json();
  if (!user?.id || user.is_anonymous) return json(401, { ok: false, error: 'Session not valid' });
  const uid = encodeURIComponent(user.id);

  const results = {};
  const del = async (label, path) => {
    const res = await fetch(`${supabaseUrl}/rest/v1/${path}`, { method: 'DELETE', headers: { ...admin, Prefer: 'return=minimal' } });
    // 404 / missing table (e.g. scene_plays already dropped) is fine.
    results[label] = res.ok || res.status === 404 ? 'ok' : `failed ${res.status}`;
    if (!res.ok && res.status !== 404) console.error(`delete-account: ${label}`, res.status, await res.text().catch(() => ''));
  };

  // 2. Child data, then the parent's beta signup.
  await del('profiles', `profiles?user_id=eq.${uid}`);
  await del('progress', `progress?user_id=eq.${uid}`);
  await del('scene_plays', `scene_plays?user_id=eq.${uid}`);
  if (user.email) await del('beta_signups', `beta_signups?parent_email=ilike.${encodeURIComponent(user.email)}`);

  const childDataFailed = ['profiles', 'progress'].some((k) => results[k] !== 'ok');
  if (childDataFailed) {
    // Keep the account so the parent can retry; nothing half-deleted silently.
    return json(502, { ok: false, error: 'Could not delete all data. Please try again.', results });
  }

  // 3. The Auth user (email, identities, consent record).
  const delUser = await fetch(`${supabaseUrl}/auth/v1/admin/users/${uid}`, { method: 'DELETE', headers: admin });
  results.auth_user = delUser.ok ? 'ok' : `failed ${delUser.status}`;
  if (!delUser.ok) {
    console.error('delete-account: auth user', delUser.status, await delUser.text().catch(() => ''));
    return json(502, { ok: false, error: 'Your data was deleted but the account could not be closed. Please try again.', results });
  }

  return json(200, { ok: true, results });
};
