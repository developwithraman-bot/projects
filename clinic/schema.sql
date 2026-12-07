-- Aurelis Medical demo schema. No clinical notes or documents are collected.
CREATE TABLE IF NOT EXISTS appointments (
 id TEXT PRIMARY KEY, reference TEXT NOT NULL UNIQUE, patient_name TEXT NOT NULL,
 email TEXT NOT NULL, phone TEXT NOT NULL, service TEXT NOT NULL, doctor_id TEXT NOT NULL,
 appointment_date TEXT NOT NULL, appointment_time TEXT NOT NULL,
 visit_type TEXT NOT NULL CHECK (visit_type IN ('clinic','video')),
 consent_privacy INTEGER NOT NULL CHECK (consent_privacy = 1),
 consent_contact INTEGER NOT NULL CHECK (consent_contact IN (0,1)),
 status TEXT NOT NULL DEFAULT 'requested' CHECK (status IN ('requested','confirmed','cancelled')),
 branch_id TEXT NOT NULL DEFAULT 'conservatory',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(doctor_id, appointment_date, appointment_time)
);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_email ON appointments(email);
CREATE TABLE IF NOT EXISTS enquiries (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '',
 message TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS subscribers (
 id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, status TEXT NOT NULL DEFAULT 'pending',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS request_limits (ip_hash TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_request_limits_created ON request_limits(created_at);