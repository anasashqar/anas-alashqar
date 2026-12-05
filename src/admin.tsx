import { render } from 'preact';
import { useState } from 'preact/hooks';
import './styles/main.css';
import './styles/admin.css';

interface Row { email: string; lang: string; created_at: string; sent_at: string | null }

const day = (s: string) => new Date(`${s.replace(' ', 'T')}Z`).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' });

function Admin() {
  const [password, setPassword] = useState('');
  const [rows, setRows] = useState<Row[] | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const call = async (action = 'list', emails: string[] = []) => {
    setBusy(true);
    setNote('');
    try {
      const res = await fetch('/api/admin', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password, action, emails }) });
      if (res.ok) {
        setRows((await res.json()).rows);
        setPicked([]);
      } else {
        setNote(res.status === 401 ? 'كلمة المرور غير صحيحة' : res.status === 429 ? 'محاولات كثيرة، انتظر ربع ساعة' : res.status === 503 ? 'اللوحة لم تُهيّأ بعد' : 'تعذّر الاتصال');
      }
    } catch {
      setNote('تعذّر الاتصال');
    }
    setBusy(false);
  };

  if (!rows) {
    return (
      <main class="adm adm-login">
        <h1>لوحة التذكير</h1>
        <form onSubmit={(e) => { e.preventDefault(); call(); }}>
          <input type="password" required autoFocus dir="ltr" autoComplete="current-password" aria-label="كلمة المرور" placeholder="كلمة المرور" value={password} onInput={(e) => setPassword((e.target as HTMLInputElement).value)} />
          <button type="submit" class="btn-primary" disabled={busy}>دخول</button>
        </form>
        {note && <p role="alert">{note}</p>}
      </main>
    );
  }

  const waiting = rows.filter((r) => !r.sent_at).map((r) => r.email);
  const target = picked.length ? picked : waiting;
  const toggle = (email: string) => setPicked((p) => (p.includes(email) ? p.filter((x) => x !== email) : [...p, email]));
  const copy = () => navigator.clipboard.writeText(target.join(', ')).then(() => setNote(`نُسخ ${target.length}`)).catch(() => setNote('تعذّر النسخ'));
  const csv = () => {
    const safe = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
    const text = ['email,lang,created,sent', ...rows.map((r) => [r.email, r.lang, r.created_at, r.sent_at ?? ''].map(safe).join(','))].join('\r\n');
    const href = URL.createObjectURL(new Blob([`﻿${text}`], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = href;
    a.download = 'reminders.csv';
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <main class="adm">
      <header>
        <h1>إيميلات التذكير</h1>
        <span>{rows.length} · بانتظار {waiting.length}</span>
      </header>
      <div class="adm-tools">
        <a class="btn-primary" aria-disabled={!target.length} href={target.length ? `mailto:?bcc=${target.map(encodeURIComponent).join(',')}&subject=${encodeURIComponent('تذكير: دعم فريق نبراس')}&body=${encodeURIComponent('https://anas-alashqar.pages.dev/support')}` : undefined}>مراسلة ({target.length})</a>
        <button type="button" class="btn-outline" disabled={!target.length} onClick={copy}>نسخ</button>
        <button type="button" class="btn-outline" disabled={!target.length || busy} onClick={() => call('sent', target)}>تم الإرسال</button>
        <button type="button" class="btn-outline" disabled={!rows.length} onClick={csv}>CSV</button>
        <button type="button" class="btn-outline" disabled={busy} onClick={() => call()}>تحديث</button>
        {note && <span role="status">{note}</span>}
      </div>
      <div class="adm-scroll">
        <table>
          <thead><tr><th /><th>البريد</th><th>اللغة</th><th>سُجّل</th><th>أُرسل</th><th /></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.email}>
                <td><input type="checkbox" aria-label={r.email} checked={picked.includes(r.email)} onChange={() => toggle(r.email)} /></td>
                <td><bdi dir="ltr">{r.email}</bdi></td>
                <td>{r.lang === 'en' ? 'EN' : 'ع'}</td>
                <td>{day(r.created_at)}</td>
                <td>{r.sent_at ? day(r.sent_at) : ''}</td>
                <td><button type="button" class="adm-x" title="حذف" aria-label="حذف" onClick={() => confirm(`حذف ${r.email}؟`) && call('remove', [r.email])}>×</button></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6}>لا إيميلات بعد</td></tr>}
          </tbody>
        </table>
      </div>
    </main>
  );
}

render(<Admin />, document.getElementById('app')!);
