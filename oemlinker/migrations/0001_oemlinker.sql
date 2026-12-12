-- OEMLinker production lead intake
CREATE TABLE IF NOT EXISTS inquiries (
 id TEXT PRIMARY KEY,
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 name TEXT NOT NULL,
 email TEXT NOT NULL,
 company TEXT,
 phone TEXT,
 process TEXT,
 material TEXT,
 quantity TEXT,
 timeline TEXT,
 details TEXT NOT NULL,
 source TEXT NOT NULL DEFAULT 'website',
 status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','reviewing','contacted','closed'))
);
CREATE INDEX IF NOT EXISTS inquiries_created_at_idx ON inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS inquiries_email_idx ON inquiries(email);
CREATE TABLE IF NOT EXISTS request_limits (
 ip_hash TEXT PRIMARY KEY,
 window_start INTEGER NOT NULL,
 hits INTEGER NOT NULL DEFAULT 1
);
