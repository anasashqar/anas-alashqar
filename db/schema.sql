-- addresses left with the "remind me later" button
CREATE TABLE IF NOT EXISTS reminders (
  email      TEXT PRIMARY KEY,
  lang       TEXT NOT NULL DEFAULT 'ar',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  sent_at    TEXT
);

-- wrong dashboard passwords, kept for a quarter of an hour to slow guessing
CREATE TABLE IF NOT EXISTS login_fails (
  ip TEXT NOT NULL,
  at INTEGER NOT NULL
);
