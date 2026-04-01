import Database from 'better-sqlite3';
import * as path from 'path';

const dbPath = path.join(__dirname, '..', 'nachito_chito.db');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS sync_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    executed_at TEXT NOT NULL,
    status TEXT NOT NULL,
    duration_ms INTEGER NOT NULL,
    records_count INTEGER NOT NULL,
    message TEXT,
    event_ref TEXT NOT NULL
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    external_id TEXT,
    full_name TEXT,
    email TEXT,
    phone TEXT,
    service_interest TEXT,
    normalized_service TEXT,
    created_at TEXT NOT NULL
  );
`);

export default db;