/** Saves an address for the "remind me later" button. Write-only: nothing here ever returns stored addresses. */
const EMAIL = /^[^\s@<>,;"']+@[^\s@<>,;"']+\.[^\s@<>,;"']{2,}$/;

const reply = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403, { ok: false });

  let data;
  try {
    const text = await request.text();
    if (text.length > 1000) return reply(413, { ok: false });
    data = JSON.parse(text);
  } catch {
    return reply(400, { ok: false });
  }

  // a field people never see; only form-filling bots complete it
  if (data?.website) return reply(200, { ok: true });

  const email = String(data?.email ?? '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return reply(400, { ok: false });
  const lang = data?.lang === 'en' ? 'en' : 'ar';

  await env.DB.prepare('INSERT INTO reminders (email, lang) VALUES (?1, ?2) ON CONFLICT(email) DO NOTHING').bind(email, lang).run();
  return reply(200, { ok: true });
}
