/** The reminders dashboard. The password lives only in the ADMIN_PASSWORD secret of the Pages project, never in this repository. */
const WINDOW = 15 * 60; // seconds a wrong attempt is remembered
const PER_VISITOR = 5;
const OVERALL = 40;

const reply = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const digest = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
async function matches(given, expected) {
  const [a, b] = await Promise.all([digest(given), digest(expected)]);
  return a.reduce((diff, byte, i) => diff | (byte ^ b[i]), 0) === 0;
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403, { ok: false });
  if (!env.ADMIN_PASSWORD || !env.DB) return reply(503, { ok: false, reason: 'setup' });

  const ip = request.headers.get('cf-connecting-ip') || 'local';
  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare('DELETE FROM login_fails WHERE at < ?1').bind(now - WINDOW).run();
  const fails = await env.DB.prepare('SELECT COUNT(*) AS everyone, COALESCE(SUM(ip = ?1), 0) AS mine FROM login_fails').bind(ip).first();
  if (fails.mine >= PER_VISITOR || fails.everyone >= OVERALL) return reply(429, { ok: false });

  let data;
  try {
    const text = await request.text();
    if (text.length > 200000) return reply(413, { ok: false });
    data = JSON.parse(text);
  } catch {
    return reply(400, { ok: false });
  }

  if (!(await matches(String(data?.password ?? ''), env.ADMIN_PASSWORD))) {
    await env.DB.prepare('INSERT INTO login_fails (ip, at) VALUES (?1, ?2)').bind(ip, now).run();
    return reply(401, { ok: false });
  }

  const emails = Array.isArray(data.emails) ? data.emails.slice(0, 5000).map(String) : [];
  if (data.action === 'sent') {
    for (const email of emails) await env.DB.prepare("UPDATE reminders SET sent_at = datetime('now') WHERE email = ?1").bind(email).run();
  } else if (data.action === 'remove') {
    for (const email of emails) await env.DB.prepare('DELETE FROM reminders WHERE email = ?1').bind(email).run();
  }

  const { results } = await env.DB.prepare('SELECT email, lang, created_at, sent_at FROM reminders ORDER BY created_at DESC LIMIT 5000').bind().all();
  return reply(200, { ok: true, rows: results });
}
